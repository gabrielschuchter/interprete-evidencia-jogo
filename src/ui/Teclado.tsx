// Teclado na tela (E24; plano visual 4.3). Cada tecla mostra a melhor cor que a letra já teve (E8).
// Altura pela medida da tela (--tecla-alt); largura: dez teclas por fileira, Enviar com 3 teclas.
import type { Cor } from "../motor/tipos";
import { IconeApagar } from "./icones";
import { NOME_COR } from "./textos";

const FILEIRAS = ["QWERTYUIOP", "ASDFGHJKL", "ZXCVBNM"];

export function Teclado(p: {
  cores: Map<string, Cor>;
  aoLetra: (l: string) => void;
  aoApagar: () => void;
  aoEnviar: () => void;
  ocupado: boolean;
  saindo?: boolean;
  /** Linha completa: o Enviar acende. */
  pronto?: boolean;
}) {
  return (
    <div className={`teclado${p.saindo ? " saindo" : ""}`} role="group" aria-label="Teclado" data-som="proprio">
      {FILEIRAS.map((f, i) => (
        <div className="fileira" key={f}>
          {[...f].map((l) => {
            const cor = p.cores.get(l);
            return (
              <button
                key={l}
                type="button"
                className={`tecla${cor ? ` ${cor}` : ""}`}
                aria-label={cor ? `${l}, ${NOME_COR[cor]}` : l}
                onClick={() => p.aoLetra(l)}
                disabled={p.ocupado}
              >
                {l}
              </button>
            );
          })}
          {i === 1 && (
            <button type="button" className="tecla apagar" aria-label="Apagar" onClick={p.aoApagar} disabled={p.ocupado}>
              <IconeApagar />
            </button>
          )}
          {i === 2 && (
            <button type="button" className={`tecla enviar${p.pronto ? " pronto" : ""}`} onClick={p.aoEnviar} disabled={p.ocupado}>
              Enviar
            </button>
          )}
        </div>
      ))}
    </div>
  );
}
