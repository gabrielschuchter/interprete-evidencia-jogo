// Do termo escrito ("Intervalo de confiança", "Pré-diabetes") para a grade.
// Regras: especificação E4 e E6; decisão pendente D4 (palavras de ligação já escritas).

import { normalizar, soLetras } from "./normalizar";
import type { Segmento, SegmentoResposta } from "./tipos";

/** Palavras de ligação que já vêm escritas na grade e não se digitam (E6, D4). */
export const PALAVRAS_FIXAS = new Set(["DE", "DA", "DO", "DAS", "DOS", "E", "EM"]);

/** Quebra o termo em segmentos. Hífen vira fixo; palavra de ligação vira fixo. */
export function segmentarResposta(exibicao: string): SegmentoResposta[] {
  const segs: SegmentoResposta[] = [];
  const palavras = exibicao.trim().split(/\s+/);
  palavras.forEach((palavra, i) => {
    const partes = palavra.split("-");
    partes.forEach((parte, j) => {
      if (j > 0) segs.push({ tipo: "fixo", texto: "-" });
      if (parte.length === 0) return;
      const norm = soLetras(parte);
      // Palavra de ligação: só no meio do termo e só como palavra inteira.
      const ligacao = partes.length === 1 && i > 0 && i < palavras.length - 1 && PALAVRAS_FIXAS.has(norm);
      if (ligacao) segs.push({ tipo: "fixo", texto: normalizar(parte) });
      else segs.push({ tipo: "letras", exibicao: parte, normalizado: norm });
    });
  });
  return segs;
}

/** A versão pública dos segmentos: só tamanhos e fixos, sem letras da resposta. */
export function segmentosPublicos(segs: SegmentoResposta[]): Segmento[] {
  return segs.map((s) =>
    s.tipo === "letras" ? { tipo: "letras", tamanho: s.normalizado.length } : { tipo: "fixo", texto: s.texto },
  );
}

/** Letras jogáveis normalizadas, em sequência (o que a avaliação compara). */
export function letrasJogaveis(segs: SegmentoResposta[]): string {
  return segs.map((s) => (s.tipo === "letras" ? s.normalizado : "")).join("");
}

/** Letras jogáveis com acento, uma por posição (para mostrar nas casas verdes). */
export function letrasExibicao(segs: SegmentoResposta[]): string[] {
  const out: string[] = [];
  for (const s of segs) {
    if (s.tipo !== "letras") continue;
    // Percorre a forma com acento letra a letra, pulando o que não é letra.
    for (const ch of s.exibicao.normalize("NFC")) {
      if (soLetras(ch).length === 1) out.push(ch.toLocaleUpperCase("pt-BR"));
    }
  }
  return out;
}

export function totalLetras(segs: Segmento[]): number {
  return segs.reduce((n, s) => n + (s.tipo === "letras" ? s.tamanho : 0), 0);
}

/** Forma de exibir a resposta inteira, em maiúsculas, com acentos ("INTERVALO DE CONFIANÇA"). */
export function respostaExibida(exibicao: string): string {
  return exibicao.toLocaleUpperCase("pt-BR");
}
