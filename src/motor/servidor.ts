// O "servidor" do jogo: guarda a resposta, avalia palpites e libera dicas.
// Na área de membros, este arquivo vira o corpo das rotas GET /api/jogos/{jogo}/hoje e
// POST /api/jogos/{jogo}/palpite (arquitetura.md, seções 3 e 4). No protótipo, roda no navegador,
// o que significa que a resposta está no código da página: aceitável aqui porque o protótipo não
// tem ranking de verdade. A interface (ui/) nunca lê o banco direto; só fala com ApiJogos.

import { parecePalavra } from "./filtro";
import { DIAS_PUBLICADOS, montarAgenda } from "./agenda";
import { avaliar, letraEliminadaEm, letrasEliminadas } from "./avaliar";
import { REGRAS_PADRAO, type Regras } from "./config";
import { dataSP, diasEntre, proximaVirada, somarDias } from "./dia";
import {
  letrasExibicao,
  letrasJogaveis,
  respostaExibida,
  segmentarResposta,
  segmentosPublicos,
} from "./termo";
import { TENTATIVA_DESISTENCIA, TENTATIVA_PULADA, semLetras } from "./tipos";
import type {
  OpcoesPalpite,
  ApiJogos,
  Banco,
  Cor,
  Desafio,
  DesafioPublico,
  ExplicacaoExibida,
  JogoId,
  LetraRevelada,
  ReferenciaExibida,
  RespostaPalpite,
  SegmentoResposta,
} from "./tipos";

export const MAX_TENTATIVAS = REGRAS_PADRAO.maxTentativas;
export const VERSAO_REGRAS = 1;
/** Até quantos minutos depois da meia-noite a partida de ontem ainda aceita palpite (E15 0.3). */
export const TOLERANCIA_MEIA_NOITE_MIN = 30;

/** Decide se uma palavra digitada existe (E7, decisão D5). Sem validador aceita tudo; o jogo publicado usa o dicionário (src/servidor/jogo.ts). */
export type ValidadorPalavras = (palavraNormalizada: string) => boolean;
export const aceitaTudo: ValidadorPalavras = () => true;

export interface OpcoesServidor {
  banco: Banco;
  /** Primeiro dia do jogo (número 1). */
  lancamento: string;
  /**
   * Dia em que sai o primeiro desafio da agenda (o dia 1 de DIAS_PUBLICADOS). Padrão: o
   * lançamento. Quando vem depois do lançamento, os dias entre os dois pegam desafios do fim
   * da agenda: é um acervo de dias anteriores montado só para o protótipo.
   */
  estreia?: string;
  relogio?: () => Date;
  validador?: ValidadorPalavras;
  regras?: Regras;
}

/** Dias da agenda do jogo (E4 e E17), na ordem em que saem. Ver agenda.ts. */
function filaDoJogo(banco: Banco, jogo: JogoId): Desafio[] {
  return montarAgenda(banco.desafios.filter((d) => d.jogo === jogo), DIAS_PUBLICADOS[jogo]).dias;
}

/** Número do dia (1 no lançamento). Datas anteriores ao lançamento contam como dia 1. */
export function numeroDoDia(lancamento: string, data: string): number {
  return Math.max(0, diasEntre(lancamento, data)) + 1;
}

/**
 * Desafio de um jogo numa data. No protótipo, a agenda se repete quando acaba.
 * Na área de membros, isto vira a tabela Agenda, montada por script (arquitetura 10),
 * sem repetição de termo.
 */
export function desafioDoDia(banco: Banco, jogo: JogoId, lancamento: string, data: string, estreia = lancamento): Desafio {
  const fila = filaDoJogo(banco, jogo);
  if (fila.length === 0) throw new Error(`sem desafios para ${jogo}`);
  const desde = diasEntre(lancamento, data) < 0 ? lancamento : data;
  const k = diasEntre(estreia, desde);
  // Antes da estreia (acervo do protótipo): conta do fim da agenda para trás.
  return fila[((k % fila.length) + fila.length) % fila.length];
}

/** Identificador do dia na agenda, no formato da arquitetura 0.2: "pbe:2027-03-14". */
export function idDoDesafio(jogo: JogoId, data: string): string {
  return `${jogo}:${data}`;
}

