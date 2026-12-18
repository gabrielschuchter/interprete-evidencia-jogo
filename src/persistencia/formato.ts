// Formato do que fica salvo no aparelho (arquitetura.md 0.2, seção 8.1). Só fatos: os palpites
// com hora. Cores, teclado, status, sequência e estatísticas são recalculados a cada carga.
// O que veio do servidor (dicas, resposta, explicação) fica em "cache" e pode ser apagado.
import type { ExplicacaoExibida, Segmento } from "../motor/tipos";

export const CHAVE = "interprete.jogos";
export const VERSAO_ATUAL = 2;

export interface PalpiteSalvo {
  letras: string;
  em: string; // ISO
}

export interface PartidaSalva {
  palpites: PalpiteSalvo[];
  /** Só existe no repositório da conta: SERVIDOR conta no ranking, APARELHO veio da importação. */
  origem?: "SERVIDOR" | "APARELHO";
  /** Versão do termo no ar no primeiro palpite (E27 0.3, frente 02 D-N1). */
  versaoDesafio?: number;
}

export interface CacheServidor {
  numero: number;
  /** Molde do dia, para retomar a partida de ontem depois da meia-noite sem pedir de novo. */
  segmentos: Segmento[];
  dicas: string[];
  resposta: string | null;
  explicacao: ExplicacaoExibida | null;
}

export interface Preferencias {
  altoContraste: boolean;
  viuComoJogar: boolean;
  /** Dia (AAAA-MM-DD) em que o convite para criar conta já apareceu (E23: uma vez por dia). */
  conviteEm?: string;
}

export interface EstadoLocal {
  versao: 2;
  /** Chave: agendaId, "pbe:2027-03-14". */
  partidas: Record<string, PartidaSalva>;
  cache: Record<string, CacheServidor>;
  preferencias: Preferencias;
  /** Id do membro para quem as partidas do aparelho já foram levadas (seção 8.2). */
  importadoPara: string | null;
}

export function estadoVazio(): EstadoLocal {
  return {
    versao: 2,
    partidas: {},
    cache: {},
    preferencias: { altoContraste: false, viuComoJogar: false },
    importadoPara: null,
  };
}

// Letras do palpite, "-" para a tentativa trocada por dica (TENTATIVA_PULADA) ou "!" para a
// desistência na última tentativa (TENTATIVA_DESISTENCIA).
const LETRAS = /^(?:[A-Z]{1,40}|-|!)$/;
const AGENDA = /^(pbe|nutricao|medicina|psicologia):\d{4}-\d{2}-\d{2}$/;

/**
 * Lê qualquer coisa que esteja na chave e devolve um estado válido da versão atual.
 * Uma função por versão leva o dado até a atual. Dado corrompido vira estado vazio, nunca
 * derruba o jogo (arquitetura 12, "Armazenamento").
 */
export function migrar(bruto: unknown): EstadoLocal {
  if (!bruto || typeof bruto !== "object") return estadoVazio();
  const o = bruto as Record<string, unknown>;
  if (o.versao === 1) return limpar(de1Para2(o));
  if (o.versao === 2) return limpar(o);
  return estadoVazio();
}

/**
 * Versão 1 (especificação 0.1): partidas[jogo][data] com palpites, avaliações e status.
 * Descarta o derivado e mantém palpites. A hora de cada palpite não existia: usa terminadaEm
 * ou o meio-dia do dia, que só serve para a sequência.
 */
function de1Para2(o: Record<string, unknown>): Record<string, unknown> {
  const partidas: Record<string, PartidaSalva> = {};
  const antigas = (o.partidas ?? {}) as Record<string, Record<string, Record<string, unknown>>>;
  for (const [jogo, porData] of Object.entries(antigas)) {
    for (const [data, p] of Object.entries(porData ?? {})) {
      const lista = Array.isArray(p?.palpites) ? (p.palpites as unknown[]) : [];
      const em = typeof p?.terminadaEm === "string" ? p.terminadaEm : `${data}T15:00:00Z`;
      partidas[`${jogo}:${data}`] = {
        palpites: lista.filter((x): x is string => typeof x === "string").map((letras) => ({ letras, em })),
      };
    }
  }
  const pref = (o.preferencias ?? {}) as Partial<Preferencias>;
  return {
    versao: 2,
    partidas,
    cache: {},
    preferencias: pref,
    importadoPara: typeof o.migradoPara === "string" ? o.migradoPara : null,
  };
}

function limpar(o: Record<string, unknown>): EstadoLocal {
  const e = estadoVazio();
  const partidas = (o.partidas ?? {}) as Record<string, unknown>;
  for (const [id, p] of Object.entries(partidas)) {
    if (!AGENDA.test(id) || !p || typeof p !== "object") continue;
    const lista = (p as { palpites?: unknown }).palpites;
    if (!Array.isArray(lista)) continue;
    const palpites = lista
      .filter((x): x is PalpiteSalvo => !!x && typeof x === "object" && LETRAS.test((x as PalpiteSalvo).letras))
      .slice(0, 6)
      .map((x) => ({ letras: x.letras, em: typeof x.em === "string" ? x.em : new Date(0).toISOString() }));
    const origem = (p as PartidaSalva).origem;
    const versao = (p as PartidaSalva).versaoDesafio;
    const nova: PartidaSalva = { palpites };
    if (origem === "SERVIDOR" || origem === "APARELHO") nova.origem = origem;
    if (Number.isInteger(versao) && (versao as number) > 0) nova.versaoDesafio = versao;
    e.partidas[id] = nova;
  }
  const cache = (o.cache ?? {}) as Record<string, CacheServidor>;
  for (const [id, c] of Object.entries(cache)) {
    if (AGENDA.test(id) && c && typeof c === "object" && Array.isArray(c.dicas) && Array.isArray(c.segmentos)) e.cache[id] = c;
  }
  const pref = (o.preferencias ?? {}) as Partial<Preferencias>;
  e.preferencias = { altoContraste: pref.altoContraste === true, viuComoJogar: pref.viuComoJogar === true };
  if (typeof pref.conviteEm === "string" && /^\d{4}-\d{2}-\d{2}$/.test(pref.conviteEm)) e.preferencias.conviteEm = pref.conviteEm;
  e.importadoPara = typeof o.importadoPara === "string" ? o.importadoPara : null;
  return e;
}
