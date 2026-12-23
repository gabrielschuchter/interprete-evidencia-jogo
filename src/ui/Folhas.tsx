// Janelas sobre o jogo: Como jogar, Estatísticas, Jogos do dia, Levar partidas para a conta.
// Caixa flutuante; atrás dela o jogo continua à vista, desfocado. Ao fechar, a caixa some e o
// desfoque se desfaz aos poucos até o jogo voltar nítido (pedido do Gabriel, 16/12/2026).
import { type ReactNode, createContext, useContext, useEffect, useId, useRef, useState } from "react";
import type { Sessao } from "../app/sessao";
import { avaliar } from "../motor/avaliar";
import { dataSP, mesDe } from "../motor/dia";
import type { Cor, JogoId } from "../motor/tipos";
import { Casa } from "./Grade";
import * as som from "./som";
import { Brasao, IconeFechar } from "./icones";
import { NOME_COMPLETO, NOME_COR, nomeDoMes } from "./textos";

export type QualFolha =
  | "ajuda"
  | "numeros"
  | "jogos"
  | "anteriores"
  | "importar"
  | "cruzada-ajuda"
  | "cruzada-pistas"
  | "cruzada-fim"
  | "cruzada-dias"
  | "cruzada-progresso"
  | null;

const DUR_FOLHA = 260; // saída: caixa some e o desfoque do fundo se desfaz

/** Dá aos botões de dentro da folha o fechamento com a saída animada. */
const SairDaFolha = createContext<() => void>(() => {});
export const useSairDaFolha = () => useContext(SairDaFolha);

export function Folha(p: {
  titulo: string;
  tituloVisivel?: ReactNode;
  antesDoTitulo?: ReactNode;
  fechar: () => void;
  children: ReactNode;
  rotulo?: string;
  classe?: string;
}) {
  const id = useId();
  const tituloRef = useRef<HTMLHeadingElement>(null);
  const [saindo, setSaindo] = useState(false);
  const fechou = useRef(false);

  const sair = () => {
    if (fechou.current) return;
    fechou.current = true;
    som.fecharJanela();
    setSaindo(true);
    window.setTimeout(p.fechar, DUR_FOLHA);
  };

  useEffect(() => {
    const anterior = document.activeElement as HTMLElement | null;
    som.abrirJanela();
    tituloRef.current?.focus({ preventScroll: true });
    const tecla = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        sair();
      }
    };
    window.addEventListener("keydown", tecla);
    return () => {
      window.removeEventListener("keydown", tecla);
      if (anterior && document.contains(anterior)) anterior.focus({ preventScroll: true });
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className={`folha${saindo ? " saindo" : ""}${p.classe ? ` ${p.classe}` : ""}`} role="dialog" aria-modal="true" aria-labelledby={id}>
      <div className="folha-veu" aria-hidden="true" onClick={sair} />
      <div className="folha-caixa">
        <button type="button" className="icone fechar" aria-label="Fechar" onClick={sair}>
          <IconeFechar />
        </button>
        <div className="folha-corpo">
          {p.antesDoTitulo}
          <h2 id={id} ref={tituloRef} tabIndex={-1} className="folha-titulo">
            {p.tituloVisivel ?? p.titulo}
          </h2>
          <SairDaFolha.Provider value={sair}>{p.children}</SairDaFolha.Provider>
        </div>
      </div>
    </div>
  );
}

// ---------- Como jogar ----------

function LinhaExemplo({ resposta, palpite }: { resposta: string; palpite: string }) {
  const cores = avaliar(resposta, palpite);
  return (
    <div className="exemplo" role="img" aria-label={[...palpite].map((c, i) => `${c} ${NOME_COR[cores[i]]}`).join(", ")}>
      {[...palpite].map((c, i) => (
        <Casa key={i} posicao={i} letra={c} cor={cores[i]} rotulo="" />
      ))}
    </div>
  );
}

function Cor1({ cor, titulo, children }: { cor: Cor; titulo: string; children: ReactNode }) {
  return (
    <li>
      <span className="exemplo exemplo-uma" aria-hidden="true">
        <Casa posicao={0} letra="E" cor={cor} rotulo="" />
      </span>
      <span>
        <strong>{titulo}</strong> {children}
      </span>
    </li>
  );
}

export function ComoJogar(p: { fechar: () => void; altoContraste: boolean }) {
  const [verde, amarelo] = p.altoContraste ? ["Laranja", "Azul"] : ["Verde", "Amarelo"];
  return (
    <Folha titulo="Como jogar" fechar={p.fechar} classe="folha-como-jogar" antesDoTitulo={<Brasao tamanho={44} />}>
      <ComoJogarCorpo verde={verde} amarelo={amarelo} />
    </Folha>
  );
}

