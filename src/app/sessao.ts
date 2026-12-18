// A sessão junta a API do jogo (servidor) com o repositório (aparelho ou conta).
// É a única peça que a tela usa. Não sabe de React; os testes usam ela direto.
import { coresDoTeclado } from "../motor/avaliar";
import { REGRAS_PADRAO, type Regras } from "../motor/config";
import { dataSP, diasEntre, mesDe, somarDias } from "../motor/dia";
import { calcularEstatisticas, type Estatisticas, type PartidaResumo, pontosDoMes } from "../motor/estatisticas";
import { normalizar } from "../motor/normalizar";
import { TOLERANCIA_MEIA_NOITE_MIN } from "../motor/servidor";
import { letrasJogaveis, segmentarResposta } from "../motor/termo";
import type { ApiJogos, Cor, DesafioPublico, ExplicacaoExibida, JogoId, RespostaPalpite, Segmento, Status } from "../motor/tipos";
import { TENTATIVA_DESISTENCIA, TENTATIVA_PULADA } from "../motor/tipos";
import type { Armazenamento } from "../persistencia/armazenamento";
import type { CacheServidor, PartidaSalva, Preferencias } from "../persistencia/formato";
import {
  importarParaConta,
  type Repositorio,
  RepositorioAparelho,
  RepositorioContaSimulada,
  type ResultadoImportacao,
} from "../persistencia/repositorio";

export interface EstadoJogo {
  jogo: JogoId;
  agendaId: string;
  numero: number;
  data: string;
  segmentos: Segmento[];
  maxTentativas: number;
  palpites: string[];
  avaliacoes: Cor[][];
  verdesExibicao: (string | null)[][];
  dicas: string[];
  status: Status;
  resposta: string | null;
  explicacao: ExplicacaoExibida | null;
  teclado: Map<string, Cor>;
  /** Hora (ISO) em que o próximo termo fica disponível. */
  proximoEm: string;
  /** Verdadeiro quando esta é a partida de ontem, retomada antes de 00:30. */
  deOntem: boolean;
  /** Partida de um dia anterior, aberta pelo acervo. Não conta na estatística nem na sequência. */
  arquivo: boolean;
}

/** Um dia do acervo, com o que a pessoa fez nele. */
export interface DiaAnterior {
  data: string;
  numero: number;
  status: Status | "novo";
  tentativas: number;
}

/** Motivos de recusa do servidor, mais "outra_aba": a partida mudou em outra aba e a tela foi atualizada. */
export type Recusa = NonNullable<RespostaPalpite["motivo"]> | "outra_aba";

export interface Conta {
  id: string;
  nome: string;
}

const CHAVE_SESSAO = "interprete.jogos.sessao-simulada";

export class Sessao {
  readonly aparelho: RepositorioAparelho;
  private contaRepo: RepositorioContaSimulada | null = null;
  conta: Conta | null = null;

  constructor(
    private api: ApiJogos,
    armAparelho: Armazenamento,
    private armConta: Armazenamento,
    private relogio: () => Date = () => new Date(),
    readonly regras: Regras = REGRAS_PADRAO,
    private guardaSessao: { ler(): string | null; gravar(v: string | null): void } = guardaPadrao(),
  ) {
    this.aparelho = new RepositorioAparelho(armAparelho);
    const salvo = this.guardaSessao.ler();
    if (salvo) this.usarConta({ id: salvo, nome: "Você" });
  }

  get repo(): Repositorio {
    return this.contaRepo ?? this.aparelho;
  }

  // ---------- Conta simulada ----------

  private usarConta(c: Conta) {
    this.conta = c;
    this.contaRepo = new RepositorioContaSimulada(this.armConta, c.id);
  }

  /** Quantas partidas do aparelho podem ser levadas para a conta (0 se já foram). */
  partidasParaImportar(): number {
    if (this.aparelho.importadoPara()) return 0;
    return Object.values(this.aparelho.todas()).filter((p) => p.palpites.length > 0).length;
  }

  entrar(): void {
    const c = { id: "membro-simulado", nome: "Você" };
    this.usarConta(c);
    this.guardaSessao.gravar(c.id);
  }

  importar(): ResultadoImportacao {
    if (!this.contaRepo) throw new Error("sem conta");
    return importarParaConta(this.aparelho, this.contaRepo);
  }

  sair(): void {
    this.conta = null;
    this.contaRepo = null;
    this.guardaSessao.gravar(null);
  }

