// Abertura do dia (plano visual 4.1; empréstimo do DS jogo, D-09-21). Aparece na primeira
// abertura de cada dia: brasão no centro, linha de carga embaixo. Fica no mínimo 400 ms e sai
// quando as fontes estão prontas, no máximo em 1200 ms. Um toque ou uma tecla pula.
// O banco vem dentro da página, então não há espera nem falha de arquivo neste protótipo.
import { useEffect, useRef, useState } from "react";
import { Brasao } from "./icones";

const MIN = 400;
const MAX = 1200;

export const chaveAbertura = (data: string) => `abertura-${data}`;

export function Abertura({ aoSair }: { aoSair: () => void }) {
  const [pronta, setPronta] = useState(false);
  const saiu = useRef(false);
  const sair = () => {
    if (saiu.current) return;
    saiu.current = true;
    aoSair();
  };

  useEffect(() => {
    const inicio = Date.now();
    let vivo = true;
    const fontes: Promise<unknown> = (document as Document & { fonts?: { ready: Promise<unknown> } }).fonts?.ready ?? Promise.resolve();
    void fontes.then(() => {
      if (!vivo) return;
      setPronta(true);
      window.setTimeout(sair, Math.max(0, MIN - (Date.now() - inicio)));
    });
    const teto = window.setTimeout(sair, MAX);
    const pular = () => sair();
    window.addEventListener("keydown", pular, { once: true });
    return () => {
      vivo = false;
      clearTimeout(teto);
      window.removeEventListener("keydown", pular);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const tamanho = typeof window !== "undefined" && window.innerWidth >= 768 ? 64 : 56;
  return (
    <div className="abertura" role="status" aria-label="Carregando o jogo" onPointerDown={sair}>
      <Brasao tamanho={tamanho} />
      <div className={`carga${pronta ? " pronta" : ""}`} aria-hidden="true">
        <span />
      </div>
    </div>
  );
}
