// O dia do jogo vira às 00:00 de São Paulo, para todos (especificação E15, decisão D7a).
// Na área de membros, quem decide a data é o servidor. No protótipo, o relógio do aparelho
// faz esse papel, e é por isso que estas funções recebem o instante como argumento.

export const FUSO = "America/Sao_Paulo";

const fmtData = new Intl.DateTimeFormat("en-CA", {
  timeZone: FUSO,
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

/** Data AAAA-MM-DD em São Paulo para um instante. */
export function dataSP(instante: Date): string {
  return fmtData.format(instante);
}

/** Diferença, em minutos, entre o relógio de São Paulo e UTC num instante (ex.: -180). */
export function offsetSPMinutos(instante: Date): number {
  const partes = new Intl.DateTimeFormat("en-US", {
    timeZone: FUSO,
    hourCycle: "h23",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  }).formatToParts(instante);
  const v = (t: string) => Number(partes.find((p) => p.type === t)?.value);
  const comoUTC = Date.UTC(v("year"), v("month") - 1, v("day"), v("hour"), v("minute"), v("second"));
  return Math.round((comoUTC - Math.floor(instante.getTime() / 1000) * 1000) / 60000);
}

/** Soma dias a uma data AAAA-MM-DD (aritmética de calendário, sem fuso). */
export function somarDias(data: string, dias: number): string {
  const [a, m, d] = data.split("-").map(Number);
  const t = new Date(Date.UTC(a, m - 1, d + dias));
  return t.toISOString().slice(0, 10);
}

/** Dias inteiros de a até b (b - a), em datas AAAA-MM-DD. */
export function diasEntre(a: string, b: string): number {
  const [a1, m1, d1] = a.split("-").map(Number);
  const [a2, m2, d2] = b.split("-").map(Number);
  return Math.round((Date.UTC(a2, m2 - 1, d2) - Date.UTC(a1, m1 - 1, d1)) / 86400000);
}

/** Instante (UTC) da próxima meia-noite de São Paulo depois do instante dado. */
export function proximaVirada(instante: Date): Date {
  const amanha = somarDias(dataSP(instante), 1);
  const [a, m, d] = amanha.split("-").map(Number);
  // Meia-noite "local" lida como se fosse UTC, corrigida pelo offset do fuso naquele momento.
  const palpite = Date.UTC(a, m - 1, d, 0, 0, 0);
  const off = offsetSPMinutos(new Date(palpite));
  let t = palpite - off * 60000;
  // Se o offset mudou entre o palpite e a resposta (horário de verão), ajusta uma vez.
  const off2 = offsetSPMinutos(new Date(t));
  if (off2 !== off) t = palpite - off2 * 60000;
  return new Date(t);
}

/** "AAAA-MM" de uma data. */
export function mesDe(data: string): string {
  return data.slice(0, 7);
}