  // ---------- Preferências ----------

  preferencias(): Preferencias {
    // Preferências ficam no aparelho mesmo com conta: são do aparelho (alto contraste).
    return this.aparelho.preferencias();
  }
  gravarPreferencias(p: Partial<Preferencias>) {
    this.aparelho.gravarPreferencias({ ...this.aparelho.preferencias(), ...p });
  }

  // ---------- Jogo ----------

  /**
   * Abre o jogo. Se há partida de ontem começada e ainda não passou de 00:30, retoma ela
   * (E15: a tela não troca de termo no meio da partida). Senão, o termo de hoje.
   */
  async abrir(jogo: JogoId): Promise<EstadoJogo> {
    const ontem = this.partidaDeOntemAberta(jogo);
    if (ontem) {
      const e = await this.recalcular(jogo, ontem.id, ontem.cache, ontem.partida.palpites.map((p) => p.letras));
      if (e) return { ...e, deOntem: true };
    }
    const h = await this.api.hoje(jogo);
    const cache = this.repo.cache(h.agendaId) ?? cacheDe(h);
    if (!this.repo.cache(h.agendaId)) this.repo.gravarCache(h.agendaId, cache);
    const partida = this.repo.partida(h.agendaId);
    const letras = partida?.palpites.map((p) => p.letras) ?? [];
    if (letras.length === 0) return estadoInicial(h, cache);
    const e = await this.recalcular(jogo, h.agendaId, cache, letras, h.proximoEm);
    return e ?? estadoInicial(h, cache);
  }

  /** Abre um dia que já passou, pelo acervo. */
  async abrirDia(jogo: JogoId, data: string): Promise<EstadoJogo> {
    if (!this.api.dia) throw new Error("acervo indisponível");
    const h = await this.api.dia(jogo, data);
    const cache = this.repo.cache(h.agendaId) ?? cacheDe(h);
    if (!this.repo.cache(h.agendaId)) this.repo.gravarCache(h.agendaId, cache);
    const letras = this.repo.partida(h.agendaId)?.palpites.map((p) => p.letras) ?? [];
    const inicial = { ...estadoInicial(h, cache), arquivo: true };
    if (letras.length === 0) return inicial;
    const e = await this.recalcular(jogo, h.agendaId, cache, letras, h.proximoEm, true);
    return e ?? inicial;
  }

  /** Dias anteriores de um jogo, do mais recente ao primeiro, com o resultado de cada um. */
  async diasAnteriores(jogo: JogoId): Promise<DiaAnterior[]> {
    if (!this.api.diasAnteriores) return [];
    const feitos = new Map(this.resumos(jogo, true).map((r) => [r.data, r]));
    return (await this.api.diasAnteriores(jogo)).map((d) => {
      const r = feitos.get(d.data);
      return { ...d, status: r ? r.status : "novo", tentativas: r ? r.tentativas : 0 };
    });
  }

  private partidaDeOntemAberta(jogo: JogoId) {
    const agora = this.relogio();
    const hoje = dataSP(agora);
    const ontem = somarDias(hoje, -1);
    // Passou de 00:30? Então o dia de ontem fechou (D7b, versão 0.3).
    if (dataSP(new Date(agora.getTime() - TOLERANCIA_MEIA_NOITE_MIN * 60_000)) !== ontem) return null;
    const id = `${jogo}:${ontem}`;
    const partida = this.repo.partida(id);
    const cache = this.repo.cache(id);
    if (!partida || !cache || partida.palpites.length === 0) return null;
    if (this.statusDe(partida, cache) !== "jogando") return null;
    return { id, partida, cache };
  }

  private async recalcular(
    jogo: JogoId,
    agendaId: string,
    cache: CacheServidor,
    letras: string[],
    proximoEm?: string,
    arquivo = false,
  ): Promise<EstadoJogo | null> {
    const r = await this.api.palpite(jogo, agendaId, letras, { reavaliar: true, arquivo });
    if (!r.valido && r.avaliacoes.length === 0) return null;
    return { ...this.montar(jogo, agendaId, cache, letras.slice(0, r.avaliacoes.length), r, proximoEm), arquivo };
  }

