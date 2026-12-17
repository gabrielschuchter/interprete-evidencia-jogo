import { describe, expect, it } from "vitest";
import { layout } from "../src/ui/Grade";
import type { Segmento } from "../src/motor/tipos";

const letras = (n: number): Segmento[] => [{ tipo: "letras", tamanho: n } as Segmento];

// Grade numa caixa medida (plano visual 2.1): casa = floor(min(64, largura/unidades, altura/6)).
describe("grade numa caixa de 358 x 400 px", () => {
  it.each([
    [5, 62],
    [9, 35],
    [12, 25],
    [15, 19],
  ])("%i letras: casa de %s px numa linha", (n, casa) => {
    const r = layout(letras(n), 358, 400, 5);
    expect(r.casa).toBe(casa);
    expect(r.linhas).toHaveLength(1);
    expect(n * r.casa + (n - 1) * 5).toBeLessThanOrEqual(358);
    expect(6 * r.casa + 5 * 5).toBeLessThanOrEqual(400);
  });

  it("a altura limita a casa quando sobra pouco espaço vertical", () => {
    const r = layout(letras(5), 358, 200, 4);
    expect(r.casa).toBe(Math.floor((200 - 5 * 4) / 6));
  });

  it("termo composto que não cabe com casa de 16 px vai uma palavra por linha, ligação junto da seguinte", () => {
    const segs: Segmento[] = [
      { tipo: "letras", tamanho: 12 } as Segmento,
      { tipo: "fixo", texto: "DE" } as Segmento,
      { tipo: "letras", tamanho: 12 } as Segmento,
    ];
    const r = layout(segs, 300, 600, 4);
    expect(r.linhas).toHaveLength(2);
    expect(r.linhas[1]).toHaveLength(2);
    expect(r.casa).toBeGreaterThanOrEqual(16);
  });
});
