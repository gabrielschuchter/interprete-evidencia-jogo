// Regras de 18/12/2026: letra que fica fora do termo não volta nas tentativas seguintes, e dá para
// desistir na última tentativa (mostra o termo, conta como derrota e zera a sequência no termo do
// dia; pelo acervo, nada muda).
import { describe, expect, it } from "vitest";
import { Sessao } from "../src/app/sessao";
import { letraEliminadaEm, letrasEliminadas } from "../src/motor/avaliar";
import { ServidorLocal, desafioDoDia } from "../src/motor/servidor";
import { letrasJogaveis, segmentarResposta } from "../src/motor/termo";
import { TENTATIVA_DESISTENCIA, TENTATIVA_PULADA, type Banco, type JogoId } from "../src/motor/tipos";
import { ArmazenamentoMemoria } from "../src/persistencia/armazenamento";
import { vaoDoPrimeiro } from "../src/ui/Anteriores";
import bancoJson from "../src/conteudo/banco.json";
import { palpiteFalso } from "./palpite-falso";

const banco = bancoJson as unknown as Banco;
const LANC = "2026-12-10";
const HOJE = "2026-12-16";
const relogio = () => new Date("2026-12-16T15:00:00Z");
const resposta = (jogo: JogoId, data = HOJE) => letrasJogaveis(segmentarResposta(desafioDoDia(banco, jogo, LANC, data).termo.exibicao));
const srv = () => new ServidorLocal({ banco, lancamento: LANC, relogio });

describe("letras eliminadas", () => {
  it("só a letra que nunca ficou verde nem amarela sai", () => {
    // Resposta CASA: palpite AAAA deixa A verde em duas casas e vermelho nas outras; A fica.
    expect([...letrasEliminadas(["AAAA"], [["vermelho", "verde", "vermelho", "verde"]])]).toEqual([]);
    expect([...letrasEliminadas(["MOLE"], [["vermelho", "vermelho", "vermelho", "vermelho"]])].sort()).toEqual(["E", "L", "M", "O"]);
    expect([...letrasEliminadas([TENTATIVA_PULADA], [["vermelho"]])]).toEqual([]);
    expect(letraEliminadaEm("PATO", new Set(["O"]))).toBe("O");
    expect(letraEliminadaEm("PATA", new Set(["O"]))).toBeNull();
  });

  it.each(["pbe", "nutricao", "medicina", "psicologia"] as JogoId[])("%s: o servidor recusa palpite com letra eliminada, sem gastar tentativa", (jogo) => {
    const s = srv();
    const h = s.hojeSync(jogo);
    const certo = resposta(jogo);
    const n = certo.length;
    // Consoante que não está na resposta, para ser eliminada no primeiro palpite.
    const k = [...Array(20).keys()].find((i) => !certo.includes(palpiteFalso(n, i, certo)[0]))!;
    const primeiro = palpiteFalso(n, k, certo);
    const fora = primeiro[0];
    const r1 = s.palpiteSync(jogo, h.agendaId, [primeiro]);
    expect(r1.valido).toBe(true);
    // Segundo palpite com a mesma consoante (vogais trocadas de lugar para não repetir).
    const segundo = fora + primeiro.slice(1).split("").reverse().join("");
    const com = segundo === primeiro ? primeiro.slice(0, -1) + fora : segundo;
    const r2 = s.palpiteSync(jogo, h.agendaId, [primeiro, com]);
    expect(r2.valido).toBe(false);
    expect(r2.motivo).toBe("letra_eliminada");
    // A releitura de uma partida antiga (antes da regra) continua abrindo.
    expect(s.palpiteSync(jogo, h.agendaId, [primeiro, com], { reavaliar: true }).avaliacoes).toHaveLength(2);
    // O acerto continua aceito.
    expect(s.palpiteSync(jogo, h.agendaId, [primeiro, certo]).status).toBe("ganhou");
  });
});

describe("desistir", () => {
  it("só vale na última tentativa e termina como derrota, com termo e explicação", () => {
    const s = srv();
    const h = s.hojeSync("pbe");
    const certo = resposta("pbe");
    const ps = [0, 1, 2, 3, 4].map((k) => palpiteFalso(certo.length, k + 1, certo));
    expect(s.palpiteSync("pbe", h.agendaId, [ps[0], TENTATIVA_DESISTENCIA]).motivo).toBe("sem_desistencia");
    const r = s.palpiteSync("pbe", h.agendaId, [...ps, TENTATIVA_DESISTENCIA]);
    expect(r.valido).toBe(true);
    expect(r.status).toBe("perdeu");
    expect(r.resposta).toBeTruthy();
    expect(r.explicacao).not.toBeNull();
    expect(r.dicas).toHaveLength(6);
    expect(r.avaliacoes[5].every((c) => c === "vermelho")).toBe(true);
    expect(s.palpiteSync("pbe", h.agendaId, [...ps, TENTATIVA_DESISTENCIA, ps[0]]).motivo).toBe("sem_desistencia");
  });

  it("no termo do dia zera a sequência; pelo acervo não mexe nela", async () => {
    let agora = new Date("2026-12-15T15:00:00Z");
    const api = new ServidorLocal({ banco, lancamento: LANC, relogio: () => agora });
    const s = new Sessao(api, new ArmazenamentoMemoria(), new ArmazenamentoMemoria(), () => agora);
    let e = await s.abrir("nutricao");
    e = (await s.jogar(e, resposta("nutricao", "2026-12-15"))).estado;
    expect(e.status).toBe("ganhou");
    agora = new Date("2026-12-16T15:00:00Z");
    // Desistir num dia anterior não muda a sequência.
    let a = await s.abrirDia("nutricao", "2026-12-12");
    const velho = resposta("nutricao", "2026-12-12");
    for (let k = 0; k < 5; k++) a = (await s.jogar(a, palpiteFalso(velho.length, k + 1, velho))).estado;
    a = (await s.jogar(a, "", { desistir: true })).estado;
    expect(a.status).toBe("perdeu");
    expect(s.estatisticas("nutricao").sequenciaAtual).toBe(1);
    // Desistir hoje zera.
    let h = await s.abrir("nutricao");
    const certo = resposta("nutricao");
    for (let k = 0; k < 5; k++) h = (await s.jogar(h, palpiteFalso(certo.length, k + 1, certo))).estado;
    const fim = await s.jogar(h, "", { desistir: true });
    expect(fim.recusa).toBeUndefined();
    expect(fim.estado.status).toBe("perdeu");
    expect(fim.estado.resposta).toBeTruthy();
    expect(s.estatisticas("nutricao").sequenciaAtual).toBe(0);
    expect(s.estatisticas("nutricao").recordeSequencia).toBe(1);
  });
});

describe("dias anteriores sem buraco na última fileira", () => {
  it("o dia mais recente ocupa as colunas que sobrariam vazias", () => {
    expect(vaoDoPrimeiro(17, 4)).toBe(4); // 1 largo + 16
    expect(vaoDoPrimeiro(18, 4)).toBe(3); // 3 + 1, depois 16
    expect(vaoDoPrimeiro(16, 4)).toBe(1);
    expect(vaoDoPrimeiro(17, 2)).toBe(2);
    expect(vaoDoPrimeiro(5, 1)).toBe(1);
    for (let n = 1; n < 40; n++) for (let c = 1; c < 6; c++) expect((n - 1 + vaoDoPrimeiro(n, c)) % c === 0 || n === 1).toBe(true);
  });
});
