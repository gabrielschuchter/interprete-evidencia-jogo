// Regras ainda em aberto, isoladas aqui para trocar sem mexer no motor.
// Os padrões seguem a especificação 0.2 da frente 03, que já incorpora as recomendações da
// frente 01 para as questões Q1 a Q7 (01-puzzles-diarios/sintese.md, seção 12). Onde as duas
// frentes ainda divergem (D15 sequência, D8 link), vale a 03 e a alternativa da 01 fica pronta
// em REGRAS_FRENTE_01. Cada linha cita a questão em aberto.
import type { Cor } from "./tipos";

export type ModoSequencia = "vitorias" | "dias_jogados";

export interface Regras {
  /** Q2 (01) / E10 (03): as duas frentes recomendam 6. */
  maxTentativas: number;
  /** Q3 (01) recomenda aceitar qualquer sequência de letras; E7/D5 (03) recomendava dicionário. */
  exigirDicionario: boolean;
  /** 01 recomenda recusar, sem custo, um palpite igual a um anterior. */
  recusarPalpiteRepetido: boolean;
  /** 01: sequência de vitórias seguidas (erro zera). 03 (E18/D8a): dias jogados seguidos. */
  sequencia: ModoSequencia;
  /** 01: emojis fixos, iguais em qualquer tema (Kotobade #39); ⬛ para ausente. 03 previa 🟥. */
  emojis: Record<Cor, string>;
  /** 01: um espaço entre palavras. 03 previa dois. */
  separadorPalavras: string;
  /** 01: link no fim do texto. 03 (D8): sem link enquanto o jogo não for público. Vazio = sem link. */
  linkCompartilhar: string;
  /** Especificação 0.1 revelava uma letra antes da última tentativa; a 0.2 tirou (D6c). */
  revelarLetraAntesDaUltima: boolean;
}

export const REGRAS_PADRAO: Regras = {
  maxTentativas: 6, // Q2, E10
  exigirDicionario: true, // 19/12/2026: Gabriel pediu dicionário de verdade (VERO + vocabulário do jogo); sem validador o servidor aceita tudo
  recusarPalpiteRepetido: true, // E7, P7
  sequencia: "vitorias", // 18/12/2026: Gabriel decidiu que errar ou desistir no termo do dia zera (antes D15 contava dias jogados)
  emojis: { verde: "🟩", amarelo: "🟨", vermelho: "🟥" }, // E20, D8b: fixos; vermelho como Gabriel pediu
  separadorPalavras: "  ", // E20
  linkCompartilhar: "https://jogos.escolainterprete.com.br", // D8: link no fim do resultado copiado (site aberto desde 17/12/2026)
  revelarLetraAntesDaUltima: false, // D6c
};

/** Variante com as recomendações da frente 01 onde ela diverge da 03. */
export const REGRAS_FRENTE_01: Regras = {
  ...REGRAS_PADRAO,
  sequencia: "vitorias",
  emojis: { verde: "🟩", amarelo: "🟨", vermelho: "⬛" },
  separadorPalavras: " ",
};

/** Especificação 0.1 da frente 03 (dicionário, revelação de letra), para comparação. */
export const REGRAS_ESPEC_01: Regras = {
  ...REGRAS_PADRAO,
  exigirDicionario: true,
  recusarPalpiteRepetido: false,
  revelarLetraAntesDaUltima: true,
};
