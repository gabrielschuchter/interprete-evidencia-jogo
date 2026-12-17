// Janela Jogos do dia: os quatro jogos em cartões, alto contraste e "Como jogar".
// Sem conta nem ranking nesta versão (decisão do Gabriel, 16/12/2026: primeiro o clássico).
// Substitui a antiga página Início: abrir o endereço já é jogar (D-09-03).
import type { Sessao } from "../app/sessao";
import { dataSP } from "../motor/dia";
import type { JogoId } from "../motor/tipos";
import { Folha } from "./Folhas";
import { EDICAO, JOGOS_INFO, ORDEM, rotuloDaData } from "./textos";

export function estadoDoDia(sessao: Sessao, jogo: JogoId): string {
  const r = sessao.resumoDeHoje(jogo);
  if (r.status === "novo") return "Jogar";
  if (r.status === "jogando") return `${r.tentativas} de 6`;
  if (r.status === "ganhou") return `Acertou em ${r.tentativas}`;
  return "Não acertou";
}

export interface PropsJogosDoDia {
  fechar: () => void;
  sessao: Sessao;
  agora: () => Date;
  atual: JogoId;
  escolher: (j: JogoId) => void;
  altoContraste: boolean;
  mudarContraste: (v: boolean) => void;
  comoJogar: () => void;
  anteriores: () => void;
}

export function JogosDoDia(p: PropsJogosDoDia) {
  return (
    <Folha
      titulo="Jogos do dia"
      fechar={p.fechar}
      classe="folha-jogos"
      antesDoTitulo={<p className="data-do-dia">{rotuloDaData(dataSP(p.agora()))}</p>}
    >
      <Corpo {...p} />
    </Folha>
  );
}

/** Seis quadradinhos com a partida de hoje: cheios até a tentativa em que parou. */
function Trilha({ jogo, sessao }: { jogo: JogoId; sessao: Sessao }) {
  const r = sessao.resumoDeHoje(jogo);
  return (
    <span className={`trilha trilha-${r.status}`} aria-hidden="true">
      {Array.from({ length: 6 }, (_, i) => (
        <span key={i} className={i < r.tentativas ? (r.status === "ganhou" && i === r.tentativas - 1 ? "acerto" : "usada") : undefined} />
      ))}
    </span>
  );
}

function Corpo(p: PropsJogosDoDia) {
  const { sessao } = p;
  return (
    <div className="texto-folha jogos-do-dia">
      <ul className="lista-jogos" aria-label="Jogos">
        {ORDEM.map((j) => (
          <li key={j}>
            <button
              type="button"
              data-som="trocar"
              className={`cartao-jogo${j === p.atual ? " atual" : ""}`}
              aria-current={j === p.atual ? "true" : undefined}
              onClick={() => p.escolher(j)}
            >
              <span className="cartao-nome">{EDICAO[j]}</span>
              <span className="sobre">{JOGOS_INFO[j].sobre}</span>
              <span className="cartao-pe">
                <Trilha jogo={j} sessao={sessao} />
                <span className="estado-jogo">{estadoDoDia(sessao, j)}</span>
              </span>
            </button>
          </li>
        ))}
      </ul>

      <div className="rodape-jogos">
        <label className="opcao">
          <span>
            Alto contraste
            <small>Laranja e azul no lugar de verde e amarelo.</small>
          </span>
          <input
            type="checkbox"
            role="switch"
            className="chave"
            checked={p.altoContraste}
            onChange={(e) => p.mudarContraste(e.target.checked)}
          />
        </label>
        <div className="acoes-jogos">
          <button type="button" className="botao botao-secundario" onClick={p.anteriores}>
            Dias anteriores
          </button>
          <button type="button" className="botao botao-secundario" onClick={p.comoJogar}>
            Como jogar
          </button>
        </div>
      </div>
      {!sessao.repo.persistente && <p className="nota">Este navegador não guarda o progresso. Ele some quando você fecha a página.</p>}
    </div>
  );
}
