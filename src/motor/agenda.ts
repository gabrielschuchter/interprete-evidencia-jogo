// Agenda do protótipo: em que ordem os termos de cada jogo saem, um por dia.
// Na área de membros, isto é o script de agenda da arquitetura (seção 10, passo 3), que grava a
// tabela Agenda. Aqui a mesma regra roda na hora, sobre o banco da página.
//
// Regras:
// - Os dias de DIAS_PUBLICADOS vêm primeiro e não mudam (lista vazia por enquanto).
// - Depois dele, vale a ordem da frente 04 (ordem_sugerida, depois id).
// - Regra do tamanho (17/12/2026, pedido do Gabriel): cada desafio guarda os chutes que as dicas
//   1 e 2 sugerem, listados sem olhar o tamanho da resposta, e quantos deles têm o mesmo número
//   de letras dela (ambiguidade.mesmo_tamanho). Com 2 ou mais, o dia é normal. Com 1, é dia
//   difícil: nunca nos dias 1 a 3 e no máximo um a cada dez dias. Com 0, o desafio não entra na
//   agenda. Esta regra substituiu a E4 (um termo de 13 a 15 letras a cada dez dias).
// - E17: dois termos de nível 3 não saem em dias seguidos.
// Quando o próximo da ordem quebraria uma regra, ele espera e sai o seguinte que cabe. Quando só
// sobram desafios que quebrariam a regra do tamanho, a agenda para ali e eles ficam em foraDaAgenda.
import type { Desafio, JogoId } from "./tipos";

/** Chutes do mesmo tamanho para o dia ser normal. Com um a menos, é dia difícil. */
export const MINIMO_MESMO_TAMANHO = 2;
export const JANELA_DIFICIL_DIAS = 10;
/** Primeiro dia em que um dia difícil pode sair. */
export const PRIMEIRO_DIA_DIFICIL = 4;

/** Dias travados no início da agenda. Vazia desde 17/12/2026: o Gabriel liberou refazer todos os
 *  dias, porque só ele tinha jogado (a chave do aparelho mudou junto, em main.tsx). */
export const DIAS_PUBLICADOS: Record<JogoId, string[]> = { pbe: [], nutricao: [], medicina: [], psicologia: [] };

/** Quantos chutes das dicas 1 e 2 têm o mesmo tamanho da resposta. Sem a conta, conta como 0. */
export const mesmoTamanho = (d: Desafio) => d.ambiguidade?.mesmo_tamanho ?? 0;
/** Dia difícil: só um chute plausível com o tamanho da resposta. */
export const ehDificil = (d: Desafio) => mesmoTamanho(d) === MINIMO_MESMO_TAMANHO - 1;
/** Sem nenhum chute do mesmo tamanho: o tamanho não ajuda a pensar, e o desafio fica fora. */
export const reprovadoNoTamanho = (d: Desafio) => mesmoTamanho(d) < MINIMO_MESMO_TAMANHO - 1;

export interface Agenda {
  /** Um desafio por dia, a partir do dia 1. */
  dias: Desafio[];
  /** Desafios reprovados na regra do tamanho e os que não couberam sem quebrá-la. */
  foraDaAgenda: Desafio[];
}

export function montarAgenda(desafios: Desafio[], publicados: string[] = []): Agenda {
  const reprovados = desafios.filter((d) => d.status !== "retirado" && reprovadoNoTamanho(d) && !publicados.includes(d.id));
  const fila = [...desafios]
    .filter((d) => d.status !== "retirado" && !reprovados.includes(d))
    .sort((a, b) => (a.ordem_sugerida ?? 9999) - (b.ordem_sugerida ?? 9999) || a.id.localeCompare(b.id));
  const dias: Desafio[] = [];
  for (const id of publicados) {
    const i = fila.findIndex((d) => d.id === id);
    if (i >= 0) dias.push(...fila.splice(i, 1));
  }
  while (fila.length) {
    const hoje = dias.length;
    const anterior = dias[hoje - 1];
    const ultimoDificil = dias.map(ehDificil).lastIndexOf(true);
    const tamanhoOk = (d: Desafio) =>
      !ehDificil(d) || (hoje + 1 >= PRIMEIRO_DIA_DIFICIL && (ultimoDificil < 0 || hoje - ultimoDificil >= JANELA_DIFICIL_DIAS));
    const nivelOk = (d: Desafio) => !(d.nivel === 3 && anterior?.nivel === 3);
    let i = fila.findIndex((d) => tamanhoOk(d) && nivelOk(d));
    if (i < 0) i = fila.findIndex(tamanhoOk);
    if (i < 0) break;
    dias.push(...fila.splice(i, 1));
  }
  return { dias, foraDaAgenda: [...reprovados, ...fila] };
}

