// Estatísticas, sequência e pontos, sempre calculados a partir das partidas (decisão D11b:
// nada de totais guardados, que divergem com o tempo). Regras: E18, E19, E22.

import { diasEntre, mesDe, somarDias } from "./dia";
import { REGRAS_PADRAO, type ModoSequencia, type Regras } from "./config";
import type { Cor, JogoId, Status } from "./tipos";

export interface PartidaResumo {
  data: string;
  status: Status;
  tentativas: number;
  /** "servidor" = jogada com a conta conectada; "aparelho" = trazida do aparelho (fora do ranking). */
  origem?: "servidor" | "aparelho";
}

export interface Estatisticas {
  jogadas: number;
  vitorias: number;
  percentualAcerto: number;
  sequenciaAtual: number;
  recordeSequencia: number;
  diasNoMes: number;
  /** distribuicao[0..5] = acertos na 1ª..6ª; distribuicao[6] = não acertou. */
  distribuicao: number[];
}

const terminada = (p: PartidaResumo) => p.status !== "jogando";

/**
 * Sequência = dias jogados seguidos, acertando ou não (E18, decisão D8a). Errar não zera;
 * só não jogar zera. Se hoje ainda não foi jogado, a sequência de ontem continua viva.
 */
export function sequencias(datasJogadas: string[], hoje: string): { atual: number; recorde: number } {
  return corridas([...new Set(datasJogadas)].sort(), hoje);
}

/**
 * Sequência de vitórias (recomendação da frente 01): dias consecutivos com acerto.
 * Derrota zera; dia sem jogar zera. Se hoje ainda não terminou, a de ontem continua viva.
 * Derrota hoje zera a atual na hora.
 */
export function sequenciasDeVitorias(partidas: PartidaResumo[], hoje: string): { atual: number; recorde: number } {
  const fim = partidas.filter(terminada);
  const ganhos = [...new Set(fim.filter((p) => p.status === "ganhou").map((p) => p.data))].sort();
  const r = corridas(ganhos, hoje);
  const perdeuHoje = fim.some((p) => p.data === hoje && p.status === "perdeu");
  return { atual: perdeuHoje ? 0 : r.atual, recorde: r.recorde };
}

function corridas(dias: string[], hoje: string): { atual: number; recorde: number } {
  let recorde = 0;
  let corrida = 0;
  for (let i = 0; i < dias.length; i++) {
    corrida = i > 0 && diasEntre(dias[i - 1], dias[i]) === 1 ? corrida + 1 : 1;
    recorde = Math.max(recorde, corrida);
  }
  const set = new Set(dias);
  let inicio = set.has(hoje) ? hoje : somarDias(hoje, -1);
  let atual = 0;
  while (set.has(inicio)) {
    atual++;
    inicio = somarDias(inicio, -1);
  }
  return { atual, recorde };
}

export function calcularEstatisticas(
  partidas: PartidaResumo[],
  hoje: string,
  modo: ModoSequencia = REGRAS_PADRAO.sequencia,
): Estatisticas {
  const fim = partidas.filter(terminada);
  const vitorias = fim.filter((p) => p.status === "ganhou");
  const distribuicao = [0, 0, 0, 0, 0, 0, 0];
  for (const p of fim) {
    if (p.status === "ganhou" && p.tentativas >= 1 && p.tentativas <= 6) distribuicao[p.tentativas - 1]++;
    else distribuicao[6]++;
  }
  const seq =
    modo === "vitorias"
      ? sequenciasDeVitorias(partidas, hoje)
      : sequencias(
          fim.map((p) => p.data),
          hoje,
        );
  const mes = mesDe(hoje);
  return {
    jogadas: fim.length,
    vitorias: vitorias.length,
    percentualAcerto: fim.length ? Math.round((100 * vitorias.length) / fim.length) : 0,
    sequenciaAtual: seq.atual,
    recordeSequencia: seq.recorde,
    diasNoMes: new Set(fim.filter((p) => mesDe(p.data) === mes).map((p) => p.data)).size,
    distribuicao,
  };
}

/** Pontos de uma partida no ranking (E22, D10a): acerto na tentativa n vale 7 - n; erro vale 0. */
export function pontosDaPartida(p: PartidaResumo): number {
  return p.status === "ganhou" ? Math.max(0, 7 - p.tentativas) : 0;
}

/** Pontos do mês para o ranking: só partidas com origem "servidor" (D10c, D11d). */
export function pontosDoMes(partidas: PartidaResumo[], mes: string): { pontos: number; dias: number } {
  const validas = partidas.filter((p) => terminada(p) && p.origem === "servidor" && mesDe(p.data) === mes);
  return { pontos: validas.reduce((s, p) => s + pontosDaPartida(p), 0), dias: validas.length };
}

// ---------- Compartilhar (E20) ----------


export interface DadosCompartilhar {
  nomeJogo: string;
  numero: number;
  status: Status;
  avaliacoes: Cor[][];
  /** Tamanho de cada palavra jogável, para separar com dois espaços. */
  tamanhos: number[];
  regras?: Regras;
}

/**
 * Texto do resultado. Nunca contém letras nem dicas. Emojis fixos, independentes do tema e do
 * alto contraste, para que resultados de pessoas diferentes sejam comparáveis (frente 01).
 */
export function textoCompartilhar(d: DadosCompartilhar): string {
  const r = d.regras ?? REGRAS_PADRAO;
  const q = r.emojis;
  const placar = d.status === "ganhou" ? `${d.avaliacoes.length}/${r.maxTentativas}` : `X/${r.maxTentativas}`;
  const linhas = d.avaliacoes.map((av) => {
    const partes: string[] = [];
    let i = 0;
    for (const t of d.tamanhos) {
      partes.push(av.slice(i, i + t).map((c) => q[c]).join(""));
      i += t;
    }
    return partes.join(r.separadorPalavras);
  });
  const texto = [`${d.nomeJogo} nº ${d.numero}, ${placar}`, ...linhas];
  if (r.linkCompartilhar) texto.push(r.linkCompartilhar);
  return texto.join("\n");
}

/** Versão em texto, para leitores de tela (E20, acessibilidade). */
export function textoCompartilharAcessivel(d: DadosCompartilhar): string {
  return d.status === "ganhou"
    ? `${d.nomeJogo} nº ${d.numero}: acertei na ${d.avaliacoes.length}ª tentativa.`
    : `${d.nomeJogo} nº ${d.numero}: não acertei em 6 tentativas.`;
}

export type { JogoId };
