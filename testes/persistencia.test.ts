// Armazenamento local, migração de versão, sessão, conta simulada e importação (arquitetura 8).
import { palpiteFalso } from "./palpite-falso";
import { describe, expect, it } from "vitest";
import { Sessao } from "../src/app/sessao";
import { ServidorLocal, desafioDoDia } from "../src/motor/servidor";
import { letrasJogaveis, segmentarResposta } from "../src/motor/termo";
import type { Banco, JogoId } from "../src/motor/tipos";
import { ArmazenamentoMemoria, ArmazenamentoNavegador } from "../src/persistencia/armazenamento";
import { migrar } from "../src/persistencia/formato";
import bancoJson from "../src/conteudo/banco.json";

const banco = bancoJson as unknown as Banco;
const LANC = "2026-12-16";

function relogioMovel(iso: string) {
  let t = new Date(iso);
  return { agora: () => t, ir: (novo: string) => (t = new Date(novo)) };
}
function montar(iso: string) {
  const r = relogioMovel(iso);
  const api = new ServidorLocal({ banco, lancamento: LANC, relogio: r.agora });
  let sessaoGuardada: string | null = null;
  const guarda = { ler: () => sessaoGuardada, gravar: (v: string | null) => void (sessaoGuardada = v) };
  const aparelho = new ArmazenamentoMemoria();
  const nuvem = new ArmazenamentoMemoria();
  const s = new Sessao(api, aparelho, nuvem, r.agora, undefined, guarda);
  return { s, r, aparelho, nuvem, guarda };
}
const resposta = (jogo: JogoId, data: string) => letrasJogaveis(segmentarResposta(desafioDoDia(banco, jogo, LANC, data).termo.exibicao));
const lixo = (n: number, k: number, r?: string) => palpiteFalso(n, k + 1, r);

describe("formato local", () => {
  it("dado corrompido vira estado vazio", () => {
    expect(migrar("lixo").partidas).toEqual({});
    expect(migrar({ versao: 99 }).partidas).toEqual({});
    expect(migrar({ versao: 2, partidas: { "x:1": { palpites: ["A"] }, "pbe:2026-12-16": { palpites: [{ letras: "abc" }] } } }).partidas).toEqual({
      "pbe:2026-12-16": { palpites: [] },
    });
  });
  it("versão 1 (com cores e status) migra para 2 mantendo só os palpites", () => {
    const e = migrar({
      versao: 1,
      partidas: { pbe: { "2026-12-16": { palpites: ["CEGAMENTO"], avaliacoes: [["verde"]], status: "ganhou", terminadaEm: "2026-12-16T12:00:00Z" } } },
      preferencias: { altoContraste: true, viuComoJogar: true },
      migradoPara: null,
    });
    expect(e.versao).toBe(2);
    expect(e.partidas["pbe:2026-12-16"]).toEqual({ palpites: [{ letras: "CEGAMENTO", em: "2026-12-16T12:00:00Z" }] });
    expect(e.preferencias.altoContraste).toBe(true);
  });
  it("navegador sem localStorage não derruba: guarda em memória e avisa", () => {
    const a = new ArmazenamentoNavegador("k", null);
    expect(a.persistente).toBe(false);
    const e = a.ler();
    e.preferencias.viuComoJogar = true;
    a.gravar(e);
    expect(a.ler().preferencias.viuComoJogar).toBe(true);
  });
  it("JSON quebrado no localStorage não derruba", () => {
    const mapa = new Map<string, string>([["k", "{quebrado"]]);
    const ls = { getItem: (k: string) => mapa.get(k) ?? null, setItem: (k: string, v: string) => void mapa.set(k, v) } as unknown as Storage;
    expect(new ArmazenamentoNavegador("k", ls).ler().partidas).toEqual({});
  });
});

