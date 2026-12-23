// Cruzada: regras do conteúdo (quadros e pistas), o que o servidor entrega e a partida no aparelho.
import { describe, expect, it } from "vitest";
import {
  CHAVE_CRUZADA,
  CadernoCruzada,
  MARCAS,
  type PartidaCruzada,
  andar,
  apagarLetra,
  amanha,
  aplicarResposta,
  casaPresa,
  escreverLetra,
  irParaPalavra,
  marcaAnterior,
  marcaDoQuadro,
  melhorProxima,
  outraPalavra,
  maisFacil,
  palavrasPorConferir,
  parteDaPalavra,
  partidaNova,
  proximaMarca,
  recadoDoInicio,
  revelarLetra,
  textoResultado,
  tocarCasa,
} from "../src/app/cruzada";
import bancoJson from "../src/conteudo/banco.json";
import cruzadaJson from "../src/conteudo/cruzada.json";
import { CASAS, LADO, letrasEmTexto, palavrasDoDesenho } from "../src/motor/cruzada";
import { somarDias } from "../src/motor/dia";
import type { Banco } from "../src/motor/tipos";
import { criarTratador } from "../src/servidor/http";
import { type BancoCruzada, LANCAMENTO_CRUZADA, LETRAS_NO_DIA, letrasDoDia, ServidorCruzada } from "../src/servidor/cruzada";
// @ts-expect-error script em JavaScript, sem tipos
import { DESCANSO } from "../scripts/montar-cruzada.mjs";

const banco: BancoCruzada = cruzadaJson;
const semAcento = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toUpperCase();
const quadros = banco.quadros.map(({ linhas, dadas }) => {
  const s = linhas.join("");
  const palavras = palavrasDoDesenho((i) => s[i] !== ".").map((p) => ({ ...p, w: p.casas.map((i) => s[i]).join("") }));
  return { s, dadas, palavras };
});
// Nas mensagens de erro vai só o número do quadro ou da entrada, nunca a resposta.
const entradas = Object.entries(banco.palavras).map(([w, v], n) => ({ w, n, ...v }));
const textos = entradas.flatMap(({ n, w, pistas, nota }) => [...pistas.map((t) => ({ n, w, t, pista: true })), { n, w, t: nota, pista: false }]);

// A Cruzada é só de PBE: a resposta tem de ser termo de PBE, e a pista parte do uso dela em PBE. Palavra de uso geral
// não entra nem com uma pista que force a ligação. Estas já estiveram no banco e saíram por isso.
const FORA_DO_TEMA = new Set(
  `
  ACEITAR ACERTO ACERVO ACIDENTE ADULTO AGENDA ALIVIO ALTA ANALOGIA ANEXO ANOS ANOTAR ANUAL ARGUMENTO ARQUIVO ATUAL
  AUGE BOATO BOLSA BULA CAPSULA CARTAO CARTILHA CEM CHUTE CIRURGIA COMPRIMIDO CONSULTA CONTAR COPIA CRENCA CRIANCA
  CUIDADO CURA CURIOSO DECADA DEGRAU DIA DIARIO DIETA DIREITO DOBRO DOENCA DOR DOSAGEM EDITAL ELOS ENDEMIA EPIDEMIA
  EXAGERO EXATO EXCECAO EXEMPLO EXERCICIO FARMACO FATO FIGURA FIM FINAL FOCO FRACAO FRACO GASTO GENERO GESTANTE HOMEM
  HOSPITAL HUMANO IDADE IDOSO IGUAL IGUALDADE INDICE INICIO INJECAO INTERNACAO ITEM JORNAL JURI LABORATORIO LADO
  LARGO LEI LEIGO LEITO LEITOR LETRA LIVRO LOGICA LOTE LUPA MAIOR MANCHETE MANUAL MEDICO MEIO MELHORA MENOR MES
  METADE MILHAO MITO MODO MOEDA MULHER NORMA NOTA NOTICIA OBVIO OCASIAO ORDEM ORIGEM PAIS PALPITE PANDEMIA PAR
  PERCENTUAL PESAR PILULA PIORA PLACA PLANILHA PRECO PREFACIO PRODUTO PROVA PROVAR QUARTO RECORTE REGRA REMEDIO RESTO
  RUIDO RUIM SABER SAUDE SEMANA SENHA SENSO SEXO SINAL SINTOMA SITE SOMA SOMAR SORO SORTE SURTO TEMA TENDENCIA TEORIA
  TERCO TESE TOTAL UNIDADE USO VACINA VERBA VOTO
`.match(/[A-Z]+/g),
);
// Toda pista precisa situar quem joga em pesquisa ou decisão clínica. É o mínimo; a leitura de cada pista continua valendo.
const DE_PBE =
  /estud|pesquis|evid[eê]nc|artigo|cient[ií]f|PBE|PICO|GRADE|ensaios? clín|revis|metan|participant|paciente|grupos?\b|riscos?\b|dados\b|amostr|intervalo de|diagnóstic|tratament|rem[eé]dio|desfecho|hip[oó]tese|PubMed|vi[eé]s\b|sorte|recomend|diretriz|placebo|gr[aá]fico|popula|testes?\b|exames?\b|pergunta clínica|causalidade|NNT/i;

