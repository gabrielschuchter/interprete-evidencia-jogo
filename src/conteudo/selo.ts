// Selo de revisão de um desafio: liga o termo, as seis dicas e a lista de chutes da regra do
// tamanho. Quem troca um deles sem rever os outros quebra o selo, e o teste de conteúdo falha.
// Depois de rever o pacote inteiro, o selo novo sai de `npm run selar -- <id>`.
import { createHash } from "node:crypto";

export interface PacoteSelavel {
  termo: { normalizado: string };
  dicas: { texto: string }[];
  ambiguidade?: { concorrentes?: string[] };
}

export function calcularSelo(d: PacoteSelavel): string {
  const base = JSON.stringify({
    termo: d.termo.normalizado,
    dicas: d.dicas.map((x) => x.texto),
    concorrentes: d.ambiguidade?.concorrentes ?? [],
  });
  return createHash("sha256").update(base).digest("hex").slice(0, 12);
}
