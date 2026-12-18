import { REGRAS_ESPEC_01 } from "../src/motor/config";
import { describe, expect, it } from "vitest";
import { avaliar, coresDoTeclado } from "../src/motor/avaliar";
import { normalizar, soLetras, teclaParaLetra } from "../src/motor/normalizar";
import {
  letrasExibicao,
  letrasJogaveis,
  segmentarResposta,
  segmentosPublicos,
  totalLetras,
} from "../src/motor/termo";
import { dataSP, diasEntre, proximaVirada, somarDias } from "../src/motor/dia";
import {
  calcularEstatisticas,
  pontosDoMes,
  sequencias,
  textoCompartilhar,
} from "../src/motor/estatisticas";
import type { Cor } from "../src/motor/tipos";

const V: Cor = "verde";
const A: Cor = "amarelo";
const R: Cor = "vermelho";

describe("avaliar: duas passagens, letras repetidas (E8)", () => {
  it("exemplo da especificação: DESFECHO x EVIDENTE", () => {
    expect(avaliar("DESFECHO", "EVIDENTE")).toEqual([A, R, R, A, V, R, R, R]);
  });
  it("tudo certo", () => {
    expect(avaliar("PLACEBO", "PLACEBO")).toEqual([V, V, V, V, V, V, V]);
  });
  it("nenhuma letra", () => {
    expect(avaliar("SEPSE", "RIGOR")).toEqual([R, R, R, R, R]);
  });
  it("letra repetida no palpite e única na resposta: só a primeira fica amarela", () => {
    // resposta tem um A; palpite tem dois A fora de lugar
    expect(avaliar("BRAVO", "AABCD")).toEqual([A, R, A, R, R]);
  });
  it("verde consome antes do amarelo, mesmo à direita", () => {
    // resposta ABBEY? Usar forma em português: resposta CASCA, palpite AAAAA
    expect(avaliar("CASCA", "AAAAA")).toEqual([R, V, R, R, V]);
  });
  it("três repetições no palpite, duas na resposta", () => {
    // resposta: SEPSE (S,E,P,S,E). palpite: SSSXX -> S verde na 1, S amarelo (sobra 1 S), terceiro S vermelho
    expect(avaliar("SEPSE", "SSSXX")).toEqual([V, A, R, R, R]);
  });
  it("letra repetida: os verdes consomem todo o estoque e as outras cópias ficam vermelhas", () => {
    // ANSIEDADE tem D nas posições 6 e 8 (contando de 1): as duas ficam verdes, as outras D ficam vermelhas.
    expect(avaliar("ANSIEDADE", "ADDDDDDDD")).toEqual([V, R, R, R, R, V, R, V, R]);
    // Com um D a menos no lugar certo, sobra um D no estoque: o primeiro D fora do lugar fica amarelo.
    expect(avaliar("ANSIEDADE", "ADDDDXXDX")).toEqual([V, A, R, R, R, R, R, V, R]);
  });
  it("tamanhos diferentes é erro de programação", () => {
    expect(() => avaliar("ABC", "AB")).toThrow();
  });
  it("teclado guarda a melhor cor", () => {
    const m = coresDoTeclado(["EVIDENTE", "DESFECHO"], [avaliar("DESFECHO", "EVIDENTE"), avaliar("DESFECHO", "DESFECHO")]);
    expect(m.get("E")).toBe(V);
    expect(m.get("V")).toBe(R);
    expect(m.get("D")).toBe(V);
    const m2 = coresDoTeclado(["EVIDENTE"], [avaliar("DESFECHO", "EVIDENTE")]);
    expect(m2.get("E")).toBe(V);
    expect(m2.get("D")).toBe(A);
  });
});

describe("normalização (E5)", () => {
  it("tira acento e cedilha", () => {
    expect(normalizar("Confiança")).toBe("CONFIANCA");
    expect(normalizar("pré-diabetes")).toBe("PRE-DIABETES");
    expect(soLetras("Significância estatística")).toBe("SIGNIFICANCIAESTATISTICA");
  });
  it("aceita texto já decomposto (NFD)", () => {
    expect(soLetras("Ruminação")).toBe("RUMINACAO");
  });
  it("tecla vira letra", () => {
    expect(teclaParaLetra("ç")).toBe("C");
    expect(teclaParaLetra("á")).toBe("A");
    expect(teclaParaLetra("z")).toBe("Z");
    expect(teclaParaLetra("1")).toBeNull();
    expect(teclaParaLetra("Enter")).toBeNull();
    expect(teclaParaLetra(" ")).toBeNull();
  });
});

