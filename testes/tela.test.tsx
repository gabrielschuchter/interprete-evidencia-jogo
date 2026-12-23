// @vitest-environment happy-dom
// Ponta a ponta na tela (plano visual 09): abrir direto no jogo, digitar e enviar pelo teclado
// da tela, ver as cores e a dica seguinte pelos pontos, jogar até o fim nos quatro jogos e
// conferir o fim na mesma tela. Roda num DOM simulado (happy-dom) com o tempo real das
// animações, porque o movimento é o mesmo para todos.
import { palpiteFalso } from "./palpite-falso";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

vi.setConfig({ testTimeout: 60_000 });
import { Sessao } from "../src/app/sessao";
import bancoJson from "../src/conteudo/banco.json";
import { ServidorLocal, desafioDoDia } from "../src/motor/servidor";
import { apiCruzadaLocal } from "./cruzada-local";
import { letrasJogaveis, segmentarResposta } from "../src/motor/termo";
import type { Banco, JogoId } from "../src/motor/tipos";
import { ArmazenamentoMemoria } from "../src/persistencia/armazenamento";
import { App } from "../src/ui/App";
import { medidas } from "../src/ui/layout";
import { JOGOS_INFO } from "../src/ui/textos";

(globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT: boolean }).IS_REACT_ACT_ENVIRONMENT = true;
const banco = bancoJson as unknown as Banco;
const LANC = "2026-12-16";
const AGORA = new Date("2026-12-20T15:00:00Z"); // dia #5
const DATA = "2026-12-20";
const resposta = (j: JogoId) => letrasJogaveis(segmentarResposta(desafioDoDia(banco, j, LANC, DATA).termo.exibicao));
const espera = (ms = 0) => new Promise((r) => setTimeout(r, ms));
// Revelação: escada min(250, 1000/(N-1)) entre casas + 350 ms da última; folga de 150 ms.
const revelar = (n: number) => Math.min(250, 1000 / Math.max(1, n - 1)) * (n - 1) + 350 + 150;
// Vitória: pulo 500 ms + escada 90 ms + 600 ms + 300 ms de saída.
const vencer = (n: number) => revelar(n) + 500 + 90 * (n - 1) + 600 + 300 + 150;

let raiz: Root;
let caixa: HTMLDivElement;
let sessao: Sessao;

async function montar(hash = "") {
  history.replaceState(null, "", hash ? `#${hash}` : location.pathname);
  caixa = document.createElement("div");
  document.body.appendChild(caixa);
  raiz = createRoot(caixa);
  await act(async () => {
    raiz.render(<App sessao={sessao} cruzada={apiCruzadaLocal(() => AGORA)} agora={() => AGORA} abertura={false} />);
    await espera(20);
  });
}

beforeEach(() => {
  Object.defineProperty(window, "innerWidth", { value: 390, configurable: true });
  Object.defineProperty(window, "innerHeight", { value: 724, configurable: true });
  const api = new ServidorLocal({ banco, lancamento: LANC, relogio: () => AGORA });
  let guardado: string | null = null;
  sessao = new Sessao(api, new ArmazenamentoMemoria(), new ArmazenamentoMemoria(), () => AGORA, undefined, {
    ler: () => guardado,
    gravar: (v) => void (guardado = v),
  });
});
afterEach(async () => {
  await act(async () => raiz.unmount());
  caixa.remove();
});

function botao(rotulo: string | RegExp): HTMLButtonElement {
  const todos = [...document.querySelectorAll("button")] as HTMLButtonElement[];
  const b = todos.find((x) => {
    const t = x.getAttribute("aria-label") ?? x.textContent ?? "";
    return typeof rotulo === "string" ? t.trim() === rotulo : rotulo.test(t);
  });
  if (!b) throw new Error(`botão não encontrado: ${rotulo}`);
  return b;
}
async function clicar(b: HTMLElement, ms = 2) {
  await act(async () => {
    b.click();
    await espera(ms);
  });
}
async function fecharFolha() {
  await clicar(botao("Fechar"), 300);
  expect(document.querySelector(".folha")).toBeNull();
}
async function digitar(palavra: string) {
  for (const l of palavra) {
    const tecla = [...document.querySelectorAll(".teclado .tecla")].find((t) => t.textContent === l) as HTMLElement;
    await clicar(tecla);
  }
}
async function enviar(espera_ms: number) {
  await clicar(botao("Enviar"), espera_ms);
}
const texto = () => document.body.textContent ?? "";
const pontos = () => document.querySelector(".pilha-dicas")?.getAttribute("aria-label") ?? "";
const cartas = () => [...document.querySelectorAll(".pilha .carta-dica .dica-texto")].map((c) => c.textContent ?? "");

