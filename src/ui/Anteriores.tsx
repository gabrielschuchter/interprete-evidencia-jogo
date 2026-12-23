// Janela Dias anteriores: o acervo de cada jogo, do dia mais recente ao primeiro. Cada dia é um
// cartão com o número, a data e o que a pessoa fez nele; tocar abre aquele dia para jogar.
// Partida jogada pelo acervo não entra na estatística nem na sequência.
import { type RefObject, useEffect, useLayoutEffect, useRef, useState } from "react";
import type { DiaAnterior, Sessao } from "../app/sessao";
import type { JogoId } from "../motor/tipos";
import { Folha } from "./Folhas";
import { JOGOS_INFO, ORDEM } from "./textos";

const MESES = ["jan.", "fev.", "mar.", "abr.", "maio", "jun.", "jul.", "ago.", "set.", "out.", "nov.", "dez."];

export function diaCurto(data: string) {
  const [a, m, d] = data.split("-").map(Number);
  const semana = new Date(Date.UTC(a, m - 1, d, 12)).toLocaleDateString("pt-BR", { weekday: "short", timeZone: "UTC" });
  return { dia: String(d), mes: MESES[m - 1], semana: semana.replace(".", "") };
}

function estadoDoDia(d: DiaAnterior) {
  if (d.status === "novo") return "Jogar";
  if (d.status === "jogando") return `${d.tentativas} de 6`;
  if (d.status === "ganhou") return `Em ${d.tentativas}`;
  return "Não acertou";
}

/**
 * Colunas que o primeiro cartão (o dia mais recente) ocupa para a última fileira não ficar com
 * buraco: com 17 dias em 4 colunas, ele ocupa as 4 e as outras 16 fecham 4 fileiras cheias.
 */
export function vaoDoPrimeiro(dias: number, colunas: number): number {
  if (colunas <= 1 || dias <= 1) return 1;
  const sobra = dias % colunas;
  return sobra === 0 ? 1 : colunas - sobra + 1;
}

/** Quantas colunas a grade tem agora (muda com a largura e com o zoom do navegador). */
export function useColunas(ref: RefObject<HTMLElement | null>, depois: unknown): number {
  const [n, setN] = useState(1);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const medir = () => {
      const t = getComputedStyle(el).gridTemplateColumns;
      setN(t && t !== "none" ? t.trim().split(/\s+/).length : 1);
    };
    medir();
    if (typeof ResizeObserver !== "function") return;
    const ro = new ResizeObserver(medir);
    ro.observe(el);
    return () => ro.disconnect();
  }, [ref, depois]);
  return n;
}

export function DiasAnteriores(p: {
  fechar: () => void;
  sessao: Sessao;
  atual: JogoId;
  /** Dia aberto agora, se for do acervo. */
  diaAtual: string | null;
  escolher: (j: JogoId, data: string) => void;
}) {
  const [jogo, setJogo] = useState<JogoId>(p.atual);
  const [dias, setDias] = useState<DiaAnterior[] | null>(null);
  const [falhou, setFalhou] = useState(false);

  useEffect(() => {
    let vivo = true;
    setFalhou(false);
    p.sessao.diasAnteriores(jogo).then(
      (d) => {
        if (vivo) setDias(d);
      },
      () => {
        if (vivo) setFalhou(true);
      },
    );
    return () => {
      vivo = false;
    };
  }, [jogo, p.sessao]);

  const grade = useRef<HTMLUListElement>(null);
  const colunas = useColunas(grade, dias);
  const vao = dias ? vaoDoPrimeiro(dias.length, colunas) : 1;

  const feitos = dias?.filter((d) => d.status === "ganhou" || d.status === "perdeu").length ?? 0;

  return (
    <Folha titulo="Dias anteriores" fechar={p.fechar} classe="folha-anteriores">
      <div className="texto-folha anteriores">
        <div className="abas-jogos" role="tablist" aria-label="Jogo">
          {ORDEM.map((j) => (
            <button
              key={j}
              type="button"
              role="tab"
              aria-selected={j === jogo}
              className={`aba-jogo${j === jogo ? " atual" : ""}`}
              onClick={() => setJogo(j)}
            >
              {JOGOS_INFO[j].nome}
            </button>
          ))}
        </div>
        {falhou && !dias && <p className="resumo-acervo">Não deu para carregar os dias anteriores. Confira a conexão e abra de novo.</p>}
        {dias && (
          <p className="resumo-acervo">
            {dias.length === 0
              ? "Ainda não há dias anteriores. O primeiro aparece amanhã."
              : `${feitos} de ${dias.length} ${dias.length === 1 ? "dia jogado" : "dias jogados"}. Partidas daqui não mudam a sua sequência.`}
          </p>
        )}
        <ul className="grade-dias" ref={grade} aria-label={`Dias anteriores de ${JOGOS_INFO[jogo].nome}`}>
          {dias?.map((d, i) => {
            const c = diaCurto(d.data);
            const aberto = p.diaAtual === d.data && p.atual === jogo;
            return (
              <li key={d.data} className={i === 0 && vao > 1 ? "dia-largo" : undefined} style={i === 0 && vao > 1 ? { gridColumn: `span ${vao}` } : undefined}>
                <button
                  type="button"
                  data-som="trocar"
                  className={`cartao-dia dia-${d.status}${aberto ? " atual" : ""}`}
                  aria-current={aberto ? "true" : undefined}
                  aria-label={`Nº ${d.numero}, ${c.dia} de ${c.mes} ${c.semana}: ${estadoDoDia(d)}`}
                  onClick={() => p.escolher(jogo, d.data)}
                >
                  <span className="dia-numero">nº {d.numero}</span>
                  <span className="dia-data">
                    <strong>{c.dia}</strong> {c.mes}
                  </span>
                  <span className="dia-semana">{c.semana}</span>
                  <span className="dia-pe">
                    <span className={`trilha trilha-${d.status}`} aria-hidden="true">
                      {Array.from({ length: 6 }, (_, i) => (
                        <span
                          key={i}
                          className={i < d.tentativas ? (d.status === "ganhou" && i === d.tentativas - 1 ? "acerto" : "usada") : undefined}
                        />
                      ))}
                    </span>
                    <span className="dia-estado">{estadoDoDia(d)}</span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </Folha>
  );
}