describe("quadros", () => {
  it("há pelo menos três semanas de quadros, todos grandes", () => {
    expect(quadros.length).toBeGreaterThanOrEqual(21);
    for (const [n, q] of quadros.entries()) {
      expect(banco.quadros[n].linhas.length, `quadro ${n + 1}`).toBe(LADO);
      expect(q.s, `quadro ${n + 1}`).toMatch(new RegExp(`^[A-Z.]{${CASAS}}$`));
      expect(q.palavras.length, `quadro ${n + 1}`).toBeGreaterThanOrEqual(13);
    }
  });

  it("toda palavra tem pista, cruza com pelo menos duas outras e o quadro é uma peça só", () => {
    for (const [n, q] of quadros.entries()) {
      const usos = new Map<number, number[]>();
      q.palavras.forEach((p, k) => {
        expect(banco.palavras[p.w] !== undefined, `quadro ${n + 1}, palavra ${k + 1}`).toBe(true);
        for (const i of p.casas) usos.set(i, [...(usos.get(i) ?? []), k]);
      });
      expect(usos.size).toBe([...q.s].filter((c) => c !== ".").length);
      const visto = new Set([0]);
      const fila = [0];
      while (fila.length)
        for (const i of q.palavras[fila.pop()!].casas)
          for (const k of usos.get(i)!) if (!visto.has(k)) visto.add(k), fila.push(k);
      expect(visto.size, `quadro ${n + 1}`).toBe(q.palavras.length);
      for (const [k, p] of q.palavras.entries())
        expect(p.casas.filter((i) => usos.get(i)!.length > 1).length, `quadro ${n + 1}, palavra ${k + 1}`).toBeGreaterThanOrEqual(2);
    }
  });

  it("toda palavra começa com uma letra pronta, e nenhuma já vem inteira", () => {
    for (const [n, q] of quadros.entries())
      for (const [k, p] of q.palavras.entries()) {
        const prontas = p.casas.filter((i) => q.dadas.includes(i)).length;
        expect(prontas, `quadro ${n + 1}, palavra ${k + 1}`).toBeGreaterThanOrEqual(1);
        expect(prontas, `quadro ${n + 1}, palavra ${k + 1}`).toBeLessThan(p.casas.length);
      }
  });

  it("palavra só volta depois do descanso, e volta com outra pista", () => {
    const usos = new Map<string, number[]>();
    quadros.forEach((q, n) => {
      expect(new Set(q.palavras.map((p) => p.w)).size, `quadro ${n + 1}`).toBe(q.palavras.length);
      for (const p of q.palavras) usos.set(p.w, [...(usos.get(p.w) ?? []), n]);
    });
    for (const [w, ns] of usos) {
      const { n } = entradas.find((e) => e.w === w)!;
      for (let i = 1; i < ns.length; i++) expect(ns[i] - ns[i - 1], `entrada ${n}`).toBeGreaterThanOrEqual(DESCANSO);
      expect(banco.palavras[w].pistas.length, `entrada ${n}`).toBeGreaterThanOrEqual(ns.length);
    }
  });

  it("palavras que se entregam não dividem o quadro, e nenhuma pista ou explicação cita outra resposta dele", () => {
    const servidor = new ServidorCruzada(banco, "2026-01-01", () => new Date("2026-12-01T12:00:00Z"));
    quadros.forEach((q, n) => {
      const ws = new Set(q.palavras.map((p) => p.w));
      for (const grupo of banco.nao_juntar) expect(grupo.filter((w) => ws.has(w)).length, `quadro ${n + 1}`).toBeLessThanOrEqual(1);
      for (const { pista } of servidor.dia(somarDias("2026-01-01", n)).palavras) {
        const citadas = semAcento(pista).split(/[^A-Z]+/).filter((t) => t.length > 3 && ws.has(t));
        expect(citadas.length, `quadro ${n + 1}: ${pista}`).toBe(0);
      }
      // A explicação aparece no meio da partida, com o resto do quadro ainda aberto.
      for (const [k, w] of [...ws].entries()) {
        const citadas = semAcento(banco.palavras[w].nota).split(/[^A-Z]+/).filter((t) => t.length > 3 && t !== w && ws.has(t));
        expect(citadas.length, `quadro ${n + 1}, explicação da palavra ${k + 1}`).toBe(0);
      }
    });
  });
});

