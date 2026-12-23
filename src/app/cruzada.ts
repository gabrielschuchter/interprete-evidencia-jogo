// A partida da Cruzada no aparelho: letras escritas, palavras certas, cursor, ajudas e sequência.
// Funções puras sobre um estado simples; a tela (src/ui/TelaCruzada.tsx) só desenha e chama.
import { type CruzadaPublica, LADO, type RespostaCruzada } from "../motor/cruzada";
import { somarDias } from "../motor/dia";

export interface PartidaCruzada {
  letras: Record<number, string>;
  /** Índices das palavras que a pessoa já acertou (o servidor confirmou). */
  certas: number[];
  reveladas: number[];
  erradas: number[];
  segundos: number;
  conferidas: number;
  fim: boolean;
  /** Terminou no próprio dia: conta para a sequência. */
  noDia: boolean;
}

export interface Cursor {
  palavra: number;
  casa: number;
}

export const partidaNova = (q: CruzadaPublica): PartidaCruzada => ({
  letras: { ...q.dadas },
  certas: [],
  reveladas: [],
  erradas: [],
  segundos: 0,
  conferidas: 0,
  fim: false,
  noDia: false,
});

export const casasDoQuadro = (q: CruzadaPublica): number[] => [...new Set(q.palavras.flatMap((p) => p.casas))].sort((a, b) => a - b);
export const casaCerta = (q: CruzadaPublica, m: PartidaCruzada, i: number) => m.certas.some((k) => q.palavras[k].casas.includes(i));
/** Casa que não muda mais: já veio pronta, foi revelada ou é de uma palavra certa. */
export const casaPresa = (q: CruzadaPublica, m: PartidaCruzada, i: number) => i in q.dadas || m.reveladas.includes(i) || casaCerta(q, m, i);
export const comecou = (q: CruzadaPublica, m: PartidaCruzada) => Object.keys(m.letras).length > Object.keys(q.dadas).length;
export const ajudas = (m: PartidaCruzada) => m.conferidas + m.reveladas.length;

const primeiraVazia = (q: CruzadaPublica, m: PartidaCruzada, k: number) =>
  q.palavras[k].casas.find((i) => !m.letras[i]) ?? q.palavras[k].casas[0];

export const irParaPalavra = (q: CruzadaPublica, m: PartidaCruzada, k: number): Cursor => ({ palavra: k, casa: primeiraVazia(q, m, k) });

/** Toque numa casa: escolhe a palavra dela; na casa já escolhida, troca entre horizontal e vertical. */
export function tocarCasa(q: CruzadaPublica, c: Cursor, i: number): Cursor {
  const ks = q.palavras.flatMap((p, k) => (p.casas.includes(i) ? [k] : []));
  if (!ks.length) return c;
  if (i === c.casa && ks.length > 1) return { palavra: ks.find((k) => k !== c.palavra)!, casa: i };
  return { palavra: ks.includes(c.palavra) ? c.palavra : ks[0], casa: i };
}

/** Pista anterior ou seguinte. Com `soAbertas`, pula as palavras que já estão certas. */
export function outraPalavra(q: CruzadaPublica, m: PartidaCruzada, c: Cursor, passo: 1 | -1, soAbertas: boolean): Cursor {
  const t = q.palavras.length;
  for (let a = 1; a <= t; a++) {
    const k = (c.palavra + passo * a + t * a) % t;
    if (!soAbertas || !m.certas.includes(k)) return irParaPalavra(q, m, k);
  }
  return c;
}

/** Setas do teclado: na direção da palavra anda uma casa; na outra, primeiro vira a palavra. */
export function andar(q: CruzadaPublica, c: Cursor, dl: number, dc: number): Cursor {
  const d = dl ? "v" : "h";
  const achar = (i: number, dir: "h" | "v") => q.palavras.findIndex((p) => p.d === dir && p.casas.includes(i));
  if (q.palavras[c.palavra].d !== d) {
    const k = achar(c.casa, d);
    if (k >= 0) return { palavra: k, casa: c.casa };
  }
  let l = Math.floor(c.casa / LADO) + dl;
  let col = (c.casa % LADO) + dc;
  for (; l >= 0 && col >= 0 && l < LADO && col < LADO; l += dl, col += dc) {
    const i = l * LADO + col;
    const k = achar(i, d) >= 0 ? achar(i, d) : achar(i, d === "h" ? "v" : "h");
    if (k >= 0) return { palavra: k, casa: i };
  }
  return c;
}

/**
 * Escreve na casa do cursor e avança para a próxima vazia da palavra. Numa casa presa, a mesma
 * letra só avança; outra letra vai para a próxima casa vazia. Devolve null quando não há onde pôr.
 */
export function escreverLetra(q: CruzadaPublica, m: PartidaCruzada, c: Cursor, l: string): { partida: PartidaCruzada; cursor: Cursor; casa: number } | null {
  const casas = q.palavras[c.palavra].casas;
  let casa = c.casa;
  if (casaPresa(q, m, casa) && m.letras[casa] !== l) {
    const v = casas.slice(casas.indexOf(casa) + 1).find((i) => !m.letras[i]);
    if (v === undefined) return null;
    casa = v;
  }
  const partida = casaPresa(q, m, casa) ? m : { ...m, letras: { ...m.letras, [casa]: l }, erradas: m.erradas.filter((i) => i !== casa) };
  const resto = casas.slice(casas.indexOf(casa) + 1);
  const proxima = resto.find((i) => !partida.letras[i]) ?? resto.find((i) => !casaPresa(q, partida, i)) ?? casa;
  return { partida, cursor: { ...c, casa: proxima }, casa };
}

