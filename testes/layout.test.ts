// Tabela de medidas do plano visual (09-plano-visual/plano.md, seção 3), com tolerância de 1 px:
// a tabela do plano arredonda, a função arredonda para baixo.
import { describe, expect, it } from "vitest";
import { medidas } from "../src/ui/layout";

type Linha = [string, number, number, "normal" | "compacto" | "deitado", number, number, number, number[]];
const TABELA: Linha[] = [
  ["320x568", 320, 448, "compacto", 15, 42, 27, [22, 22, 22, 21, 16]],
  ["360x640", 360, 520, "compacto", 15, 42, 31, [34, 34, 33, 24, 18]],
  ["375x667", 375, 547, "compacto", 16, 42, 33, [38, 38, 35, 25, 19]],
  ["390x844", 390, 724, "normal", 16, 51, 34, [59, 47, 35, 25, 19]],
  ["414x896", 414, 776, "normal", 16, 54, 37, [64, 50, 38, 27, 21]],
  ["430x932", 430, 812, "normal", 16, 57, 38, [64, 53, 40, 29, 22]],
  ["768x1024", 768, 944, "normal", 17, 58, 47, [64, 64, 50, 36, 28]],
  ["1440x900", 1440, 810, "normal", 17, 57, 47, [64, 64, 50, 36, 28]],
  ["844x390", 844, 330, "deitado", 16, 48, 35, [30, 30, 30, 30, 23]],
  ["667x375", 667, 315, "deitado", 15, 48, 26, [28, 28, 28, 23, 17]],
];
const NS = [5, 7, 9, 12, 15];

describe("medidas por tela (tabela do plano visual)", () => {
  it.each(TABELA)("%s", (_nome, w, h, modo, dica, teclaAlt, teclaLarg, casas) => {
    const m = medidas(w, h, 5);
    expect(m.modo).toBe(modo);
    expect(m.corpoDica).toBe(dica);
    expect(Math.abs(m.teclaAlt - teclaAlt)).toBeLessThanOrEqual(1);
    expect(Math.abs(m.teclaLarg - teclaLarg)).toBeLessThanOrEqual(1);
    NS.forEach((n, i) => {
      const c = medidas(w, h, n).casa;
      expect(Math.abs(c - casas[i]), `${n} letras`).toBeLessThanOrEqual(1);
      expect(c).toBeGreaterThanOrEqual(16);
    });
  });

  it("a tela inteira cabe sem rolagem em todos os tamanhos (grade + resto <= altura útil)", () => {
    for (const [, w, h] of TABELA) {
      for (const n of NS) {
        const m = medidas(w, h, n);
        const grade = 6 * m.casa + 5 * m.vao;
        expect(grade).toBeLessThanOrEqual(m.alturaGrade + 1);
        expect(n * m.casa + (n - 1) * m.vao).toBeLessThanOrEqual(m.larguraUtil);
      }
    }
  });

  it("teclas com pelo menos 42 px de altura e 26 de largura", () => {
    for (const [, w, h] of TABELA) {
      const m = medidas(w, h, 5);
      expect(m.teclaAlt).toBeGreaterThanOrEqual(42);
      expect(m.teclaLarg).toBeGreaterThanOrEqual(25.5);
    }
  });
});
