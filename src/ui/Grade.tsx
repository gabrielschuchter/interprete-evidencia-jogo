// Grade de casas (E6; plano visual 2.1 e 4.3). A casa sai da medição do contêiner da grade:
// min(64, largura / unidades, altura / 6), arredondada para baixo. O termo composto que não
// cabe com casa de 16 px ou mais quebra em linhas por palavra.
import { type CSSProperties, useLayoutEffect, useRef, useState } from "react";
import type { Cor, Segmento } from "../motor/tipos";
import { CASA_MIN, alturaUtilDaJanela, casaQueCabe, medidas } from "./layout";
import { NOME_COR } from "./textos";

type Item = { tipo: "letra"; indice: number } | { tipo: "fixo"; texto: string };
/** Uma palavra da grade: letras a digitar, ou uma palavra de ligação já escrita. */
type Palavra = Item[];

/** Segmentos para palavras. Hífen fica dentro da palavra; palavra de ligação é palavra própria. */
export function palavrasDe(segs: Segmento[]): Palavra[] {
  const out: Palavra[] = [];
  let atual: Palavra | null = null;
  let indice = 0;
  for (const s of segs) {
    if (s.tipo === "fixo" && s.texto === "-") {
      (atual ?? (atual = [])).push({ tipo: "fixo", texto: "-" });
      continue;
    }
    if (s.tipo === "fixo") {
      if (atual?.length) out.push(atual);
      out.push([...s.texto].map((c) => ({ tipo: "fixo" as const, texto: c })));
      atual = null;
      continue;
    }
    const anteriorEraHifen = atual && atual[atual.length - 1]?.tipo === "fixo";
    if (!anteriorEraHifen && atual?.length) {
      out.push(atual);
      atual = null;
    }
    atual = atual ?? [];
    for (let k = 0; k < s.tamanho; k++) atual.push({ tipo: "letra", indice: indice++ });
  }
  if (atual?.length) out.push(atual);
  return out;
}

const casasDe = (linha: Palavra[]) => linha.reduce((t, p) => t + p.length, 0);

/**
 * Linhas da grade e tamanho da casa para uma caixa de largura x altura.
 * Tudo numa linha se a casa fica com 16 px ou mais (ou se o termo é uma palavra só).
 */
export function layout(segs: Segmento[], largura: number, altura: number, vao = 5) {
  const palavras = palavrasDe(segs);
  const umaLinha = casaQueCabe(largura, altura, casasDe(palavras), palavras.length, vao);
  if (umaLinha >= CASA_MIN || palavras.length === 1) return { linhas: [palavras], casa: Math.max(umaLinha, 8) };
  // Uma palavra por linha; a palavra de ligação vai junto com a palavra seguinte.
  const linhas: Palavra[][] = [];
  let pendente: Palavra | null = null;
  for (const p of palavras) {
    if (p.every((i) => i.tipo === "fixo")) {
      pendente = p;
      continue;
    }
    linhas.push(pendente ? [pendente, p] : [p]);
    pendente = null;
  }
  if (pendente) linhas.push([pendente]);
  const total = 6 * linhas.length;
  const casa = Math.min(...linhas.map((l) => casaQueCabe(largura, altura, casasDe(l), l.length, vao, total)));
  return { linhas, casa: Math.max(casa, 8) };
}

export interface LinhaDaGrade {
  letras: string[]; // letra mostrada em cada posição ("" se vazia)
  cores: Cor[] | null; // null: linha ainda não avaliada
  ativa: boolean;
  revelando: boolean;
  treme?: boolean;
  pula?: boolean;
  /** Tentativa trocada por dica: linha toda vermelha, sem letras. */
  pulada?: boolean;
  /** Casa onde a próxima letra entra (só na linha da vez). */
  cursor?: number;
}

/** Caixa estimada pela tela, para o primeiro desenho e para quando não há medição. */
function caixaEstimada(segs: Segmento[]) {
  const largura = typeof window === "undefined" ? 360 : window.innerWidth;
  const m = medidas(largura, alturaUtilDaJanela(), Math.max(1, casasDe(palavrasDe(segs))));
  return { w: m.larguraUtil, h: Math.max(m.alturaGrade, 120), vao: m.vao };
}

/**
 * medir: a grade ocupa a sobra da tela e mede o contêiner (durante a partida).
 * Sem medir (fim da partida), a grade usa a última casa medida, ou a estimada pela tela.
 */
