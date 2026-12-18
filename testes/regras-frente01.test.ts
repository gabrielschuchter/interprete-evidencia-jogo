// Casos e teste de propriedade trazidos da frente 01 (01-puzzles-diarios/referencia/teste.mjs
// e licoes-de-bugs.md). O motor do protótipo precisa concordar com a referência deles.
import { palpiteFalso } from "./palpite-falso";
import { describe, expect, it } from "vitest";
import { avaliar, coresDoTeclado } from "../src/motor/avaliar";
import { REGRAS_FRENTE_01, REGRAS_PADRAO } from "../src/motor/config";
import { dataSP, diasEntre, somarDias } from "../src/motor/dia";
import { calcularEstatisticas, sequenciasDeVitorias, textoCompartilhar } from "../src/motor/estatisticas";
import { ServidorLocal, dataDoNumero, desafioDoDia } from "../src/motor/servidor";
import { letrasJogaveis, segmentarResposta } from "../src/motor/termo";
import type { Banco, Cor } from "../src/motor/tipos";
import bancoReal from "../src/conteudo/banco.json";

const mapa: Record<string, Cor> = { certa: "verde", deslocada: "amarelo", ausente: "vermelho" };

/** Implementação ingênua da frente 01: para cada letra, procura um par ainda livre. */
function referencia(p: string, r: string): Cor[] {
  const out: (Cor | undefined)[] = [];
  const usado = new Array(r.length).fill(false);
  for (let i = 0; i < p.length; i++) if (p[i] === r[i]) { out[i] = "verde"; usado[i] = true; }
  for (let i = 0; i < p.length; i++) {
    if (out[i]) continue;
    const j = [...r].findIndex((c, k) => !usado[k] && c === p[i] && p[k] !== r[k]);
    if (j >= 0) { usado[j] = true; out[i] = "amarelo"; } else out[i] = "vermelho";
  }
  return out as Cor[];
}

/** Gerador pseudoaleatório com semente, para o teste ser reproduzível. */
function gerador(semente: number) {
  let s = semente >>> 0;
  return () => ((s = (Math.imul(s, 1664525) + 1013904223) >>> 0) / 2 ** 32);
}

describe("cores: casos da frente 01", () => {
  it("ALVO × OOOO, SOLO × OSSO, ABEEC × EEEAA", () => {
    expect(avaliar("ALVO", "OOOO")).toEqual(["vermelho", "vermelho", "vermelho", "verde"]);
    expect(avaliar("SOLO", "OSSO")).toEqual(["amarelo", "amarelo", "vermelho", "verde"]);
    expect(avaliar("ABEEC", "EEEAA")).toEqual(["amarelo", "vermelho", "verde", "amarelo", "vermelho"]);
    void mapa;
  });
  it("teclado nunca rebaixa uma tecla", () => {
    const t = coresDoTeclado(["AB", "BA"], [["verde", "vermelho"], ["vermelho", "amarelo"]]);
    expect(t.get("A")).toBe("verde");
    expect(t.get("B")).toBe("vermelho");
  });
  it("letra que aparece em duas palavras de um termo com espaço", () => {
    const r = letrasJogaveis(segmentarResposta("Intervalo de confiança"));
    expect(r).toBe("INTERVALOCONFIANCA");
    // N aparece 3 vezes na resposta (INTERVALO, CONFIANCA x2)
    const cores = avaliar(r, "NNNNNNNNNXXXXXXXXX");
    expect(cores.filter((c) => c !== "vermelho").length).toBe(3);
  });
  it("20 mil pares aleatórios concordam com a referência ingênua", () => {
    const rnd = gerador(20261216);
    for (let k = 0; k < 20000; k++) {
      const n = 1 + Math.floor(rnd() * 12);
      const g = () => Array.from({ length: n }, () => "ABC"[Math.floor(rnd() * 3)]).join("");
      const p = g();
      const r = g();
      expect(avaliar(r, p), `${p} × ${r}`).toEqual(referencia(p, r));
    }
  });
});

