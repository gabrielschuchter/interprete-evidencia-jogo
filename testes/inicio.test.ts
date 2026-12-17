// Tela inicial: ordem dos gestos do Crivo e a descrição do Evidência.
import { describe, expect, it } from "vitest";
import { GESTOS, proximaOrdem } from "../src/ui/crivoAnimado";
import { JOGOS_DA_PAGINA } from "../src/ui/textos";

describe("gestos do Crivo", () => {
  it("cada rodada passa por todos os gestos, sem repetir o último da rodada anterior", () => {
    let ultimo: string | null = null;
    for (let i = 0; i < 200; i++) {
      const ordem = proximaOrdem(ultimo);
      expect(new Set(ordem.map((g) => g.nome)).size).toBe(GESTOS.length);
      expect(ordem[0].nome).not.toBe(ultimo);
      ultimo = ordem[ordem.length - 1].nome;
    }
  });

  it("todo gesto começa e termina parado, para o seguinte emendar sem salto", () => {
    for (const g of GESTOS)
      for (const p of g.partes) {
        expect(p.quadros[0].transform, g.nome).toBe("none");
        expect(String(p.quadros[p.quadros.length - 1].transform), g.nome).toMatch(/^(none|rotateY\(360deg\))$/);
      }
  });
});

describe("textos da tela inicial", () => {
  it("o Evidência tem descrição em frase completa, sem travessão", () => {
    const [ev] = JOGOS_DA_PAGINA;
    expect(ev.nome).toBe("Evidência");
    expect(ev.descricao).toMatch(/^[A-Z].*\.$/);
    expect(ev.descricao).not.toMatch(/[—–·]/);
  });
});