  private montar(
    jogo: JogoId,
    agendaId: string,
    cache: CacheServidor,
    palpites: string[],
    r: RespostaPalpite,
    proximoEm?: string,
  ): EstadoJogo {
    const data = agendaId.split(":")[1];
    return {
      jogo,
      agendaId,
      numero: cache.numero,
      data,
      segmentos: cache.segmentos,
      maxTentativas: this.regras.maxTentativas,
      palpites,
      avaliacoes: r.avaliacoes,
      verdesExibicao: r.verdesExibicao,
      dicas: r.dicas.length ? r.dicas : cache.dicas,
      status: r.status,
      resposta: r.resposta,
      explicacao: r.explicacao,
      teclado: coresDoTeclado(palpites, r.avaliacoes),
      proximoEm: proximoEm ?? new Date(Date.parse(`${somarDias(data, 1)}T03:00:00Z`)).toISOString(),
      deOntem: false,
      arquivo: false,
    };
  }

  /**
   * Manda um palpite. Recusado (tamanho, repetido, dia encerrado): nada é gravado e a tela
   * mostra o motivo. Aceito: grava só o fato (letras e hora) e o cache do que o servidor mandou.
   *
   * A lista que vai ao servidor sai do que está gravado, não do que a tela tem: se outra aba
   * jogou nesta partida, vale o gravado (como o servidor com conta, que ignora a lista do
   * navegador). A gravação é "comparar e acrescentar"; se outra aba gravou entre a avaliação
   * e a gravação, a sessão reavalia com o gravado e tenta de novo uma vez (arquitetura 5.2, 0.3).
   */
  async jogar(
    atual: EstadoJogo,
    letras: string,
    opcoes: { pular?: boolean; desistir?: boolean } = {},
  ): Promise<{ estado: EstadoJogo; recusa?: Recusa }> {
    // Pular: a tentativa vira dica (TENTATIVA_PULADA), conta como erro e libera a próxima dica.
    // Desistir: só na última tentativa (TENTATIVA_DESISTENCIA); a partida termina como derrota.
    const novo = opcoes.desistir ? TENTATIVA_DESISTENCIA : opcoes.pular ? TENTATIVA_PULADA : normalizar(letras);
    for (let tentativa = 0; tentativa < 2; tentativa++) {
      const gravada = this.repo.partida(atual.agendaId)?.palpites.map((p) => p.letras) ?? [];
      const sincronizado = await this.sincronizar(atual, gravada);
      if (sincronizado) return { estado: sincronizado, recusa: sincronizado.status === "jogando" ? "outra_aba" : "partida_encerrada" };
      const lista = [...gravada, novo];
      const r = await this.api.palpite(atual.jogo, atual.agendaId, lista, atual.arquivo ? { arquivo: true } : undefined);
      if (!r.valido) return { estado: atual, recusa: r.motivo ?? "caractere_invalido" };
      const ok = this.repo.acrescentarPalpite(atual.agendaId, novo, this.relogio().toISOString(), gravada.length, r.versaoDesafio);
      if (!ok) continue; // outra aba gravou no meio: relê e tenta de novo
      const cache = this.repo.cache(atual.agendaId) ?? {
        numero: atual.numero,
        segmentos: atual.segmentos,
        dicas: [],
        resposta: null,
        explicacao: null,
      };
      const novoCache: CacheServidor = { ...cache, dicas: r.dicas, resposta: r.resposta, explicacao: r.explicacao };
      this.repo.gravarCache(atual.agendaId, novoCache);
      const estado = this.montar(atual.jogo, atual.agendaId, novoCache, lista, r, atual.proximoEm);
      return { estado: { ...estado, deOntem: atual.deOntem, arquivo: atual.arquivo } };
    }
    const gravada = this.repo.partida(atual.agendaId)?.palpites.map((p) => p.letras) ?? [];
    const e = (await this.sincronizar(atual, gravada)) ?? atual;
    return { estado: e, recusa: "outra_aba" };
  }

  /**
   * Se o gravado difere do que a tela mostra (outra aba jogou), devolve o estado recalculado
   * a partir do gravado. Se é igual, devolve null.
   */
  private async sincronizar(atual: EstadoJogo, gravada: string[]): Promise<EstadoJogo | null> {
    const igual = gravada.length === atual.palpites.length && gravada.every((x, i) => x === atual.palpites[i]);
    if (igual) return null;
    const cache = this.repo.cache(atual.agendaId) ?? cacheDeEstado(atual);
    const e = gravada.length
      ? await this.recalcular(atual.jogo, atual.agendaId, cache, gravada, atual.proximoEm, atual.arquivo)
      : null;
    return e ? { ...e, deOntem: atual.deOntem } : null;
  }