describe("segmentos da grade (E4, E6, D4)", () => {
  it("uma palavra", () => {
    const s = segmentarResposta("Ruminação");
    expect(segmentosPublicos(s)).toEqual([{ tipo: "letras", tamanho: 9 }]);
    expect(letrasExibicao(s).join("")).toBe("RUMINAÇÃO");
  });
  it("palavra de ligação vem fixa", () => {
    const s = segmentarResposta("Intervalo de confiança");
    expect(segmentosPublicos(s)).toEqual([
      { tipo: "letras", tamanho: 9 },
      { tipo: "fixo", texto: "DE" },
      { tipo: "letras", tamanho: 9 },
    ]);
    expect(letrasJogaveis(s)).toBe("INTERVALOCONFIANCA");
    expect(letrasExibicao(s)).toHaveLength(18);
    expect(letrasExibicao(s)[17]).toBe("A");
    expect(letrasExibicao(s)[16]).toBe("Ç");
  });
  it("hífen vem fixo", () => {
    const s = segmentarResposta("Pré-diabetes");
    expect(segmentosPublicos(s)).toEqual([
      { tipo: "letras", tamanho: 3 },
      { tipo: "fixo", texto: "-" },
      { tipo: "letras", tamanho: 8 },
    ]);
    expect(letrasExibicao(s)[2]).toBe("É");
  });
  it("duas palavras sem ligação", () => {
    const s = segmentarResposta("Fibra alimentar");
    expect(segmentosPublicos(s)).toEqual([
      { tipo: "letras", tamanho: 5 },
      { tipo: "letras", tamanho: 9 },
    ]);
    expect(totalLetras(segmentosPublicos(s))).toBe(14);
  });
  it("palavra de ligação no começo ou no fim não é fixa", () => {
    const s = segmentarResposta("E coli");
    expect(segmentosPublicos(s)[0]).toEqual({ tipo: "letras", tamanho: 1 });
  });
});

describe("dia de São Paulo (E15)", () => {
  it("vira às 00:00 de São Paulo, não à meia-noite UTC", () => {
    expect(dataSP(new Date("2026-12-16T02:59:59Z"))).toBe("2026-12-15");
    expect(dataSP(new Date("2026-12-16T03:00:00Z"))).toBe("2026-12-16");
    expect(dataSP(new Date("2026-12-16T23:59:00Z"))).toBe("2026-12-16");
  });
  it("próxima virada", () => {
    expect(proximaVirada(new Date("2026-12-16T12:00:00Z")).toISOString()).toBe("2026-12-17T03:00:00.000Z");
    expect(proximaVirada(new Date("2026-12-16T02:30:00Z")).toISOString()).toBe("2026-12-16T03:00:00.000Z");
  });
  it("aritmética de datas atravessa mês e ano", () => {
    expect(somarDias("2026-12-31", 1)).toBe("2027-01-01");
    expect(somarDias("2027-03-01", -1)).toBe("2027-02-28");
    expect(diasEntre("2026-12-16", "2027-01-15")).toBe(30);
  });
});

describe("sequência e estatísticas (E18, E19, E22)", () => {
  it("errar não zera; faltar um dia zera", () => {
    expect(sequencias(["2026-12-10", "2026-12-11", "2026-12-12"], "2026-12-12")).toEqual({ atual: 3, recorde: 3 });
    expect(sequencias(["2026-12-10", "2026-12-11", "2026-12-12"], "2026-12-13")).toEqual({ atual: 3, recorde: 3 });
    expect(sequencias(["2026-12-10", "2026-12-11", "2026-12-12"], "2026-12-14")).toEqual({ atual: 0, recorde: 3 });
    expect(sequencias(["2026-12-01", "2026-12-03", "2026-12-04"], "2026-12-04")).toEqual({ atual: 2, recorde: 2 });
  });
  it("estatísticas a partir das partidas", () => {
    const e = calcularEstatisticas(
      [
        { data: "2026-12-14", status: "ganhou", tentativas: 3 },
        { data: "2026-12-15", status: "perdeu", tentativas: 6 },
        { data: "2026-12-16", status: "ganhou", tentativas: 1 },
        { data: "2026-12-17", status: "jogando", tentativas: 2 },
      ],
      "2026-12-17",
      "dias_jogados",
    );
    expect(e.jogadas).toBe(3);
    expect(e.vitorias).toBe(2);
    expect(e.percentualAcerto).toBe(67);
    expect(e.sequenciaAtual).toBe(3);
    expect(e.diasNoMes).toBe(3);
    expect(e.distribuicao).toEqual([1, 0, 1, 0, 0, 0, 1]);
  });
  it("pontos do mês só contam partidas com conta conectada", () => {
    const r = pontosDoMes(
      [
        { data: "2026-12-14", status: "ganhou", tentativas: 3, origem: "servidor" },
        { data: "2026-12-15", status: "ganhou", tentativas: 1, origem: "aparelho" },
        { data: "2026-12-16", status: "perdeu", tentativas: 6, origem: "servidor" },
        { data: "2026-11-30", status: "ganhou", tentativas: 1, origem: "servidor" },
      ],
      "2026-12",
    );
    expect(r).toEqual({ pontos: 4, dias: 2 });
  });
});

describe("compartilhar (E20)", () => {
  it("grade sem letras, palavras separadas, sem link", () => {
    const t = textoCompartilhar({
      nomeJogo: "Evidência",
      numero: 37,
      status: "ganhou",
      tamanhos: [3, 2],
      avaliacoes: [
        [R, A, R, R, V],
        [V, V, V, V, V],
      ],
    });
    expect(t).toBe("Evidência nº 37, 2/6\n🟥🟨🟥  🟥🟩\n🟩🟩🟩  🟩🟩\nhttps://jogos.escolainterprete.com.br");
  });
  it("perdeu mostra X/6", () => {
    const t = textoCompartilhar({ nomeJogo: "Medicina", numero: 2, status: "perdeu", tamanhos: [5], avaliacoes: [[R, R, R, R, R]] });
    expect(t.split("\n")[0]).toBe("Medicina nº 2, X/6");
  });
});