describe("pistas e explicações", () => {
  it("nenhuma resposta do Evidência entra na Cruzada", () => {
    const outras = new Set(bancoJson.desafios.map((d) => semAcento(d.termo.exibicao).replace(/[^A-Z]/g, "")));
    expect(entradas.filter((e) => outras.has(e.w)).map((e) => e.n)).toEqual([]);
  });

  it("só palavra de PBE, com pista que parte do uso em PBE", () => {
    expect(entradas.filter((e) => FORA_DO_TEMA.has(e.w)).map((e) => e.n)).toEqual([]);
    for (const { n, t, pista } of textos) if (pista) expect(DE_PBE.test(t), `entrada ${n}: ${t}`).toBe(true);
    expect(DE_PBE.test("É o que se acumula nos dentes de quem não escova.")).toBe(false);
  });

  it("a grafia bate com a resposta, e toda entrada tem pista e explicação", () => {
    for (const e of entradas) {
      expect(semAcento(e.grafia).replace(/[^A-Z]/g, "") === e.w, `entrada ${e.n}`).toBe(true);
      expect(e.pistas.length, `entrada ${e.n}`).toBeGreaterThanOrEqual(1);
      expect(new Set(e.pistas).size).toBe(e.pistas.length);
    }
  });

  it("frase completa, curta na pista, sem travessão nem ponto médio", () => {
    for (const { n, t, pista } of textos) {
      expect(/^["0-9A-ZÀ-Ý].*[.?]$/.test(t), `entrada ${n}`).toBe(true);
      expect(/[—–·]/.test(t), `entrada ${n}`).toBe(false);
      expect(t.length, `entrada ${n}`).toBeLessThanOrEqual(pista ? 90 : 150); // cabem na faixa da pista
    }
  });

  it("'ensaio' nunca sozinho e nada de 'isolado'", () => {
    for (const { n, t } of textos) {
      expect(/\bensaios?\b(?! (clínic|control|randomiz))/i.test(t), `entrada ${n}`).toBe(false);
      expect(/\bisolad[oa]s?\b/i.test(t), `entrada ${n}`).toBe(false);
    }
  });

  it("a pista não traz a própria resposta nem a raiz dela", () => {
    for (const { n, w, t, pista } of textos) {
      if (!pista) continue;
      const raiz = w.length > 5 ? w.slice(0, Math.max(5, w.length - 3)) : w;
      const bate = semAcento(t).split(/[^A-Z]+/).some((x) => (w.length > 5 ? x.startsWith(raiz) : x === w));
      expect(bate, `entrada ${n}`).toBe(false);
    }
  });
});

const HOJE = "2026-12-25";
const relogio = () => new Date("2026-12-25T15:00:00Z");
const servidor = new ServidorCruzada(banco, "2026-12-23", relogio);
const solucao = (data: string) => quadros[["2026-12-23", "2026-12-24", "2026-12-25"].indexOf(data)].s;

describe("servidor", () => {
  it("entrega desenho, pistas e letras prontas, sem respostas nem explicações", () => {
    const q = servidor.hoje();
    expect(q.data).toBe(HOJE);
    expect(q.numero).toBe(3);
    expect(Object.keys(q).sort()).toEqual(["dadas", "data", "numero", "palavras"]);
    for (const p of q.palavras) expect(Object.keys(p).sort()).toEqual(["casas", "d", "n", "pista"]);
    expect(Object.keys(q.dadas).length).toBe(LETRAS_NO_DIA[5]); // 25/12/2026 é sexta
  });

  it("não abre dia futuro, dia antes do lançamento nem data malformada", () => {
    for (const d of ["2026-12-26", "2026-12-22", "2026-13-01", "ontem", ""]) expect(() => servidor.dia(d), d).toThrow("desafio_inexistente");
    expect(servidor.dias()).toEqual([
      { data: "2026-12-24", numero: 2 },
      { data: "2026-12-23", numero: 1 },
    ]);
  });

  it("o dia vira à meia-noite de São Paulo, e a lista recomeça depois do último quadro", () => {
    const em = (iso: string) => new ServidorCruzada(banco, "2026-12-23", () => new Date(iso)).hoje();
    expect(em("2026-12-24T02:59:00Z").numero).toBe(1);
    expect(em("2026-12-24T03:00:00Z").numero).toBe(2);
    const volta = new ServidorCruzada(banco, "2026-01-01", () => new Date("2026-12-01T12:00:00Z"));
    expect(volta.dia(somarDias("2026-01-01", quadros.length)).palavras).toEqual(volta.dia("2026-01-01").palavras);
  });

  it("diz só o que a pessoa já tem direito de saber", () => {
    const s = solucao(HOJE);
    const vazio = ".".repeat(CASAS);
    expect(servidor.ver(HOJE, vazio)).toEqual({ certas: [], explicadas: {} });
    // Uma palavra certa.
    const p = quadros[2].palavras[0];
    const uma = [...vazio].map((c, i) => (p.casas.includes(i) ? s[i] : c)).join("");
    const { grafia, nota } = banco.palavras[p.w];
    expect(servidor.ver(HOJE, uma)).toEqual({ certas: [0], explicadas: { 0: { grafia, nota } } });
    // Uma letra trocada: sem pedir, a resposta não diz onde está o erro.
    const i = p.casas[0];
    const errada = uma.slice(0, i) + (s[i] === "A" ? "B" : "A") + uma.slice(i + 1);
    expect(servidor.ver(HOJE, errada)).toEqual({ certas: [], explicadas: {} });
    expect(servidor.ver(HOJE, errada, { conferir: true }).erradas).toEqual([i]);
    expect(servidor.ver(HOJE, vazio, { revelar: i }).letra).toBe(s[i]);
    expect(servidor.ver(HOJE, vazio, { revelar: s.indexOf(".") }).letra).toBeUndefined();
    // Quadro cheio com um erro: diz quantos, não quais. Certo: vêm as explicações.
    const cheio = s.slice(0, i) + (s[i] === "A" ? "B" : "A") + s.slice(i + 1);
    const r = servidor.ver(HOJE, cheio);
    expect(r.faltam).toBe(1);
    expect(r.erradas).toBeUndefined();
    expect(r.notas).toBeUndefined();
    expect(servidor.ver(HOJE, s).notas?.length).toBe(quadros[2].palavras.length);
  });

  it("pela rede: erros claros e nada de resposta no corpo", async () => {
    const tratar = criarTratador({ banco: bancoJson as unknown as Banco, lancamento: "2026-12-16", relogio }, servidor);
    const pedir = (q: string) => tratar(new Request(`https://x.test/api/jogo?${q}`));
    const hoje = await pedir("acao=cruzada-hoje");
    expect(hoje.status).toBe(200);
    const corpo = await hoje.text();
    // Uma resposta só pode aparecer como palavra comum dentro de uma pista; nunca como campo.
    expect(corpo).not.toMatch(/resposta|solucao|grafia|nota"/);
    expect((await pedir("acao=cruzada-dia&data=2026-12-26")).status).toBe(404);
    expect((await pedir("acao=cruzada-ver&data=2026-12-25&l=ABC")).status).toBe(400);
    expect((await pedir(`acao=cruzada-ver&data=2026-12-26&l=${".".repeat(CASAS)}`)).status).toBe(404);
    const ok = await pedir(`acao=cruzada-ver&data=2026-12-25&l=${solucao(HOJE)}`);
    expect(((await ok.json()) as { resultado: { notas: unknown[] } }).resultado.notas.length).toBe(quadros[2].palavras.length);
  });
});

describe("partida", () => {
  const q = servidor.hoje();
  const s = solucao(HOJE);
  const vazia = (m: PartidaCruzada, k: number) => q.palavras[k].casas.find((i) => !m.letras[i])!;
  const outra = (i: number) => (s[i] === "A" ? "B" : "A");

  it("escrever avança até a próxima vazia; letra pronta não muda", () => {
    const m = partidaNova(q);
    const c = irParaPalavra(q, m, 0);
    expect(m.letras[c.casa]).toBeUndefined();
    const r = escreverLetra(q, m, c, "X")!;
    expect(r.partida.letras[c.casa]).toBe("X");
    expect(r.cursor.casa).not.toBe(c.casa);
    const pronta = Number(Object.keys(q.dadas)[0]);
    const k = q.palavras.findIndex((p) => p.casas.includes(pronta));
    const r2 = escreverLetra(q, m, { palavra: k, casa: pronta }, outra(pronta));
    if (r2) expect(r2.partida.letras[pronta]).toBe(q.dadas[pronta]);
    expect(casaPresa(q, m, pronta)).toBe(true);
  });

  it("apagar tira uma letra por vez e pula as presas", () => {
    let m = partidaNova(q);
    let c = irParaPalavra(q, m, 0);
    const livres = q.palavras[0].casas.filter((i) => !(i in q.dadas));
    for (const _ of livres) ({ partida: m, cursor: c } = escreverLetra(q, m, c, "X")!);
    c = { palavra: 0, casa: q.palavras[0].casas[q.palavras[0].casas.length - 1] };
    for (let n = livres.length; n > 0; n--) {
      const r = apagarLetra(q, m, c)!;
      m = r.partida;
      c = r.cursor;
      expect(livres.filter((i) => m.letras[i]).length).toBe(n - 1);
    }
    expect(m.letras).toEqual(q.dadas);
  });

  it("palavra certa trava; resposta atrasada não vale para letra que já mudou", () => {
    const m = partidaNova(q);
    for (const i of q.palavras[0].casas) m.letras[i] = s[i];
    expect(palavrasPorConferir(q, m).length).toBeGreaterThanOrEqual(1);
    const r = servidor.ver(HOJE, letrasEmTexto(m.letras));
    const { partida, novas } = aplicarResposta(q, m, m.letras, r);
    expect(novas).toContain(0);
    for (const i of q.palavras[0].casas) expect(casaPresa(q, partida, i)).toBe(true);
    const i = q.palavras[0].casas.find((x) => !(x in q.dadas))!;
    const mudou = { ...m, letras: { ...m.letras, [i]: outra(i) } };
    expect(aplicarResposta(q, mudou, m.letras, r).novas).not.toContain(0);
  });

  it("revelar prende a casa e conta como ajuda", () => {
    const m = partidaNova(q);
    const i = vazia(m, 1);
    const n = revelarLetra(m, i, s[i]);
    expect(casaPresa(q, n, i)).toBe(true);
    expect(textoResultado(3, { ...n, segundos: 75, conferidas: 1 }, "https://x.test")).toBe("Cruzada nº 3, 1min15, 2 ajudas\nhttps://x.test");
    expect(textoResultado(3, { ...m, segundos: 40 }, "")).toBe("Cruzada nº 3, 40s, sem ajuda");
  });

  it("toque na mesma casa troca a direção; setas andam; a próxima pula as certas", () => {
    const cruz = q.palavras[0].casas.find((i) => q.palavras.some((p, k) => k && p.casas.includes(i)))!;
    const a = tocarCasa(q, partidaNova(q), { palavra: 0, casa: -1 }, cruz);
    expect(a.palavra).toBe(0);
    const b = tocarCasa(q, partidaNova(q), a, cruz);
    expect(q.palavras[b.palavra].d).toBe("v");
    expect(tocarCasa(q, partidaNova(q), b, cruz).palavra).toBe(0);
    const casas = q.palavras[0].casas;
    expect(andar(q, { palavra: 0, casa: casas[0] }, 0, 1).casa).toBe(casas[1]);
    const m = { ...partidaNova(q), certas: [1, 2] };
    expect(outraPalavra(q, m, { palavra: 0, casa: casas[0] }, 1, true).palavra).toBe(3);
    expect(outraPalavra(q, m, { palavra: 0, casa: casas[0] }, 1, false).palavra).toBe(1);
  });
});

describe("sem atrito", () => {
  // Quadro mínimo e inventado: DADOS na horizontal (0 a 4) e DIA na vertical (0, 11, 22).
  const q = {
    data: HOJE,
    numero: 1,
    palavras: [
      { n: 1, d: "h" as const, casas: [0, 1, 2, 3, 4], pista: "" },
      { n: 1, d: "v" as const, casas: [0, 11, 22], pista: "" },
      { n: 2, d: "v" as const, casas: [4, 15, 26, 37], pista: "" },
    ],
    dadas: {} as Record<number, string>,
  };
  const digitar = (dadas: Record<number, string>, k: number, texto: string) => {
    const qd = { ...q, dadas };
    let m = partidaNova(qd);
    let c = irParaPalavra(qd, m, k);
    for (const l of texto) {
      const r = escreverLetra(qd, m, c, l);
      if (r) ({ partida: m, cursor: c } = r);
    }
    return q.palavras[k].casas.map((i) => m.letras[i] ?? ".").join("");
  };

  it("digitar a palavra inteira ou só o que falta dá no mesmo", () => {
    for (const [dadas, falta] of [
      [{ 0: "D" }, "ADOS"],
      [{ 2: "D" }, "DAOS"],
      [{ 4: "S" }, "DADO"],
      [{ 0: "D", 1: "A" }, "DOS"],
      [{ 1: "A", 3: "O" }, "DDS"],
    ] as [Record<number, string>, string][]) {
      expect(digitar(dadas, 0, "DADOS"), JSON.stringify(dadas)).toBe("DADOS");
      expect(digitar(dadas, 0, falta), JSON.stringify(dadas)).toBe("DADOS");
    }
  });

  it("apagar depois de repetir uma letra pronta não tira a letra anterior", () => {
    const qd = { ...q, dadas: { 2: "D" } };
    let m = partidaNova(qd);
    let c = irParaPalavra(qd, m, 0);
    for (const l of "DAD") ({ partida: m, cursor: c } = escreverLetra(qd, m, c, l)!);
    ({ partida: m, cursor: c } = apagarLetra(qd, m, c)!);
    expect(m.letras).toEqual({ 0: "D", 1: "A", 2: "D" });
    expect(apagarLetra(qd, m, c)!.partida.letras[1]).toBeUndefined();
  });

  it("começa pela palavra com menos por preencher e, depois do acerto, vai para uma que cruza", () => {
    const qd = { ...q, dadas: { 11: "I", 1: "A" } };
    const m = partidaNova(qd);
    expect(maisFacil(qd, m)).toBe(1);
    const depois = { ...m, certas: [1], letras: { ...m.letras, 0: "D", 22: "A" } };
    expect(melhorProxima(qd, depois, 1)).toBe(0);
    // Completa com letra errada só volta a ser sugerida quando não há outra.
    const cheia = { ...depois, letras: { ...depois.letras, 2: "X", 3: "X", 4: "X" } };
    expect(melhorProxima(qd, cheia, 1)).toBe(2);
  });

  it("no cruzamento, o toque escolhe a palavra ainda aberta", () => {
    const m = { ...partidaNova(q), certas: [0] };
    expect(tocarCasa(q, m, { palavra: 2, casa: 15 }, 0).palavra).toBe(1);
    expect(tocarCasa(q, partidaNova(q), { palavra: 1, casa: 0 }, 4).palavra).toBe(2);
  });
});

describe("caderno do aparelho", () => {
  const q = servidor.hoje();
  const caixa = (v: string | null = null) => {
    let guardado = v;
    return { getItem: () => guardado, setItem: (_: string, x: string) => void (guardado = x) };
  };

  it("guarda e devolve a partida; quadro diferente ou texto estragado começam do zero", () => {
    const ls = caixa();
    const m = { ...partidaNova(q), segundos: 9 };
    new CadernoCruzada(ls).guardar(q.data, m);
    expect(CHAVE_CRUZADA).toBe("interprete.jogos.cruzada-1");
    expect(new CadernoCruzada(ls).ler(q).segundos).toBe(9);
    const outro = { ...servidor.dia("2026-12-24"), data: q.data };
    expect(new CadernoCruzada(ls).ler(outro)).toEqual(partidaNova(outro));
    for (const ruim of ["{", "null", "[]", '{"dias":3}', '{"dias":{"2026-12-25":{}}}', '{"dias":{"2026-12-25":{"letras":null}}}'])
      expect(new CadernoCruzada(caixa(ruim)).ler(q), ruim).toEqual(partidaNova(q));
  });

  it("sequência conta dias seguidos feitos no próprio dia e aguenta o de hoje em aberto", () => {
    const c = new CadernoCruzada(caixa());
    const feita = { ...partidaNova(q), fim: true, noDia: true };
    c.guardar("2026-12-22", feita);
    c.guardar("2026-12-23", { ...feita, noDia: false });
    c.guardar("2026-12-24", feita);
    expect(c.sequencia(HOJE)).toBe(1);
    c.guardar(HOJE, feita);
    expect(c.sequencia(HOJE)).toBe(2);
  });
});

describe("dificuldade da semana", () => {
  it("segunda traz mais letras prontas, cada dia menos, e domingo só as do quadro", () => {
    for (const [n, q] of quadros.entries()) {
      const de = (data: string) => letrasDoDia(q.palavras, q.dadas, data);
      const semana = ["21", "22", "23", "24", "25", "26", "27"].map((d) => de(`2026-12-${d}`));
      expect(semana[6], `quadro ${n + 1}`).toEqual(q.dadas);
      for (let i = 1; i < 7; i++) expect(semana[i].length, `quadro ${n + 1}, dia ${i + 1}`).toBeLessThan(semana[i - 1].length);
      for (const s of semana) {
        expect(q.dadas.every((i) => s.includes(i))).toBe(true);
        expect(s.every((i) => q.s[i] !== ".")).toBe(true);
      }
      // Mesmo na segunda, toda palavra tem pelo menos duas letras por escrever.
      for (const p of q.palavras) expect(p.casas.filter((i) => !semana[0].includes(i)).length, `quadro ${n + 1}`).toBeGreaterThanOrEqual(2);
      expect(de("2026-12-21")).toEqual(de("2027-01-11"));
    }
  });

  it("o recado de amanhã acompanha a semana", () => {
    expect(amanha("2026-12-26")).toContain("mais difícil");
    expect(amanha("2026-12-27")).toContain("recomeça");
    expect(amanha("2026-12-23")).toContain("menos letras");
  });
});

describe("embalo e progresso", () => {
  const q = servidor.hoje();
  const s = solucao(HOJE);
  const completar = (m: PartidaCruzada, k: number) => {
    const letras = { ...m.letras };
    for (const i of q.palavras[k].casas) letras[i] = s[i];
    return { ...m, letras, certas: [...m.certas, k] };
  };
  const caixa = () => {
    let v: string | null = null;
    return { getItem: () => v, setItem: (_: string, x: string) => void (v = x) };
  };

  it("a Próxima vai para a palavra mais perto de fechar e não volta às adiadas antes das outras", () => {
    const m = completar(partidaNova(q), 0);
    const parte = (k: number) => parteDaPalavra(q, m, k);
    expect(parte(melhorProxima(q, m, 0)!)).toBe(Math.max(...q.palavras.map((_, k) => (k ? parte(k) : 0)).filter((x) => x < 1)));
    const adiadas = new Set([0]);
    const vistas: number[] = [];
    for (let atual = 0; vistas.length < q.palavras.length - 1; ) {
      atual = melhorProxima(q, m, atual, adiadas)!;
      adiadas.add(atual);
      vistas.push(atual);
    }
    expect(new Set(vistas).size).toBe(q.palavras.length - 1);
    const tudo = q.palavras.reduce((x, _, i) => completar(x, i), partidaNova(q));
    expect(melhorProxima(q, tudo, 0)).toBeNull();
  });

  it("a barra anda a cada letra da palavra em curso", () => {
    const m = partidaNova(q);
    const c = irParaPalavra(q, m, 0);
    const depois = escreverLetra(q, m, c, "X")!.partida;
    expect(parteDaPalavra(q, depois, 0)).toBeGreaterThan(parteDaPalavra(q, m, 0));
    expect(parteDaPalavra(q, completar(m, 0), 0)).toBe(0);
  });

  it("caderno junta palavras sem repetir e sobrevive a recarregar", () => {
    const ls = caixa();
    const c = new CadernoCruzada(ls);
    const notas = servidor.ver(HOJE, s).notas!;
    expect(c.anotar(notas)).toBe(notas.length);
    expect(c.anotar(notas)).toBe(0);
    expect(new CadernoCruzada(ls).termos().length).toBe(notas.length);
    for (const n of [0, 14, 15, 99, 400, 403, 512]) {
      expect(proximaMarca(n)).toBeGreaterThan(n);
      expect(marcaAnterior(n)).toBeLessThanOrEqual(n);
    }
    expect(MARCAS).toEqual([...MARCAS].sort((a, b) => a - b));
    expect(marcaAnterior(512)).toBe(500);
  });

  it("vale o primeiro fechamento; recomeçar não apaga a semana nem melhora o tempo", () => {
    const c = new CadernoCruzada(caixa());
    const fim = { ...partidaNova(q), fim: true, noDia: true, segundos: 600 };
    c.guardar(HOJE, fim);
    c.guardar(HOJE, { ...partidaNova(q), noDia: true });
    c.guardar(HOJE, { ...fim, segundos: 20 });
    expect(c.fechadas()[HOJE].segundos).toBe(600);
    c.guardar("2026-12-23", { ...fim, noDia: false });
    expect(c.semana(HOJE).map((d) => d.estado)).toEqual(["aberto", "aberto", "fechado", "aberto", "fechado", "futuro", "futuro"]);
    expect(c.semana("2026-12-27")[6]).toEqual({ data: "2026-12-27", estado: "hoje" });
  });

  it("a marca do quadro só aparece quando é boa notícia", () => {
    const f = (segundos: number, ajudas: number) => ({ segundos, ajudas, palavras: 14, noDia: true });
    expect(marcaDoQuadro("a", {})).toBeNull();
    expect(marcaDoQuadro("a", { a: f(500, 2) })).toBeNull();
    expect(marcaDoQuadro("a", { a: f(500, 0) })).toContain("primeiro que você fecha assim");
    expect(marcaDoQuadro("b", { a: f(500, 0), b: f(400, 1) })).toContain("mais rápido até aqui");
    expect(marcaDoQuadro("b", { a: f(500, 0), b: f(900, 4) })).toBeNull();
    expect(marcaDoQuadro("d", { a: f(500, 0), b: f(900, 1), c: f(1000, 1), d: f(600, 1) })).toContain("3 minutos");
  });

  it("a tela inicial diz onde a pessoa parou", () => {
    const c = new CadernoCruzada(caixa());
    expect(recadoDoInicio(c, HOJE)).toBeNull();
    c.guardar(HOJE, completar(partidaNova(q), 0));
    expect(recadoDoInicio(c, HOJE)).toBe(`Seu quadro de hoje está em 1 de ${q.palavras.length} palavras.`);
    c.guardar(HOJE, { ...partidaNova(q), fim: true, noDia: true });
    expect(recadoDoInicio(c, HOJE)).toContain("Amanhã sai outro");
    c.guardar("2026-12-24", { ...partidaNova(q), fim: true, noDia: true });
    expect(recadoDoInicio(c, HOJE)).toContain("2 dias seguidos");
  });
});

it("o lançamento configurado é uma data válida", () => {
  expect(LANCAMENTO_CRUZADA).toMatch(/^\d{4}-\d{2}-\d{2}$/);
});
