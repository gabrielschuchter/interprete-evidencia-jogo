// Tipos do motor. Nada aqui depende de navegador, React ou banco.
// O formato do conteúdo segue 04-conteudo/schema/banco.schema.json.
// O formato da API segue 03-design/arquitetura.md, seção 4.

export type Cor = "verde" | "amarelo" | "vermelho";

export type JogoId = "pbe" | "nutricao" | "medicina" | "psicologia";

/**
 * Tentativa trocada por uma dica (botão "Pedir dica"). Vai na lista de palpites no lugar das
 * letras: conta como uma tentativa errada, a linha fica toda vermelha e a próxima dica sai.
 */
export const TENTATIVA_PULADA = "-";

/**
 * Desistência (botão "Desistir", pedido do Gabriel em 18/12/2026). Só vale na última tentativa,
 * depois que a sexta dica saiu: ocupa a última linha, a partida termina como derrota e o
 * gabarito aparece com a explicação.
 */
export const TENTATIVA_DESISTENCIA = "!";

/** Linha que não tem letras: tentativa trocada por dica ou desistência. */
export const semLetras = (p: string) => p === TENTATIVA_PULADA || p === TENTATIVA_DESISTENCIA;

export const JOGOS: readonly JogoId[] = ["pbe", "nutricao", "medicina", "psicologia"];

/** Um pedaço da grade: letras a digitar, ou texto fixo já escrito (hífen, palavra de ligação). */
export type Segmento =
  | { tipo: "letras"; tamanho: number }
  | { tipo: "fixo"; texto: string };

/** Como o servidor descreve a resposta para si mesmo (nunca vai ao navegador antes do fim). */
export type SegmentoResposta =
  | { tipo: "letras"; exibicao: string; normalizado: string }
  | { tipo: "fixo"; texto: string };

// ---------- Conteúdo (formato do banco da frente 04) ----------

export type TipoDica = "categoria" | "funcao" | "exemplo" | "contraste" | "detalhe" | "quase_entrega";

export interface Dica {
  ordem: number;
  tipo: TipoDica;
  texto: string;
}

export interface Referencia {
  tipo: "artigo" | "diretriz" | "pagina_oficial";
  citacao: string;
  autores?: string;
  titulo: string;
  veiculo?: string;
  ano: number;
  pmid?: string;
  doi?: string;
  url: string;
  acessado_em?: string;
  verificacao: { status: "verificada" | "nao_verificada"; via: string; em: string; nota?: string };
}

export interface Desafio {
  id: string;
  jogo: JogoId;
  versao: number;
  status: "rascunho" | "revisado" | "publicado" | "retirado";
  ordem_sugerida?: number;
  termo: {
    exibicao: string;
    normalizado: string;
    tamanho: number;
    separadores: { posicao: number; caractere: "-" | " " }[];
    classe?: string;
  };
  nivel: 1 | 2 | 3;
  subtema: string;
  tags?: string[];
  dicas: Dica[];
  explicacao: { resumo: string; texto: string[]; na_pratica: string };
  referencias: string[];
  motivo_inclusao: string;
  revisao: { criado_em: string; revisado_em: string; ciclos?: number[]; notas?: string[]; selo?: string };
  /**
   * Regra do tamanho (agenda.ts). concorrentes: chutes que as dicas 1 e 2 sugerem, listados sem
   * olhar o tamanho da resposta. mesmo_tamanho: quantos têm o mesmo número de letras dela. A
   * página leva só mesmo_tamanho.
   */
  ambiguidade?: { concorrentes?: string[]; mesmo_tamanho: number };
}

export interface Banco {
  versao: string;
  gerado_em: string;
  observacao?: string;
  /** Marca de conteúdo provisório: a interface mostra um aviso quando true. */
  provisorio?: boolean;
  jogos: { id: JogoId; nome: string; escopo: string; carro_chefe?: boolean }[];
  referencias: Record<string, Referencia>;
  desafios: Desafio[];
}

// ---------- Contrato da API (arquitetura.md, seção 4) ----------

export interface DesafioPublico {
  agendaId: string;
  jogo: JogoId;
  numero: number;
  /** Data do desafio, AAAA-MM-DD, no fuso de São Paulo. */
  data: string;
  segmentos: Segmento[];
  /** Só a primeira dica (D0). As outras chegam com os palpites. */
  dicas: string[];
  maxTentativas: number;
  versaoRegras: number;
  /** Versão do conteúdo do termo no ar (E27). A partida guarda a do primeiro palpite. */
  versaoDesafio: number;
  /** Instante (ISO, UTC) em que vira o dia em São Paulo. */
  proximoEm: string;
}

export interface LetraRevelada {
  /** Índice na sequência de letras jogáveis (sem fixos). */
  posicao: number;
  letra: string;
}

export interface ReferenciaExibida {
  id: string;
  numero: number;
  citacao: string;
  url: string;
  doi?: string;
  pmid?: string;
}

export interface ExplicacaoExibida {
  resumo: string;
  /** Parágrafos com os marcadores [ref:x] trocados por [n], na ordem de citação. */
  paragrafos: { texto: string; refs: number[] }[];
  naPratica: string;
  referencias: ReferenciaExibida[];
}

export type Status = "jogando" | "ganhou" | "perdeu";

export interface RespostaPalpite {
  valido: boolean;
  motivo?: "tamanho_errado" | "caractere_invalido" | "palavra_desconhecida" | "partida_encerrada" | "desafio_inexistente" | "palpite_repetido" | "dia_encerrado" | "sem_dica" | "nao_parece_palavra" | "letra_eliminada" | "sem_desistencia";
  avaliacoes: Cor[][];
  /** Para cada palpite, a letra com acento da resposta nas casas verdes (null nas outras). */
  verdesExibicao: (string | null)[][];
  dicas: string[];
  letraRevelada: LetraRevelada | null;
  /** Versão do termo que avaliou este pedido (E27). */
  versaoDesafio?: number;
  status: Status;
  resposta: string | null;
  explicacao: ExplicacaoExibida | null;
}

/** O que o navegador conversa com o servidor. No protótipo, a implementação roda no próprio navegador. */
export interface ApiJogos {
  hoje(jogo: JogoId): Promise<DesafioPublico>;
  /** Sem conta: manda todos os palpites válidos até agora mais o novo (arquitetura 4.2). */
  palpite(jogo: JogoId, agendaId: string, palpites: string[], opcoes?: OpcoesPalpite): Promise<RespostaPalpite>;
  /** Acervo: dias que já passaram, do mais recente ao primeiro. */
  diasAnteriores?(jogo: JogoId): Promise<{ data: string; numero: number }[]>;
  /** Acervo: o desafio de um dia que já passou. */
  dia?(jogo: JogoId, data: string): Promise<DesafioPublico>;
}

export interface OpcoesPalpite {
  /**
   * Releitura de palpites já aceitos (retomar a partida depois de recarregar a página), sem
   * palpite novo. Só muda a regra da meia-noite: uma partida de ontem com um palpite pode ser
   * mostrada, mas só aceita palpite novo se já tinha começado.
   */
  reavaliar?: boolean;
  /** Partida de um dia anterior, jogada fora de hora pelo acervo: sem a regra da meia-noite. */
  arquivo?: boolean;
}
