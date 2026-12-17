// Cores de um palpite (especificação E8; decisões D6 e D6a).
// Duas passagens: primeiro os verdes, que saem do "estoque" da resposta;
// depois, da esquerda para a direita, amarelo enquanto houver estoque daquela letra.
// Termos de várias palavras: a avaliação corre sobre todas as letras jogáveis juntas (D6).

import type { Cor } from "./tipos";
import { TENTATIVA_PULADA } from "./tipos";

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
    if (!av || p === TENTATIVA_PULADA) return;
    for (let j = 0; j < p.length; j++) {
      const atual = mapa.get(p[j]);
      if (!atual || PESO[av[j]] > PESO[atual]) mapa.set(p[j], av[j]);
    }
  });
  return mapa;
}
