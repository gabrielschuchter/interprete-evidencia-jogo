// O jogo como serviço HTTP (GET /api/jogo?acao=...). Só usa Request e Response, o padrão da web, para rodar igual em
// qualquer lugar: função da Vercel (api/jogo.mjs), rota do Next na área de membros, o servidor
// do Vite em desenvolvimento ou qualquer outra hospedagem que fale esse padrão.
//
// O relógio que vale é o do servidor, no fuso de São Paulo. O fuso e a hora do aparelho não
// mudam o dia do jogo, e a página nunca recebe o banco: só o desafio do dia, a avaliação de
// cada palpite e, no fim da partida, a resposta e a explicação.

import { CASAS, TEXTO_DE_LETRAS, type PedidoCruzada } from "../motor/cruzada";
import { ServidorLocal, type OpcoesServidor } from "../motor/servidor";
import { JOGOS, type JogoId, type OpcoesPalpite } from "../motor/tipos";
import type { ServidorCruzada } from "./cruzada";

/**
 * O que a página pode pedir. Tudo vai num GET com os dados no endereço, sem cache: nada aqui muda
 * dado nenhum, e a prévia "ver como aluno" da área de membros barra POST fora da Gestão.
 */
export type PedidoApi =
  | { acao: "hora" }
  | { acao: "hoje"; jogo: JogoId }
  | { acao: "dias"; jogo: JogoId }
  | { acao: "dia"; jogo: JogoId; data: string }
  | { acao: "palpite"; jogo: JogoId; agendaId: string; palpites: string[]; opcoes?: OpcoesPalpite }
  | { acao: "cruzada-hoje" }
  | { acao: "cruzada-dias" }
  | { acao: "cruzada-dia"; data: string }
  | { acao: "cruzada-ver"; data: string; letras: string; pedido: PedidoCruzada };

/** Endereço de um pedido: `?acao=palpite&jogo=pbe&agenda=pbe:2026-12-17&p=ABC&p=DEF&reavaliar=1`. */
export function parametrosDoPedido(p: PedidoApi): URLSearchParams {
  const q = new URLSearchParams({ acao: p.acao });
  if ("jogo" in p) q.set("jogo", p.jogo);
  if ("data" in p) q.set("data", p.data);
  if (p.acao === "cruzada-ver") {
    q.set("l", p.letras);
    if (p.pedido.conferir) q.set("conferir", "1");
    if (p.pedido.revelar !== undefined) q.set("revelar", String(p.pedido.revelar));
  }
  if (p.acao === "palpite") {
    q.set("agenda", p.agendaId);
    for (const x of p.palpites) q.append("p", x);
    if (p.opcoes?.reavaliar) q.set("reavaliar", "1");
    if (p.opcoes?.arquivo) q.set("arquivo", "1");
  }
  return q;
}

/** Toda resposta traz a hora do servidor; a página acerta o próprio relógio por ela. */
export interface RespostaApi<T = unknown> {
  agora: string;
  resultado?: T;
  erro?: string;
}

const LIMITE_ENDERECO = 2048;
const LIMITE_PALPITES = 12;
const LIMITE_LETRAS = 40;

const CABECALHOS = {
  "content-type": "application/json; charset=utf-8",
  "cache-control": "no-store",
  "x-content-type-options": "nosniff",
  "x-robots-tag": "noindex",
};

const ehData = (x: string | null): x is string => x !== null && /^\d{4}-\d{2}-\d{2}$/.test(x);

function ehJogo(x: unknown): x is JogoId {
  return typeof x === "string" && (JOGOS as readonly string[]).includes(x);
}