export function Grade({
  segmentos,
  linhas,
  medir,
  aoEscolherCasa,
}: {
  segmentos: Segmento[];
  linhas: LinhaDaGrade[];
  medir: boolean;
  /** Tocar ou clicar numa casa da linha da vez leva o cursor para ela. */
  aoEscolherCasa?: (posicao: number) => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [caixa, setCaixa] = useState(() => caixaEstimada(segmentos));
  const ultima = useRef<number | null>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || !medir) return;
    const ler = () => {
      const r = el.getBoundingClientRect();
      const vao = document.documentElement.dataset.modo === "normal" ? 5 : 4;
      if (r.width > 0 && r.height > 0) setCaixa({ w: Math.floor(r.width), h: Math.floor(r.height), vao });
    };
    ler();
    if (typeof ResizeObserver === "undefined") {
      window.addEventListener("resize", ler);
      return () => window.removeEventListener("resize", ler);
    }
    const ro = new ResizeObserver(ler);
    ro.observe(el);
    return () => ro.disconnect();
  }, [medir]);

  const calc = layout(segmentos, caixa.w, caixa.h, caixa.vao);
  // Casa que a largura permite: a altura mínima da grade não passa disso (CSS, --casa-larg).
  const casaLarg = layout(segmentos, caixa.w, 100000, caixa.vao).casa;
  let casa = calc.casa;
  if (medir) ultima.current = casa;
  else if (ultima.current) casa = ultima.current;
  const partes = calc.linhas;
  const n = casasDe(palavrasDe(segmentos));
  const escada = Math.min(250, 1000 / Math.max(1, n - 1));
  const estilo = { "--casa": `${casa}px`, "--vao": `${caixa.vao}px`, "--escada": `${escada}ms` } as CSSProperties;

  return (
    <div className={`grade-area${medir ? " medindo" : ""}`} ref={ref} style={{ "--casa-larg": `${casaLarg}px` } as CSSProperties}>
      <div className="grade" style={estilo} data-casa={casa}>
        {linhas.map((l, r) => (
          <div
            key={r}
            className={`linha-grade${l.treme ? " treme" : ""}${l.pula ? " pula" : ""}${l.ativa ? " ativa" : ""}${l.cores ? " avaliada" : ""}${l.pulada ? " pulada" : ""}`}
            role="group"
            aria-label={`Tentativa ${r + 1}${l.pulada ? ", trocada por dica" : l.cores ? "" : l.ativa ? ", atual" : ", vazia"}`}
          >
            {partes.map((linha, li) => (
              <div className="trecho" key={li}>
                {linha.map((palavra, pi) => (
                  <div className="palavra" key={pi}>
                    {palavra.map((item, k) =>
                      item.tipo === "fixo" ? (
                        <div className="casa fixa" key={k} aria-label={item.texto === "-" ? "hífen, já escrito" : `${item.texto}, já escrita`}>
                          <span aria-hidden="true">{item.texto}</span>
                        </div>
                      ) : (
                        <Casa
                          key={k}
                          posicao={item.indice}
                          letra={l.letras[item.indice] ?? ""}
                          cor={l.cores?.[item.indice] ?? null}
                          revelando={l.revelando}
                          cursor={l.ativa && item.indice === (l.cursor ?? l.letras.length)}
                          escolher={l.ativa && aoEscolherCasa ? () => aoEscolherCasa(item.indice) : undefined}
                        />
                      ),
                    )}
                  </div>
                ))}
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export function Casa(p: {
  posicao: number;
  letra: string;
  cor: Cor | null;
  revelando?: boolean;
  rotulo?: string;
  cursor?: boolean;
  escolher?: () => void;
}) {
  const classes = ["casa"];
  if (p.cursor) classes.push("cursor");
  if (p.cor) classes.push(p.cor);
  else if (p.letra) classes.push("cheia");
  if (p.revelando) classes.push("revelando");
  const rotulo =
    p.rotulo ??
    (p.cor
      ? `${p.letra}, posição ${p.posicao + 1}, ${NOME_COR[p.cor]}`
      : p.letra
        ? `${p.letra}, posição ${p.posicao + 1}`
        : `posição ${p.posicao + 1}, vazia`);
  const estilo = { "--i": p.posicao } as CSSProperties;
  if (p.escolher) {
    classes.push("escolhivel");
    return (
      <button
        type="button"
        className={classes.join(" ")}
        style={estilo}
        aria-label={`${rotulo}${p.cursor ? ", selecionada" : ", tocar para editar"}`}
        aria-pressed={p.cursor ? true : false}
        tabIndex={-1}
        onPointerDown={(e) => e.preventDefault()}
        onClick={p.escolher}
      >
        <span aria-hidden="true">{p.letra}</span>
      </button>
    );
  }
  return (
    <div className={classes.join(" ")} style={estilo} aria-label={rotulo} role="img">
      <span aria-hidden="true">{p.letra}</span>
    </div>
  );
}
