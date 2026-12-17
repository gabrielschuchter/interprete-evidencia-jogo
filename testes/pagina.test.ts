// O banco enxuto que vai para a página dá a mesma agenda e a mesma explicação que o banco inteiro.
import { describe, expect, it } from "vitest";
import bancoJson from "../src/conteudo/banco.json";
import { bancoParaPagina } from "../src/conteudo/paraPagina";
import { somarDias } from "../src/motor/dia";
import { desafioDoDia, montarExplicacao } from "../src/motor/servidor";
import { JOGOS, type Banco } from "../src/motor/tipos";

const inteiro = bancoJson as unknown as Banco;
const enxuto = bancoParaPagina(inteiro);
const LANC = "2026-12-16";

describe("banco da página", () => {
  it("mesma agenda nos 60 primeiros dias dos quatro jogos", () => {
    for (const j of JOGOS)
      for (let i = 0; i < 60; i++) {
        const data = somarDias(LANC, i);
        expect(desafioDoDia(enxuto, j, LANC, data).id, `${j} ${data}`).toBe(desafioDoDia(inteiro, j, LANC, data).id);
      }
  });

  it("mesma explicação com as mesmas referências no fim da partida", () => {
    for (const j of JOGOS)
      for (let i = 0; i < 30; i++) {
        const data = somarDias(LANC, i);
        const a = desafioDoDia(inteiro, j, LANC, data);
        const b = desafioDoDia(enxuto, j, LANC, data);
        expect(montarExplicacao(b, enxuto)).toEqual(montarExplicacao(a, inteiro));
        expect(b.dicas).toEqual(a.dicas);
        expect(b.termo).toEqual(a.termo);
      }
  });

  it("fica bem menor que o banco inteiro", () => {
    const t = (o: unknown) => JSON.stringify(o).length;
    expect(t(enxuto)).toBeLessThan(t(inteiro) * 0.85);
  });
});
