// Cruzada no servidor: quadro do dia, dias anteriores e conferência. As respostas ficam aqui; a
// página recebe o desenho e as pistas, e a explicação de cada palavra só chega quando ela está certa.
import cruzadaJson from "../conteudo/cruzada.json";
import {
  CASAS,
  type CruzadaPublica,
  type NotaCruzada,
  type PalavraCruzada,
  type PedidoCruzada,
  type RespostaCruzada,
  palavrasDoDesenho,
} from "../motor/cruzada";
import { dataSP, diasEntre, somarDias } from "../motor/dia";

export interface BancoCruzada {
  versao: string;
  palavras: Record<string, { grafia: string; pistas: string[]; nota: string }>;
  /** Grupos de palavras que não dividem o mesmo quadro (sinônimos, contrários). Só para montar. */
  nao_juntar: string[][];
  quadros: { linhas: string[]; dadas: number[] }[];
}

/** Dia do quadro nº 1. */
export const LANCAMENTO_CRUZADA = "2026-12-22";

/**
 * A semana começa leve e vai ficando mais difícil: quantas letras já vêm no quadro, de domingo a
 * sábado. Domingo fica só com as do próprio quadro (7 a 9), que é a dificuldade máxima do jogo.
 */
export const LETRAS_NO_DIA = [0, 17, 15, 13, 12, 11, 10];

/**
 * Letras prontas do dia: as do quadro e mais algumas, uma por vez, sempre na palavra que está com
 * menos letras à vista. Evita a primeira letra e deixa pelo menos duas por escrever em cada palavra.
 * O mesmo quadro no mesmo dia da semana dá sempre as mesmas casas.
 */
export function letrasDoDia(palavras: PalavraCruzada[], dadas: number[], data: string): number[] {
  const total = LETRAS_NO_DIA[new Date(`${data}T12:00:00Z`).getUTCDay()];
  const prontas = new Set(dadas);
  const vazias = (p: PalavraCruzada) => p.casas.filter((i) => !prontas.has(i)).length;
  const cabe = (i: number) => !prontas.has(i) && palavras.every((p) => !p.casas.includes(i) || vazias(p) > 2);
  const vizinha = (p: PalavraCruzada, x: number) => prontas.has(p.casas[x - 1]) || prontas.has(p.casas[x + 1]);
  while (prontas.size < total) {
    let melhor = -1;
    let nota = -Infinity;
    for (const p of palavras)
      p.casas.forEach((i, x) => {
        if (!cabe(i)) return;
        const n = vazias(p) / p.casas.length - (x === 0 ? 0.5 : 0) - (vizinha(p, x) ? 0.25 : 0);
        if (n > nota) [nota, melhor] = [n, i];
      });
    if (melhor < 0) break;
    prontas.add(melhor);
  }
  return [...prontas].sort((a, b) => a - b);
}

interface QuadroPronto {
  solucao: string;
  dadas: number[];
  palavras: (PalavraCruzada & { resposta: string; pista: string; nota: NotaCruzada })[];
}

export class ServidorCruzada {
  private readonly quadros: QuadroPronto[];

  constructor(
    banco: BancoCruzada = cruzadaJson,
    private readonly lancamento: string = LANCAMENTO_CRUZADA,
    private readonly relogio: () => Date = () => new Date(),
  ) {
    // Palavra que volta em outro quadro usa a pista seguinte.
    const usos = new Map<string, number>();
    this.quadros = banco.quadros.map(({ linhas, dadas }) => {
      const solucao = linhas.join("");
      const palavras = palavrasDoDesenho((i) => solucao[i] !== ".").map((p) => {
        const resposta = p.casas.map((i) => solucao[i]).join("");
        const v = banco.palavras[resposta];
        if (!v) throw new Error(`palavra sem pista: ${resposta}`);
        const uso = usos.get(resposta) ?? 0;
        usos.set(resposta, uso + 1);
        return { ...p, resposta, pista: v.pistas[uso % v.pistas.length], nota: { grafia: v.grafia, nota: v.nota } };
      });
      return { solucao, dadas, palavras };
    });
  }

  private hojeSP(): string {
    return dataSP(this.relogio());
  }

  /** Depois do último quadro, a lista recomeça: o jogo nunca fica sem quadro. */
  private quadro(data: string): QuadroPronto {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(data) || data > this.hojeSP()) throw new Error("desafio_inexistente");
    const dias = diasEntre(this.lancamento, data);
    if (!(dias >= 0)) throw new Error("desafio_inexistente");
    return this.quadros[dias % this.quadros.length];
  }

  hoje(): CruzadaPublica {
    return this.dia(this.hojeSP());
  }

  dia(data: string): CruzadaPublica {
    const q = this.quadro(data);
    return {
      data,
      numero: diasEntre(this.lancamento, data) + 1,
      palavras: q.palavras.map(({ n, d, casas, pista }) => ({ n, d, casas, pista })),
      dadas: Object.fromEntries(letrasDoDia(q.palavras, q.dadas, data).map((i) => [i, q.solucao[i]])),
    };
  }

  /** Dias que já passaram, do mais recente ao primeiro. */
  dias(): { data: string; numero: number }[] {
    const out: { data: string; numero: number }[] = [];
    for (let d = somarDias(this.hojeSP(), -1); diasEntre(this.lancamento, d) >= 0; d = somarDias(d, -1))
      out.push({ data: d, numero: diasEntre(this.lancamento, d) + 1 });
    return out;
  }

  ver(data: string, letras: string, pedido: PedidoCruzada = {}): RespostaCruzada {
    const q = this.quadro(data);
    const cheia = (i: number) => q.solucao[i] !== ".";
    const certas = q.palavras.flatMap((p, k) => (p.casas.every((i) => letras[i] === q.solucao[i]) ? [k] : []));
    const r: RespostaCruzada = { certas, explicadas: Object.fromEntries(certas.map((k) => [k, q.palavras[k].nota])) };
    const erradas: number[] = [];
    let vazias = 0;
    for (let i = 0; i < CASAS; i++) {
      if (!cheia(i)) continue;
      if (letras[i] === ".") vazias++;
      else if (letras[i] !== q.solucao[i]) erradas.push(i);
    }
    if (pedido.conferir) r.erradas = erradas;
    if (pedido.revelar !== undefined && cheia(pedido.revelar)) r.letra = q.solucao[pedido.revelar];
    if (vazias === 0) {
      r.faltam = erradas.length;
      if (!erradas.length) r.notas = q.palavras.map((p) => p.nota);
    }
    return r;
  }
}
