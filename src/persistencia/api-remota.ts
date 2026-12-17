// ApiJogos falando com as rotas reais da área de membros (03-design/arquitetura.md, seção 5).
// DESLIGADA no protótipo: main.tsx usa ServidorLocal. Para ligar, troca-se uma linha (ver
// guia-de-implementacao.md). Este arquivo só traduz nomes; nenhuma regra de jogo mora aqui.
import type {
  ApiJogos, Cor, DesafioPublico, ExplicacaoExibida, JogoId, OpcoesPalpite, RespostaPalpite, Segmento,
} from "../motor/tipos";

/** Nomes do núcleo da frente 01, usados pelas rotas. A tela fala verde, amarelo, vermelho. */
const COR: Record<string, Cor> = { certa: "verde", deslocada: "amarelo", ausente: "vermelho" };

/** Motivos das rotas para os motivos do motor do protótipo. */
const MOTIVO: Record<string, RespostaPalpite["motivo"]> = {
  repetido: "palpite_repetido",
  tamanho_errado: "tamanho_errado",
  caractere_invalido: "caractere_invalido",
  palavra_desconhecida: "palavra_desconhecida",
  nao_parece_palavra: "nao_parece_palavra",
  partida_encerrada: "partida_encerrada",
  dia_encerrado: "dia_encerrado",
  desafio_inexistente: "desafio_inexistente",
};

export class ErroDaApi extends Error {
  constructor(readonly status: number, readonly corpo: string) {
    super(`API dos jogos respondeu ${status}`);
  }
}

type Fetch = (url: string, init?: RequestInit) => Promise<Response>;

export class ApiRemota implements ApiJogos {
  /**
   * @param base    prefixo das rotas, por exemplo "/api/jogos"
   * @param comConta true quando há sessão do Clerk: manda só o palpite novo (5.2) e o servidor
   *                 ignora a lista. A sessão vai no cookie; nenhum token passa por aqui.
   */
  constructor(
    private readonly base: string,
    private readonly comConta: () => boolean,
    private readonly f: Fetch = (u, i) => fetch(u, i),
  ) {}

  async hoje(jogo: JogoId): Promise<DesafioPublico> {
    const r = await this.pedir(`${this.base}/${jogo}/hoje`, { method: "GET" });
    return {
      agendaId: r.agendaId,
      jogo: r.jogo,
      numero: r.numero,
      data: r.data,
      segmentos: (r.molde as unknown[]).map(segmento),
      dicas: (r.dicas as { texto: string }[]).map((d) => d.texto),
      maxTentativas: r.maxTentativas,
      versaoRegras: r.versaoRegras,
      versaoDesafio: r.versaoDesafio ?? 1,
      proximoEm: r.proximoEm,
    };
  }

  async palpite(jogo: JogoId, agendaId: string, palpites: string[], opcoes: OpcoesPalpite = {}): Promise<RespostaPalpite> {
    const corpo = this.comConta()
      ? opcoes.reavaliar
        ? { agendaId, reavaliar: true }
        : { agendaId, palpite: palpites[palpites.length - 1] }
      : { agendaId, palpites, ...(opcoes.reavaliar ? { reavaliar: true } : {}) };
    const r = await this.pedir(`${this.base}/${jogo}/palpites`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(corpo),
    });
    const avaliacoes: Cor[][] = (r.avaliacoes as string[][]).map((linha) => linha.map((c) => cor(c)));
    return {
      valido: r.aceito === true,
      motivo: r.aceito ? undefined : MOTIVO[r.motivo] ?? "desafio_inexistente",
      avaliacoes,
      // Campo que o protótipo acrescenta ao contrato 5.2 (letra com acento nas casas verdes).
      // Se a rota não mandar, a tela mostra a letra digitada.
      verdesExibicao: r.verdesExibicao ?? avaliacoes.map((l) => l.map(() => null)),
      dicas: (r.dicas as { texto: string }[]).map((d) => d.texto),
      letraRevelada: null,
      versaoDesafio: r.versaoDesafio,
      status: r.status,
      resposta: r.resposta ?? null,
      explicacao: r.explicacao ? (r.explicacao as ExplicacaoExibida) : null,
    };
  }

  private async pedir(url: string, init: RequestInit) {
    const res = await this.f(url, { ...init, credentials: "same-origin" });
    const texto = await res.text();
    if (!res.ok) throw new ErroDaApi(res.status, texto.slice(0, 300));
    return JSON.parse(texto);
  }
}

function cor(c: string): Cor {
  const v = COR[c];
  if (!v) throw new Error(`cor desconhecida da API: ${c}`);
  return v;
}

/** Molde da rota (5.1) para segmento da grade. "palavra" = letras; "fixo" = hífen ou palavra de ligação. */
function segmento(m: unknown): Segmento {
  const s = m as { tipo: string; tamanho?: number; texto?: string };
  if (s.tipo === "palavra" && typeof s.tamanho === "number") return { tipo: "letras", tamanho: s.tamanho };
  if (s.tipo === "fixo" && typeof s.texto === "string") return { tipo: "fixo", texto: s.texto };
  throw new Error(`molde desconhecido da API: ${JSON.stringify(m)}`);
}