function ComoJogarCorpo({ verde, amarelo }: { verde: string; amarelo: string }) {
  const sair = useSairDaFolha();
  return (
    <div className="texto-folha como-jogar">
      <p className="abertura-texto">
        Descubra o termo do dia em até 6 tentativas. Você começa com uma dica do Crivo, e cada tentativa abre a seguinte. Acento e cedilha não contam.
      </p>
      <ul className="cores">
        <Cor1 cor="verde" titulo={verde}>
          a letra está no lugar certo.
        </Cor1>
        <Cor1 cor="amarelo" titulo={`${amarelo}, com ponto no canto:`}>
          a letra está em outra posição.
        </Cor1>
        <Cor1 cor="vermelho" titulo="Vermelho, com a letra apagada:">
          a letra não está no termo, ou você usou a letra mais vezes do que o termo tem.
        </Cor1>
      </ul>
      <figure className="caso-exemplo">
        <figcaption>
          O termo é <b>DESFECHO</b> e você tentou <b>EVIDENTE</b>.
        </figcaption>
        <LinhaExemplo resposta="DESFECHO" palpite="EVIDENTE" />
        <p>O E da quinta casa está certo. O primeiro E está em outra posição. O último E fica vermelho porque DESFECHO só tem dois.</p>
      </figure>
      <p className="nota">No fim, acertando ou não, você lê a explicação do termo com as referências.</p>
      <button type="button" className="botao botao-principal largo" onClick={sair}>
        Jogar
      </button>
    </div>
  );
}

// ---------- Estatísticas ----------

export function Estatisticas(p: { fechar: () => void; sessao: Sessao; jogo: JogoId; agora: () => Date }) {
  const est = p.sessao.estatisticas(p.jogo);
  const hoje = p.sessao.resumoDeHoje(p.jogo);
  const maior = Math.max(1, ...est.distribuicao);
  const mes = nomeDoMes(mesDe(dataSP(p.agora())));
  const dias = (n: number) => `${n} ${n === 1 ? "dia" : "dias"}`;
  return (
    <Folha
      titulo={`Estatísticas de ${NOME_COMPLETO[p.jogo]}`}
      tituloVisivel={
        <>
          Estatísticas
          <span className="folha-subtitulo">{NOME_COMPLETO[p.jogo]}</span>
        </>
      }
      fechar={p.fechar}
      classe="folha-estatisticas"
    >
      <div className="texto-folha estatisticas">
        <dl className="numeros">
          <div>
            <dd>{est.jogadas}</dd>
            <dt>{est.jogadas === 1 ? "partida" : "partidas"}</dt>
          </div>
          <div>
            <dd>
              {est.percentualAcerto}
              <small>%</small>
            </dd>
            <dt>de acerto</dt>
          </div>
          <div>
            <dd>{est.sequenciaAtual}</dd>
            <dt>{est.sequenciaAtual === 1 ? "dia seguido" : "dias seguidos"}</dt>
          </div>
          <div>
            <dd>{est.recordeSequencia}</dd>
            <dt>recorde</dt>
          </div>
        </dl>
        <section className="bloco-barras" aria-labelledby="t-barras">
          <h3 id="t-barras" className="subtitulo-pequeno">
            Em quantas tentativas você acertou
          </h3>
          <ol className="barras">
            {est.distribuicao.slice(0, 6).map((n, i) => {
              const atual = hoje.status === "ganhou" && hoje.tentativas - 1 === i;
              return (
                <li key={i}>
                  <span className="barra-n">{i + 1}</span>
                  <span className="barra-trilho">
                    <span className={`barra${atual ? " atual" : ""}${n === 0 ? " vazia" : ""}`} style={{ width: `max(28px, ${(n / maior) * 100}%)` }}>
                      {n}
                    </span>
                  </span>
                </li>
              );
            })}
          </ol>
        </section>
        <p className="nota">
          {p.sessao.regras.sequencia === "vitorias" ? "A sequência conta os dias seguidos com acerto; errar ou desistir zera." : "A sequência conta os dias jogados, com ou sem acerto."} Em {mes} você jogou {dias(est.diasNoMes)}.
          {!p.sessao.repo.persistente && " Este navegador não guarda os números: eles somem quando você fecha a página."}
        </p>
      </div>
    </Folha>
  );
}

// ---------- Levar partidas para a conta ----------

export function Importar(p: { fechar: () => void; quantas: number; importar: () => void }) {
  return (
    <Folha titulo="Levar suas partidas para a conta?" fechar={p.fechar}>
      <ImportarCorpo {...p} />
    </Folha>
  );
}

function ImportarCorpo(p: { quantas: number; importar: () => void }) {
  const sair = useSairDaFolha();
  const [feito, setFeito] = useState(false);
  if (feito)
    return (
      <div className="texto-folha">
        <p>Pronto. Suas partidas estão na conta.</p>
        <button type="button" className="botao botao-principal largo" onClick={sair}>
          Continuar
        </button>
      </div>
    );
  return (
    <div className="texto-folha">
      <p>
        Este aparelho tem {p.quantas} {p.quantas === 1 ? "partida" : "partidas"} sem conta. Elas entram no histórico, nas estatísticas e na sequência. O
        ranking fica de fora porque não há como conferir quando foram jogadas.
      </p>
      <div className="acoes">
        <button
          type="button"
          className="botao botao-principal largo"
          onClick={() => {
            p.importar();
            setFeito(true);
          }}
        >
          Levar para a conta
        </button>
        <button type="button" className="botao botao-fantasma" onClick={sair}>
          Agora não
        </button>
      </div>
    </div>
  );
}