  // ---------- Estatística, sequência e ranking (só a partir dos fatos) ----------

  private statusDe(p: PartidaSalva, c: CacheServidor | undefined): Status {
    const letras = p.palpites.map((x) => x.letras);
    if (c?.resposta) {
      if (letras.includes(jogavelDe(c.resposta))) return "ganhou";
      if (letras.length >= this.regras.maxTentativas) return "perdeu";
    }
    return "jogando";
  }

  /**
   * Resumo das partidas de um jogo. Sem `comAcervo`, fica de fora a partida de um dia anterior
   * começada depois do dia dela (jogada pelo acervo): ela não entra na estatística, na
   * sequência nem no ranking.
   */
  resumos(jogo: JogoId, comAcervo = false): PartidaResumo[] {
    const out: PartidaResumo[] = [];
    for (const [id, p] of Object.entries(this.repo.todas())) {
      const [j, data] = id.split(":");
      if (j !== jogo) continue;
      const primeiro = p.palpites[0];
      if (!comAcervo && primeiro && dataSP(new Date(primeiro.em)) > data) continue;
      const c = this.repo.cache(id);
      const status = this.statusDe(p, c);
      const alvo = c?.resposta ? jogavelDe(c.resposta) : null;
      const tentativas = status === "ganhou" && alvo ? p.palpites.findIndex((x) => x.letras === alvo) + 1 : p.palpites.length;
      out.push({ data, status, tentativas, origem: p.origem === "SERVIDOR" ? "servidor" : "aparelho" });
    }
    return out;
  }

  estatisticas(jogo: JogoId): Estatisticas {
    return calcularEstatisticas(this.resumos(jogo), dataSP(this.relogio()), this.regras.sequencia);
  }

  /** Ranking do mês (E22), só com conta. No protótipo só existe uma conta, a sua. */
  ranking(jogo: JogoId): { pontos: number; dias: number; mes: string } | null {
    if (!this.conta) return null;
    const mes = mesDe(dataSP(this.relogio()));
    return { ...pontosDoMes(this.resumos(jogo), mes), mes };
  }

  /** Resumo de hoje para a página inicial: não jogou, jogando, ganhou em n, perdeu. */
  resumoDeHoje(jogo: JogoId): { status: Status | "novo"; tentativas: number } {
    const hoje = dataSP(this.relogio());
    const r = this.resumos(jogo).find((x) => x.data === hoje);
    if (!r) return { status: "novo", tentativas: 0 };
    return { status: r.status, tentativas: r.tentativas };
  }

  diasDesde(data: string) {
    return diasEntre(data, dataSP(this.relogio()));
  }
}

/** Letras jogáveis da resposta exibida, pela mesma regra do servidor (núcleo compartilhado). */
function jogavelDe(resposta: string): string {
  return letrasJogaveis(segmentarResposta(resposta));
}

function cacheDe(h: DesafioPublico): CacheServidor {
  return { numero: h.numero, segmentos: h.segmentos, dicas: h.dicas, resposta: null, explicacao: null };
}

function estadoInicial(h: DesafioPublico, cache: CacheServidor): EstadoJogo {
  return {
    jogo: h.jogo,
    agendaId: h.agendaId,
    numero: h.numero,
    data: h.data,
    segmentos: h.segmentos,
    maxTentativas: h.maxTentativas,
    palpites: [],
    avaliacoes: [],
    verdesExibicao: [],
    dicas: cache.dicas.length ? cache.dicas : h.dicas,
    status: "jogando",
    resposta: null,
    explicacao: null,
    teclado: new Map(),
    proximoEm: h.proximoEm,
    deOntem: false,
    arquivo: false,
  };
}

function guardaPadrao() {
  return {
    ler(): string | null {
      try {
        return globalThis.localStorage?.getItem(CHAVE_SESSAO) ?? null;
      } catch {
        return null;
      }
    },
    gravar(v: string | null) {
      try {
        if (v) globalThis.localStorage?.setItem(CHAVE_SESSAO, v);
        else globalThis.localStorage?.removeItem(CHAVE_SESSAO);
      } catch {
        /* sem armazenamento: a conta simulada dura só esta visita */
      }
    },
  };
}

function cacheDeEstado(e: EstadoJogo): CacheServidor {
  return { numero: e.numero, segmentos: e.segmentos, dicas: e.dicas, resposta: e.resposta, explicacao: e.explicacao };
}
