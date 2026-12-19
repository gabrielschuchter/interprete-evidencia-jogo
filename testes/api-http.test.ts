// O jogo pelo serviço HTTP: o dia segue o relógio do servidor (São Paulo), seja qual for a hora do
// aparelho; a página não recebe a resposta antes do fim; o arquivo da função está em dia.
import { palpiteFalso } from "./palpite-falso";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { Sessao } from "../src/app/sessao";
import { totalLetras } from "../src/motor/termo";
import { ApiHttp, ErroDoServidor, enderecoDaApi, type Buscar } from "../src/persistencia/api-http";
import { ArmazenamentoMemoria } from "../src/persistencia/armazenamento";
import { lerPedido, parametrosDoPedido } from "../src/servidor/http";
import { BANCO_DO_JOGO, ESTREIA, LANCAMENTO, tratadorDoJogo } from "../src/servidor/jogo";
import { aceitaTudo, desafioDoDia } from "../src/motor/servidor";
import { assinaturaDasFontes } from "../scripts/assinatura-api.mjs";

const SERVIDOR = "2026-12-20T15:00:00Z"; // meio-dia em São Paulo
const ligar = (servidorIso: string, aparelhoMs: number) => {
  const tratar = tratadorDoJogo(() => new Date(servidorIso), aceitaTudo);
  const buscar: Buscar = (url, init) => tratar(new Request(`http://local${url}`, { method: init.method }));
  return new ApiHttp("/api/jogo", buscar, () => aparelhoMs);
};
const errado = (n: number, k: number, r?: string) => palpiteFalso(n, k + 1, r);

describe("api http: relógio do servidor", () => {
  it("aparelho três dias adiantado continua no dia do servidor", async () => {
    const api = ligar(SERVIDOR, Date.parse("2026-12-23T23:00:00Z"));
    const h = await api.hoje("pbe");
    expect(h.data).toBe("2026-12-20");
    expect(Math.abs(api.agora().getTime() - Date.parse(SERVIDOR))).toBeLessThan(1000);
  });

  it("aparelho atrasado e em outro fuso também", async () => {
    const api = ligar("2026-12-21T02:59:00Z", Date.parse("2026-12-19T10:00:00Z")); // 23h59 de 20/12 em SP
    expect((await api.hoje("nutricao")).data).toBe("2026-12-20");
  });

  it("a sessão usa a hora do servidor para o resumo do dia", async () => {
    const api = ligar(SERVIDOR, Date.parse("2027-01-05T12:00:00Z"));
    await api.sincronizar();
    const s = new Sessao(api, new ArmazenamentoMemoria(), new ArmazenamentoMemoria(), api.agora);
    const e = await s.abrir("pbe");
    expect(e.data).toBe("2026-12-20");
    expect(s.resumoDeHoje("pbe").status).toBe("novo");
    await s.jogar(e, errado(totalLetras(e.segmentos), 0));
    expect(s.resumoDeHoje("pbe")).toEqual({ status: "jogando", tentativas: 1 });
  });

  it("dia futuro não abre, nem pelo acervo nem por palpite", async () => {
    const api = ligar(SERVIDOR, Date.parse("2026-12-30T12:00:00Z"));
    await expect(api.dia("pbe", "2026-12-21")).rejects.toBeInstanceOf(ErroDoServidor);
    const r = await api.palpite("pbe", "pbe:2026-12-21", ["ABCDE"]);
    expect(r.valido).toBe(false);
    expect(r.motivo).toBe("desafio_inexistente");
    const dias = await api.diasAnteriores("pbe");
    expect(dias[0].data).toBe("2026-12-19");
    expect(dias.every((d) => d.data < "2026-12-20" && d.data >= LANCAMENTO)).toBe(true);
  });

  it("dia que já passou abre pelo acervo", async () => {
    const api = ligar(SERVIDOR, 0);
    const d = await api.dia("medicina", "2026-12-10");
    expect(d.data).toBe("2026-12-10");
    expect(d.numero).toBe(10);
  });
});