describe("sessão sem conta", () => {
  it("joga, recarrega e retoma do mesmo ponto; guarda só letras e hora", async () => {
    const { s, aparelho, r } = montar("2026-12-16T14:00:00Z");
    let e = await s.abrir("pbe");
    const n = letrasJogaveis(segmentarResposta(desafioDoDia(banco, "pbe", LANC, "2026-12-16").termo.exibicao)).length;
    e = (await s.jogar(e, lixo(n, 0))).estado;
    expect(e.dicas.length).toBe(2);
    const salvo = aparelho.ler();
    expect(salvo.partidas["pbe:2026-12-16"].palpites[0]).toEqual({ letras: lixo(n, 0), em: "2026-12-16T14:00:00.000Z" });
    expect(JSON.stringify(salvo.partidas)).not.toContain("verde");
    const outra = new Sessao(new ServidorLocal({ banco, lancamento: LANC, relogio: r.agora }), aparelho, new ArmazenamentoMemoria(), r.agora, undefined, { ler: () => null, gravar: () => {} });
    const e2 = await outra.abrir("pbe");
    expect(e2.palpites).toEqual([lixo(n, 0)]);
    expect(e2.avaliacoes.length).toBe(1);
  });
  it("palpite recusado não é gravado", async () => {
    const { s, aparelho } = montar("2026-12-16T14:00:00Z");
    const e = await s.abrir("pbe");
    const r = await s.jogar(e, "AB");
    expect(r.recusa).toBe("tamanho_errado");
    expect(aparelho.ler().partidas["pbe:2026-12-16"]).toBeUndefined();
  });
  it("vitória entra na estatística e na sequência; derrota no dia seguinte zera a sequência", async () => {
    const { s, r } = montar("2026-12-16T14:00:00Z");
    let e = await s.abrir("medicina");
    e = (await s.jogar(e, resposta("medicina", "2026-12-16"))).estado;
    expect(e.status).toBe("ganhou");
    r.ir("2026-12-17T14:00:00Z");
    let e2 = await s.abrir("medicina");
    expect(e2.data).toBe("2026-12-17");
    const n = resposta("medicina", "2026-12-17").length;
    for (let k = 0; k < 6; k++) e2 = (await s.jogar(e2, lixo(n, k, resposta("medicina", "2026-12-17")))).estado;
    expect(e2.status).toBe("perdeu");
    const est = s.estatisticas("medicina");
    expect(est.jogadas).toBe(2);
    expect(est.vitorias).toBe(1);
    expect(est.sequenciaAtual).toBe(0); // 18/12/2026: errar no termo do dia zera
    expect(est.recordeSequencia).toBe(1);
    expect(est.distribuicao).toEqual([1, 0, 0, 0, 0, 0, 1]);
  });
  it("partida começada às 23:50 continua depois da meia-noite e fecha às 00:30", async () => {
    const { s, r } = montar("2026-12-17T02:50:00Z"); // 23:50 de 16/12 em SP
    let e = await s.abrir("psicologia");
    const n = resposta("psicologia", "2026-12-16").length;
    e = (await s.jogar(e, lixo(n, 0))).estado;
    r.ir("2026-12-17T03:20:00Z"); // 00:20 de 17/12
    let e2 = await s.abrir("psicologia");
    expect(e2.data).toBe("2026-12-16");
    expect(e2.deOntem).toBe(true);
    e2 = (await s.jogar(e2, resposta("psicologia", "2026-12-16"))).estado;
    expect(e2.status).toBe("ganhou");
    // Terminada a de ontem, o jogo abre o termo de hoje.
    expect((await s.abrir("psicologia")).data).toBe("2026-12-17");
    // Outra partida de ontem, abandonada: depois de 00:30 não volta.
    const { s: s2, r: r2 } = montar("2026-12-17T02:55:00Z");
    let f = await s2.abrir("pbe");
    f = (await s2.jogar(f, lixo(resposta("pbe", "2026-12-16").length, 0))).estado;
    r2.ir("2026-12-17T03:31:00Z");
    expect((await s2.abrir("pbe")).data).toBe("2026-12-17");
  });
});

