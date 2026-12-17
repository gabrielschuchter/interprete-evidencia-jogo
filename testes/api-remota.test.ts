import { describe, expect, it } from "vitest";
import { ApiRemota, ErroDaApi } from "../src/persistencia/api-remota";

function falsoFetch(respostas: Record<string, unknown>, status = 200) {
  const chamadas: { url: string; corpo: unknown }[] = [];
  const f = async (url: string, init?: RequestInit) => {
    chamadas.push({ url, corpo: init?.body ? JSON.parse(String(init.body)) : null });
    const chave = Object.keys(respostas).find((k) => url.endsWith(k))!;
    return new Response(JSON.stringify(respostas[chave]), { status });
  };
  return { f, chamadas };
}

const HOJE = {
  agendaId: "pbe:2027-03-14", jogo: "pbe", numero: 37, data: "2027-03-14",
  molde: [{ tipo: "palavra", tamanho: 9 }], dicas: [{ ordem: 1, texto: "Termo de método." }],
  maxTentativas: 6, versaoRegras: 2, proximoEm: "2027-03-15T03:00:00Z",
};
const PALPITE = {
  aceito: true, avaliacoes: [["deslocada", "ausente", "certa"]], dicas: [{ ordem: 1, texto: "a" }, { ordem: 2, texto: "b" }],
  status: "jogando", resposta: null, explicacao: null, referencias: null,
};

describe("ApiRemota traduz o contrato 03 §5 para o motor", () => {
  it("hoje: molde vira segmentos, dicas viram texto", async () => {
    const { f } = falsoFetch({ "/pbe/hoje": HOJE });
    const d = await new ApiRemota("/api/jogos", () => false, f).hoje("pbe");
    expect(d.segmentos).toEqual([{ tipo: "letras", tamanho: 9 }]);
    expect(d.dicas).toEqual(["Termo de método."]);
    expect(d.versaoDesafio).toBe(1);
  });
  it("sem conta manda a lista inteira; com conta só o palpite novo", async () => {
    const a = falsoFetch({ "/pbe/palpites": PALPITE });
    const r = await new ApiRemota("/api/jogos", () => false, a.f).palpite("pbe", "pbe:2027-03-14", ["ABC", "DEF"]);
    expect(a.chamadas[0].corpo).toEqual({ agendaId: "pbe:2027-03-14", palpites: ["ABC", "DEF"] });
    expect(r.avaliacoes).toEqual([["amarelo", "vermelho", "verde"]]);
    expect(r.dicas).toEqual(["a", "b"]);
    expect(r.valido).toBe(true);
    const b = falsoFetch({ "/pbe/palpites": PALPITE });
    await new ApiRemota("/api/jogos", () => true, b.f).palpite("pbe", "pbe:2027-03-14", ["ABC", "DEF"]);
    expect(b.chamadas[0].corpo).toEqual({ agendaId: "pbe:2027-03-14", palpite: "DEF" });
  });
  it("repetido vira palpite_repetido; erro HTTP vira ErroDaApi", async () => {
    const { f } = falsoFetch({ "/pbe/palpites": { ...PALPITE, aceito: false, motivo: "repetido" } });
    const r = await new ApiRemota("/api/jogos", () => false, f).palpite("pbe", "x", ["A"]);
    expect(r.motivo).toBe("palpite_repetido");
    const e = falsoFetch({ "/pbe/hoje": { erro: "limite" } }, 429);
    await expect(new ApiRemota("/api/jogos", () => false, e.f).hoje("pbe")).rejects.toBeInstanceOf(ErroDaApi);
  });
});
