// Gestos do Crivo na tela inicial. Cada toque toca um gesto; enquanto ele dura, outro toque não
// faz nada, e o seguinte só começa quando o anterior termina. Os gestos vêm do Crivo do jogo 3D
// (src/entities/crivo.ts, branch legado-3d-v1): pulo com aterrissagem amortecida, comemoração
// com giro, curiosidade inclinando de lado, susto para trás, desconfiança de olho apertado,
// cochilo quando fica parado e a olhada em volta. Aqui viram animações da Web Animations API no
// SVG do mascote, sem biblioteca.

type Quadro = Keyframe;
interface Parte {
  /** "corpo" anima o SVG inteiro (origem no pé); "olho" e "pupila" animam as peças de dentro. */
  alvo: "corpo" | "olho" | "pupila";
  quadros: Quadro[];
}
export interface Gesto {
  nome: string;
  duracao: number;
  partes: Parte[];
}

const t = (transform: string, offset?: number, extra: Quadro = {}): Quadro =>
  offset === undefined ? { transform, ...extra } : { transform, offset, ...extra };

export const GESTOS: Gesto[] = [
  {
    nome: "pulo",
    duracao: 900,
    partes: [
      {
        alvo: "corpo",
        quadros: [
          t("none", 0),
          t("translateY(0) scale(1.1, 0.88)", 0.14),
          t("translateY(-34%) scale(0.92, 1.1)", 0.42),
          t("translateY(0) scale(1.12, 0.86)", 0.62),
          t("translateY(0) scale(0.96, 1.05)", 0.76),
          t("translateY(0) scale(1.02, 0.98)", 0.88),
          t("none", 1),
        ],
      },
      { alvo: "pupila", quadros: [t("none", 0), t("translate(0, -1.6px)", 0.4), t("translate(0, 1.2px)", 0.64), t("none", 1)] },
    ],
  },
  {
    nome: "comemora",
    duracao: 1300,
    partes: [
      {
        alvo: "corpo",
        quadros: [
          t("none", 0),
          t("translateY(0) scale(1.08, 0.9)", 0.1),
          t("translateY(-30%) rotateY(180deg)", 0.36),
          t("translateY(0) rotateY(360deg) scale(1.1, 0.88)", 0.56),
          t("translateY(-14%) rotateY(360deg) scale(0.96, 1.05)", 0.72),
          t("translateY(0) rotateY(360deg) scale(1.06, 0.94)", 0.86),
          t("rotateY(360deg)", 1),
        ],
      },
      { alvo: "olho", quadros: [t("none", 0), t("scaleY(0.55)", 0.6), t("scaleY(0.55)", 0.85), t("none", 1)] },
    ],
  },
  {
    nome: "curioso",
    duracao: 1600,
    partes: [
      {
        alvo: "corpo",
        quadros: [t("none", 0), t("rotate(-10deg)", 0.2), t("rotate(-8deg)", 0.45), t("rotate(8deg)", 0.65), t("rotate(6deg)", 0.85), t("none", 1)],
      },
      {
        alvo: "pupila",
        quadros: [t("none", 0), t("translate(-4.5px, 0.5px)", 0.2), t("translate(-4.5px, 0.5px)", 0.45), t("translate(4.5px, 0.5px)", 0.65), t("translate(4.5px, 0.5px)", 0.85), t("none", 1)],
      },
    ],
  },
  {
    nome: "susto",
    duracao: 1200,
    partes: [
      {
        alvo: "corpo",
        quadros: [
          t("none", 0),
          t("translate(4%, -10%) rotate(-7deg) scale(0.96, 1.06)", 0.12),
          t("translate(5%, 0) rotate(-6deg)", 0.24),
          t("translate(4%, 0) rotate(-5deg)", 0.3),
          t("translate(6%, 0) rotate(-6deg)", 0.36),
          t("translate(4%, 0) rotate(-5deg)", 0.42),
          t("translate(6%, 0) rotate(-6deg)", 0.48),
          t("translate(5%, 0) rotate(-5deg)", 0.66),
          t("none", 1),
        ],
      },
      { alvo: "olho", quadros: [t("none", 0), t("scale(1.08, 1.3)", 0.12), t("scale(1.08, 1.3)", 0.66), t("none", 1)] },
      { alvo: "pupila", quadros: [t("none", 0), t("scale(0.6)", 0.12), t("scale(0.6)", 0.66), t("none", 1)] },
    ],
  },
  {
    nome: "desconfiado",
    duracao: 1800,
    partes: [
      { alvo: "corpo", quadros: [t("none", 0), t("rotate(7deg)", 0.2), t("rotate(7deg)", 0.8), t("none", 1)] },
      { alvo: "olho", quadros: [t("none", 0), t("scaleY(0.42)", 0.2), t("scaleY(0.42)", 0.8), t("none", 1)] },
      {
        alvo: "pupila",
        quadros: [t("none", 0), t("translate(5px, 0)", 0.25), t("translate(5px, 0)", 0.5), t("translate(-2px, 0)", 0.6), t("translate(5px, 0)", 0.72), t("none", 1)],
      },
    ],
  },
  {
    nome: "cochilo",
    duracao: 2400,
    partes: [
      {
        alvo: "corpo",
        quadros: [
          t("none", 0),
          t("translateY(2%) scale(1.03, 0.96) rotate(3deg)", 0.25),
          t("translateY(1%) scale(1.01, 0.99) rotate(3deg)", 0.4),
          t("translateY(2%) scale(1.03, 0.96) rotate(3deg)", 0.55),
          t("translateY(1%) scale(1.01, 0.99) rotate(3deg)", 0.7),
          t("translateY(-12%) scale(0.96, 1.06)", 0.84),
          t("none", 1),
        ],
      },
      { alvo: "olho", quadros: [t("none", 0), t("scaleY(0.08)", 0.2), t("scaleY(0.08)", 0.76), t("scaleY(1.2)", 0.84), t("none", 1)] },
    ],
  },
  {
    nome: "olhada",
    duracao: 1600,
    partes: [
      {
        alvo: "pupila",
        quadros: [
          t("none", 0),
          t("translate(-5px, 0)", 0.15),
          t("translate(-5px, 0)", 0.3),
          t("translate(5px, 0)", 0.45),
          t("translate(5px, 0)", 0.6),
          t("translate(0, -2px)", 0.72),
          t("translate(0, 2px)", 0.86),
          t("none", 1),
        ],
      },
      { alvo: "corpo", quadros: [t("none", 0), t("rotate(-3deg)", 0.22), t("rotate(3deg)", 0.52), t("none", 1)] },
      { alvo: "olho", quadros: [t("none", 0), t("none", 0.9), t("scaleY(0.12)", 0.95), t("none", 1)] },
    ],
  },
];