/** Apaga a casa do cursor; se ela está vazia ou presa, volta para a anterior que dá para apagar. */
export function apagarLetra(q: CruzadaPublica, m: PartidaCruzada, c: Cursor): { partida: PartidaCruzada; cursor: Cursor } | null {
  let casa = c.casa;
  if (!m.letras[casa] || casaPresa(q, m, casa)) {
    const casas = q.palavras[c.palavra].casas;
    const v = casas.slice(0, casas.indexOf(casa)).reverse().find((i) => !casaPresa(q, m, i));
    if (v === undefined) return null;
    casa = v;
  }
  const letras = { ...m.letras };
  delete letras[casa];
  return { partida: { ...m, letras, erradas: m.erradas.filter((i) => i !== casa) }, cursor: { ...c, casa } };
}

/** Palavras cheias que o servidor ainda não confirmou, como texto. Serve para saber quando perguntar. */
export const palavrasPorConferir = (q: CruzadaPublica, m: PartidaCruzada): string[] =>
  q.palavras.flatMap((p, k) => (!m.certas.includes(k) && p.casas.every((i) => m.letras[i]) ? [`${k}:${p.casas.map((i) => m.letras[i]).join("")}`] : []));

/**
 * Junta a resposta do servidor à partida. `enviadas` são as letras que ele avaliou: a pessoa pode
 * ter continuado escrevendo, então só vale o que não mudou desde então.
 */
export function aplicarResposta(
  q: CruzadaPublica,
  m: PartidaCruzada,
  enviadas: Record<number, string>,
  r: RespostaCruzada,
): { partida: PartidaCruzada; novas: number[] } {
  const igual = (i: number) => m.letras[i] === enviadas[i];
  const novas = r.certas.filter((k) => !m.certas.includes(k) && q.palavras[k].casas.every(igual));
  const certas = [...m.certas, ...novas].sort((a, b) => a - b);
  const p: PartidaCruzada = { ...m, certas, erradas: r.erradas ? r.erradas.filter(igual) : m.erradas };
  p.erradas = p.erradas.filter((i) => !casaCerta(q, p, i));
  return { partida: p, novas };
}

export function revelarLetra(m: PartidaCruzada, casa: number, letra: string): PartidaCruzada {
  return { ...m, letras: { ...m.letras, [casa]: letra }, reveladas: [...m.reveladas, casa], erradas: m.erradas.filter((i) => i !== casa) };
}

// ---------- Guardar no aparelho ----------

export interface GuardaCruzada {
  dias: Record<string, PartidaCruzada>;
  viuComoJogar?: boolean;
}

export const CHAVE_CRUZADA = "interprete.jogos.cruzada-1";

export class CadernoCruzada {
  private memoria: GuardaCruzada = { dias: {} };

  constructor(private readonly ls: Pick<Storage, "getItem" | "setItem"> | null = CadernoCruzada.descobrir()) {
    try {
      const g = JSON.parse(this.ls?.getItem(CHAVE_CRUZADA) ?? "null") as GuardaCruzada | null;
      if (g && typeof g.dias === "object" && g.dias) this.memoria = g;
    } catch {
      /* guardado ilegível: começa do zero */
    }
  }

  static descobrir(): Storage | null {
    try {
      return globalThis.localStorage ?? null;
    } catch {
      return null;
    }
  }

  private gravar() {
    try {
      this.ls?.setItem(CHAVE_CRUZADA, JSON.stringify(this.memoria));
    } catch {
      /* sem espaço ou bloqueado: vale só nesta visita */
    }
  }

  /** A partida guardada, se ainda combina com o quadro (as letras prontas batem e nada sobra fora dele). */
  ler(q: CruzadaPublica): PartidaCruzada {
    const m = this.memoria.dias[q.data];
    const casas = new Set(casasDoQuadro(q));
    const serve =
      m &&
      Object.entries(q.dadas).every(([i, l]) => m.letras?.[Number(i)] === l) &&
      Object.keys(m.letras).every((i) => casas.has(Number(i))) &&
      m.certas.every((k) => q.palavras[k]);
    return serve ? m : partidaNova(q);
  }

  guardar(data: string, m: PartidaCruzada) {
    this.memoria = { ...this.memoria, dias: { ...this.memoria.dias, [data]: m } };
    this.gravar();
  }

  resumo(data: string): PartidaCruzada | null {
    return this.memoria.dias[data] ?? null;
  }

  get viuComoJogar() {
    return this.memoria.viuComoJogar === true;
  }

  marcarComoJogar() {
    this.memoria = { ...this.memoria, viuComoJogar: true };
    this.gravar();
  }

  /** Dias seguidos terminados no próprio dia, até hoje (ou até ontem, se o de hoje ainda está aberto). */
  sequencia(hoje: string): number {
    const fez = (d: string) => this.memoria.dias[d]?.noDia === true;
    let d = fez(hoje) ? hoje : somarDias(hoje, -1);
    let n = 0;
    for (; fez(d); d = somarDias(d, -1)) n++;
    return n;
  }
}

export const tempoCurto = (s: number) => (s < 60 ? `${s}s` : `${Math.floor(s / 60)}min${String(s % 60).padStart(2, "0")}`);
export const textoAjudas = (m: PartidaCruzada) => (ajudas(m) === 0 ? "sem ajuda" : `${ajudas(m)} ${ajudas(m) === 1 ? "ajuda" : "ajudas"}`);
export const textoResultado = (numero: number, m: PartidaCruzada, link?: string | null) =>
  [`Cruzada nº ${numero}, ${tempoCurto(m.segundos)}, ${textoAjudas(m)}`, link].filter(Boolean).join("\n");
