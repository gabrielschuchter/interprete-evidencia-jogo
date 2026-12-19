// Vocabulário do jogo para o dicionário do servidor (dicionario.ts). O VERO não tem vários
// termos técnicos que um jogador chutaria pelas dicas (sarcopenia, desprescrição, burnout), então
// tudo o que o próprio jogo escreve entra como palavra aceita: as respostas, os chutes prováveis
// de cada desafio, as palavras das dicas e das explicações e o glossário de saúde
// (src/conteudo/glossario.json). Plural e feminino entram por regra.
import { normalizar } from "./normalizar";
import type { Banco } from "./tipos";

/** Plurais e femininos regulares de uma palavra (sem acento, maiúsculas). */
export function flexoes(w: string): string[] {
  const out: string[] = [];
  const fim = (s: string) => w.endsWith(s);
  const tira = (n: number) => w.slice(0, w.length - n);
  if (fim("AO")) out.push(w + "S", tira(2) + "OES", tira(2) + "AES");
  else if (/[AEIOU]$/.test(w)) out.push(w + "S");
  if (/[RZ]$/.test(w)) out.push(w + "ES");
  if (fim("M")) out.push(tira(1) + "NS");
  if (fim("AL")) out.push(tira(2) + "AIS");
  if (fim("EL")) out.push(tira(2) + "EIS");
  if (fim("OL")) out.push(tira(2) + "OIS");
  if (fim("UL")) out.push(tira(2) + "UIS");
  if (fim("IL")) out.push(tira(1) + "S", tira(2) + "EIS");
  if (fim("O") && !fim("AO")) out.push(tira(1) + "A", tira(1) + "AS");
  if (fim("OR")) out.push(w + "A", w + "AS");
  return out;
}

/** Palavras de um texto livre, sem acento, com 3 letras ou mais. */
function palavrasDe(texto: string): string[] {
  return normalizar(texto)
    .split(/[^A-Z]+/)
    .filter((p) => p.length >= 3);
}

/** Um termo do glossário ou um chute: vale inteiro (colado), em pedaços e com as flexões. */
function termo(t: string, saida: Set<string>) {
  const partes = palavrasDe(t);
  const colado = partes.join("");
  for (const w of new Set([colado, ...partes])) {
    if (w.length < 3) continue;
    saida.add(w);
    for (const f of flexoes(w)) saida.add(f);
  }
}

function textos(valor: unknown, saida: string[]) {
  if (typeof valor === "string") saida.push(valor);
  else if (Array.isArray(valor)) for (const v of valor) textos(v, saida);
  else if (valor && typeof valor === "object") for (const v of Object.values(valor)) textos(v, saida);
}

export function vocabularioDoJogo(banco: Banco, glossario: string[]): Set<string> {
  const saida = new Set<string>();
  for (const g of glossario) termo(g, saida);
  for (const d of banco.desafios) {
    termo(d.termo.exibicao, saida);
    const amb = (d as { ambiguidade?: { concorrentes?: string[] } }).ambiguidade;
    for (const c of amb?.concorrentes ?? []) termo(c, saida);
    const livres: string[] = [];
    textos(d.dicas.map((x) => x.texto), livres);
    textos(d.explicacao, livres);
    for (const t of livres) for (const w of palavrasDe(t)) saida.add(w);
  }
  return saida;
}
