// Repositório de partidas. A tela fala só com esta interface; trocar o aparelho pela conta
// (ou, na área de membros, pela API real) não muda nada na tela.
import type { Armazenamento } from "./armazenamento";
import type { CacheServidor, EstadoLocal, PartidaSalva, Preferencias } from "./formato";

export interface Repositorio {
  readonly tipo: "aparelho" | "conta";
  readonly persistente: boolean;
  partida(agendaId: string): PartidaSalva | undefined;
  todas(): Record<string, PartidaSalva>;
  /**
   * Acrescenta um palpite só se a partida ainda tem `esperado` palpites (comparar e acrescentar).
   * É o equivalente local da transação com a partida travada (arquitetura 5.2, versão 0.3): se
   * outra aba gravou no meio, devolve false e nada muda.
   */
  acrescentarPalpite(agendaId: string, letras: string, em: string, esperado: number, versaoDesafio?: number): boolean;
  cache(agendaId: string): CacheServidor | undefined;
  gravarCache(agendaId: string, c: CacheServidor): void;
  preferencias(): Preferencias;
  gravarPreferencias(p: Preferencias): void;
}

/** Sem conta: tudo no aparelho (E23). */
export class RepositorioAparelho implements Repositorio {
  readonly tipo: "aparelho" | "conta" = "aparelho";
  constructor(protected arm: Armazenamento) {}
  get persistente() {
    return this.arm.persistente;
  }
  protected ler(): EstadoLocal {
    return this.arm.ler();
  }
  protected mudar(f: (e: EstadoLocal) => void) {
    // Lê de novo do armazenamento a cada mudança: outra aba pode ter gravado.
    const e = this.arm.ler();
    f(e);
    this.arm.gravar(e);
  }
  partida(id: string) {
    return this.ler().partidas[id];
  }
  todas() {
    return this.ler().partidas;
  }
  acrescentarPalpite(id: string, letras: string, em: string, esperado: number, versaoDesafio?: number): boolean {
    return this.acrescentar(id, letras, em, esperado, versaoDesafio, undefined);
  }
  protected acrescentar(
    id: string,
    letras: string,
    em: string,
    esperado: number,
    versaoDesafio: number | undefined,
    origem: "SERVIDOR" | "APARELHO" | undefined,
  ): boolean {
    let ok = false;
    this.mudar((e) => {
      const p: PartidaSalva = e.partidas[id] ?? (origem ? { palpites: [], origem } : { palpites: [] });
      // Só acrescenta; nunca edita palpite anterior (arquitetura 5.4).
      if (p.palpites.length !== esperado || p.palpites.length >= 6) return;
      if (p.palpites.length === 0 && versaoDesafio) p.versaoDesafio = versaoDesafio;
      p.palpites.push({ letras, em });
      e.partidas[id] = p;
      ok = true;
    });
    return ok;
  }
  cache(id: string) {
    return this.ler().cache[id];
  }
  gravarCache(id: string, c: CacheServidor) {
    this.mudar((e) => {
      e.cache[id] = c;
    });
  }
  preferencias() {
    return this.ler().preferencias;
  }
  gravarPreferencias(p: Preferencias) {
    this.mudar((e) => {
      e.preferencias = p;
    });
  }
  importadoPara() {
    return this.ler().importadoPara;
  }
  marcarImportado(membroId: string) {
    this.mudar((e) => {
      e.importadoPara = membroId;
    });
  }
}

/**
 * Conta SIMULADA. No protótipo, a "nuvem" é uma segunda chave do localStorage, com o mesmo
 * formato e a origem de cada partida. Na área de membros, este papel é das rotas
 * /api/jogos/* com Prisma e Supabase (guia-de-implementacao.md). Nenhum dado sai do aparelho.
 */
export class RepositorioContaSimulada extends RepositorioAparelho {
  readonly tipo = "conta" as const;
  constructor(
    arm: Armazenamento,
    readonly membroId: string,
  ) {
    super(arm);
  }
  // Partida nova jogada com a conta: SERVIDOR (conta no ranking). Uma partida que veio do
  // aparelho continua APARELHO até o fim (arquitetura 8.2, "partida em andamento").
  acrescentarPalpite(id: string, letras: string, em: string, esperado: number, versaoDesafio?: number): boolean {
    return this.acrescentar(id, letras, em, esperado, versaoDesafio, "SERVIDOR");
  }
  /** Usado só pela importação: copia a partida do aparelho como está, com origem APARELHO. */
  copiarPartida(id: string, p: PartidaSalva) {
    this.mudar((e) => {
      e.partidas[id] = { ...p, palpites: p.palpites.slice(0, 6), origem: "APARELHO" };
    });
  }
}

export interface ResultadoImportacao {
  importadas: number;
  mantidasDaConta: number;
}

/**
 * Leva as partidas do aparelho para a conta (arquitetura 8.2). Se a conta já tem partida
 * no mesmo dia, fica a da conta. As importadas entram como APARELHO: contam para estatística
 * e sequência, nunca para o ranking. Uma segunda conta no mesmo aparelho não importa de novo.
 */
export function importarParaConta(aparelho: RepositorioAparelho, conta: RepositorioContaSimulada): ResultadoImportacao {
  const r: ResultadoImportacao = { importadas: 0, mantidasDaConta: 0 };
  if (aparelho.importadoPara()) return r;
  const daConta = conta.todas();
  const origem = aparelho.todas();
  for (const [id, p] of Object.entries(origem)) {
    if (p.palpites.length === 0) continue;
    if (daConta[id]) {
      r.mantidasDaConta++;
      continue;
    }
    conta.copiarPartida(id, p);
    const c = aparelho.cache(id);
    if (c) conta.gravarCache(id, c);
    r.importadas++;
  }
  aparelho.marcarImportado(conta.membroId);
  return r;
}
