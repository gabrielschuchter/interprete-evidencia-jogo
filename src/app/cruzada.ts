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
  /** Palavras do quadro. Serve para mostrar o avanço fora dele, na tela inicial. */
  total?: number;
  /** Palavras certas em seguida, sem pedir ajuda e sem fechar palavra errada no meio. */
  embalo?: number;
  /** Palavras que este quadro pôs no caderno e que ainda não estavam lá. */
  ganho?: number;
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
  total: q.palavras.length,
  embalo: 0,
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

const vazias = (q: CruzadaPublica, m: PartidaCruzada, k: number) => q.palavras[k].casas.filter((i) => !m.letras[i]).length;

/**
 * A palavra aberta mais perto de fechar: a que tem maior parte das letras no quadro. É a ordem do
 * botão Próxima. `pular` são as que a pessoa já deixou para depois; quando só restam elas, a volta recomeça.
 */
export function melhorProxima(q: CruzadaPublica, m: PartidaCruzada, atual: number, pular: ReadonlySet<number> = new Set()): number | null {
  const abertas = q.palavras.map((_, k) => k).filter((k) => k !== atual && !m.certas.includes(k) && vazias(q, m, k) > 0);
  const novas = abertas.filter((k) => !pular.has(k));
  const grupo = novas.length ? novas : abertas;
  if (!grupo.length) return null;
  const parte = (k: number) => 1 - vazias(q, m, k) / q.palavras[k].casas.length;
  return grupo.reduce((a, b) => (parte(b) > parte(a) ? b : a));
}