function lerIdDoDesafio(id: string): { jogo: JogoId; data: string } | null {
  const m = /^(pbe|nutricao|medicina|psicologia):(\d{4}-\d{2}-\d{2})$/.exec(id);
  return m ? { jogo: m[1] as JogoId, data: m[2] } : null;
}

/** Posição a revelar antes da última tentativa (E11, D5 da escada): a mais informativa ainda não descoberta. */
export function escolherLetraRevelada(resposta: string, palpites: string[], avaliacoes: Cor[][]): LetraRevelada | null {
  const verdeEm = new Set<number>();
  const conhecidas = new Set<string>();
  palpites.forEach((p, i) => {
    avaliacoes[i]?.forEach((c, j) => {
      if (c === "verde") verdeEm.add(j);
      if (c !== "vermelho") conhecidas.add(p[j]);
    });
  });
  const abertas = [...resposta].map((_, i) => i).filter((i) => !verdeEm.has(i));
  if (abertas.length === 0) return null;
  // Primeiro uma letra que a pessoa ainda não descobriu; senão, a primeira casa sem verde.
  const pos = abertas.find((i) => !conhecidas.has(resposta[i])) ?? abertas[0];
  return { posicao: pos, letra: resposta[pos] };
}

/** Troca [ref:id] por [n] na ordem da primeira citação e monta a lista de referências. */
export function montarExplicacao(desafio: Desafio, banco: Banco): ExplicacaoExibida {
  const ordem: string[] = [];
  const numero = (id: string) => {
    let i = ordem.indexOf(id);
    if (i < 0) {
      ordem.push(id);
      i = ordem.length - 1;
    }
    return i + 1;
  };
  const paragrafos = desafio.explicacao.texto.map((p) => {
    const refs: number[] = [];
    const texto = p.replace(/\s*\[ref:([a-z0-9-]+)\]/g, (_m, id: string) => {
      const n = numero(id);
      if (!refs.includes(n)) refs.push(n);
      return ` [${n}]`;
    });
    return { texto, refs };
  });
  // Referência listada no desafio e não marcada no texto ainda aparece, no fim.
  desafio.referencias.forEach((id) => numero(id));
  const referencias: ReferenciaExibida[] = ordem.map((id, i) => {
    const r = banco.referencias[id];
    if (!r) throw new Error(`referência ${id} citada em ${desafio.id} e ausente do banco`);
    return { id, numero: i + 1, citacao: r.citacao, url: r.url, doi: r.doi, pmid: r.pmid };
  });
  return {
    resumo: desafio.explicacao.resumo,
    paragrafos,
    naPratica: desafio.explicacao.na_pratica,
    referencias,
  };
}

export class ServidorLocal implements ApiJogos {
  private banco: Banco;
  private lancamento: string;
  private estreia: string;
  private relogio: () => Date;
  private validador: ValidadorPalavras;
  private regras: Regras;

  constructor(o: OpcoesServidor) {
    this.banco = o.banco;
    this.lancamento = o.lancamento;
    this.estreia = o.estreia ?? o.lancamento;
    this.relogio = o.relogio ?? (() => new Date());
    this.regras = o.regras ?? REGRAS_PADRAO;
    // Sem dicionário (Q3 da frente 01), qualquer validador passado é ignorado.
    this.validador = this.regras.exigirDicionario ? (o.validador ?? aceitaTudo) : aceitaTudo;
  }

  hojeSync(jogo: JogoId): DesafioPublico {
    return this.publico(jogo, dataSP(this.relogio()));
  }

  /** Dias que já passaram, do mais recente (ontem) ao lançamento. */
  diasAnterioresSync(jogo: JogoId): { data: string; numero: number }[] {
    const hoje = dataSP(this.relogio());
    const out: { data: string; numero: number }[] = [];
    for (let d = somarDias(hoje, -1); diasEntre(this.lancamento, d) >= 0; d = somarDias(d, -1)) {
      out.push({ data: d, numero: numeroDoDia(this.lancamento, d) });
    }
    void jogo;
    return out;
  }

  async diasAnteriores(jogo: JogoId) {
    return this.diasAnterioresSync(jogo);
  }

