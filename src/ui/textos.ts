// Textos da interface, na voz do design system "Interprete.": você, frases curtas, sem emoji.
// Fonte: 08-textos/microcopia.md (frente 08). Os marcados com "rever com a frente 08" são do plano visual.
import type { Recusa } from "../app/sessao";
import type { Cor, JogoId } from "../motor/tipos";

/** Nome da família dos quatro jogos, no topo da tela. Uma constante só, para trocar se o nome mudar. */
export const NOME_FAMILIA = "Evidência";

/** Rótulo da edição embaixo do nome da família (decisão do Gabriel, 16/12/2026). */
export const EDICAO: Record<JogoId, string> = {
  pbe: "Prática baseada em evidências",
  nutricao: "Nutrição",
  medicina: "Medicina",
  psicologia: "Psicologia",
};

/** Nome completo de cada jogo: "Evidência" e "Evidência Nutrição". */
export const NOME_COMPLETO: Record<JogoId, string> = {
  pbe: "Evidência",
  nutricao: "Evidência Nutrição",
  medicina: "Evidência Medicina",
  psicologia: "Evidência Psicologia",
};

export const JOGOS_INFO: Record<JogoId, { nome: string; sobre: string }> = {
  pbe: { nome: "Evidência", sobre: "Pesquisa clínica, epidemiologia e bioestatística." },
  nutricao: { nome: "Nutrição", sobre: "Nutrição clínica e esportiva, alimentos e metabolismo." },
  medicina: { nome: "Medicina", sobre: "Clínica geral, sintomas, remédios e segurança do paciente." },
  psicologia: { nome: "Psicologia", sobre: "Clínica, comportamento, cognição e psicoterapias." },
};

/** Nome da palavra cruzada do dia. */
export const NOME_CRUZADA = "Cruzada";

export type JogoDaPagina = "evidencia" | "cruzada";

/** Jogos da tela inicial, na ordem em que aparecem. O desenho de cada linha fica em Inicio.tsx. */
export const JOGOS_DA_PAGINA: { id: JogoDaPagina; nome: string; descricao: string }[] = [
  {
    id: "evidencia",
    nome: NOME_FAMILIA,
    descricao: "Descubra o termo do dia em até seis tentativas. O Crivo dá uma dica no começo e outra a cada palpite errado.",
  },
  {
    id: "cruzada",
    nome: NOME_CRUZADA,
    descricao: "Complete a palavra cruzada do dia, sempre de prática baseada em evidências.",
  },
];

/** Título e frase da tela inicial. */
export const TITULO_INICIO = "Jogos do Interprete";
export const FRASE_INICIO = "O Crivo traz um desafio novo todo dia.";

/** Ordem da página: o carro-chefe primeiro (E3). */
export const ORDEM: JogoId[] = ["pbe", "nutricao", "medicina", "psicologia"];

/** E12: uma frase por tentativa em que acertou. */
export const MENSAGENS_VITORIA = ["De primeira.", "Na segunda.", "Muito bem.", "Boa.", "Chegou lá.", "Por pouco."];

export const NOME_COR: Record<Cor, string> = {
  verde: "certa",
  amarelo: "em outra posição",
  vermelho: "fora do termo",
};

export function textoRecusa(r: Recusa, faltam: number): string {
  switch (r) {
    case "sem_dica":
      return "Na última tentativa não dá para trocar por dica.";
    case "letra_eliminada":
      return "Essa palavra usa uma letra que já ficou fora do termo.";
    case "sem_desistencia":
      return "Dá para desistir só na última tentativa.";
    case "palpite_repetido":
      return "Você já tentou essa palavra.";
    case "tamanho_errado":
      return faltam > 0 ? `Faltam ${faltam} ${faltam === 1 ? "letra" : "letras"}.` : "Letras demais.";
    case "caractere_invalido":
      return "Use só letras.";
    case "partida_encerrada":
      return "Esta partida já terminou.";
    case "dia_encerrado":
      return "A partida de ontem fechou à meia-noite e meia. Já tem termo novo.";
    case "outra_aba":
      return "Você jogou esta partida em outra aba. A tela foi atualizada; mande o palpite de novo.";
    case "nao_parece_palavra":
      return "Isso não parece uma palavra. Tente um termo de verdade.";
    case "palavra_desconhecida":
      return "Essa palavra não está no dicionário.";
    default:
      return "Não deu para enviar. Tente de novo.";
  }
}

/** Letra que já ficou vermelha (fora do termo) digitada de novo. */
export const textoLetraFora = (l: string) => `A letra ${l} já ficou fora do termo.`;

export function nomeDoMes(mes: string): string {
  const [a, m] = mes.split("-").map(Number);
  return new Date(Date.UTC(a, m - 1, 15)).toLocaleDateString("pt-BR", { month: "long", timeZone: "UTC" });
}

export function contagem(ms: number): string {
  const s = Math.max(0, Math.floor(ms / 1000));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const x = s % 60;
  return [h, m, x].map((n) => String(n).padStart(2, "0")).join(":");
}

/** "Quarta, 16 de dezembro" (folha Jogos do dia). */
export function rotuloDaData(data: string): string {
  const [a, m, d] = data.split("-").map(Number);
  const dt = new Date(Date.UTC(a, m - 1, d, 12));
  const dia = dt.toLocaleDateString("pt-BR", { weekday: "long", timeZone: "UTC" }).split("-")[0];
  const mes = dt.toLocaleDateString("pt-BR", { month: "long", timeZone: "UTC" });
  return `${dia.charAt(0).toLocaleUpperCase("pt-BR")}${dia.slice(1)}, ${d} de ${mes}`;
}

/** Palpite que não chegou ao servidor (sem internet ou servidor fora do ar). Nada é gravado. */
export const SEM_CONEXAO = "Sem conexão. Tente de novo.";
