// Cores de um palpite (especificação E8; decisões D6 e D6a).
// Duas passagens: primeiro os verdes, que saem do "estoque" da resposta;
// depois, da esquerda para a direita, amarelo enquanto houver estoque daquela letra.
// Termos de várias palavras: a avaliação corre sobre todas as letras jogáveis juntas (D6).

import type { Cor } from "./tipos";
import { semLetras } from "./tipos";

export function avaliar(resposta: string, palpite: string): Cor[] {
  if (resposta.length !== palpite.length) {
    throw new Error(`tamanhos diferentes: resposta ${resposta.length}, palpite ${palpite.length}`);
  }
  const cores: Cor[] = Array.from({ length: palpite.length }, () => "vermelho");
  const estoque = new Map<string, number>();
  for (let i = 0; i < resposta.length; i++) {
    if (palpite[i] === resposta[i]) cores[i] = "verde";
    else estoque.set(resposta[i], (estoque.get(resposta[i]) ?? 0) + 1);
  }
  for (let i = 0; i < palpite.length; i++) {
    if (cores[i] === "verde") continue;
    const n = estoque.get(palpite[i]) ?? 0;
    if (n > 0) {
      cores[i] = "amarelo";
      estoque.set(palpite[i], n - 1);
    }
  }
  return cores;
}

const PESO: Record<Cor, number> = { vermelho: 1, amarelo: 2, verde: 3 };

/** Melhor cor que cada letra já teve, para o teclado: verde vence amarelo, amarelo vence vermelho. */
export function coresDoTeclado(palpites: string[], avaliacoes: Cor[][]): Map<string, Cor> {
  const mapa = new Map<string, Cor>();
  palpites.forEach((p, i) => {
    const av = avaliacoes[i];
    if (!av || semLetras(p)) return;
    for (let j = 0; j < p.length; j++) {
      const atual = mapa.get(p[j]);
      if (!atual || PESO[av[j]] > PESO[atual]) mapa.set(p[j], av[j]);
    }
  });
  return mapa;
}

/**
 * Letras que já se sabe que não estão no termo: apareceram num palpite e nunca ficaram verdes
 * nem amarelas. Uma letra repetida que fica vermelha numa casa e amarela ou verde em outra está
 * no termo, então não entra. Não podem ser usadas nas tentativas seguintes (18/12/2026).
 */
export function letrasEliminadas(palpites: string[], avaliacoes: Cor[][]): Set<string> {
  const fora = new Set<string>();
  for (const [l, c] of coresDoTeclado(palpites, avaliacoes)) if (c === "vermelho") fora.add(l);
  return fora;
}

/** Primeira letra do palpite que já foi eliminada, ou null. */
export function letraEliminadaEm(palpite: string, eliminadas: Set<string>): string | null {
  for (const l of palpite) if (eliminadas.has(l)) return l;
  return null;
}
