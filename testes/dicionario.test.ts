// Dicionário do servidor (19/12/2026): VERO + vocabulário do jogo. Nenhuma palavra que o jogo
// escreve ou que um jogador chutaria pelas dicas pode ser recusada; erro de digitação e palavra
// inventada não passam.
import { describe, expect, it } from "vitest";
import bancoJson from "../src/conteudo/banco.json";
import glossarioJson from "../src/conteudo/glossario.json";
import { normalizar } from "../src/motor/normalizar";
import { totalLetras } from "../src/motor/termo";
import type { Banco } from "../src/motor/tipos";
import { flexoes } from "../src/motor/vocabulario";
import { desafioDoDia } from "../src/motor/servidor";
import { BANCO_DO_JOGO, ESTREIA, LANCAMENTO, tratadorDoJogo, validadorDoJogo } from "../src/servidor/jogo";

const banco = bancoJson as unknown as Banco;
const pedacos = (t: string) => normalizar(t).split(/[^A-Z]+/).filter((w) => w.length >= 3);
const recusadas = (ws: Iterable<string>) => [...new Set(ws)].filter((w) => !validadorDoJogo(w));

describe("dicionário: nada que o jogo usa é recusado", () => {
  it("monta rápido", () => {
    const t = performance.now();
    validadorDoJogo("CASA");
    expect(performance.now() - t).toBeLessThan(3000);
  });

  it("respostas", () => {
    expect(recusadas(banco.desafios.map((d) => d.termo.normalizado))).toEqual([]);
  });

  it("chutes prováveis de cada desafio, inteiros, em pedaços e no plural", () => {
    const ws = banco.desafios.flatMap((d) =>
      (d as unknown as { ambiguidade: { concorrentes: string[] } }).ambiguidade.concorrentes.flatMap((c) => {
        const p = pedacos(c);
        const colado = p.join("");
        return [colado, ...p, ...flexoes(colado)];
      }),
    );
    expect(recusadas(ws)).toEqual([]);
  });

  it("glossário de saúde", () => {
    expect(recusadas(glossarioJson.termos.flatMap((t) => [pedacos(t).join(""), ...pedacos(t)]).filter((w) => w.length >= 3))).toEqual([]);
  });

  it("palavras das dicas e das explicações", () => {
    const ws = banco.desafios.flatMap((d) => [...d.dicas.map((x) => x.texto), JSON.stringify(d.explicacao)].flatMap(pedacos));
    expect(recusadas(ws)).toEqual([]);
  });

  it.each([
    // palavras comuns, verbos conjugados, plurais e prefixos do próprio VERO
    "CASA", "VOCES", "PROCURO", "PROCURAREI", "INTRAVENOSA", "ASSOBIAR", "SUBORNO", "RELUTANTE", "ANOTACOES",
    "INDIRETAMENTE", "PROTEINAS", "ANTIBIOTICOS", "HIPERTENSAO", "AUTOEFICACIA", "ULTRAPROCESSADOS", "MICRONUTRIENTE",
    "COLESTEROL", "DIABETES", "ESQUIZOFRENIA", "PSICOTERAPIA", "VACINACAO", "PANDEMIA", "MEDIANA", "PLACEBO",
    "ALEATORIZACAO", "CONFUNDIMENTO", "PREVALENCIA", "INCIDENCIA", "OBESIDADE", "ANSIEDADE", "BEMESTAR",
    // termos técnicos que o VERO não tem e o glossário cobre
    "SARCOPENIA", "DESPRESCRICAO", "CEGAMENTO", "BURNOUT", "MINDFULNESS", "MULTIMORBIDADE", "VEGANA", "VEGANOS",
    "DISBIOSE", "CARDIOTOXICIDADE", "METASSINTESE", "FERROPENIA", "WHEY", "COVID",
  ])("aceita %s", (w) => expect(validadorDoJogo(w)).toBe(true));
});