describe("dia do jogo: testes obrigatórios da frente 01", () => {
  it("23h59 e 00h00 em São Paulo, vistos de qualquer fuso", () => {
    expect(dataSP(new Date("2026-12-17T02:59:59Z"))).toBe("2026-12-16");
    expect(dataSP(new Date("2026-12-17T03:00:00Z"))).toBe("2026-12-17");
    // Mesmo instante: em Tóquio já é dia 17 de manhã, em Lisboa 03h de 17; o jogo segue São Paulo.
    expect(dataSP(new Date("2026-12-17T02:30:00Z"))).toBe("2026-12-16");
  });
  it("viradas de mês, de ano e 29/02", () => {
    expect(dataSP(new Date("2027-01-01T02:59:00Z"))).toBe("2026-12-31");
    expect(dataSP(new Date("2027-01-01T03:00:00Z"))).toBe("2027-01-01");
    expect(somarDias("2028-02-28", 1)).toBe("2028-02-29");
    expect(diasEntre("2028-02-28", "2028-03-01")).toBe(2);
    expect(diasEntre("2026-12-14", "2027-01-01")).toBe(18);
  });
  it("os próximos 60 dias têm desafio nos quatro jogos", () => {
    const banco = bancoReal as unknown as Banco;
    for (let n = 1; n <= 60; n++) {
      for (const jogo of ["pbe", "nutricao", "medicina", "psicologia"] as const) {
        expect(desafioDoDia(banco, jogo, "2026-12-16", dataDoNumero("2026-12-16", n))).toBeTruthy();
      }
    }
  });
});

describe("sequência de vitórias (alternativa da frente 01, D15)", () => {
  const P = (data: string, status: "ganhou" | "perdeu") => ({ data, status, tentativas: 3 });
  it("dia pulado zera", () => {
    expect(sequenciasDeVitorias([P("2026-12-10", "ganhou"), P("2026-12-12", "ganhou")], "2026-12-12").atual).toBe(1);
  });
  it("vitória ontem e hoje conta 2", () => {
    expect(sequenciasDeVitorias([P("2026-12-11", "ganhou"), P("2026-12-12", "ganhou")], "2026-12-12").atual).toBe(2);
  });
  it("derrota ontem e vitória hoje conta 1", () => {
    expect(sequenciasDeVitorias([P("2026-12-11", "perdeu"), P("2026-12-12", "ganhou")], "2026-12-12").atual).toBe(1);
  });
  it("derrota hoje zera na hora; hoje ainda não jogado mantém a de ontem", () => {
    expect(sequenciasDeVitorias([P("2026-12-11", "ganhou"), P("2026-12-12", "perdeu")], "2026-12-12").atual).toBe(0);
    expect(sequenciasDeVitorias([P("2026-12-11", "ganhou")], "2026-12-12").atual).toBe(1);
  });
  it("estatística usa o modo configurado", () => {
    const ps = [P("2026-12-11", "ganhou"), P("2026-12-12", "perdeu")];
    expect(calcularEstatisticas(ps, "2026-12-12", "vitorias").sequenciaAtual).toBe(0);
    expect(calcularEstatisticas(ps, "2026-12-12", "dias_jogados").sequenciaAtual).toBe(2);
  });
});

describe("palpite repetido e compartilhar (padrão da frente 01)", () => {
  const banco = bancoReal as unknown as Banco;
  const srv = new ServidorLocal({ banco, lancamento: "2026-12-16", relogio: () => new Date("2026-12-16T15:00:00Z") });
  it("palpite igual a um anterior é recusado sem gastar tentativa", () => {
    const h = srv.hojeSync("psicologia");
    const n = h.segmentos.reduce((s, x) => s + (x.tipo === "letras" ? x.tamanho : 0), 0);
    const p = palpiteFalso(n);
    const r = srv.palpiteSync("psicologia", h.agendaId, [p, p]);
    expect(r.valido).toBe(false);
    expect(r.motivo).toBe("palpite_repetido");
    expect(r.avaliacoes.length).toBe(1);
  });
  it("variante da frente 01: ⬛ para ausente, um espaço entre palavras", () => {
    const t = textoCompartilhar({
      nomeJogo: "Evidência",
      numero: 3,
      status: "ganhou",
      tamanhos: [2, 2],
      avaliacoes: [["vermelho", "amarelo", "vermelho", "verde"], ["verde", "verde", "verde", "verde"]],
      regras: REGRAS_FRENTE_01,
    });
    expect(t).toBe("Evidência nº 3, 2/6\n⬛🟨 ⬛🟩\n🟩🟩 🟩🟩\nhttps://jogos.escolainterprete.com.br");
    expect(REGRAS_PADRAO.linkCompartilhar).toBe("https://jogos.escolainterprete.com.br");
  });
});
