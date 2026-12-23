// Cliente do serviço do jogo (src/servidor/http.ts). A página não tem o banco: pergunta tudo ao
// servidor. Cada resposta traz a hora do servidor, e o relógio da página passa a ser essa hora
// mais o tempo corrido desde então. Assim o dia do jogo segue São Paulo pelo servidor, seja qual
// for o fuso ou a hora do aparelho.

import { parametrosDoPedido, type PedidoApi, type RespostaApi } from "../servidor/http";
import type { ApiCruzada, CruzadaPublica, PedidoCruzada, RespostaCruzada } from "../motor/cruzada";
import type { ApiJogos, DesafioPublico, JogoId, OpcoesPalpite, RespostaPalpite } from "../motor/tipos";

export type Buscar = (url: string, init: RequestInit) => Promise<Response>;

export class ErroDoServidor extends Error {
  constructor(readonly codigo: string, readonly status: number) {
    super(codigo);
  }
}

/** Endereço do serviço: a área de membros serve o jogo em /jogos/partida; a versão aberta, na raiz. */
export function enderecoDaApi(caminho: string): string {
  return caminho.startsWith("/jogos/partida") ? "/jogos/partida/api" : "/api/jogo";
}

export class ApiHttp implements ApiJogos, ApiCruzada {
  /** Hora do servidor menos hora do aparelho, em ms. */
  private desvio = 0;

  constructor(
    private readonly base: string,
    private readonly buscar: Buscar = (u, i) => fetch(u, i),
    private readonly agoraDoAparelho: () => number = () => Date.now(),
  ) {}

  /** Hora do servidor, estimada pelo relógio do aparelho mais o desvio medido. */
  readonly agora = (): Date => new Date(this.agoraDoAparelho() + this.desvio);

  private async pedir<T>(pedido: PedidoApi): Promise<T> {
    const t0 = this.agoraDoAparelho();
    let r: Response;
    try {
      r = await this.buscar(`${this.base}?${parametrosDoPedido(pedido)}`, {
        method: "GET",
        cache: "no-store",
        credentials: "same-origin",
      });
    } catch {
      throw new ErroDoServidor("sem_conexao", 0);
    }
    const t1 = this.agoraDoAparelho();
    let dados: RespostaApi<T>;
    try {
      dados = (await r.json()) as RespostaApi<T>;
    } catch {
      throw new ErroDoServidor("resposta_invalida", r.status);
    }
    const servidor = typeof dados?.agora === "string" ? Date.parse(dados.agora) : NaN;
    if (Number.isFinite(servidor)) this.desvio = servidor - (t0 + t1) / 2;
    if (!r.ok || dados.erro) throw new ErroDoServidor(dados.erro ?? `http_${r.status}`, r.status);
    return dados.resultado as T;
  }

  /** Acerta o relógio antes de abrir a tela. */
  async sincronizar(): Promise<void> {
    await this.pedir<null>({ acao: "hora" });
  }

  hoje(jogo: JogoId): Promise<DesafioPublico> {
    return this.pedir({ acao: "hoje", jogo });
  }

  palpite(jogo: JogoId, agendaId: string, palpites: string[], opcoes?: OpcoesPalpite): Promise<RespostaPalpite> {
    return this.pedir({ acao: "palpite", jogo, agendaId, palpites, opcoes });
  }

  diasAnteriores(jogo: JogoId): Promise<{ data: string; numero: number }[]> {
    return this.pedir({ acao: "dias", jogo });
  }

  dia(jogo: JogoId, data: string): Promise<DesafioPublico> {
    return this.pedir({ acao: "dia", jogo, data });
  }

  cruzadaHoje(): Promise<CruzadaPublica> {
    return this.pedir({ acao: "cruzada-hoje" });
  }

  cruzadaDia(data: string): Promise<CruzadaPublica> {
    return this.pedir({ acao: "cruzada-dia", data });
  }

  cruzadaDias(): Promise<{ data: string; numero: number }[]> {
    return this.pedir({ acao: "cruzada-dias" });
  }

  cruzadaVer(data: string, letras: string, pedido: PedidoCruzada = {}): Promise<RespostaCruzada> {
    return this.pedir({ acao: "cruzada-ver", data, letras, pedido });
  }
}
