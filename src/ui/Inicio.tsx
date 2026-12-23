// Tela inicial dos jogos (direção "Crivo", escolhida pelo Gabriel em 17/12/2026): o Crivo grande,
// o título e a lista de jogos: Evidência e Cruzada. Um jogo novo entra em JOGOS_DA_PAGINA
// (textos.ts) e ganha um desenho em ENFEITE. Ao escolher, o resto da tela some e o Crivo voa até o lugar dele
// ao lado da dica, já na tela do jogo, que fica montada por baixo desta.
// Tocar no Crivo toca um gesto; enquanto o gesto dura, outro toque não faz nada.
import { useEffect, useRef, useState } from "react";
import { GESTOS, proximaOrdem, tocarGesto, type Gesto } from "./crivoAnimado";
import { Brasao, Crivo, IconeAvancar, Wordmark } from "./icones";
import * as som from "./som";
import { FRASE_INICIO, JOGOS_DA_PAGINA, type JogoDaPagina, TITULO_INICIO } from "./textos";

// Desenho que enfeita a linha de cada jogo. Evidência: tentativas (v verde, a amarelo, r vermelho).
// Cruzada: um pedaço de quadro (b casa branca, v casa certa, ponto fundo).
const ENFEITE: Record<JogoDaPagina, string[]> = {
  evidencia: ["raaaarr", "avrrvrr", "vvavvra", "vvvvvvv"],
  cruzada: ["..b....", "vvvvvv.", "..b..b.", "..bbbbb"],
};
const COR: Record<string, string> = { v: "verde", a: "amarelo", r: "vermelho", b: "branca", ".": "fundo" };

export const DURACAO_SAIDA = 1050;

function Trilha({ jogo }: { jogo: JogoDaPagina }) {
  return (
    <span className={`inicio-trilha trilha-${jogo}`} aria-hidden="true">
      {ENFEITE[jogo].map((linha, i) => (
        <span key={i}>
          {[...linha].map((c, k) => (
            <i key={k} className={COR[c]} />
          ))}
        </span>
      ))}
    </span>
  );
}

/** Voo do Crivo da tela inicial até o Crivo da pilha de dicas. Resolve quando ele pousa. */
function voar(origem: SVGSVGElement, destino: SVGSVGElement | null): Promise<void> {
  const de = origem.getBoundingClientRect();
  const voo = origem.cloneNode(true) as SVGSVGElement;
  voo.classList.add("crivo-voo");
  Object.assign(voo.style, { left: `${de.left}px`, top: `${de.top}px`, width: `${de.width}px`, height: `${de.height}px` });
  document.body.appendChild(voo);
  origem.style.visibility = "hidden";
  let quadros: Keyframe[];
  const para = destino?.getBoundingClientRect();
  if (destino && para && para.width > 0) {
    destino.style.visibility = "hidden";
    const k = para.height / de.height;
    const dx = para.left - de.left;
    const dy = para.top - de.top;
    quadros = [
      { transform: "none" },
      { transform: `translate(0, ${-de.height * 0.08}px) scale(1.06, 0.92)`, offset: 0.12 },
      { transform: `translate(${dx * 0.5}px, ${dy * 0.5 - Math.min(90, de.height * 0.5)}px) scale(${(1 + k) / 2})`, offset: 0.55 },
      { transform: `translate(${dx}px, ${dy}px) scale(${k * 1.08}, ${k * 0.9})`, offset: 0.88 },
      { transform: `translate(${dx}px, ${dy}px) scale(${k})` },
    ];
  } else {
    // Sem Crivo na tela do jogo (partida já terminada): ele pula e some.
    quadros = [
      { transform: "none", opacity: 1 },
      { transform: `translateY(${-de.height * 0.3}px) scale(0.9)`, opacity: 1, offset: 0.5 },
      { transform: `translateY(${-de.height * 0.4}px) scale(0.5)`, opacity: 0 },
    ];
  }
  const fim = () => {
    if (destino) destino.style.visibility = "";
    voo.remove();
  };
  if (typeof voo.animate !== "function") {
    fim();
    return Promise.resolve();
  }
  const a = voo.animate(quadros, { duration: 820, delay: 120, easing: "cubic-bezier(.4, 0, .2, 1)", fill: "forwards" });
  return a.finished.then(fim, fim);
}