/** Confere o formato do pedido. Devolve null quando algo não bate. */
export function lerPedido(q: URLSearchParams): PedidoApi | null {
  const acao = q.get("acao");
  const jogo = q.get("jogo");
  switch (acao) {
    case "hora":
      return { acao: "hora" };
    case "hoje":
    case "dias":
      return ehJogo(jogo) ? { acao, jogo } : null;
    case "dia": {
      const data = q.get("data");
      return ehJogo(jogo) && ehData(data) ? { acao: "dia", jogo, data } : null;
    }
    case "palpite": {
      const agendaId = q.get("agenda");
      if (!ehJogo(jogo) || !agendaId || agendaId.length > 40) return null;
      const palpites = q.getAll("p");
      if (palpites.length > LIMITE_PALPITES || palpites.some((s) => s.length > LIMITE_LETRAS)) return null;
      const opcoes: OpcoesPalpite = {};
      if (q.get("reavaliar") === "1") opcoes.reavaliar = true;
      if (q.get("arquivo") === "1") opcoes.arquivo = true;
      return { acao: "palpite", jogo, agendaId, palpites, opcoes };
    }
    case "cruzada-hoje":
    case "cruzada-dias":
      return { acao };
    case "cruzada-dia": {
      const data = q.get("data");
      return ehData(data) ? { acao, data } : null;
    }
    case "cruzada-ver": {
      const data = q.get("data");
      const letras = q.get("l") ?? "";
      if (!ehData(data) || !TEXTO_DE_LETRAS.test(letras)) return null;
      const pedido: PedidoCruzada = {};
      if (q.get("conferir") === "1") pedido.conferir = true;
      const revelar = q.get("revelar");
      if (revelar !== null) {
        if (!/^\d{1,3}$/.test(revelar) || Number(revelar) >= CASAS) return null;
        pedido.revelar = Number(revelar);
      }
      return { acao, data, letras, pedido };
    }
    default:
      return null;
  }
}

export type Tratador = (pedido: Request) => Promise<Response>;

/** Monta o tratador HTTP do jogo. `relogio` só muda nos testes; em produção é a hora do servidor. */
export function criarTratador(opcoes: OpcoesServidor, cruzada: ServidorCruzada): Tratador {
  const relogio = opcoes.relogio ?? (() => new Date());
  const servidor = new ServidorLocal({ ...opcoes, relogio });

  const responder = (status: number, corpo: Omit<RespostaApi, "agora">) =>
    new Response(JSON.stringify({ agora: relogio().toISOString(), ...corpo }), { status, headers: CABECALHOS });

  return async (req) => {
    if (req.method !== "GET" && req.method !== "HEAD") {
      const r = responder(405, { erro: "metodo" });
      r.headers.set("allow", "GET");
      return r;
    }
    if (req.url.length > LIMITE_ENDERECO) return responder(414, { erro: "pedido_grande" });
    let pedido: PedidoApi | null;
    try {
      pedido = lerPedido(new URL(req.url).searchParams);
    } catch {
      pedido = null;
    }
    if (!pedido) return responder(400, { erro: "pedido_invalido" });
    try {
      switch (pedido.acao) {
        case "hora":
          return responder(200, { resultado: null });
        case "hoje":
          return responder(200, { resultado: await servidor.hoje(pedido.jogo) });
        case "dias":
          return responder(200, { resultado: await servidor.diasAnteriores(pedido.jogo) });
        case "dia":
          return responder(200, { resultado: await servidor.dia(pedido.jogo, pedido.data) });
        case "cruzada-hoje":
          return responder(200, { resultado: cruzada.hoje() });
        case "cruzada-dias":
          return responder(200, { resultado: cruzada.dias() });
        case "cruzada-dia":
          return responder(200, { resultado: cruzada.dia(pedido.data) });
        case "cruzada-ver":
          return responder(200, { resultado: cruzada.ver(pedido.data, pedido.letras, pedido.pedido) });
        case "palpite": {
          const resultado = await servidor.palpite(pedido.jogo, pedido.agendaId, pedido.palpites, pedido.opcoes);
          // Registro das palavras que o dicionário recusou, para achar palavra real que falte
          // (src/conteudo/glossario.json). Só a palavra e o jogo: nada que identifique quem jogou.
          if (resultado.motivo === "palavra_desconhecida") {
            console.info(JSON.stringify({ evento: "palavra_recusada", jogo: pedido.jogo, palavra: pedido.palpites.at(-1) }));
          }
          return responder(200, { resultado });
        }
      }
    } catch (e) {
      const msg = e instanceof Error ? e.message : "";
      if (msg === "desafio_inexistente") return responder(404, { erro: msg });
      return responder(500, { erro: "falha" });
    }
  };
}
