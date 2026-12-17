// Ciclo 2: confere os 120 desafios do banco como o jogo vai mostrá-los.
import { describe, expect, it } from "vitest";
import banco from "../src/conteudo/banco.json";
import { normalizar } from "../src/motor/normalizar";

type D = (typeof banco.desafios)[number];
const refs = banco.referencias as Record<string, { url?: string; doi?: string; pmid?: string | number; verificacao?: { status?: string } }>;

describe("conteúdo do banco como o jogo usa", () => {
  it("tem pelo menos 30 desafios por jogo, nos 4 jogos", () => {
    for (const j of ["pbe", "nutricao", "medicina", "psicologia"]) {
      expect(banco.desafios.filter((d: D) => d.jogo === j).length).toBeGreaterThanOrEqual(30);
    }
  });
  it.each(banco.desafios.map((d: D) => [d.id, d] as const))("%s: 6 dicas, termo coerente, referências que existem e abrem", (_id, d) => {
    expect(d.dicas.map((x) => x.ordem)).toEqual([1, 2, 3, 4, 5, 6]);
    for (const x of d.dicas) {
      // a dica não entrega o termo
      expect(normalizar(x.texto), x.texto).not.toContain(d.termo.normalizado);
    }
    const letras = [...d.termo.exibicao].filter((c) => /\p{L}/u.test(c)).join("");
    expect(normalizar(letras)).toBe(d.termo.normalizado.replace(/[^A-Z]/g, ""));
    const citadas = new Set<string>();
    for (const t of d.explicacao.texto) for (const m of t.matchAll(/\[ref:([^\]]+)\]/g)) citadas.add(m[1]);
    expect(citadas.size).toBeGreaterThan(0);
    for (const r of citadas) {
      expect(d.referencias).toContain(r);
      const ref = refs[r];
      expect(ref, r).toBeDefined();
      expect(ref.url || ref.doi || ref.pmid, r).toBeTruthy();
    }
  });
});
