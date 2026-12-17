// Regra do tamanho e travas do pacote (17/12/2026). Ver agenda.ts e src/conteudo/selo.ts.
import { describe, expect, it } from "vitest";
import banco from "../src/conteudo/banco.json";
import { calcularSelo } from "../src/conteudo/selo";
import { normalizar } from "../src/motor/normalizar";
import type { Banco, Desafio } from "../src/motor/tipos";

const b = banco as unknown as Banco;
const letras = (s: string) => normalizar(s).replace(/[^A-Z]/g, "");

describe("regra do tamanho: lista de chutes e conta", () => {
  it.each(b.desafios.map((d) => [d.id, d] as const))("%s: lista coerente com o termo e selo em dia", (_id, d: Desafio) => {
    const conc = d.ambiguidade?.concorrentes ?? [];
    // Pelo menos 8 chutes, sem repetir e sem a própria resposta.
    expect(conc.length, "chutes").toBeGreaterThanOrEqual(8);
    expect(new Set(conc.map(letras)).size).toBe(conc.length);
    expect(conc.map(letras)).not.toContain(d.termo.normalizado.replace(/[^A-Z]/g, ""));
    // A conta guardada é a que a lista dá para o tamanho atual do termo.
    expect(d.ambiguidade?.mesmo_tamanho).toBe(conc.filter((c) => letras(c).length === d.termo.tamanho).length);
    // Termo, dicas e lista foram revistos juntos.
    expect(d.revisao.selo, "selo: rever o pacote e rodar npm run selar -- " + d.id).toBe(calcularSelo(d));
  });
});
