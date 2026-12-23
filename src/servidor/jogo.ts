// O jogo publicado: banco, datas da agenda e o tratador HTTP prontos para qualquer hospedagem.
import bancoJson from "../conteudo/banco.json";
import glossarioJson from "../conteudo/glossario.json";
import { bancoParaPagina } from "../conteudo/paraPagina";
import { criarVerificador, type DadosDicionario } from "../motor/dicionario";
import type { ValidadorPalavras } from "../motor/servidor";
import type { Banco } from "../motor/tipos";
import { vocabularioDoJogo } from "../motor/vocabulario";
import { ServidorCruzada } from "./cruzada";
import dicionarioJson from "./dicionario.json";
import { criarTratador, type Tratador } from "./http";

/**
 * Dia do nº 1. O acervo de dias anteriores começa aqui (pedido do Gabriel, 16/12/2026, para
 * gravar o jogo com uma lista de dias passados).
 */
export const LANCAMENTO = "2026-12-01";
/**
 * Dia em que saiu o primeiro termo da agenda. Era 16/12; foi para 15/12 para o termo de hoje
 * trocar e o da estreia virar o de ontem. Os dias entre LANCAMENTO e ESTREIA usam termos do fim
 * da agenda, puxados para o passado só para ter dias anteriores.
 */
export const ESTREIA = "2026-12-15";

/** Só o que o jogo mostra (paraPagina.ts); a curadoria fica de fora. */
export const BANCO_DO_JOGO: Banco = bancoParaPagina(bancoJson as unknown as Banco);

let palavraExiste: ValidadorPalavras | null = null;

/**
 * Palavra que o servidor aceita: está no VERO (com prefixos e sufixos) ou no vocabulário do jogo.
 * Monta na primeira chamada (uns 300 ms) para não pesar nos pedidos que não avaliam palpite.
 */
export const validadorDoJogo: ValidadorPalavras = (w) => {
  if (!palavraExiste) {
    const vero = criarVerificador(dicionarioJson as unknown as DadosDicionario);
    const vocabulario = vocabularioDoJogo(bancoJson as unknown as Banco, glossarioJson.termos);
    palavraExiste = (p) => vocabulario.has(p) || vero(p);
  }
  return palavraExiste(w);
};

/** `validador` só muda em teste que joga com palpites inventados (testes/palpite-falso.ts). */
export function tratadorDoJogo(relogio?: () => Date, validador: ValidadorPalavras = validadorDoJogo): Tratador {
  return criarTratador(
    { banco: BANCO_DO_JOGO, lancamento: LANCAMENTO, estreia: ESTREIA, relogio, validador },
    new ServidorCruzada(undefined, undefined, relogio),
  );
}