describe("tela de jogo", () => {
  it("endereço vazio abre a tela inicial; o Evidência entra no jogo com Como jogar na primeira visita", async () => {
    await montar();
    expect(document.querySelector(".inicio")).not.toBeNull();
    expect(texto()).toContain("Jogos do Interprete.");
    expect(document.querySelector(".folha")).toBeNull(); // Como jogar espera a escolha do jogo
    expect(document.querySelector(".tela-jogo")?.hasAttribute("inert")).toBe(true);
    // Tecla na tela inicial não digita no jogo de baixo.
    await act(async () => {
      window.dispatchEvent(new KeyboardEvent("keydown", { key: "B" }));
      await espera(2);
    });
    expect(document.querySelectorAll(".casa.cheia")).toHaveLength(0);
    // Tocar no Crivo não sai da tela inicial.
    await clicar(botao("Crivo"), 20);
    expect(document.querySelector(".inicio")).not.toBeNull();
    await clicar(botao("Jogar Evidência"), 1300);
    expect(document.querySelector(".inicio")).toBeNull();
    expect(location.hash).toBe("#pbe");
    expect(document.querySelector(".tela-jogo")?.hasAttribute("inert")).toBe(false);
    expect(document.querySelector(".folha")).not.toBeNull();
    expect(texto()).toContain("Descubra o termo do dia em até 6 tentativas.");
    expect(document.activeElement?.textContent).toBe("Como jogar");
    await fecharFolha();
    expect(botao("Jogos do dia, Evidência")).toBeTruthy();
    expect(pontos()).toBe("Dicas do Crivo, 1 de 6");
    expect(document.querySelectorAll(".linha-grade")).toHaveLength(6);
    expect(document.querySelector(".tela-jogo .wordmark")?.getAttribute("aria-label")).toBe("Interprete.");
    // Nada da tela antiga: sem página de início, sem "Ver estatísticas".
    expect(texto()).not.toContain("Ver estatísticas");
    expect(texto()).not.toContain("Mais jogos do dia");
  });

  it.each(["pbe", "nutricao", "medicina", "psicologia"] as JogoId[])(
    "%s: palpite pelo teclado da tela, cores, dica seguinte, recusa e vitória com explicação",
    async (jogo) => {
      await montar(jogo);
      await fecharFolha();
      expect(botao(`Jogos do dia, ${JOGOS_INFO[jogo].nome}`)).toBeTruthy();
      const alvo = resposta(jogo);
      const n = alvo.length;
      // Palpite incompleto: aviso sobre a grade, sem gastar tentativa.
      await enviar(20);
      expect(document.querySelector(".mensagem")?.textContent).toMatch(/^Faltam \d+ letras?\.$/);
      expect(document.querySelector(".mensagem")?.getAttribute("role")).toBe("alert");
      await act(async () => espera(1300));
      expect(document.querySelector(".mensagem")).toBeNull();
      // Palpite errado que parece palavra, começando por Z.
      await digitar(palpiteFalso(n, 0, alvo));
      expect(document.querySelectorAll(".linha-grade")[0].querySelectorAll(".casa.cheia")).toHaveLength(n);
      await enviar(revelar(n) + 400);
      const casas = [...document.querySelectorAll(".linha-grade")[0].querySelectorAll(".casa:not(.fixa)")];
      expect(casas.length).toBe(n);
      expect(casas.every((c) => /verde|amarelo|vermelho/.test(c.className))).toBe(true);
      expect(casas[0].getAttribute("aria-label")).toMatch(/^Z, posição 1, (certa|em outra posição|fora do termo)$/);
      expect(pontos()).toBe("Dicas do Crivo, 2 de 6");
      // As duas dicas abertas ficam à vista ao mesmo tempo, a nova em cima, em destaque.
      const dd = desafioDoDia(banco, jogo, LANC, DATA).dicas;
      expect(cartas()).toEqual([`Dica 2: ${dd[1].texto}`, `Dica 1: ${dd[0].texto}`]);
      expect(document.querySelector(".carta-dica.atual .dica-texto")?.textContent).toBe(`Dica 2: ${dd[1].texto}`);
      // Letra que ficou fora do termo apaga no teclado e não entra mais, nem pelo teclado físico.
      if (!alvo.includes("Z")) {
        const z = [...document.querySelectorAll(".teclado .tecla")].find((t) => t.textContent === "Z") as HTMLButtonElement;
        expect(z.disabled).toBe(true);
        expect(z.className).toContain("fora");
        await act(async () => {
          window.dispatchEvent(new KeyboardEvent("keydown", { key: "z" }));
        });
        expect(document.querySelector(".mensagem")?.textContent).toBe("A letra Z já ficou fora do termo.");
        expect(document.querySelectorAll(".linha-grade")[1].querySelectorAll(".casa.cheia")).toHaveLength(0);
        await act(async () => espera(1300));
      }
      expect(pontos()).toBe("Dicas do Crivo, 2 de 6");
      // Acerta na segunda.
      await digitar(alvo);
      await enviar(vencer(n));
      const d = desafioDoDia(banco, jogo, LANC, DATA);
      expect(document.querySelector(".frase-fim")?.textContent).toBe("Na segunda.");
      expect(document.querySelector(".termo-revelado")?.textContent).toBe(`${d.termo.exibicao.toLocaleUpperCase("pt-BR")}.`);
      // Só as linhas usadas ficam na grade do fim; o teclado sai.
      expect(document.querySelectorAll(".linha-grade")).toHaveLength(2);
      expect(document.querySelector(".teclado")).toBeNull();
      // Explicação: resumo, referências 01.. com link, assinatura.
      expect(texto()).toContain(d.explicacao.resumo);
      const refs = [...document.querySelectorAll(".referencias li")];
      expect(refs.length).toBe(d.referencias.length);
      expect(refs[0].querySelector(".n")?.textContent).toBe("01");
      expect(refs.every((r) => r.querySelector("a")?.getAttribute("href")?.startsWith("https://"))).toBe(true);
      expect(texto()).toContain("Equipe Interprete.");
      expect(texto()).not.toContain("[ref:");
      expect(botao("Copiar resultado")).toBeTruthy();
      // Primeira versão sem conta e sem ranking.
      expect(texto()).not.toMatch(/ranking|Entre com a conta/i);
      expect(texto()).not.toContain(" · ");
      expect(texto()).toMatch(/Próximo termo em \d\d:\d\d:\d\d/);
      // As 6 dicas abrem por um botão de texto.
      await clicar(botao("Ver as 6 dicas"));
      expect(document.querySelectorAll(".lista-numerada li")).toHaveLength(6);
      // Próximo jogo não terminado, menos este.
      if (jogo !== "pbe") expect(botao("Jogar Evidência →")).toBeTruthy();
    },
  );

  it("derrota: seis palpites errados mostram o termo de hoje e a explicação", async () => {
    await montar("medicina");
    await fecharFolha();
    const n = resposta("medicina").length;
    for (let k = 0; k < 6; k++) {
      await digitar(palpiteFalso(n, k + 1, resposta("medicina")));
      await enviar(revelar(n) + (k === 5 ? 1200 : 400));
    }
    expect(texto()).toContain("O termo de hoje era");
    expect(document.querySelectorAll(".linha-grade")).toHaveLength(6);
    expect(document.querySelector(".explicacao")).not.toBeNull();
  });

  it("recarregar retoma a partida e não reabre o Como jogar", async () => {
    await montar("psicologia");
    await fecharFolha();
    const n = resposta("psicologia").length;
    await digitar(palpiteFalso(n));
    await enviar(revelar(n) + 400);
    await act(async () => raiz.unmount());
    caixa.remove();
    await montar("psicologia");
    expect(document.querySelector(".folha")).toBeNull();
    expect(pontos()).toBe("Dicas do Crivo, 2 de 6");
    expect(document.querySelectorAll(".linha-grade")[0].querySelector(".casa.vermelho, .casa.amarelo, .casa.verde")).not.toBeNull();
  });

  it("Jogos do dia troca de jogo e liga o alto contraste", async () => {
    await montar("pbe");
    await fecharFolha();
    await clicar(botao("Jogos do dia, Evidência"), 50);
    expect(texto()).toContain("Domingo, 20 de dezembro");
    const linhas = [...document.querySelectorAll(".cartao-jogo")].map((b) => b.querySelector(".cartao-nome")?.textContent);
    expect(linhas).toEqual(["Prática baseada em evidências", "Nutrição", "Medicina", "Psicologia"]);
    const chave = document.querySelector("input.chave") as HTMLInputElement;
    await clicar(chave);
    expect(document.documentElement.classList.contains("alto-contraste")).toBe(true);
    expect(sessao.preferencias().altoContraste).toBe(true);
    await clicar([...document.querySelectorAll(".cartao-jogo")][2] as HTMLElement, 300);
    expect(document.querySelector(".folha")).toBeNull();
    expect(botao("Jogos do dia, Medicina")).toBeTruthy();
    document.documentElement.classList.remove("alto-contraste");
  });

  it("Dias anteriores: lista os dias, abre um dia passado e volta para hoje", async () => {
    await montar("pbe");
    await fecharFolha();
    await clicar(botao("Jogos do dia, Evidência"), 50);
    await clicar(botao("Dias anteriores"), 80);
    const dias = [...document.querySelectorAll(".cartao-dia")];
    expect(dias).toHaveLength(4); // 16 a 19 de dezembro
    expect(dias[0].querySelector(".dia-numero")?.textContent).toBe("nº 4");
    // Troca de aba: Psicologia, dia 17.
    await clicar(botao("Psicologia"), 50);
    const dia17 = [...document.querySelectorAll(".cartao-dia")].find((b) => b.querySelector(".dia-numero")?.textContent === "nº 2");
    await clicar(dia17 as HTMLElement, 300);
    expect(document.querySelector(".folha")).toBeNull();
    expect(texto()).toContain("Nº 2");
    expect(texto()).toContain("17 de dezembro");
    const alvo = letrasJogaveis(segmentarResposta(desafioDoDia(banco, "psicologia", LANC, "2026-12-17").termo.exibicao));
    await digitar(alvo);
    await enviar(vencer(alvo.length));
    expect(texto()).toContain("Outro dia");
    expect(texto()).not.toContain("Próximo termo em");
    expect(sessao.estatisticas("psicologia").jogadas).toBe(0);
    await clicar(botao(/Voltar para hoje/), 80);
    expect(document.querySelector(".faixa-acervo")).toBeNull();
    expect(botao("Jogos do dia, Psicologia")).toBeTruthy();
    expect(sessao.resumoDeHoje("psicologia").status).toBe("novo");
  });

  it("estatísticas do jogo, sem conta nem ranking", async () => {
    await montar("nutricao");
    await fecharFolha();
    const alvo = resposta("nutricao");
    await digitar(alvo);
    await enviar(vencer(alvo.length));
    await clicar(botao("Estatísticas"), 50);
    expect(texto()).toContain("Evidência Nutrição");
    expect(texto()).toContain("Em quantas tentativas você acertou");
    expect(document.querySelector(".barra.atual")).not.toBeNull();
    expect(texto()).not.toMatch(/Ranking|Entrar com a conta/);
  });

  it("troca de jogo pelo Jogos do dia guarda o andamento e o fim de cada jogo", async () => {
    const rotulos: Record<JogoId, string> = { pbe: "Prática baseada em evidências", nutricao: "Nutrição", medicina: "Medicina", psicologia: "Psicologia" };
    const titulo: Record<JogoId, string> = { pbe: "Evidência", nutricao: "Nutrição", medicina: "Medicina", psicologia: "Psicologia" };
    const trocar = async (j: JogoId) => {
      await clicar(botao(/^Jogos do dia, /), 50);
      const cartao = [...document.querySelectorAll(".cartao-jogo")].find((c) => c.querySelector(".cartao-nome")?.textContent === rotulos[j]);
      await clicar(cartao as HTMLElement, 400);
      expect(document.querySelector(".folha")).toBeNull();
      expect(botao(`Jogos do dia, ${titulo[j]}`)).toBeTruthy();
    };
    const avaliadas = () => [...document.querySelectorAll(".linha-grade")].filter((l) => l.querySelector(".casa.verde, .casa.amarelo, .casa.vermelho")).length;
    const errar = async (j: JogoId, k: number) => {
      await digitar(palpiteFalso(resposta(j).length, k, resposta(j)));
      await enviar(revelar(resposta(j).length) + 400);
    };

    await montar("pbe");
    await fecharFolha();
    const alvo = resposta("pbe");
    await digitar(alvo);
    await enviar(vencer(alvo.length));
    expect(document.querySelector(".fim")).not.toBeNull();

    await trocar("medicina");
    expect(avaliadas()).toBe(0);
    await errar("medicina", 0);
    await trocar("nutricao");
    await errar("nutricao", 0);
    await errar("nutricao", 1);
    await trocar("medicina");
    expect(avaliadas()).toBe(1);
    expect(pontos()).toBe("Dicas do Crivo, 2 de 6");
    await trocar("pbe");
    expect(document.querySelector(".fim")).not.toBeNull();
    expect(document.querySelector(".termo-revelado")).not.toBeNull();
    await trocar("nutricao");
    expect(avaliadas()).toBe(2);
    await trocar("psicologia");
    expect(avaliadas()).toBe(0);
    await trocar("pbe");
    expect(document.querySelector(".fim")).not.toBeNull();
    // Pelo botão do fim também troca.
    await clicar(botao(/^Jogar Evidência Nutrição/), 400);
    expect(botao("Jogos do dia, Nutrição")).toBeTruthy();
    expect(avaliadas()).toBe(2);
  });

  it("dentro de um iframe (artefato, área de membros) troca de jogo sem mexer no histórico de fora", async () => {
    const original = Object.getOwnPropertyDescriptor(window, "top");
    Object.defineProperty(window, "top", { configurable: true, get: () => ({}) });
    const empurrou = vi.spyOn(history, "pushState");
    const voltou = vi.spyOn(history, "back");
    try {
      await montar("pbe");
      await fecharFolha();
      for (const [rotulo, titulo] of [["Medicina", "Medicina"], ["Nutrição", "Nutrição"], ["Prática baseada em evidências", "Evidência"]]) {
        await clicar(botao(/^Jogos do dia, /), 50);
        const cartao = [...document.querySelectorAll(".cartao-jogo")].find((c) => c.querySelector(".cartao-nome")?.textContent === rotulo);
        await clicar(cartao as HTMLElement, 400);
        expect(document.querySelector(".folha")).toBeNull();
        expect(botao(`Jogos do dia, ${titulo}`)).toBeTruthy();
      }
      expect(empurrou).not.toHaveBeenCalled();
      expect(voltou).not.toHaveBeenCalled();
    } finally {
      empurrou.mockRestore();
      voltou.mockRestore();
      if (original) Object.defineProperty(window, "top", original);
      else delete (window as { top?: unknown }).top;
    }
  });

  it("teclado físico: letras, Backspace e Enter", async () => {
    await montar("pbe");
    await fecharFolha();
    const tecla = (key: string) => act(async () => {
      window.dispatchEvent(new KeyboardEvent("keydown", { key }));
      await espera(2);
    });
    await tecla("á");
    await tecla("B");
    await tecla("Backspace");
    expect(document.querySelectorAll(".linha-grade")[0].querySelectorAll(".casa.cheia")).toHaveLength(1);
    expect(document.querySelectorAll(".linha-grade")[0].querySelector(".casa.cheia")?.textContent).toBe("A");
    await tecla("Enter");
    await act(async () => espera(20));
    expect(document.querySelector(".mensagem")?.textContent).toMatch(/^Faltam/);
  });

  it("abertura do dia: aparece na primeira abertura, sai sozinha e não volta na recarga", async () => {
    localStorage.clear();
    history.replaceState(null, "", location.pathname);
    caixa = document.createElement("div");
    document.body.appendChild(caixa);
    raiz = createRoot(caixa);
    await act(async () => {
      raiz.render(<App sessao={sessao} cruzada={apiCruzadaLocal(() => AGORA)} agora={() => AGORA} />);
      await espera(20);
    });
    expect(document.querySelector(".abertura")?.getAttribute("aria-label")).toBe("Carregando o jogo");
    expect(document.querySelector(".folha")).toBeNull(); // Como jogar espera a abertura sair
    await act(async () => espera(1300));
    expect(document.querySelector(".abertura")).toBeNull();
    expect(document.querySelector(".inicio")).not.toBeNull();
    await act(async () => raiz.unmount());
    caixa.remove();
    caixa = document.createElement("div");
    document.body.appendChild(caixa);
    raiz = createRoot(caixa);
    await act(async () => {
      raiz.render(<App sessao={sessao} cruzada={apiCruzadaLocal(() => AGORA)} agora={() => AGORA} />);
      await espera(20);
    });
    expect(document.querySelector(".abertura")).toBeNull();
  });

  it("voltar do navegador e Esc fecham a folha sem sair do jogo", async () => {
    await montar("pbe");
    expect(document.querySelector(".folha")?.getAttribute("role")).toBe("dialog");
    expect(document.querySelector(".folha")?.getAttribute("aria-modal")).toBe("true");
    await act(async () => {
      window.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape" }));
      await espera(300);
    });
    expect(document.querySelector(".folha")).toBeNull();
    await clicar(botao("Estatísticas"), 30);
    expect(document.querySelector(".folha")).not.toBeNull();
    await act(async () => {
      window.dispatchEvent(new PopStateEvent("popstate", { state: null }));
      await espera(30);
    });
    expect(document.querySelector(".folha")).toBeNull();
    expect(botao("Jogos do dia, Evidência")).toBeTruthy();
  });

  it("o brasão do jogo volta para a tela inicial, e o voltar do navegador também", async () => {
    await montar();
    await clicar(botao("Jogar Evidência"), 1300);
    await fecharFolha();
    await clicar(botao("Voltar para os jogos"), 50);
    await act(async () => {
      // happy-dom não dispara o hashchange do history.back(): simula o que o navegador faz.
      history.replaceState(null, "", location.pathname);
      window.dispatchEvent(new HashChangeEvent("hashchange"));
      await espera(20);
    });
    expect(document.querySelector(".inicio")).not.toBeNull();
    await clicar(botao("Jogar Evidência"), 1300);
    expect(document.querySelector(".inicio")).toBeNull();
    expect(botao("Jogos do dia, Evidência")).toBeTruthy();
  });

  it("link direto de um jogo (#pbe) não passa pela tela inicial", async () => {
    await montar("pbe");
    expect(document.querySelector(".inicio")).toBeNull();
  });

  it("endereço vazio, depois da tela inicial, abre o primeiro jogo não terminado (Nutrição depois de Evidência)", async () => {
    await montar("pbe");
    await fecharFolha();
    const alvo = resposta("pbe");
    await digitar(alvo);
    await enviar(vencer(alvo.length));
    await act(async () => raiz.unmount());
    caixa.remove();
    await montar();
    await clicar(botao("Jogar Evidência"), 1300);
    expect(botao("Jogos do dia, Nutrição")).toBeTruthy();
  });
});