export function Inicio({
  aoEscolher,
  aoEntrar,
  entrando = false,
  recados = {},
}: {
  /** Frase no lugar da descrição de um jogo: o ponto em que a partida de hoje está. */
  recados?: Partial<Record<JogoDaPagina, string>>;
  /** Chamado no toque do jogo, antes do voo (o jogo por baixo já está montado). */
  aoEscolher: (jogo: JogoDaPagina) => void;
  /** Chamado quando o Crivo pousa e a tela inicial pode sair. */
  aoEntrar: () => void;
  /** Volta do jogo: a tela entra com a lista subindo. */
  entrando?: boolean;
}) {
  const [saindo, setSaindo] = useState(false);
  const caixa = useRef<HTMLDivElement>(null);
  const crivo = useRef<HTMLSpanElement>(null);
  const primeiro = useRef<HTMLButtonElement>(null);
  const ocupado = useRef(false);
  const fila = useRef<Gesto[]>([]);
  const ultimo = useRef<string | null>(null);

  // Enquanto a tela inicial está à vista, as teclas não chegam ao jogo que está por baixo.
  // O Enter e o espaço continuam apertando o botão com foco (ação padrão do navegador).
  useEffect(() => {
    const f = (ev: KeyboardEvent) => {
      if (document.querySelector(".abertura")) return;
      ev.stopPropagation();
    };
    window.addEventListener("keydown", f, true);
    return () => window.removeEventListener("keydown", f, true);
  }, []);

  useEffect(() => {
    if (entrando) primeiro.current?.focus({ preventScroll: true });
  }, [entrando]);

  const svgDoCrivo = () => crivo.current?.querySelector("svg") ?? null;

  const gesto = () => {
    const svg = svgDoCrivo();
    if (!svg || ocupado.current || saindo) return;
    if (fila.current.length === 0) fila.current = proximaOrdem(ultimo.current);
    const g = fila.current.shift() ?? GESTOS[0];
    ultimo.current = g.nome;
    ocupado.current = true;
    som.toque();
    void tocarGesto(svg, g).then(() => {
      ocupado.current = false;
    });
  };

  const escolher = (qual: JogoDaPagina) => {
    if (saindo) return;
    const svg = svgDoCrivo();
    svg?.getAnimations?.({ subtree: true }).forEach((a) => a.cancel());
    setSaindo(true);
    som.trocar();
    aoEscolher(qual);
    const destino = document.querySelector<SVGSVGElement>(".tela-jogo .pilha-dicas svg.crivo, .tela-cruzada .cz-crivo svg.crivo");
    // A tela some aos poucos enquanto o Crivo voa; ele pousa já sobre o jogo.
    const voo = svg ? voar(svg, destino) : Promise.resolve();
    const tempo = new Promise((r) => setTimeout(r, DURACAO_SAIDA));
    void Promise.all([voo, tempo]).then(aoEntrar);
  };

  const [jogo] = JOGOS_DA_PAGINA;
  return (
    <div
      ref={caixa}
      className={`inicio${saindo ? " saindo" : ""}${entrando ? " entrando" : ""}`}
      role="main"
      aria-label="Jogos do Interprete"
    >
      <header className="inicio-topo">
        <span className="marca">
          <Brasao tamanho={26} />
          <Wordmark />
        </span>
      </header>
      <div className="inicio-corpo">
        <div className="inicio-palco">
          <button type="button" className="inicio-crivo" aria-label="Crivo" onClick={gesto}>
            <span ref={crivo}>
              <Crivo altura={160} />
            </span>
          </button>
          <h1 className="inicio-titulo">
            {TITULO_INICIO}
            <span className="inicio-ponto">.</span>
          </h1>
          <p className="inicio-frase">{FRASE_INICIO}</p>
        </div>
        <ul className="inicio-lista">
          {JOGOS_DA_PAGINA.map((j) => (
            <li key={j.id}>
              <button
                type="button"
                className="inicio-jogo"
                ref={j === jogo ? primeiro : undefined}
                aria-label={`Jogar ${j.nome}`}
                onClick={() => escolher(j.id)}
              >
                <Trilha jogo={j.id} />
                <span className="inicio-jogo-texto">
                  <span className="inicio-jogo-nome">{j.nome}</span>
                  <span className="inicio-jogo-descricao">{recados[j.id] ?? j.descricao}</span>
                </span>
                <IconeAvancar />
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
