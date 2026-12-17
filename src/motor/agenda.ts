// Agenda do protótipo: em que ordem os termos de cada jogo saem, um por dia.
// Na área de membros, isto é o script de agenda da arquitetura (seção 10, passo 3), que grava a
// tabela Agenda. Aqui a mesma regra roda na hora, sobre o banco da página.
//
// Regras (especificação 0.3):
// - O dia que já foi ao ar não muda (DIAS_PUBLICADOS). Na área de membros, a trava da tabela
//   Agenda faz isso; aqui é a lista abaixo.
// - Depois dele, vale a ordem da frente 04 (ordem_sugerida, depois id). A versão 0.4.0 do banco
//   monta 30 dias por jogo com essa ordem.
// - Nenhum termo longo nos dias 1 a 3 (frente 04, banco 0.4.0).
// - E4: no máximo um termo de 13 a 15 letras a cada dez dias seguidos, por jogo.
// - E17: dois termos de nível 3 não saem em dias seguidos.
// Quando o próximo da ordem quebraria E4 ou E17, ele espera e sai o seguinte que cabe. Quando só
// sobram termos que quebrariam E4, a agenda para ali e eles ficam em foraDaAgenda.
import type { Desafio, JogoId } from "./tipos";

export const LETRAS_TERMO_LONGO = 13;
export const JANELA_LONGO_DIAS = 10;
/** Primeiro dia em que um termo longo pode sair. */
export const PRIMEIRO_DIA_COM_LONGO = 4;

/** Dia 1 de cada jogo, como saiu na estreia do protótipo (16/12/2026). Os dias 2 em diante ainda
 *  não foram ao ar e seguem a ordem da frente 04. */
export const DIAS_PUBLICADOS: Record<JogoId, string[]> = {
  pbe: ["pbe-001"],
  nutricao: ["nutricao-003"],
  medicina: ["medicina-001"],
  psicologia: ["psicologia-001"],
};

export const ehLongo = (d: Desafio) => d.termo.tamanho >= LETRAS_TERMO_LONGO;

export interface Agenda {
  /** Um desafio por dia, a partir do dia 1. */
  dias: Desafio[];
  /** Termos que não couberam sem quebrar E4. */
  foraDaAgenda: Desafio[];
}

export function montarAgenda(desafios: Desafio[], publicados: string[] = []): Agenda {
  const fila = [...desafios]
    .filter((d) => d.status !== "retirado")
    .sort((a, b) => (a.ordem_sugerida ?? 9999) - (b.ordem_sugerida ?? 9999) || a.id.localeCompare(b.id));
  const dias: Desafio[] = [];
  for (const id of publicados) {
    const i = fila.findIndex((d) => d.id === id);
    if (i >= 0) dias.push(...fila.splice(i, 1));
  }
  while (fila.length) {
    const hoje = dias.length;
    const anterior = dias[hoje - 1];
    const ultimoLongo = dias.map(ehLongo).lastIndexOf(true);
    const longoOk = (d: Desafio) =>
      !ehLongo(d) || (hoje + 1 >= PRIMEIRO_DIA_COM_LONGO && (ultimoLongo < 0 || hoje - ultimoLongo >= JANELA_LONGO_DIAS));
    const nivelOk = (d: Desafio) => !(d.nivel === 3 && anterior?.nivel === 3);
    let i = fila.findIndex((d) => longoOk(d) && nivelOk(d));
    if (i < 0) i = fila.findIndex(longoOk);
    if (i < 0) break;
    dias.push(...fila.splice(i, 1));
  }
  return { dias, foraDaAgenda: fila };
}