describe("tela em cada tamanho do plano", () => {
  const TAMANHOS: [number, number, string][] = [
    [320, 448, "compacto"],
    [360, 520, "compacto"],
    [375, 547, "compacto"],
    [390, 724, "normal"],
    [414, 776, "normal"],
    [430, 812, "normal"],
    [768, 944, "normal"],
    [1440, 810, "normal"],
    [844, 330, "deitado"],
    [667, 315, "deitado"],
  ];
  it.each(TAMANHOS)("%i x %i: modo %s, casa e teclas pela tabela, sem conteúdo que role", async (w, h, modo) => {
    Object.defineProperty(window, "innerWidth", { value: w, configurable: true });
    Object.defineProperty(window, "innerHeight", { value: h, configurable: true });
    Object.defineProperty(window, "visualViewport", { value: undefined, configurable: true });
    sessao.gravarPreferencias({ viuComoJogar: true });
    await montar("pbe");
    const html = document.documentElement;
    expect(html.dataset.modo).toBe(modo);
    const m = medidas(w, h, 5);
    expect(html.style.getPropertyValue("--tecla-alt")).toBe(`${Math.floor(m.teclaAlt)}px`);
    expect(m.teclaAlt).toBeGreaterThanOrEqual(modo === "deitado" ? 30 : 40);
    expect(html.style.getPropertyValue("--dica-linhas")).toBe(modo === "deitado" ? "2" : "3");
    const casa = Number(document.querySelector(".grade")?.getAttribute("data-casa"));
    expect(casa).toBeGreaterThanOrEqual(16);
    expect(casa).toBeLessThanOrEqual(64);
    expect(document.querySelectorAll(".teclado .tecla")).toHaveLength(28);
    expect(document.querySelector(".tela-jogo.fase-jogando")).not.toBeNull();
  });
});

