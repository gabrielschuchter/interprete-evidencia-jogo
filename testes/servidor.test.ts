// O "servidor" local: segurança da resposta, escada de dicas, fim de partida, meia-noite,
// e uma partida completa com cada desafio do banco montado da frente 04.
import { palpiteFalso } from "./palpite-falso";
import { describe, expect, it } from "vitest";
import { ServidorLocal, dataDoNumero, desafioDoDia, montarExplicacao } from "../src/motor/servidor";
import { letrasJogaveis, segmentarResposta } from "../src/motor/termo";
import type { Banco, JogoId } from "../src/motor/tipos";
import bancoJson from "../src/conteudo/banco.json";

const banco = bancoJson as unknown as Banco;
const LANC = "2026-12-16";
const JOGOS: JogoId[] = ["pbe", "nutricao", "medicina", "psicologia"];
const em = (iso: string) => () => new Date(iso);
const tamanho = (srv: ServidorLocal, jogo: JogoId) =>
  srv.hojeSync(jogo).segmentos.reduce((s, x) => s + (x.tipo === "letras" ? x.tamanho : 0), 0);
const errado = (n: number, k: number, r?: string) => palpiteFalso(n, k + 1, r);
const resposta = (data: string, jogo: JogoId = "pbe") => letrasJogaveis(segmentarResposta(desafioDoDia(banco, jogo, LANC, data).termo.exibicao));

describe("servidor: a resposta não vaza antes do fim (P8)", () => {
  const srv = new ServidorLocal({ banco, lancamento: LANC, relogio: em("2026-12-16T15:00:00Z") });
  it.each(JOGOS)("%s: hoje não traz resposta, dicas futuras nem explicação", (jogo) => {
    const h = srv.hojeSync(jogo);
    const d = desafioDoDia(banco, jogo, LANC, h.data);
    const texto = JSON.stringify(h);
    expect(texto).not.toContain(d.termo.normalizado);
    expect(texto.toUpperCase()).not.toContain(d.termo.exibicao.toUpperCase());
    expect(h.dicas).toEqual([d.dicas[0].texto]);
    expect(texto).not.toContain(d.dicas[1].texto);
    expect(texto).not.toContain(d.explicacao.resumo);
  });
  it.each(JOGOS)("%s: cada palpite libera uma dica; resposta só no fim", (jogo) => {
    const h = srv.hojeSync(jogo);
    const n = tamanho(srv, jogo);
    const ps: string[] = [];
    for (let k = 0; k < 5; k++) {
      ps.push(errado(n, k + 20, resposta(h.data, jogo)));
      const r = srv.palpiteSync(jogo, h.agendaId, ps);
      expect(r.valido).toBe(true);
      expect(r.dicas.length).toBe(k + 2);
      expect(r.resposta).toBeNull();
      expect(r.explicacao).toBeNull();
    }
    ps.push(errado(n, 25, resposta(h.data, jogo)));
    const fim = srv.palpiteSync(jogo, h.agendaId, ps);
    expect(fim.status).toBe("perdeu");
    expect(fim.dicas.length).toBe(6);
    expect(fim.resposta).toBeTruthy();
    expect(fim.explicacao?.referencias.length).toBeGreaterThan(0);
    expect(srv.palpiteSync(jogo, h.agendaId, [...ps, errado(n, 1)]).motivo).toBe("partida_encerrada");
  });
});

describe("servidor: recusas sem custo", () => {
  const srv = new ServidorLocal({ banco, lancamento: LANC, relogio: em("2026-12-16T15:00:00Z") });
  const h = srv.hojeSync("pbe");
  const n = tamanho(srv, "pbe");
  it("tamanho errado, caractere inválido e repetido", () => {
    expect(srv.palpiteSync("pbe", h.agendaId, ["A"]).motivo).toBe("tamanho_errado");
    expect(srv.palpiteSync("pbe", h.agendaId, ["Á".padEnd(n, "A")]).motivo).toBe("caractere_invalido");
    expect(srv.palpiteSync("pbe", h.agendaId, [errado(n, 0), errado(n, 0)]).motivo).toBe("palpite_repetido");
  });
  it("palpite anterior adulterado invalida o pedido inteiro", () => {
    const r = srv.palpiteSync("pbe", h.agendaId, ["X", errado(n, 0)]);
    expect(r.valido).toBe(false);
    expect(r.avaliacoes).toEqual([]);
  });
  it("data futura é recusada", () => {
    expect(srv.palpiteSync("pbe", "pbe:2026-12-17", [errado(n, 0)]).motivo).toBe("desafio_inexistente");
  });
});

