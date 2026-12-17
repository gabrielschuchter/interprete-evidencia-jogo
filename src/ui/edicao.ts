// Linha que a pessoa está escrevendo. Cada casa tem a sua posição: dá para tocar ou clicar numa
// casa e trocar ou apagar só ela. Casa vazia é "", e a palavra só está pronta sem nenhum buraco.

export interface Rascunho {
  letras: string[];
  cursor: number;
}

export const rascunhoVazio = (): Rascunho => ({ letras: [], cursor: 0 });

const casas = (r: Rascunho, total: number) => Array.from({ length: total }, (_, i) => r.letras[i] ?? "");

/** Quantas casas ainda estão vazias. */
export function faltam(r: Rascunho, total: number): number {
  return casas(r, total).filter((c) => !c).length;
}

/** Palavra inteira, sem buracos. */
export function completa(r: Rascunho, total: number): boolean {
  return total > 0 && faltam(r, total) === 0;
}

/**
 * Escreve na casa do cursor e anda para a próxima casa vazia à frente. Sem vazia à frente, volta
 * para a primeira vazia da palavra; com tudo cheio, o cursor fica na casa seguinte (ou na última).
 */
export function escrever(r: Rascunho, total: number, letra: string): Rascunho {
  if (total <= 0) return r;
  const cursor = Math.min(Math.max(r.cursor, 0), total - 1);
  const letras = casas(r, total);
  letras[cursor] = letra;
  let prox = letras.findIndex((c, i) => i > cursor && !c);
  if (prox < 0) prox = letras.findIndex((c) => !c);
  if (prox < 0) prox = Math.min(cursor + 1, total - 1);
  return { letras, cursor: prox };
}

/**
 * Apaga uma letra só. Se a casa do cursor tem letra, apaga ela e o cursor fica ali; se está vazia,
 * o cursor volta uma casa e apaga a letra de lá.
 */
export function apagar(r: Rascunho, total: number): Rascunho {
  if (total <= 0) return r;
  const letras = casas(r, total);
  let cursor = Math.min(Math.max(r.cursor, 0), total - 1);
  if (!letras[cursor] && cursor > 0) cursor -= 1;
  letras[cursor] = "";
  return { letras, cursor };
}

/** Leva o cursor para uma casa (toque, clique ou setas). */
export function irPara(r: Rascunho, total: number, posicao: number): Rascunho {
  if (total <= 0) return r;
  return { letras: casas(r, total), cursor: Math.min(Math.max(posicao, 0), total - 1) };
}

/** Teria algo a apagar? (para o som) */
export function temLetra(r: Rascunho): boolean {
  return r.letras.some(Boolean);
}