describe("api http: a resposta só chega no fim", () => {
  it.each(["pbe", "nutricao", "medicina", "psicologia"] as const)("%s", async (jogo) => {
    const api = ligar(SERVIDOR, 0);
    const h = await api.hoje(jogo);
    const d = desafioDoDia(BANCO_DO_JOGO, jogo, LANCAMENTO, h.data, ESTREIA);
    expect(JSON.stringify(h)).not.toContain(d.termo.normalizado);
    const n = totalLetras(h.segmentos);
    const lista: string[] = [];
    for (let k = 0; k < 6; k++) {
      lista.push(errado(n, k, d.termo.normalizado));
      const r = await api.palpite(jogo, h.agendaId, [...lista]);
      expect(r.valido).toBe(true);
      if (k < 5) {
        expect(r.resposta).toBeNull();
        expect(r.explicacao).toBeNull();
        expect(JSON.stringify(r)).not.toContain(d.explicacao.resumo);
      } else {
        expect(r.status).toBe("perdeu");
        expect(r.resposta).not.toBeNull();
        expect(r.explicacao).not.toBeNull();
      }
    }
  });
});

describe("api http: pedidos malformados", () => {
  const tratar = tratadorDoJogo(() => new Date(SERVIDOR), aceitaTudo);
  const get = (q: string) => tratar(new Request(`http://local/api/jogo?${q}`));

  it("só aceita GET", async () => {
    const r = await tratar(new Request("http://local/api/jogo?acao=hora", { method: "POST", body: "{}" }));
    expect(r.status).toBe(405);
    expect(r.headers.get("allow")).toBe("GET");
  });
  it("recusa ação ou jogo desconhecidos, data torta e endereço enorme", async () => {
    expect((await get("acao=banco")).status).toBe(400);
    expect((await get("acao=hoje&jogo=outro")).status).toBe(400);
    expect((await get("acao=dia&jogo=pbe&data=amanha")).status).toBe(400);
    expect((await get(`acao=hora&x=${"a".repeat(3000)}`)).status).toBe(414);
  });
  it("não guarda em cache e traz a hora do servidor", async () => {
    const r = await get("acao=hora");
    expect(r.headers.get("cache-control")).toBe("no-store");
    expect((await r.json()).agora).toBe(new Date(SERVIDOR).toISOString());
  });
  it("lerPedido barra lista longa e palpite comprido; opção só com 1", () => {
    const base = "acao=palpite&jogo=pbe&agenda=pbe:2026-12-20";
    expect(lerPedido(new URLSearchParams(`${base}${"&p=A".repeat(13)}`))).toBeNull();
    expect(lerPedido(new URLSearchParams(`${base}&p=${"A".repeat(41)}`))).toBeNull();
    expect(lerPedido(new URLSearchParams(`${base}&p=A&arquivo=sim`))).toEqual({
      acao: "palpite",
      jogo: "pbe",
      agendaId: "pbe:2026-12-20",
      palpites: ["A"],
      opcoes: {},
    });
  });
  it("ida e volta do endereço preserva o pedido", () => {
    const p = { acao: "palpite", jogo: "medicina", agendaId: "medicina:2026-12-10", palpites: ["ABC", "DEF"], opcoes: { arquivo: true } } as const;
    expect(lerPedido(parametrosDoPedido({ ...p, palpites: [...p.palpites] }))).toEqual({ ...p, palpites: [...p.palpites] });
  });
  it("endereço do serviço pela página", () => {
    expect(enderecoDaApi("/")).toBe("/api/jogo");
    expect(enderecoDaApi("/jogos/partida")).toBe("/jogos/partida/api");
  });
});

describe("api/jogo.mjs", () => {
  it("foi gerado com as fontes atuais (rode npm run api)", () => {
    const raiz = fileURLToPath(new URL("..", import.meta.url));
    const cab = readFileSync(`${raiz}api/jogo.mjs`, "utf8").split("\n", 3)[1];
    expect(cab).toBe(`// fontes: ${assinaturaDasFontes(raiz)}`);
  });
});
