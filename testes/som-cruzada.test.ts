import { describe, expect, it } from "vitest";
import { degrauDaPalavra, midiDoDegrau } from "../src/ui/som";

describe("escala da Cruzada", () => {
  it("vai do ré central ao ré duas oitavas acima, sem descer", () => {
    for (const total of [13, 14, 15, 16]) {
      const notas = Array.from({ length: total }, (_, i) => midiDoDegrau(degrauDaPalavra(i + 1, total)));
      expect(notas[0]).toBe(62);
      expect(notas[total - 1]).toBe(86);
      notas.slice(1).forEach((n, i) => expect(n).toBeGreaterThanOrEqual(notas[i]));
      // Só a última palavra chega ao ré agudo.
      expect(notas.filter((n) => n === 86)).toHaveLength(1);
    }
  });

  it("até 15 palavras, cada uma tem a sua nota", () => {
    for (const total of [13, 14, 15]) {
      const notas = Array.from({ length: total }, (_, i) => degrauDaPalavra(i + 1, total));
      expect(new Set(notas).size).toBe(total);
    }
  });

  it("degraus abaixo do ré central seguem a mesma escala", () => {
    expect(midiDoDegrau(-7)).toBe(50);
    expect(midiDoDegrau(-3)).toBe(57);
  });
});
