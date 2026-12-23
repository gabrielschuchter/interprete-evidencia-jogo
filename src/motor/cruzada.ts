// Cruzada: regras puras, sem tela e sem rede. O quadro tem LADO x LADO casas, numeradas da
// esquerda para a direita e de cima para baixo (casa = linha * LADO + coluna).

export const LADO = 11;
export const CASAS = LADO * LADO;

export type Direcao = "h" | "v";

/** Uma palavra do quadro, sem a resposta. */
export interface PalavraCruzada {
  n: number;
  d: Direcao;
  casas: number[];
}

export interface PistaCruzada extends PalavraCruzada {
  pista: string;
}

/** O que a página recebe para jogar: o desenho, as pistas e as letras que já vêm prontas. */
export interface CruzadaPublica {
  data: string;
  numero: number;
  palavras: PistaCruzada[];
  dadas: Record<number, string>;
}

export interface NotaCruzada {
  grafia: string;
  nota: string;
}

export interface RespostaCruzada {
  /** Índices das palavras completas e certas. */
  certas: number[];
  /** Grafia e explicação de cada palavra certa, pelo índice dela. */
  explicadas: Record<number, NotaCruzada>;
  /** Casas com letra errada. Só vem quando a pessoa pede para conferir. */
  erradas?: number[];
  /** Quantas letras estão erradas, quando o quadro está cheio. Não diz quais. */
  faltam?: number;
  /** Letra da casa que a pessoa pediu para revelar. */
  letra?: string;
  /** Explicação das palavras certas, pelo índice. Vai para o caderno a cada acerto, se o servidor mandar. */
  explicadas?: Record<number, NotaCruzada>;
  /** Grafia e explicação de cada palavra. Só vem com o quadro inteiro certo. */
  notas?: NotaCruzada[];
}

export interface PedidoCruzada {
  conferir?: boolean;
  revelar?: number;
}

export interface ApiCruzada {
  cruzadaHoje(): Promise<CruzadaPublica>;
  cruzadaDia(data: string): Promise<CruzadaPublica>;
  cruzadaDias(): Promise<{ data: string; numero: number }[]>;
  cruzadaVer(data: string, letras: string, pedido?: PedidoCruzada): Promise<RespostaCruzada>;
}

/** Acha e numera as palavras de um desenho: horizontais primeiro, depois verticais. */
export function palavrasDoDesenho(ocupada: (casa: number) => boolean): PalavraCruzada[] {
  const tem = (l: number, c: number) => l >= 0 && c >= 0 && l < LADO && c < LADO && ocupada(l * LADO + c);
  const palavras: PalavraCruzada[] = [];
  let n = 0;
  for (let l = 0; l < LADO; l++)
    for (let c = 0; c < LADO; c++) {
      if (!tem(l, c)) continue;
      const comeca: Direcao[] = [];
      if (!tem(l, c - 1) && tem(l, c + 1)) comeca.push("h");
      if (!tem(l - 1, c) && tem(l + 1, c)) comeca.push("v");
      if (!comeca.length) continue;
      n++;
      for (const d of comeca) {
        const casas: number[] = [];
        for (let a = l, b = c; tem(a, b); d === "h" ? b++ : a++) casas.push(a * LADO + b);
        palavras.push({ n, d, casas });
      }
    }
  return palavras.sort((a, b) => (a.d === b.d ? a.n - b.n : a.d === "h" ? -1 : 1));
}

/** Letras do quadro num texto de CASAS posições, com ponto nas casas vazias. */
export function letrasEmTexto(letras: Record<number, string>): string {
  return Array.from({ length: CASAS }, (_, i) => letras[i] ?? ".").join("");
}

export const TEXTO_DE_LETRAS = new RegExp(`^[A-Z.]{${CASAS}}$`);
