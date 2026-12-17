// Filtro leve: recusa o que claramente não é palavra, sem gastar tentativa.
import { describe, expect, it } from "vitest";
import bancoJson from "../src/conteudo/banco.json";
import { motivoNaoPalavra, parecePalavra } from "../src/motor/filtro";
import { normalizar } from "../src/motor/normalizar";
import { ServidorLocal } from "../src/motor/servidor";
import { segmentarResposta, totalLetras } from "../src/motor/termo";
import type { Banco } from "../src/motor/tipos";

const banco = bancoJson as unknown as Banco;

describe("filtro de palavras", () => {
  it("nenhuma resposta do banco é recusada", () => {
    for (const d of banco.desafios) {
      const segs = segmentarResposta(d.termo.exibicao);
      const tamanhos = segs.flatMap((s) => (s.tipo === "letras" ? [s.normalizado.length] : []));
      const letras = segs.map((s) => (s.tipo === "letras" ? s.normalizado : "")).join("");
      expect(parecePalavra(letras, tamanhos), d.id).toBe(true);
    }
  });

  it("nenhuma palavra das dicas e explicações é recusada, fora siglas e nomes estrangeiros", () => {
    const textos = banco.desafios.flatMap((d) => [...d.dicas.map((x) => x.texto), JSON.stringify(d.explicacao)]);
    const palavras = new Set(textos.flatMap((t) => normalizar(t).split(/[^A-Z]+/)).filter((w) => w.length >= 3));
    const recusadas = [...palavras].filter((w) => motivoNaoPalavra(w) && motivoNaoPalavra(w) !== "sem_vogal");
    // Sobram só termos estrangeiros com cinco consoantes seguidas, se houver.
    for (const w of recusadas) expect(motivoNaoPalavra(w), w).toBe("consoantes_demais");
  });

  it.each([
    "BANANA", "ACABADA", "ESSES", "ARARAQUARA", "PIAUIENSE", "TRANSPLANTE", "PERSPECTIVA", "EXEGESE",
    "PROPERTY", "INSTRUMENTO", "SUBSTRATO", "PSICOLOGIA", "CHIUAUA", "ABACAXI", "INTERSTICIAL",
  ])("aceita %s", (w) => expect(motivoNaoPalavra(w)).toBeNull());

  it.each([
    ["AAAAAAAA", "letra_tripla"], ["BBBBB", "sem_vogal"], ["QWRTPSDF", "sem_vogal"], ["ABRSTPLK", "consoantes_demais"],
    ["AEIOUAEI", "vogais_demais"], ["ABABAB", "pouca_variedade"], ["ABCDEFGO", "sequencia"], ["AQWERTYO", "sequencia"],
    ["ASDFGOLA", "sequencia"], ["EEEBANAN", "letra_tripla"],
  ])("recusa %s (%s)", (w, m) => expect(motivoNaoPalavra(w)).toBe(m));

  it("respeita as palavras da resposta: cada pedaço é julgado sozinho", () => {
    expect(parecePalavra("DEMAIS", [2, 4])).toBe(true); // "DE" curto não precisa de vogal… e tem
    expect(parecePalavra("ABCAZUL", [3, 4])).toBe(true); // ABC + AZUL: nenhum trecho de quatro
    expect(parecePalavra("CASABBBB", [4, 4])).toBe(false);
  });
});

describe("filtro no servidor", () => {
  const srv = new ServidorLocal({ banco, lancamento: "2026-12-16", relogio: () => new Date("2026-12-16T15:00:00Z") });
  const h = srv.hojeSync("pbe");
  const n = totalLetras(h.segmentos);

  it("recusa sem gastar tentativa e mantém o que já foi jogado", () => {
    const r = srv.palpiteSync("pbe", h.agendaId, ["Z".repeat(n)]);
    expect(r.valido).toBe(false);
    expect(r.motivo).toBe("nao_parece_palavra");
    expect(r.avaliacoes).toHaveLength(0);
  });

  it("palpite anterior que não parece palavra invalida o pedido (estado adulterado)", () => {
    const r = srv.palpiteSync("pbe", h.agendaId, ["Z".repeat(n), "Z".repeat(n)]);
    expect(r.valido).toBe(false);
    expect(r.avaliacoes).toHaveLength(0);
  });
});
