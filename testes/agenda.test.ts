import { describe, expect, it } from "vitest";
import banco from "../src/conteudo/banco.json";
import { DIAS_PUBLICADOS, ehLongo, JANELA_LONGO_DIAS, montarAgenda, PRIMEIRO_DIA_COM_LONGO } from "../src/motor/agenda";
import type { Banco } from "../src/motor/tipos";

const b = banco as unknown as Banco;
const JOGOS = ["pbe", "nutricao", "medicina", "psicologia"] as const;
const agenda = (j: (typeof JOGOS)[number]) => montarAgenda(b.desafios.filter((d) => d.jogo === j), DIAS_PUBLICADOS[j]);

describe("agenda do protótipo (E4, E17, dia publicado)", () => {
  it.each(JOGOS)("%s: dia 1 igual ao da estreia", (j) => {
    expect(agenda(j).dias.slice(0, DIAS_PUBLICADOS[j].length).map((d) => d.id)).toEqual(DIAS_PUBLICADOS[j]);
  });
  it.each(JOGOS)("%s: nenhum termo longo nos dias 1 a 3", (j) => {
    expect(agenda(j).dias.slice(0, PRIMEIRO_DIA_COM_LONGO - 1).filter(ehLongo)).toEqual([]);
  });
  it.each(JOGOS)("%s: no máximo um termo de 13 a 15 letras em qualquer janela de 10 dias", (j) => {
    const { dias } = agenda(j);
    for (let i = 0; i < dias.length; i++) {
      expect(dias.slice(i, i + JANELA_LONGO_DIAS).filter(ehLongo).length, `dias ${i + 1} a ${i + 10}`).toBeLessThanOrEqual(1);
    }
  });
  it.each(JOGOS)("%s: sem termo repetido e sem dois níveis 3 seguidos", (j) => {
    const { dias, foraDaAgenda } = agenda(j);
    expect(new Set(dias.map((d) => d.id)).size).toBe(dias.length);
    expect(dias.length + foraDaAgenda.length).toBe(b.desafios.filter((d) => d.jogo === j).length);
    for (let i = 1; i < dias.length; i++) expect(dias[i].nivel === 3 && dias[i - 1].nivel === 3).toBe(false);
  });
  it("registra quantos dias cada jogo cobre e quantos termos esperam", () => {
    const r = Object.fromEntries(JOGOS.map((j) => { const a = agenda(j); return [j, { dias: a.dias.length, fora: a.foraDaAgenda.map((d) => d.id) }]; }));
    console.log(JSON.stringify(r));
    for (const j of JOGOS) expect(r[j].dias).toBe(30);
  });
});