/**
 * Sorteia a ordem dos gestos sem repetir o último: passa por todos antes de voltar a algum.
 * `aleatorio` entra pelos testes.
 */
export function proximaOrdem(ultimo: string | null, aleatorio: () => number = Math.random): Gesto[] {
  const saco = [...GESTOS];
  for (let i = saco.length - 1; i > 0; i--) {
    const j = Math.floor(aleatorio() * (i + 1));
    [saco[i], saco[j]] = [saco[j], saco[i]];
  }
  if (saco[0].nome === ultimo) saco.push(saco.shift()!);
  return saco;
}

/** Toca um gesto no SVG do Crivo. Resolve quando o gesto termina (ou na hora, sem animação). */
export function tocarGesto(svg: SVGSVGElement, gesto: Gesto): Promise<void> {
  if (typeof svg.animate !== "function") return Promise.resolve();
  const pecas = {
    corpo: svg as Element,
    olho: svg.querySelector(".crivo-olho"),
    pupila: svg.querySelector(".crivo-pupila"),
  };
  const animacoes = gesto.partes.flatMap((p) => {
    const el = pecas[p.alvo];
    if (!el) return [];
    return [el.animate(p.quadros, { duration: gesto.duracao, easing: "cubic-bezier(.3, 0, .3, 1)" })];
  });
  return Promise.all(animacoes.map((a) => a.finished.catch(() => undefined))).then(() => undefined);
}
