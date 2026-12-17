// Filtro leve: recusa o que claramente não é palavra, sem dicionário (pedido do Gabriel em
// 17/12/2026). Roda no servidor, que é quem decide, e na página, só para avisar sem esperar.
// Recusa não gasta tentativa. As regras foram medidas contra todas as respostas e todo o texto
// do banco e contra as 200 mil palavras mais comuns do português: o que cai são risadas,
// onomatopeias, siglas e nomes estrangeiros, nunca uma resposta (testes/filtro.test.ts trava).

const VOGAIS = /[AEIOUY]/;
const SEQUENCIAS = [
  { linha: "ABCDEFGHIJKLMNOPQRSTUVWXYZ", trecho: 4 },
  { linha: "QWERTYUIOP", trecho: 5 },
  { linha: "ASDFGHJKL", trecho: 5 },
  { linha: "ZXCVBNM", trecho: 5 },
].flatMap(({ linha, trecho }) => {
  const saida: string[] = [];
  for (const l of [linha, [...linha].reverse().join("")]) {
    for (let i = 0; i + trecho <= l.length; i++) saida.push(l.slice(i, i + trecho));
  }
  return saida;
});

/** Por que um pedaço (uma palavra, em maiúsculas sem acento) não parece palavra; null se parece. */
export function motivoNaoPalavra(palavra: string): string | null {
  const n = palavra.length;
  if (n >= 3 && !VOGAIS.test(palavra)) return "sem_vogal";
  if (/(.)\1\1/.test(palavra)) return "letra_tripla";
  if (/[^AEIOUY]{5}/.test(palavra)) return "consoantes_demais";
  if (/[AEIOUY]{6}/.test(palavra)) return "vogais_demais";
  if (n >= 6 && new Set(palavra).size <= 2) return "pouca_variedade";
  if (SEQUENCIAS.some((s) => palavra.includes(s))) return "sequencia";
  return null;
}

/** O palpite inteiro, cortado nas palavras da resposta (tamanhos das partes digitáveis). */
export function parecePalavra(palpite: string, tamanhos: number[]): boolean {
  let i = 0;
  for (const t of tamanhos) {
    if (motivoNaoPalavra(palpite.slice(i, i + t)) !== null) return false;
    i += t;
  }
  return i >= palpite.length || motivoNaoPalavra(palpite.slice(i)) === null;
}
