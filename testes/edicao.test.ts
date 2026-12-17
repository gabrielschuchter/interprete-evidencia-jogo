// Escrever, apagar e escolher a casa da linha da vez.
import { describe, expect, it } from "vitest";
import { apagar, completa, escrever, faltam, irPara, rascunhoVazio, type Rascunho } from "../src/ui/edicao";

const digitar = (r: Rascunho, n: number, s: string) => [...s].reduce((x, l) => escrever(x, n, l), r);

describe("edição da linha da vez", () => {
  it("escreve em sequência e fica completa só sem buracos", () => {
    const r = digitar(rascunhoVazio(), 5, "ABCDE");
    expect(r.letras.join("")).toBe("ABCDE");
    expect(completa(r, 5)).toBe(true);
  });

  it("apagar tira uma letra por vez, da direita para a esquerda", () => {
    let r = digitar(rascunhoVazio(), 5, "ABC");
    r = apagar(r, 5);
    expect(r.letras.join("")).toBe("AB");
    expect(r.cursor).toBe(2);
    r = apagar(apagar(r, 5), 5);
    expect(r.letras.every((c) => !c)).toBe(true);
    expect(r.cursor).toBe(0);
    expect(apagar(r, 5).cursor).toBe(0);
  });

  it("escolher uma casa do meio e apagar só ela deixa um buraco que barra o envio", () => {
    let r = digitar(rascunhoVazio(), 5, "ABCDE");
    r = apagar(irPara(r, 5, 2), 5);
    expect(r.letras).toEqual(["A", "B", "", "D", "E"]);
    expect(completa(r, 5)).toBe(false);
    expect(faltam(r, 5)).toBe(1);
    r = escrever(r, 5, "X");
    expect(r.letras.join("")).toBe("ABXDE");
    expect(completa(r, 5)).toBe(true);
  });

  it("primeira e última letra não fazem a palavra cheia", () => {
    let r = escrever(rascunhoVazio(), 6, "A");
    r = escrever(irPara(r, 6, 5), 6, "F");
    expect(completa(r, 6)).toBe(false);
    expect(faltam(r, 6)).toBe(4);
    expect(r.cursor).toBe(1); // volta para a primeira vazia
  });

  it("trocar uma letra no meio pula para a próxima vazia", () => {
    let r = digitar(rascunhoVazio(), 5, "AB");
    r = escrever(irPara(r, 5, 0), 5, "Z");
    expect(r.letras.join("")).toBe("ZB");
    expect(r.cursor).toBe(2);
  });

  it("com tudo cheio, trocar uma letra anda uma casa e não sai da palavra", () => {
    let r = digitar(rascunhoVazio(), 3, "ABC");
    r = escrever(irPara(r, 3, 1), 3, "X");
    expect(r.cursor).toBe(2);
    r = escrever(r, 3, "Y");
    expect(r.letras.join("")).toBe("AXY");
    expect(r.cursor).toBe(2);
  });

  it("cursor fica dentro da palavra", () => {
    expect(irPara(rascunhoVazio(), 4, -3).cursor).toBe(0);
    expect(irPara(rascunhoVazio(), 4, 9).cursor).toBe(3);
  });
});
