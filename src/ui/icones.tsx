// Ícones no traço do Lucide (1,5 px, como na escola) e as duas peças emprestadas do DS jogo:
// o glifo do Crivo e o brasão (plano visual, seção 7; D-09-22). Desenhados aqui, sem pacote,
// para a página continuar num arquivo só.
const lucide = (tamanho: number) => ({
  width: tamanho,
  height: tamanho,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
});

/** Lucide chart-no-axes-column. */
export const IconeNumeros = () => (
  <svg {...lucide(20)}>
    <path d="M5 21v-6" />
    <path d="M12 21V3" />
    <path d="M19 21V9" />
  </svg>
);
/** Lucide menu. */
export const IconeMenu = () => (
  <svg {...lucide(22)}>
    <path d="M4 12h16" />
    <path d="M4 18h16" />
    <path d="M4 6h16" />
  </svg>
);
/** Lucide chevron-right. */
export const IconeAvancar = () => (
  <svg {...lucide(20)}>
    <path d="m9 18 6-6-6-6" />
  </svg>
);
/** Lucide chevron-left. */
export const IconeVoltar = () => (
  <svg {...lucide(20)}>
    <path d="m15 18-6-6 6-6" />
  </svg>
);
/** Lucide check. */
export const IconeAcerto = () => (
  <svg {...lucide(20)} strokeWidth={2.4}>
    <path d="M20 6 9 17l-5-5" />
  </svg>
);
/** Lucide calendar. */
export const IconeCalendario = () => (
  <svg {...lucide(20)}>
    <path d="M8 2v4" />
    <path d="M16 2v4" />
    <rect width="18" height="18" x="3" y="4" rx="2" />
    <path d="M3 10h18" />
  </svg>
);
/** Lucide x. */
export const IconeFechar = () => (
  <svg {...lucide(24)}>
    <path d="M18 6 6 18" />
    <path d="m6 6 12 12" />
  </svg>
);
/** Lucide delete. */
export const IconeApagar = () => (
  <svg {...lucide(20)}>
    <path d="M10 5a2 2 0 0 0-1.344.519l-6.328 5.74a1 1 0 0 0 0 1.481l6.328 5.741A2 2 0 0 0 10 19h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2z" />
    <path d="m12 9 6 6" />
    <path d="m18 9-6 6" />
  </svg>
);
/** Lucide chevron-down. */
export const IconeSeta = () => (
  <svg {...lucide(12)}>
    <path d="m6 9 6 6 6-6" />
  </svg>
);

const glifo = {
  viewBox: "0 0 16 16",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinejoin: "miter" as const,
  strokeLinecap: "square" as const,
  shapeRendering: "crispEdges" as const,
  "aria-hidden": true,
};
const ponto = (x: number, y: number) => <rect x={x} y={y} width="1.2" height="1.2" fill="currentColor" stroke="none" />;

/** Glifo do Crivo (DS jogo, assets/glifos/crivo.svg). */
export const GlifoCrivo = ({ tamanho = 20 }: { tamanho?: number }) => (
  <svg {...glifo} width={tamanho} height={tamanho} className="glifo-crivo">
    <circle cx="8" cy="8" r="6.5" />
    {ponto(7.4, 7.4)}
    {ponto(7.4, 4)}
    {ponto(10.34, 5.7)}
    {ponto(10.34, 9.1)}
    {ponto(7.4, 10.8)}
    {ponto(4.46, 9.1)}
    {ponto(4.46, 5.7)}
  </svg>
);

