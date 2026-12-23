// A Cruzada sem rede, para os testes de tela: o mesmo servidor, chamado direto.
import type { ApiCruzada } from "../src/motor/cruzada";
import { ServidorCruzada } from "../src/servidor/cruzada";

export function apiCruzadaLocal(relogio: () => Date, lancamento = "2026-12-16"): ApiCruzada {
  const s = new ServidorCruzada(undefined, lancamento, relogio);
  return {
    cruzadaHoje: async () => s.hoje(),
    cruzadaDia: async (d) => s.dia(d),
    cruzadaDias: async () => s.dias(),
    cruzadaVer: async (d, letras, pedido) => s.ver(d, letras, pedido),
  };
}
