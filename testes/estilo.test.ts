// Critérios automáticos do plano visual (09-plano-visual/criterios-de-aceite.md) que se
// verificam lendo o código: cores, sombras, cantos, movimento, ícones, textos proibidos.
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { Brasao, GlifoCrivo } from "../src/ui/icones";

const UI = join(__dirname, "../src/ui");
const css = readFileSync(join(UI, "estilos.css"), "utf8");
const cssCruzada = readFileSync(join(UI, "cruzada.css"), "utf8");
const tokens = readFileSync(join(UI, "tokens.css"), "utf8");
const tsx = readdirSync(UI)
  .filter((f) => f.endsWith(".tsx") || f.endsWith(".ts"))
  .map((f) => ({ f, s: readFileSync(join(UI, f), "utf8") }));
const html = readFileSync(join(__dirname, "../index.html"), "utf8");
const semComentarios = (s: string) => s.replace(/\/\*[\s\S]*?\*\//g, "");

describe("critérios de estilo (plano visual 09)", () => {
  it("CA-04: nenhum valor de cor escrito à mão no CSS da tela nem nos componentes", () => {
    expect(semComentarios(css)).not.toMatch(/#[0-9a-fA-F]{3,8}\b/);
    expect(semComentarios(css)).not.toMatch(/\brgba?\(|\bhsla?\(/);
    for (const { f, s } of tsx) expect(s, f).not.toMatch(/["'`]#[0-9a-fA-F]{3,8}["'`]/);
  });

  it("CA-05: sem sombra, desfoque de fundo ou gradiente", () => {
    for (const fonte of [semComentarios(css), semComentarios(tokens)]) {
      expect(fonte).not.toMatch(/box-shadow\s*:\s*(?!none)/);
      // Desfoque só no véu atrás das janelas (pedido do Gabriel, 16/12).
      const desfoques = [...fonte.matchAll(/([^{}]+)\{[^}]*backdrop-filter[^}]*\}/g)].map((m) => m[1].trim());
      for (const sel of desfoques) expect(sel).toMatch(/folha-veu|@keyframes veu-|^(from|to)$/);
      expect(fonte).not.toMatch(/gradient\(/);
    }
  });

  it("CA-06: nenhum canto acima de 8 px, fora a pílula dos pontos e da chave", () => {
    const valores = [...semComentarios(css).matchAll(/border-radius\s*:\s*([^;]+);/g)].map((m) => m[1].trim());
    for (const v of valores) {
      const px = /^(\d+)px$/.exec(v);
      if (px) expect(Number(px[1])).toBeLessThanOrEqual(8);
      else expect(["var(--radius-sm)", "var(--radius-md)", "var(--radius-none)", "var(--radius-pill)"]).toContain(v);
    }
  });

  it("CA-10: brasão e glifo do Crivo sem metadados e com menos de 1 KB", () => {
    for (const el of [Brasao({ tamanho: 56 }), GlifoCrivo({})]) {
      const svg = renderToStaticMarkup(el);
      expect(svg).not.toContain("<metadata");
      expect(new TextEncoder().encode(svg).length).toBeLessThan(1024);
    }
  });

  it("CA-14: degraus (steps) só na abertura", () => {
    const linhas = semComentarios(css).split("\n");
    linhas.forEach((l, i) => {
      if (!l.includes("steps(")) return;
      const antes = linhas.slice(Math.max(0, i - 3), i + 1).join("\n");
      expect(antes, `linha ${i + 1}`).toMatch(/abertura|carga|brasa/);
    });
  });

  it("CA-27: o viewport não bloqueia o zoom", () => {
    const meta = /<meta name="viewport" content="([^"]+)"/.exec(html)?.[1] ?? "";
    expect(meta).toContain("width=device-width");
    expect(meta).not.toMatch(/maximum-scale|user-scalable/);
  });

  it("CA-28: nenhuma consulta de movimento reduzido no código", () => {
    expect(css + tokens).not.toContain("prefers-reduced-motion");
    for (const { f, s } of tsx) expect(s, f).not.toMatch(/prefers-reduced-motion|menosMovimento/);
  });

  it("CA-01 e CA-02: Cinzel só na letra da casa; as teclas usam a fonte da interface", () => {
    const usos = [...semComentarios(css).matchAll(/([^{}]+)\{[^}]*--jogo-fonte-casa[^}]*\}/g)].map((m) => m[1].trim());
    expect(usos).toEqual([".casa"]);
    expect(semComentarios(css)).not.toMatch(/Cinzel/);
    expect(tokens).toMatch(/--jogo-fonte-tecla:[^;]*var\(--font-sans\)/);
    expect(html).toMatch(/family=Cinzel:wght@700&/);
  });

  it("CA-43 e CA-44: sem travessão nos textos da tela e sem 'Ver estatísticas'", () => {
    for (const { f, s } of tsx) {
      const textos = [...s.matchAll(/>([^<>{}]+)</g)].map((m) => m[1]).join(" ") + [...s.matchAll(/"([^"]*)"/g)].map((m) => m[1]).join(" ");
      expect(textos, f).not.toContain("—");
      expect(s, f).not.toContain("Ver estatísticas");
    }
  });

  it("classic-crimson só nas marcas do plano (dica da vez, edição no topo, cursor, ponto do termo, brasão)", () => {
    const blocos = [...semComentarios(css).matchAll(/([^{}]+)\{([^}]*)\}/g)].filter((m) => m[2].includes("--classic-crimson"));
    const seletores = blocos.map((m) => m[1].trim());
    expect(seletores).toEqual([".edicao", ".carta-dica.atual .carta-n", ".casa.cursor::before", ".ponto-final"]);
    expect(tokens).toMatch(/--jogo-abertura-brasa:\s*var\(--classic-crimson\)/);
  });

  it("a Cruzada segue as mesmas regras: cor só por token, sem sombra, gradiente, desfoque, canto grande ou degrau", () => {
    const c = semComentarios(cssCruzada);
    expect(c).not.toMatch(/#[0-9a-fA-F]{3,8}\b|\brgba?\(|\bhsla?\(/);
    expect(c).not.toMatch(/box-shadow|gradient\(|backdrop-filter|steps\(|prefers-reduced-motion|--jogo-fonte-casa|Cinzel/);
    for (const [, v] of c.matchAll(/border-radius\s*:\s*([^;]+);/g)) expect(["2px", "var(--radius-sm)", "var(--radius-md)"]).toContain(v.trim());
    const marcas = [...c.matchAll(/([^{}]+)\{([^}]*)\}/g)].filter((m) => m[2].includes("--classic-crimson")).map((m) => m[1].trim());
    expect(marcas).toEqual([".cz-casa.aqui"]);
  });
});