/** Brasão (DS jogo, assets/brasao.svg). O quadrado do canto é a brasa. */
export const Brasao = ({ tamanho }: { tamanho: number }) => (
  <svg {...glifo} width={tamanho} height={tamanho} className="brasao">
    <path d="M2 1.5h12V8c0 3.6-2.8 5.6-6 6.8C4.8 13.6 2 11.6 2 8Z" />
    <circle cx="8" cy="7.2" r="3.4" />
    {ponto(7.4, 4.6)}
    {ponto(9.13, 5.6)}
    {ponto(9.13, 7.6)}
    {ponto(7.4, 8.6)}
    {ponto(5.67, 7.6)}
    {ponto(5.67, 5.6)}
    <rect className="brasa" x="12" y="1.5" width="2.4" height="2.4" fill="var(--jogo-abertura-brasa)" stroke="none" />
  </svg>
);

/** Wordmark da escola: "Interprete." em Source Serif 4 600, sempre com o ponto, no canto. */
export const Wordmark = () => (
  <span className="wordmark" role="img" aria-label="Interprete.">
    Interprete<span className="wordmark-ponto">.</span>
  </span>
);

/**
 * O Crivo em miniatura, desenhado a partir do modelo do jogo (src/entities/crivo.ts,
 * legado-3d-v1): silhueta em "I" (base larga, haste, cabeça larga de topo claro), pelagem
 * vinho, olho branco alongado com pupila carmesim. Cores pelos tokens --jogo-crivo-*.
 * O olho pisca de tempos em tempos; com `atento`, a pupila desce para a dica nova.
 */