describe("servidor: meia-noite (E15, D7b, versão 0.3)", () => {
  const srvEm = (iso: string) => new ServidorLocal({ banco, lancamento: LANC, relogio: em(iso) });
  it("partida começada às 23:50 e terminada às 00:20 vale", () => {
    const s = srvEm("2026-12-17T02:50:00Z"); // 23:50 SP de 16
    const h = s.hojeSync("pbe");
    expect(h.data).toBe("2026-12-16");
    const n = tamanho(s, "pbe");
    const ps = [errado(n, 0)];
    expect(s.palpiteSync("pbe", h.agendaId, ps).valido).toBe(true);
    const meiaNoiteEVinte = srvEm("2026-12-17T03:20:00Z");
    expect(meiaNoiteEVinte.hojeSync("pbe").data).toBe("2026-12-17");
    const r = meiaNoiteEVinte.palpiteSync("pbe", h.agendaId, [...ps, resposta(h.data)]);
    expect(r.valido).toBe(true);
    expect(r.status).toBe("ganhou");
  });
  it("palpite de ontem às 00:31 é recusado", () => {
    const s = srvEm("2026-12-17T03:31:00Z");
    const id = "pbe:2026-12-16";
    const n = desafioDoDia(banco, "pbe", LANC, "2026-12-16").termo.normalizado.replace(/[^A-Z]/g, "").length;
    expect(s.palpiteSync("pbe", id, [errado(n, 0), errado(n, 1)]).motivo).toBe("dia_encerrado");
  });
  it("palpite de ontem sem partida começada é recusado, mesmo antes de 00:30", () => {
    const s = srvEm("2026-12-17T03:10:00Z"); // 00:10
    const id = "pbe:2026-12-16";
    const n = desafioDoDia(banco, "pbe", LANC, "2026-12-16").termo.normalizado.replace(/[^A-Z]/g, "").length;
    expect(s.palpiteSync("pbe", id, [errado(n, 0)]).motivo).toBe("dia_encerrado");
    // Releitura de uma partida já começada (um palpite gravado) continua possível.
    expect(s.palpiteSync("pbe", id, [errado(n, 0)], { reavaliar: true }).valido).toBe(true);
  });
  it("aba aberta de ontem sem partida: o termo de hoje é outro e o de ontem não aceita palpite novo", () => {
    const s = srvEm("2026-12-17T03:05:00Z");
    expect(s.hojeSync("pbe").agendaId).toBe("pbe:2026-12-17");
  });
  it("a resposta informa a versão do termo (E27 0.3)", () => {
    const s = srvEm("2026-12-16T15:00:00Z");
    const h = s.hojeSync("pbe");
    expect(h.versaoDesafio).toBe(desafioDoDia(banco, "pbe", LANC, h.data).versao);
    expect(s.palpiteSync("pbe", h.agendaId, [errado(tamanho(s, "pbe"), 0)]).versaoDesafio).toBe(h.versaoDesafio);
  });
});

describe("banco montado: todo desafio é jogável", () => {
  it.each(banco.desafios.map((d) => [d.id, d] as const))("%s", (_id, d) => {
    const segs = segmentarResposta(d.termo.exibicao);
    const resposta = letrasJogaveis(segs);
    expect(resposta).toBe(d.termo.normalizado.replace(/[^A-Z]/g, ""));
    expect(d.dicas.length).toBe(6);
    const ex = montarExplicacao(d, banco);
    expect(ex.referencias.length).toBeGreaterThan(0);
    ex.paragrafos.forEach((p) => expect(p.texto).not.toMatch(/\[ref:/));
  });
  it("cada jogo acerta de primeira em cada um dos 10 primeiros dias", () => {
    for (let num = 1; num <= 10; num++) {
      const data = dataDoNumero(LANC, num);
      const srv = new ServidorLocal({ banco, lancamento: LANC, relogio: em(`${data}T15:00:00Z`) });
      for (const jogo of JOGOS) {
        const d = desafioDoDia(banco, jogo, LANC, data);
        const r = srv.palpiteSync(jogo, srv.hojeSync(jogo).agendaId, [letrasJogaveis(segmentarResposta(d.termo.exibicao))]);
        expect(r.status).toBe("ganhou");
      }
    }
  });
  it("os 10 primeiros dias não repetem termo dentro de um jogo", () => {
    for (const jogo of JOGOS) {
      const ids = Array.from({ length: 10 }, (_, i) => desafioDoDia(banco, jogo, LANC, dataDoNumero(LANC, i + 1)).id);
      expect(new Set(ids).size).toBe(10);
    }
  });
});
