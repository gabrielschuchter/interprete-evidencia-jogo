// Onde o estado fica guardado. Uma interface, duas implementações neste protótipo:
// o localStorage do aparelho e um "armário" na memória, usado quando o navegador bloqueia
// o armazenamento (aba anônima de alguns navegadores, página dentro de iframe com restrição).
import { CHAVE, type EstadoLocal, estadoVazio, migrar } from "./formato";

export interface Armazenamento {
  ler(): EstadoLocal;
  gravar(e: EstadoLocal): void;
  /** false quando o navegador não deixa guardar: a tela avisa que nada fica salvo. */
  readonly persistente: boolean;
}

export class ArmazenamentoMemoria implements Armazenamento {
  readonly persistente = false;
  private estado: EstadoLocal = estadoVazio();
  ler() {
    return structuredClone(this.estado);
  }
  gravar(e: EstadoLocal) {
    this.estado = structuredClone(e);
  }
}

export class ArmazenamentoNavegador implements Armazenamento {
  readonly persistente: boolean;
  private reserva = new ArmazenamentoMemoria();
  constructor(
    private chave: string = CHAVE,
    private ls: Storage | null = ArmazenamentoNavegador.descobrir(),
  ) {
    this.persistente = this.ls !== null;
  }
  static descobrir(): Storage | null {
    try {
      const s = globalThis.localStorage;
      const t = "__interprete_teste__";
      s.setItem(t, "1");
      s.removeItem(t);
      return s;
    } catch {
      return null;
    }
  }
  ler(): EstadoLocal {
    if (!this.ls) return this.reserva.ler();
    try {
      const txt = this.ls.getItem(this.chave);
      return migrar(txt ? JSON.parse(txt) : null);
    } catch {
      return estadoVazio(); // JSON quebrado: começa do zero sem derrubar o jogo
    }
  }
  gravar(e: EstadoLocal) {
    if (!this.ls) return this.reserva.gravar(e);
    try {
      this.ls.setItem(this.chave, JSON.stringify(e));
    } catch {
      this.reserva.gravar(e); // cota cheia: segue em memória nesta sessão
    }
  }
}
