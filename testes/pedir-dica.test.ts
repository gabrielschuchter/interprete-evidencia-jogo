// Trocar uma tentativa por uma dica: conta como erro, linha vermelha, próxima dica, não na última.
import { palpiteFalso } from "./palpite-falso";
import { describe, expect, it } from "vitest";
import bancoJson from "../src/conteudo/banco.json";
import { coresDoTeclado } from "../src/motor/avaliar";
import { ServidorLocal } from "../src/motor/servidor";
import { totalLetras } from "../src/motor/termo";
import { TENTATIVA_PULADA, type Banco } from "../src/motor/tipos";

const banco = bancoJson as unknown as Banco;
const srv = new ServidorLocal({ banco, lancamento: "2026-12-16", relogio: () => new Date("2026-12-16T15:00:00Z") });
const P = TENTATIVA_PULADA;

describe("pedir dica", () => {
  const h = srv.hojeSync("pbe");
  const n = totalLetras(h.segmentos);
  const errado = (k: number) => palpiteFalso(n, k + 1);

  it("a tentativa pulada vale, fica toda vermelha e libera a próxima dica", () => {
    const r = srv.palpiteSync("pbe", h.agendaId, [P]);
    expect(r.valido).toBe(true);
    expect(r.avaliacoes).toEqual([Array(n).fill("vermelho")]);
    expect(r.dicas).toHaveLength(2);
    expect(r.status).toBe("jogando");
    expect(r.resposta).toBeNull();
  });

  it("dá para pular mais de uma vez e misturar com palpites", () => {
    const r = srv.palpiteSync("pbe", h.agendaId, [P, errado(0), P, P]);
    expect(r.valido).toBe(true);
    expect(r.dicas).toHaveLength(5);
  });

  it("não vale na última tentativa", () => {
    const r = srv.palpiteSync("pbe", h.agendaId, [P, P, P, P, P, P]);
    expect(r.valido).toBe(false);
    expect(r.motivo).toBe("sem_dica");
    expect(r.avaliacoes).toHaveLength(5);
  });

  it("pulos contam para o fim da partida", () => {
    const r = srv.palpiteSync("pbe", h.agendaId, [P, P, P, P, P, errado(1)]);
    expect(r.status).toBe("perdeu");
    expect(r.resposta).not.toBeNull();
  });

  it("pulada no meio da lista não pode vir depois do fim", () => {
    const r = srv.palpiteSync("pbe", h.agendaId, [P, P, P, P, P, P, errado(1)]);
    expect(r.valido).toBe(false);
  });

  it("teclado ignora a tentativa pulada", () => {
    expect(coresDoTeclado([P], [Array(n).fill("vermelho")]).size).toBe(0);
  });
});