/** Quanto da palavra em curso já está escrito, de 0 a 1. A barra do alto anda com isso a cada letra. */
export function parteDaPalavra(q: CruzadaPublica, m: PartidaCruzada, k: number): number {
  if (m.certas.includes(k)) return 0;
  const casas = q.palavras[k].casas;
  return casas.filter((i) => m.letras[i]).length / casas.length;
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

/** Como um quadro foi fechado pela primeira vez. Recomeçar o quadro depois não muda isto. */
export interface Fechada {
  segundos: number;
  ajudas: number;
  palavras: number;
  noDia: boolean;
}

export interface GuardaCruzada {
  dias: Record<string, PartidaCruzada>;
  viuComoJogar?: boolean;
  /** Primeiro fechamento de cada quadro, pela data dele. */
  fechadas?: Record<string, Fechada>;
  /** Palavras de todos os quadros fechados: grafia e explicação. Só cresce. */
  termos?: Record<string, string>;
}

/** Marcas do caderno de palavras. Depois da última, uma nova a cada cem. */
export const MARCAS = [15, 30, 50, 75, 100, 150, 200, 250, 300, 350, 400];
export const proximaMarca = (n: number) => MARCAS.find((x) => x > n) ?? (Math.floor(n / 100) + 1) * 100;
export const marcaAnterior = (n: number) => (n >= 500 ? Math.floor(n / 100) * 100 : (MARCAS.filter((x) => x <= n).pop() ?? 0));

export interface DiaDaSemana {
  data: string;
  estado: "fechado" | "hoje" | "aberto" | "futuro";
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
    const f = this.memoria.fechadas ?? {};
    const fechadas = m.fim && !f[data] ? { ...f, [data]: { segundos: m.segundos, ajudas: ajudas(m), palavras: m.certas.length, noDia: m.noDia } } : f;
    this.memoria = { ...this.memoria, dias: { ...this.memoria.dias, [data]: m }, fechadas };
    this.gravar();
  }

  resumo(data: string): PartidaCruzada | null {
    return this.memoria.dias[data] ?? null;
  }

  /** Põe as palavras de um quadro fechado no caderno. Devolve quantas ainda não estavam lá. */
  anotar(notas: { grafia: string; nota: string }[]): number {
    if (!notas.length) return 0;
    const antes = this.memoria.termos ?? {};
    const novas = notas.filter((n) => !Object.hasOwn(antes, n.grafia)).length;
    this.memoria = { ...this.memoria, termos: { ...antes, ...Object.fromEntries(notas.map((n) => [n.grafia, n.nota])) } };
    this.gravar();
    return novas;
  }

  /** O caderno em ordem alfabética. */
  termos(): { grafia: string; nota: string }[] {
    return Object.entries(this.memoria.termos ?? {})
      .map(([grafia, nota]) => ({ grafia, nota }))
      .sort((a, b) => a.grafia.localeCompare(b.grafia, "pt-BR"));
  }

  fechadas(): Record<string, Fechada> {
    return this.memoria.fechadas ?? {};
  }

  /** A semana de `hoje`, de segunda a domingo. Quadro fechado depois do dia também preenche. */
  semana(hoje: string): DiaDaSemana[] {
    const [a, mes, d] = hoje.split("-").map(Number);
    const desdeSegunda = (new Date(Date.UTC(a, mes - 1, d)).getUTCDay() + 6) % 7;
    return Array.from({ length: 7 }, (_, n) => {
      const data = somarDias(hoje, n - desdeSegunda);
      return { data, estado: this.fechadas()[data] ? "fechado" : data === hoje ? "hoje" : data < hoje ? "aberto" : "futuro" };
    });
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

/**
 * O que este quadro teve de melhor, comparado só com os quadros da própria pessoa. Uma frase, ou
 * null quando não há marca nova: quem foi mais devagar não precisa ouvir isso.
 */
export function marcaDoQuadro(data: string, fechadas: Record<string, Fechada>): string | null {
  const esta = fechadas[data];
  if (!esta) return null;
  const outras = Object.entries(fechadas).flatMap(([d, f]) => (d === data ? [] : [f]));
  if (esta.ajudas === 0 && !outras.some((f) => f.ajudas === 0)) return "É o primeiro que você fecha assim.";
  if (!outras.length) return null;
  if (outras.every((f) => f.segundos > esta.segundos)) return "É o seu quadro mais rápido até aqui.";
  const media = outras.reduce((s, f) => s + f.segundos, 0) / outras.length;
  const ganho = Math.floor((media - esta.segundos) / 60);
  if (outras.length >= 3 && ganho >= 1) return `Você foi ${ganho} ${ganho === 1 ? "minuto" : "minutos"} mais rápido que a sua média.`;
  const ajudasMedia = outras.reduce((s, f) => s + f.ajudas, 0) / outras.length;
  if (outras.length >= 3 && esta.ajudas < ajudasMedia) return "Você pediu menos ajuda do que costuma pedir.";
  return null;
}

/** O que esperar do quadro seguinte, pelo dia da semana de `hoje`. */
export function amanha(hoje: string): string {
  const [a, m, d] = hoje.split("-").map(Number);
  const dia = new Date(Date.UTC(a, m - 1, d)).getUTCDay();
  if (dia === 0) return "Amanhã a semana recomeça, com mais letras prontas.";
  if (dia === 6) return "Amanhã sai o quadro mais difícil da semana.";
  return "Amanhã o quadro vem com menos letras prontas.";
}

/** Na tela inicial, em vez da descrição: onde a pessoa parou hoje. Null para quem ainda não começou. */
export function recadoDoInicio(caderno: CadernoCruzada, hoje: string): string | null {
  const m = caderno.resumo(hoje);
  const dias = caderno.sequencia(hoje);
  if (m?.noDia) return dias > 1 ? `Quadro de hoje fechado. São ${dias} dias seguidos.` : "Quadro de hoje fechado. Amanhã sai outro.";
  if (m && m.certas.length && m.total) return `Seu quadro de hoje está em ${m.certas.length} de ${m.total} palavras.`;
  if (dias > 1) return `O quadro de hoje está pronto. Você vem de ${dias} dias seguidos.`;
  return null;
}

export const tempoCurto = (s: number) => (s < 60 ? `${s}s` : `${Math.floor(s / 60)}min${String(s % 60).padStart(2, "0")}`);
export const textoAjudas = (m: PartidaCruzada) => (ajudas(m) === 0 ? "sem ajuda" : `${ajudas(m)} ${ajudas(m) === 1 ? "ajuda" : "ajudas"}`);
export const textoResultado = (numero: number, m: PartidaCruzada, link?: string | null) =>
  [`Cruzada nº ${numero}, ${tempoCurto(m.segundos)}, ${textoAjudas(m)}`, link].filter(Boolean).join("\n");
