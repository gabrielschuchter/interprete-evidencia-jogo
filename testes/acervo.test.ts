// Acervo de dias anteriores (pedido do Gabriel, 16/12/2026): a agenda pode estrear depois do
// lançamento, os dias entre os dois pegam termos do fim da agenda, e qualquer dia passado pode
// ser jogado fora de hora, sem contar na estatística nem na sequência.
import { palpiteFalso } from "./palpite-falso";
import { describe, expect, it } from "vitest";
import { Sessao } from "../src/app/sessao";
import bancoJson from "../src/conteudo/banco.json";
import { ServidorLocal, desafioDoDia } from "../src/motor/servidor";
import { letrasJogaveis, segmentarResposta } from "../src/motor/termo";
import type { Banco, JogoId } from "../src/motor/tipos";
import { ArmazenamentoMemoria } from "../src/persistencia/armazenamento";

const banco = bancoJson as unknown as Banco;
const LANC = "2026-12-01";
const ESTREIA = "2026-12-15";
const JOGOS: JogoId[] = ["pbe", "nutricao", "medicina", "psicologia"];
const jogavel = (j: JogoId, data: string) => letrasJogaveis(segmentarResposta(desafioDoDia(banco, j, LANC, data, ESTREIA).termo.exibicao));

function montar(iso: string) {
  const agora = () => new Date(iso);
  const api = new ServidorLocal({ banco, lancamento: LANC, estreia: ESTREIA, relogio: agora });
  const sessao = new Sessao(api, new ArmazenamentoMemoria(), new ArmazenamentoMemoria(), agora, undefined, {
    ler: () => null,
    gravar: () => {},
  });
  return { api, sessao };
}

describe("agenda deslocada", () => {
  it.each(JOGOS)("%s: o primeiro termo da agenda sai na estreia e o seguinte no dia depois", (j) => {
    expect(desafioDoDia(banco, j, LANC, ESTREIA, ESTREIA).id).toBe(desafioDoDia(banco, j, ESTREIA, ESTREIA).id);
    expect(desafioDoDia(banco, j, LANC, "2026-12-16", ESTREIA).id).toBe(desafioDoDia(banco, j, ESTREIA, "2026-12-16").id);
  });

  it.each(JOGOS)("%s: os 28 dias de 1/12 a 28/12 não repetem termo", (j) => {
    const ids = new Set<string>();
    for (let d = 1; d <= 28; d++) {
      const data = new Date(Date.UTC(2026, 11, d)).toISOString().slice(0, 10);
      ids.add(desafioDoDia(banco, j, LANC, data, ESTREIA).id);
    }
    expect(ids.size).toBe(28);
  });

  it("número do dia conta do lançamento", () => {
    const { api } = montar("2026-12-16T15:00:00Z");
    expect(api.hojeSync("pbe").numero).toBe(16);
  });
});

describe("dias anteriores", () => {
  it("lista de ontem até o lançamento, com números", async () => {
    const { sessao } = montar("2026-12-16T15:00:00Z");
    const dias = await sessao.diasAnteriores("pbe");
    expect(dias).toHaveLength(15);
    expect(dias[0]).toMatchObject({ data: "2026-12-15", numero: 15, status: "novo" });
    expect(dias.at(-1)).toMatchObject({ data: "2026-12-01", numero: 1 });
  });

  it("dia futuro ou antes do lançamento não abre", async () => {
    const { api } = montar("2026-12-16T15:00:00Z");
    await expect(api.dia("pbe", "2026-12-17")).rejects.toThrow();
    await expect(api.dia("pbe", "2026-11-30")).rejects.toThrow();
  });

  it("joga um dia antigo até o fim, e ele não entra na estatística nem na sequência", async () => {
    const { sessao } = montar("2026-12-16T15:00:00Z");
    let e = await sessao.abrirDia("medicina", "2026-12-03");
    expect(e.arquivo).toBe(true);
    expect(e.numero).toBe(3);
    const alvo = jogavel("medicina", "2026-12-03");
    const r = await sessao.jogar(e, alvo);
    expect(r.recusa).toBeUndefined();
    e = r.estado;
    expect(e.status).toBe("ganhou");
    expect(e.arquivo).toBe(true);
    expect(e.resposta).not.toBeNull();
    // Reabrir mostra a partida terminada.
    const de_novo = await sessao.abrirDia("medicina", "2026-12-03");
    expect(de_novo.status).toBe("ganhou");
    // Acervo mostra o resultado; estatística e hoje não mudam.
    const dias = await sessao.diasAnteriores("medicina");
    expect(dias.find((d) => d.data === "2026-12-03")).toMatchObject({ status: "ganhou", tentativas: 1 });
    expect(sessao.estatisticas("medicina").jogadas).toBe(0);
    expect(sessao.resumoDeHoje("medicina").status).toBe("novo");
  });

  it("partida de ontem pelo acervo aceita palpite depois de 00:30", async () => {
    const { sessao } = montar("2026-12-16T15:00:00Z");
    const e = await sessao.abrirDia("pbe", "2026-12-15");
    const n = jogavel("pbe", "2026-12-15").length;
    const r = await sessao.jogar(e, palpiteFalso(n));
    expect(r.recusa).toBeUndefined();
    expect(r.estado.palpites).toHaveLength(1);
  });

  it("o jogo de hoje continua igual e conta na estatística", async () => {
    const { sessao } = montar("2026-12-16T15:00:00Z");
    const e = await sessao.abrir("pbe");
    expect(e.arquivo).toBe(false);
    const r = await sessao.jogar(e, jogavel("pbe", "2026-12-16"));
    expect(r.estado.status).toBe("ganhou");
    expect(sessao.estatisticas("pbe").jogadas).toBe(1);
  });
});
