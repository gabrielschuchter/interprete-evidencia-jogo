// A palavra "ensaio" sozinha nunca aparece em texto do jogo (pedido do Gabriel, 18/12/2026): só em
// termo composto, como "ensaio clínico". Vale para dicas, explicações e interface.
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import banco from "../src/conteudo/banco.json";

const SOZINHO = /\bensaios?\b(?!\s+cl[íi]nicos?\b)/iu;
const semComentarios = (s: string) => s.replace(/\/\*[\s\S]*?\*\//g, "").replace(/^\s*\/\/.*$/gm, "").replace(/\s\/\/ .*$/gm, "");

describe('"ensaio" só em termo composto', () => {
  it("nenhuma dica, explicação ou termo do banco usa a palavra sozinha", () => {
    const achados: string[] = [];
    for (const d of banco.desafios) {
      const textos = [d.termo.exibicao, ...d.dicas.map((x) => x.texto), d.explicacao.resumo, d.explicacao.na_pratica, ...d.explicacao.texto];
      for (const t of textos) if (SOZINHO.test(t)) achados.push(`${d.id}: ${t}`);
    }
    expect(achados).toEqual([]);
  });

  it("nenhum texto da tela usa a palavra sozinha", () => {
    const pasta = join(__dirname, "../src/ui");
    for (const f of readdirSync(pasta).filter((x) => /\.(tsx?|css)$/.test(x))) {
      expect(semComentarios(readFileSync(join(pasta, f), "utf8")), f).not.toMatch(SOZINHO);
    }
    expect(readFileSync(join(__dirname, "../index.html"), "utf8")).not.toMatch(SOZINHO);
  });
});