describe("concorrência: duas abas na mesma partida (arquitetura 5.2 e 12, versão 0.3)", () => {
  // Duas abas são duas sessões sobre o mesmo armazenamento, cada uma com o seu estado de tela.
  function duasAbas(iso: string, comConta: boolean) {
    const r = relogioMovel(iso);
    const api = new ServidorLocal({ banco, lancamento: LANC, relogio: r.agora });
    const aparelho = new ArmazenamentoMemoria();
    const nuvem = new ArmazenamentoMemoria();
    let guardado: string | null = null;
    const guarda = { ler: () => guardado, gravar: (v: string | null) => void (guardado = v) };
    const a = new Sessao(api, aparelho, nuvem, r.agora, undefined, guarda);
    if (comConta) a.entrar();
    const b = new Sessao(api, aparelho, nuvem, r.agora, undefined, guarda);
    return { a, b, aparelho, nuvem };
  }
  it.each([[false], [true]])("palpite depois da vitória em outra aba é recusado (com conta: %s)", async (comConta) => {
    const { a, b } = duasAbas("2026-12-16T15:00:00Z", comConta);
    const ea = await a.abrir("pbe");
    const eb = await b.abrir("pbe");
    const certo = resposta("pbe", "2026-12-16");
    expect((await a.jogar(ea, certo)).estado.status).toBe("ganhou");
    const rb = await b.jogar(eb, lixo(certo.length, 0));
    expect(rb.recusa).toBe("partida_encerrada");
    expect(rb.estado.status).toBe("ganhou"); // a aba B passa a mostrar a vitória
    const repo = comConta ? b.repo : b.aparelho;
    expect(repo.partida("pbe:2026-12-16")?.palpites.map((p) => p.letras)).toEqual([certo]);
  });
  it("duas abas mandando palpite ao mesmo tempo: entra um; a outra é atualizada e o palpite dela volta para ser mandado de novo", async () => {
    const { a, b } = duasAbas("2026-12-16T15:00:00Z", true);
    const ea = await a.abrir("pbe");
    const eb = await b.abrir("pbe");
    const n = resposta("pbe", "2026-12-16").length;
    const certo = resposta("pbe", "2026-12-16");
    const [ra, rb] = await Promise.all([a.jogar(ea, lixo(n, 0, certo)), b.jogar(eb, lixo(n, 1, certo))]);
    const gravados = a.repo.partida("pbe:2026-12-16")!.palpites.map((p) => p.letras);
    expect(gravados.length).toBe(1); // nunca dois palpites gravados sobre a mesma tela antiga
    const recusada = [ra, rb].find((x) => x.recusa);
    expect(recusada?.recusa).toBe("outra_aba");
    expect(recusada?.estado.palpites).toEqual(gravados); // a aba atrasada passa a mostrar o gravado
    // Mandado de novo sobre a tela atualizada, entra como segundo palpite.
    const outro = recusada === ra ? a : b;
    const depois = await outro.jogar(recusada!.estado, recusada === ra ? lixo(n, 0, certo) : lixo(n, 1, certo));
    expect(depois.recusa).toBeUndefined();
    expect(a.repo.partida("pbe:2026-12-16")!.palpites.length).toBe(2);
  });
  it("aba atrasada que repete o palpite que a outra já mandou é recusada sem gastar tentativa", async () => {
    const { a, b } = duasAbas("2026-12-16T15:00:00Z", false);
    const ea = await a.abrir("pbe");
    const eb = await b.abrir("pbe");
    const n = resposta("pbe", "2026-12-16").length;
    await a.jogar(ea, lixo(n, 0));
    const rb = await b.jogar(eb, lixo(n, 0));
    expect(rb.recusa).toBe("outra_aba");
    expect(rb.estado.palpites).toEqual([lixo(n, 0)]);
    const rb2 = await b.jogar(rb.estado, lixo(n, 0));
    expect(rb2.recusa).toBe("palpite_repetido");
    expect(b.aparelho.partida("pbe:2026-12-16")!.palpites.length).toBe(1);
  });
  it("a partida guarda a versão do termo do primeiro palpite (E27 0.3)", async () => {
    const { s } = montar("2026-12-16T15:00:00Z");
    const e = await s.abrir("nutricao");
    await s.jogar(e, lixo(resposta("nutricao", "2026-12-16").length, 0));
    expect(s.aparelho.partida("nutricao:2026-12-16")?.versaoDesafio).toBe(desafioDoDia(banco, "nutricao", LANC, "2026-12-16").versao);
  });
});

describe("conta simulada e importação (arquitetura 8.2)", () => {
  it("importa partidas do aparelho como APARELHO, fora do ranking; segunda conta não reimporta", async () => {
    const { s, r, nuvem } = montar("2026-12-16T14:00:00Z");
    let e = await s.abrir("pbe");
    e = (await s.jogar(e, resposta("pbe", "2026-12-16"))).estado;
    expect(s.partidasParaImportar()).toBe(1);
    s.entrar();
    const imp = s.importar();
    expect(imp.importadas).toBe(1);
    expect(nuvem.ler().partidas["pbe:2026-12-16"].origem).toBe("APARELHO");
    expect(s.estatisticas("pbe").vitorias).toBe(1);
    expect(s.ranking("pbe")?.pontos).toBe(0);
    // Dia seguinte, jogando com a conta: conta no ranking.
    r.ir("2026-12-17T14:00:00Z");
    let e2 = await s.abrir("pbe");
    e2 = (await s.jogar(e2, resposta("pbe", "2026-12-17"))).estado;
    expect(nuvem.ler().partidas["pbe:2026-12-17"].origem).toBe("SERVIDOR");
    expect(s.ranking("pbe")).toEqual({ pontos: 6, dias: 1, mes: "2026-12" });
    expect(s.partidasParaImportar()).toBe(0);
    s.sair();
    expect(s.ranking("pbe")).toBeNull();
  });
  it("conta já com partida no dia: fica a da conta", async () => {
    const { s, nuvem } = montar("2026-12-16T14:00:00Z");
    s.entrar();
    let e = await s.abrir("nutricao");
    e = (await s.jogar(e, resposta("nutricao", "2026-12-16"))).estado;
    s.sair();
    let f = await s.abrir("nutricao");
    f = (await s.jogar(f, lixo(resposta("nutricao", "2026-12-16").length, 0))).estado;
    s.entrar();
    const imp = s.importar();
    expect(imp).toEqual({ importadas: 0, mantidasDaConta: 1 });
    expect(nuvem.ler().partidas["nutricao:2026-12-16"].origem).toBe("SERVIDOR");
  });
});
