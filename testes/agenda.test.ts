import { describe, expect, it } from "vitest";
import banco from "../src/conteudo/banco.json";
import {
  DIAS_PUBLICADOS,
  ehDificil,
  JANELA_DIFICIL_DIAS,
  montarAgenda,
  PRIMEIRO_DIA_DIFICIL,
  reprovadoNoTamanho,
} from "../src/motor/agenda";
import type { Banco } from "../src/motor/tipos";

const b = banco as unknown as Banco;
const JOGOS = ["pbe", "nutricao", "medicina", "psicologia"] as const;
const agenda = (j: (typeof JOGOS)[number]) => montarAgenda(b.desafios.filter((d) => d.jogo === j), DIAS_PUBLICADOS[j]);

describe("agenda (regra do tamanho e E17)", () => {
  it.each(JOGOS)("%s: nenhum dia difícil nos dias 1 a 3", (j) => {
    expect(agenda(j).dias.slice(0, PRIMEIRO_DIA_DIFICIL - 1).filter(ehDificil)).toEqual([]);
  });
  it.each(JOGOS)("%s: no máximo um dia difícil em qualquer janela de 10 dias", (j) => {
    const { dias } = agenda(j);
    for (let i = 0; i < dias.length; i++) {
      expect(dias.slice(i, i + JANELA_DIFICIL_DIAS).filter(ehDificil).length, `dias ${i + 1} a ${i + 10}`).toBeLessThanOrEqual(1);
    }
  });
  it.each(JOGOS)("%s: nenhum desafio reprovado no tamanho entra na agenda", (j) => {
    expect(agenda(j).dias.filter(reprovadoNoTamanho)).toEqual([]);
  });
  it.each(JOGOS)("%s: sem termo repetido e sem dois níveis 3 seguidos", (j) => {
    const { dias, foraDaAgenda } = agenda(j);
    expect(new Set(dias.map((d) => d.id)).size).toBe(dias.length);
    expect(dias.length + foraDaAgenda.length).toBe(b.desafios.filter((d) => d.jogo === j && d.status !== "retirado").length);
    for (let i = 1; i < dias.length; i++) expect(dias[i].nivel === 3 && dias[i - 1].nivel === 3).toBe(false);
  });
  it("registra quantos dias cada jogo cobre e quantos desafios esperam", () => {
    const r = Object.fromEntries(JOGOS.map((j) => { const a = agenda(j); return [j, { dias: a.dias.length, fora: a.foraDaAgenda.map((d) => d.id) }]; }));
    console.log(JSON.stringify(r));
    for (const j of JOGOS) expect(r[j].dias).toBeGreaterThanOrEqual(30);
  });
});