describe("dicionário: erro de digitação e palavra inventada não passam", () => {
  it.each([
    "PROTEINAA", "QUALIDDAE", "VACINACAP", "EPIDEMOLOGIA", "ANSIEDAE", "PSICOLGIA", "ESTATISTCA", "PREVALENSIA",
    "COLESTEROU", "OBESIDDAE", "PLACEBBO", "DIABETIS", "MEDICAMNETO", "TRATAMNETO", "NUTRIENTEZ", "ESQUIZOFRENA",
    "GLORARENDADOR", "FIGARDUNA", "DADISSONA", "ATOMALHA", "QUIBITIZEMOS", "TRANSTORNIS", "COMORBIDASES",
    "BALAFRINO", "ZUMBELADO", "AXIOMERTA",
  ])("recusa %s", (w) => expect(validadorDoJogo(w)).toBe(false));
});

describe("dicionário no servidor", () => {
  const tratar = tratadorDoJogo(() => new Date("2026-12-20T15:00:00Z"));
  const pedir = async (q: string) => (await (await tratar(new Request(`http://local/api/jogo?${q}`))).json()).resultado;

  it("recusa sem gastar tentativa e aceita palavra real errada", async () => {
    const hoje = await pedir("acao=hoje&jogo=pbe");
    const n = totalLetras(hoje.segmentos);
    const agenda = `agenda=${encodeURIComponent(hoje.agendaId)}`;
    // uma palavra real do tamanho certo que não é a resposta, e a mesma com uma letra trocada
    const real = [...new Set(banco.desafios.map((d) => d.termo.normalizado))].find((w) => w.length === n && validadorDoJogo(w))!;
    const outra = [...new Set(banco.desafios.flatMap((d) => d.dicas.flatMap((x) => pedacos(x.texto))))].find(
      (w) => w.length === n && w !== real,
    );
    const certo = outra ?? real;
    const r1 = await pedir(`acao=palpite&jogo=pbe&${agenda}&p=${certo}`);
    const acertou = r1.avaliacoes?.[0]?.every((c: string) => c === "verde");
    expect(r1.valido).toBe(true);
    if (acertou) return; // a palavra escolhida era a resposta do dia: nada mais a testar aqui
    const torto = "Q" + certo.slice(1, -1) + "Q";
    const r2 = await pedir(`acao=palpite&jogo=pbe&${agenda}&p=${certo}&p=${torto}`);
    expect(r2.valido).toBe(false);
    expect(["palavra_desconhecida", "nao_parece_palavra", "letra_eliminada"]).toContain(r2.motivo);
    expect(r2.avaliacoes).toHaveLength(1); // só a tentativa que já valia

  });

  it.each(["pbe", "nutricao", "medicina", "psicologia"] as const)("resposta com letras trocadas é recusada sem custo (%s)", async (jogo) => {
    const hoje = await pedir(`acao=hoje&jogo=${jogo}`);
    const resposta = desafioDoDia(BANCO_DO_JOGO, jogo, LANCAMENTO, hoje.data, ESTREIA).termo.normalizado;
    // troca letras vizinhas até sair algo que não é palavra (mesmas letras: nenhuma fica eliminada)
    const tortos = [...resposta].map((_, i) => resposta.slice(0, i) + resposta[i + 1] + resposta[i] + resposta.slice(i + 2));
    const torto = tortos.find((t) => t.length === resposta.length && t !== resposta && !validadorDoJogo(t))!;
    const r = await pedir(`acao=palpite&jogo=${jogo}&agenda=${encodeURIComponent(hoje.agendaId)}&p=${torto}`);
    expect(r.valido).toBe(false);
    expect(["palavra_desconhecida", "nao_parece_palavra"]).toContain(r.motivo);
    expect(r.avaliacoes).toHaveLength(0);
  });

  it("palpite antigo que o dicionário não conhece continua abrindo a partida", async () => {
    const hoje = await pedir("acao=hoje&jogo=nutricao");
    const n = totalLetras(hoje.segmentos);
    const agenda = `agenda=${encodeURIComponent(hoje.agendaId)}`;
    const velho = "BALAFRINOSAMEDITO".slice(0, n);
    const r = await pedir(`acao=palpite&jogo=nutricao&${agenda}&p=${velho}&reavaliar=1`);
    expect(r.motivo).not.toBe("palavra_desconhecida");
  });
});
