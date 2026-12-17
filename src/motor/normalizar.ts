// Normalização de texto: maiúsculas, sem acento, Ç vira C (especificação E5).

/** Tira acentos e cedilha e passa para maiúsculas. Mantém espaços e hífens. */
export function normalizar(texto: string): string {
  return texto
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toUpperCase();
}

/** Só as letras A-Z, na ordem. Espaços, hífens e qualquer outro sinal saem. */
export function soLetras(texto: string): string {
  return normalizar(texto).replace(/[^A-Z]/g, "");
}

/** Uma tecla digitada vira letra jogável, ou null se não for letra. "ç" vira "C", "á" vira "A". */
export function teclaParaLetra(tecla: string): string | null {
  if (tecla.length !== 1) return null;
  const l = normalizar(tecla);
  return /^[A-Z]$/.test(l) ? l : null;
}
