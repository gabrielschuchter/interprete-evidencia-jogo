// Trocar a tentativa da vez por uma dica (pedido do Gabriel, 17/12/2026). O botão fica no topo da
// pilha de dicas, ao lado de "Dica n de 6"; antes de trocar, uma caixa explica o custo. A linha
// trocada fica toda vermelha e conta como uma tentativa errada. Não vale na última tentativa.
import { Folha, useSairDaFolha } from "./Folhas";
import { Casa } from "./Grade";

/** Dá para trocar enquanto não é a última tentativa (aí já saíram todas as dicas). */
export function podePedirDica(palpitesFeitos: number, maxTentativas: number): boolean {
  return palpitesFeitos < maxTentativas - 1;
}

export function BotaoPedirDica(p: { pedir: () => void; desligado?: boolean }) {
  return (
    <button type="button" className="pedir-dica" onClick={p.pedir} disabled={p.desligado} aria-haspopup="dialog">
      <span aria-hidden="true" className="pedir-dica-mais">
        +
      </span>
      Pedir dica
    </button>
  );
}

function Corpo(p: { tentativa: number; max: number; casas: number; temLetras: boolean; confirmar: () => void }) {
  const sair = useSairDaFolha();
  const restam = p.max - p.tentativa;
  return (
    <div className="texto-folha pedir-dica-corpo">
      <div className="exemplo pedir-dica-linha" role="img" aria-label="Exemplo: linha inteira vermelha">
        {Array.from({ length: Math.min(p.casas, 6) }, (_, i) => (
          <Casa key={i} posicao={i} letra="" cor="vermelho" rotulo="" />
        ))}
      </div>
      <p>
        A <strong>tentativa {p.tentativa}</strong> fica vermelha e conta como um erro. Em troca, a <strong>dica {p.tentativa + 1}</strong> aparece
        agora.
      </p>
      <p className="nota">
        {restam === 1 ? "Depois disso, sobra 1 tentativa." : `Depois disso, sobram ${restam} tentativas.`}
        {p.temLetras ? " As letras desta linha são apagadas." : ""}
      </p>
      <div className="acoes">
        <button
          type="button"
          className="botao botao-principal largo"
          onClick={() => {
            p.confirmar();
            sair();
          }}
        >
          Trocar por dica
        </button>
        <button type="button" className="botao botao-fantasma" onClick={sair}>
          Voltar
        </button>
      </div>
    </div>
  );
}

export function ConfirmarDica(p: {
  tentativa: number;
  max: number;
  casas: number;
  temLetras: boolean;
  confirmar: () => void;
  fechar: () => void;
}) {
  return (
    <Folha titulo="Trocar a tentativa por uma dica?" fechar={p.fechar} classe="folha-pedir-dica">
      <Corpo tentativa={p.tentativa} max={p.max} casas={p.casas} temLetras={p.temLetras} confirmar={p.confirmar} />
    </Folha>
  );
}

// ---------- Desistir (pedido do Gabriel, 18/12/2026) ----------
// Só na última tentativa, quando a sexta dica já saiu: no lugar do "Pedir dica" entra "Desistir".
// Confirmar mostra o gabarito com a explicação e conta como derrota (no termo do dia, a sequência
// zera; nos dias anteriores, nada muda).

/** Desistir vale na última tentativa, depois da última dica. */
export function podeDesistir(palpitesFeitos: number, maxTentativas: number): boolean {
  return palpitesFeitos === maxTentativas - 1;
}

export function BotaoDesistir(p: { desistir: () => void; desligado?: boolean }) {
  return (
    <button type="button" className="pedir-dica desistir" onClick={p.desistir} disabled={p.desligado} aria-haspopup="dialog">
      Desistir
    </button>
  );
}

function CorpoDesistir(p: { confirmar: () => void; arquivo: boolean }) {
  const sair = useSairDaFolha();
  return (
    <div className="texto-folha pedir-dica-corpo">
      <p>
        O termo aparece agora, com a explicação. A partida conta como <strong>não acertou</strong>.
      </p>
      <p className="nota">
        {p.arquivo ? "Partida de dia anterior: a sua sequência não muda." : "A sua sequência de dias volta a zero."}
      </p>
      <div className="acoes">
        <button
          type="button"
          className="botao botao-principal largo"
          onClick={() => {
            p.confirmar();
            sair();
          }}
        >
          Ver o termo
        </button>
        <button type="button" className="botao botao-fantasma" onClick={sair}>
          Continuar tentando
        </button>
      </div>
    </div>
  );
}

export function ConfirmarDesistir(p: { confirmar: () => void; fechar: () => void; arquivo: boolean }) {
  return (
    <Folha titulo="Desistir desta partida?" fechar={p.fechar} classe="folha-pedir-dica">
      <CorpoDesistir confirmar={p.confirmar} arquivo={p.arquivo} />
    </Folha>
  );
}