// O Crivo em miniatura: figura em "I" (cabeça larga, haste, base), pelagem vinho com a borda
// em tufos, topo claro sem pelo e um olho só, alongado, com a pupila carmesim. Formas tiradas do
// modelo do jogo (src/entities/crivo.ts no repositório do Crivo); contorno gerado por
// tools/crivo_svg.py para os tufos ficarem regulares.
export const Crivo = ({ altura = 32, atento = false }: { altura?: number; atento?: boolean }) => (
  <svg
    width={(altura * 48) / 64}
    height={altura}
    viewBox="0 0 48 64"
    className={`crivo${atento ? " atento" : ""}`}
    aria-hidden="true"
  >
    <g className="crivo-corpo">
      <path d="M14.00 45.10 L15.33 46.09 L16.67 45.10 L18.00 46.17 L19.33 45.24 L20.67 46.09 L22.00 44.97 L23.33 46.16 L24.67 45.36 L26.00 46.11 L27.33 44.88 L28.67 46.14 L30.00 45.42 L31.33 46.13 L32.67 44.85 L34.00 46.12 L35.58 45.58 L36.76 46.78 L38.74 46.56 L39.00 48.51 L40.47 49.39 L40.18 51.09 L41.49 52.50 L40.41 55.00 L41.13 56.63 L39.70 57.75 L39.74 59.58 L38.00 60.01 L37.24 61.72 L35.41 61.17 L34.00 62.20 L32.67 61.40 L31.33 62.58 L30.00 61.35 L28.67 62.11 L27.33 61.38 L26.00 62.64 L24.67 61.37 L23.33 62.08 L22.00 61.36 L20.67 62.64 L19.33 61.39 L18.00 62.12 L16.67 61.34 L15.33 62.56 L14.00 61.41 L12.39 62.05 L11.25 60.70 L9.37 60.81 L8.99 59.00 L7.36 58.20 L7.83 56.41 L6.72 55.00 L7.59 52.50 L6.68 50.83 L8.29 49.75 L8.41 48.04 L10.01 47.50 L10.70 45.64 L12.59 46.30Z" className="crivo-pelo" />
      <path d="M20.00 22.88 L21.33 24.11 L22.67 23.36 L24.00 24.16 L25.33 22.97 L26.67 24.09 L28.00 23.24 L29.25 24.34 L30.95 23.90 L31.47 25.53 L33.11 26.05 L32.66 27.75 L33.75 29.00 L32.91 30.33 L34.04 31.67 L32.84 33.00 L33.63 34.33 L32.89 35.67 L34.13 37.00 L32.86 38.33 L33.58 39.67 L32.87 41.00 L34.15 42.33 L32.88 43.67 L33.60 45.00 L32.68 46.26 L33.28 48.05 L31.47 48.47 L30.84 49.92 L29.25 49.67 L28.00 50.98 L26.67 49.91 L25.33 50.82 L24.00 49.83 L22.67 50.83 L21.33 49.91 L20.00 50.97 L18.75 49.67 L17.15 49.93 L16.53 48.47 L14.73 48.04 L15.32 46.25 L14.40 45.00 L15.12 43.67 L13.85 42.33 L15.13 41.00 L14.42 39.67 L15.14 38.33 L13.87 37.00 L15.11 35.67 L14.37 34.33 L15.16 33.00 L13.95 31.67 L15.09 30.33 L14.26 29.00 L15.33 27.75 L14.88 26.04 L16.53 25.53 L17.06 23.91 L18.75 24.34Z" className="crivo-pelo" />
      <path d="M27 31c2 3 3 10 2.6 17.5h3.2c.3-7.5-.4-14.5-2.6-17.5zM33 51c2.4 2 3.2 5 2.8 9h2.6c1-3.6.2-7-2.4-9z" className="crivo-sombra" opacity="0.7" />
      <ellipse cx="24" cy="29.2" rx="9" ry="2.6" className="crivo-sombra" />
      <path d="M12.50 4.90 L13.85 6.15 L15.21 5.41 L16.56 6.12 L17.91 4.85 L19.26 6.13 L20.62 5.42 L21.97 6.14 L23.32 4.88 L24.68 6.11 L26.03 5.35 L27.38 6.16 L28.74 4.98 L30.09 6.09 L31.44 5.23 L32.79 6.17 L34.15 5.12 L35.50 6.09 L37.05 5.21 L38.23 6.60 L39.92 6.32 L40.74 7.79 L42.60 7.90 L42.65 9.80 L44.08 10.63 L43.96 12.25 L45.51 13.41 L44.36 15.00 L45.08 16.33 L44.37 17.67 L45.65 19.00 L44.27 20.39 L44.63 21.97 L43.38 23.02 L43.66 24.93 L41.79 25.29 L41.20 26.84 L39.51 26.87 L38.58 28.48 L36.89 27.80 L35.50 28.83 L34.15 27.83 L32.79 28.82 L31.44 27.91 L30.09 28.97 L28.74 27.83 L27.38 28.69 L26.03 27.90 L24.68 29.09 L23.32 27.85 L21.97 28.60 L20.62 27.88 L19.26 29.15 L17.91 27.87 L16.56 28.58 L15.21 27.86 L13.85 29.13 L12.50 27.89 L10.99 28.51 L9.77 27.41 L7.94 27.95 L7.26 26.21 L5.61 25.89 L5.36 24.19 L3.67 23.50 L4.02 21.75 L2.73 20.55 L3.67 19.00 L2.74 17.67 L3.59 16.33 L2.47 15.00 L3.77 13.62 L3.33 12.02 L4.58 10.96 L4.31 9.05 L6.24 8.74 L6.87 7.25 L8.47 7.09 L9.36 5.35 L11.11 6.23Z" className="crivo-pelo" />
      <path d="M7 23.5c3.5 2.4 9.5 3.6 17 3.6s13.5-1.2 17-3.6c-1 2.6-2.6 4.1-5 4.3H12c-2.4-.2-4-1.7-5-4.3z" className="crivo-sombra" />
      <ellipse cx="24" cy="8.4" rx="11.5" ry="2.7" className="crivo-topo" />
    </g>
    <g className="crivo-olho">
      <rect x="10.5" y="12.4" width="27" height="9.6" rx="4.8" className="crivo-branco" />
      <g className="crivo-pupila">
        <circle cx="22.4" cy="17.2" r="3.7" className="crivo-iris" />
        <circle cx="23.9" cy="15.7" r="1" className="crivo-branco" />
      </g>
    </g>
  </svg>
);
