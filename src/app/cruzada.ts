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
  /**
   * Casas já preenchidas que o cursor acabou de saltar. Quem digita a palavra inteira repete essas
   * letras, e a repetição não pode cair na casa seguinte.
   */
  saltadas?: number[];
  /** Letras repetidas até agora, para desfazer se a pessoa não estava repetindo. */
  repetidas?: string;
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

const vazias = (q: CruzadaPublica, m: PartidaCruzada, k: number) => q.palavras[k].casas.filter((i) => !m.letras[i]).length;

export function irParaPalavra(q: CruzadaPublica, m: PartidaCruzada, k: number): Cursor {
  const casas = q.palavras[k].casas;
  const x = casas.findIndex((i) => !m.letras[i]);
  return x < 0 ? { palavra: k, casa: casas[0] } : { palavra: k, casa: casas[x], saltadas: casas.slice(0, x) };
}

/**
 * A palavra aberta mais fácil de tentar agora: a que tem a menor parte por preencher e, no empate, a
 * mais curta. Depois de um acerto (`depoisDe`), as que cruzam com ele vêm antes.
 */
export function palavraSugerida(q: CruzadaPublica, m: PartidaCruzada, depoisDe?: number): number {
  const abertas = q.palavras.map((_, k) => k).filter((k) => !m.certas.includes(k));
  if (!abertas.length) return 0;
  const cruzam = depoisDe === undefined ? [] : abertas.filter((k) => q.palavras[k].casas.some((i) => q.palavras[depoisDe].casas.includes(i)));
  // Palavra cheia e ainda aberta tem letra errada: só vira sugestão quando não resta outra.
  const porPreencher = (ks: number[]) => ks.filter((k) => vazias(q, m, k) > 0);
  const de = [porPreencher(cruzam), porPreencher(abertas), abertas].find((ks) => ks.length)!;
  const falta = (k: number) => vazias(q, m, k) / q.palavras[k].casas.length;
  return de.reduce((a, b) => (falta(b) - falta(a) || q.palavras[b].casas.length - q.palavras[a].casas.length) < 0 ? b : a);
}

/**
 * Toque numa casa: escolhe a palavra dela; na casa já escolhida, troca entre horizontal e vertical.
 * Onde duas palavras se cruzam, vence a que ainda está aberta e, entre duas abertas, a que começa ali.
 */
export function tocarCasa(q: CruzadaPublica, m: PartidaCruzada, c: Cursor, i: number): Cursor {
  const ks = q.palavras.flatMap((p, k) => (p.casas.includes(i) ? [k] : []));
  if (!ks.length) return c;
  if (i === c.casa && ks.length > 1) return { palavra: ks.find((k) => k !== c.palavra)!, casa: i };
  if (ks.includes(c.palavra)) return { palavra: c.palavra, casa: i };
  const abertas = ks.filter((k) => !m.certas.includes(k));
  const entre = abertas.length ? abertas : ks;
  return { palavra: entre.find((k) => q.palavras[k].casas[0] === i) ?? entre[0], casa: i };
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
 * letra só avança; outra letra vai para a próxima casa vazia. Letra que repete uma casa saltada não
 * escreve nada. Devolve null quando não há onde pôr.
 */
export function escreverLetra(q: CruzadaPublica, m: PartidaCruzada, c: Cursor, l: string): { partida: PartidaCruzada; cursor: Cursor; casa: number } | null {
  const casas = q.palavras[c.palavra].casas;
  const [salto, ...outras] = c.saltadas ?? [];
  if (salto !== undefined && m.letras[salto] === l)
    return { partida: m, cursor: { ...c, saltadas: outras, repetidas: (c.repetidas ?? "") + l }, casa: salto };
  if (salto !== undefined && c.repetidas) {
    // Começou igual às saltadas e mudou no meio: eram letras novas. Escreve todas.
    let r = { partida: m, cursor: { palavra: c.palavra, casa: c.casa } as Cursor };
    for (const x of c.repetidas) r = escreverLetra(q, r.partida, { palavra: c.palavra, casa: r.cursor.casa }, x) ?? r;
    return escreverLetra(q, r.partida, { palavra: c.palavra, casa: r.cursor.casa }, l) ?? { ...r, casa: r.cursor.casa };
  }
  let casa = c.casa;
  if (casaPresa(q, m, casa) && m.letras[casa] !== l) {
    const v = casas.slice(casas.indexOf(casa) + 1).find((i) => !m.letras[i]);
    if (v === undefined) return null;
    casa = v;
  }
  const partida = casaPresa(q, m, casa) ? m : { ...m, letras: { ...m.letras, [casa]: l }, erradas: m.erradas.filter((i) => i !== casa) };
  const resto = casas.slice(casas.indexOf(casa) + 1);
  const proxima = resto.find((i) => !partida.letras[i]) ?? resto.find((i) => !casaPresa(q, partida, i));
  const saltadas = proxima === undefined ? resto : resto.slice(0, resto.indexOf(proxima));
  return { partida, cursor: { palavra: c.palavra, casa: proxima ?? casa, saltadas }, casa };
}

/** Apaga a casa do cursor; se ela está vazia ou presa, volta para a anterior que dá para apagar. */
export function apagarLetra(q: CruzadaPublica, m: PartidaCruzada, c: Cursor): { partida: PartidaCruzada; cursor: Cursor } | null {
  if (c.repetidas) return { partida: m, cursor: { palavra: c.palavra, casa: c.casa } };
  let casa = c.casa;
  if (!m.letras[casa] || casaPresa(q, m, casa)) {
    const casas = q.palavras[c.palavra].casas;
    const v = casas.slice(0, casas.indexOf(casa)).reverse().find((i) => !casaPresa(q, m, i));
    if (v === undefined) return null;
    casa = v;
  }
  const letras = { ...m.letras };
  delete letras[casa];
  return { partida: { ...m, letras, erradas: m.erradas.filter((i) => i !== casa) }, cursor: { palavra: c.palavra, casa } };
}

/** Uma palavra e as letras que estão nela, como texto. */
export const palavraEmTexto = (q: CruzadaPublica, m: PartidaCruzada, k: number) => `${k}:${q.palavras[k].casas.map((i) => m.letras[i] ?? ".").join("")}`;

/** Palavras cheias que o servidor ainda não confirmou, como texto. Serve para saber quando perguntar. */
export const palavrasPorConferir = (q: CruzadaPublica, m: PartidaCruzada): string[] =>
  q.palavras.flatMap((p, k) => (!m.certas.includes(k) && p.casas.every((i) => m.letras[i]) ? [palavraEmTexto(q, m, k)] : []));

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

// ---------- Guia da primeira partida ----------

/** Escrever a primeira palavra, ver que ela ajuda a que cruza, e andar pelo quadro. */
export type PassoGuia = "escrever" | "cruzar" | "andar";

export const TEXTO_GUIA: Record<PassoGuia | "continuar", string> = {
  escrever: "Escreva a resposta da pista. As letras que já estão no quadro são certas.",
  continuar: "Continue até a última casa. Não precisa de acento nem de cedilha.",
  cruzar: "As letras da palavra certa já ajudam nesta, que cruza com ela.",
  andar: "Toque numa casa para mudar de palavra. Toque nela de novo para trocar a direção.",
};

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