  /** Desafio de um dia que já passou, para jogar fora de hora (acervo). */
  async dia(jogo: JogoId, data: string): Promise<DesafioPublico> {
    const hoje = dataSP(this.relogio());
    if (!/^\d{4}-\d{2}-\d{2}$/.test(data) || data > hoje || diasEntre(this.lancamento, data) < 0) {
      throw new Error("desafio_inexistente");
    }
    return this.publico(jogo, data);
  }

  private publico(jogo: JogoId, data: string): DesafioPublico {
    const agora = this.relogio();
    const d = desafioDoDia(this.banco, jogo, this.lancamento, data, this.estreia);
    const segs = segmentarResposta(d.termo.exibicao);
    return {
      agendaId: idDoDesafio(jogo, data),
      jogo,
      numero: numeroDoDia(this.lancamento, data),
      data,
      segmentos: segmentosPublicos(segs),
      dicas: [d.dicas[0].texto],
      maxTentativas: this.regras.maxTentativas,
      versaoRegras: VERSAO_REGRAS,
      versaoDesafio: d.versao,
      proximoEm: proximaVirada(agora).toISOString(),
    };
  }

  async hoje(jogo: JogoId): Promise<DesafioPublico> {
    return this.hojeSync(jogo);
  }

  palpiteSync(jogo: JogoId, agendaId: string, palpites: string[], opcoes: OpcoesPalpite = {}): RespostaPalpite {
    const vazio: RespostaPalpite = {
      valido: false,
      avaliacoes: [],
      verdesExibicao: [],
      dicas: [],
      letraRevelada: null,
      status: "jogando",
      resposta: null,
      explicacao: null,
    };
    const id = lerIdDoDesafio(agendaId);
    const agora = this.relogio();
    const hoje = dataSP(agora);
    // Data futura não existe ainda: o relógio do servidor manda (E15).
    if (!id || id.jogo !== jogo || id.data > hoje) {
      return { ...vazio, motivo: "desafio_inexistente" };
    }
    // Regra da meia-noite (E15, D7b, versão 0.3): a partida de ontem só continua se já tinha
    // começado ontem e se ainda não passou de 00:30 de hoje (TOLERANCIA_MEIA_NOITE_MIN).
    // Sem conta o servidor não guarda estado: "já começada" quer dizer que a lista traz pelo
    // menos um palpite anterior ao novo. Numa releitura (reavaliar), basta um palpite.
    if (id.data < hoje && opcoes.arquivo) {
      if (diasEntre(this.lancamento, id.data) < 0) return { ...vazio, motivo: "desafio_inexistente" };
    } else if (id.data < hoje) {
      const ontem = somarDias(hoje, -1);
      const dentroDaFolga = dataSP(new Date(agora.getTime() - TOLERANCIA_MEIA_NOITE_MIN * 60_000)) === ontem;
      const minimo = opcoes.reavaliar ? 1 : 2;
      if (id.data !== ontem || !dentroDaFolga || palpites.length < minimo) {
        return { ...vazio, motivo: "dia_encerrado" };
      }
    }
    const desafio = desafioDoDia(this.banco, jogo, this.lancamento, id.data, this.estreia);
    const segs: SegmentoResposta[] = segmentarResposta(desafio.termo.exibicao);
    const resposta = letrasJogaveis(segs);
    const exib = letrasExibicao(segs);

    // Valida cada palpite. Só o último pode ser recusado sem custo; um anterior inválido
    // indica estado adulterado e invalida o pedido todo.
    let motivo: RespostaPalpite["motivo"];
    const validos: string[] = [];
    for (let i = 0; i < palpites.length; i++) {
      const p = palpites[i];
      let erro: RespostaPalpite["motivo"];
      if (p === TENTATIVA_PULADA) {
        // Trocar a tentativa por uma dica só vale enquanto há dica por vir e não é a última
        // tentativa (pular a última seria desistir).
        if (validos.length >= this.regras.maxTentativas - 1) erro = "sem_dica";
        if (!erro) {
          validos.push(p);
          continue;
        }
      } else if (p === TENTATIVA_DESISTENCIA) {
        // Desistir só depois da última dica, na última tentativa, e só como fim da lista.
        if (validos.length !== this.regras.maxTentativas - 1 || i !== palpites.length - 1) erro = "sem_desistencia";
        if (!erro) {
          validos.push(p);
          continue;
        }
      } else if (!/^[A-Z]*$/.test(p)) erro = "caractere_invalido";
      else if (p.length !== resposta.length) erro = "tamanho_errado";
      else if (!parecePalavra(p, tamanhosDasPalavras(segs))) erro = "nao_parece_palavra";
      // Dicionário só no palpite novo: partidas abertas antes dele continuam abrindo.
      else if (i === palpites.length - 1 && !opcoes.reavaliar && p !== resposta && !this.palavrasExistem(p, segs))
        erro = "palavra_desconhecida";
      else if (this.regras.recusarPalpiteRepetido && validos.includes(p)) erro = "palpite_repetido";
      // Letra que já ficou fora do termo não volta. Vale para o palpite novo; os anteriores já
      // foram aceitos (partidas de antes da regra continuam abrindo).
      else if (
        i === palpites.length - 1 &&
        !opcoes.reavaliar &&
        validos.length < this.regras.maxTentativas &&
        !validos.includes(resposta) &&
        letraEliminadaEm(p, this.eliminadasAte(resposta, validos))
      )
        erro = "letra_eliminada";
      if (erro) {
        if (i < palpites.length - 1) return { ...vazio, motivo: erro };
        motivo = erro;
        break;
      }
      validos.push(p);
    }
    const venceuEm = validos.findIndex((p) => p === resposta);
    if (venceuEm >= 0 && venceuEm < validos.length - 1) return { ...vazio, motivo: "partida_encerrada" };
    const MAX = this.regras.maxTentativas;
    if (validos.length > MAX) return { ...vazio, motivo: "partida_encerrada" };

    const avaliacoes = validos.map((p) =>
      semLetras(p) ? Array.from({ length: resposta.length }, () => "vermelho" as Cor) : avaliar(resposta, p),
    );
    const verdesExibicao = avaliacoes.map((av) => av.map((c, j) => (c === "verde" ? exib[j] : null)));
    const status = venceuEm >= 0 ? "ganhou" : validos.length >= MAX ? "perdeu" : "jogando";
    const fim = status !== "jogando";
    const nDicas = fim ? desafio.dicas.length : Math.min(desafio.dicas.length, 1 + validos.length);
    const dicas = desafio.dicas
      .slice()
      .sort((a, b) => a.ordem - b.ordem)
      .slice(0, nDicas)
      .map((d) => d.texto);
    // A letra aparece junto com a última dica, antes da última tentativa (E11).
    const letraRevelada =
      this.regras.revelarLetraAntesDaUltima && validos.length >= MAX - 1
        ? escolherLetraRevelada(resposta, validos.slice(0, MAX - 1), avaliacoes.slice(0, MAX - 1))
        : null;
    return {
      valido: !motivo,
      motivo,
      avaliacoes,
      verdesExibicao,
      dicas,
      letraRevelada,
      status,
      versaoDesafio: desafio.versao,
      resposta: fim ? respostaExibida(desafio.termo.exibicao) : null,
      explicacao: fim ? montarExplicacao(desafio, this.banco) : null,
    };
  }

  async palpite(jogo: JogoId, agendaId: string, palpites: string[], opcoes?: OpcoesPalpite): Promise<RespostaPalpite> {
    return this.palpiteSync(jogo, agendaId, palpites, opcoes);
  }

  private eliminadasAte(resposta: string, anteriores: string[]): Set<string> {
    return letrasEliminadas(anteriores, anteriores.map((p) => (semLetras(p) ? [] : avaliar(resposta, p))));
  }

  private palavrasExistem(palpite: string, segs: SegmentoResposta[]): boolean {
    let i = 0;
    for (const s of segs) {
      if (s.tipo !== "letras") continue;
      const pedaco = palpite.slice(i, i + s.normalizado.length);
      i += s.normalizado.length;
      if (!this.validador(pedaco)) return false;
    }
    return true;
  }
}

/** Datas para teste: n dias depois do lançamento. */
export function dataDoNumero(lancamento: string, numero: number): string {
  return somarDias(lancamento, numero - 1);
}

function tamanhosDasPalavras(segs: SegmentoResposta[]): number[] {
  return segs.flatMap((s) => (s.tipo === "letras" ? [s.normalizado.length] : []));
}
