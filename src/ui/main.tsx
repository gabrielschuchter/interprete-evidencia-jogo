// Monta a página: servidor local (no protótipo o "servidor" roda no navegador), armazenamento
// do aparelho, "nuvem" simulada e a tela.
import { createRoot } from "react-dom/client";
import { Sessao } from "../app/sessao";
import bancoJson from "virtual:banco-pagina";
import { ServidorLocal } from "../motor/servidor";
import type { Banco } from "../motor/tipos";
import { ArmazenamentoNavegador } from "../persistencia/armazenamento";
import { CHAVE } from "../persistencia/formato";
import { App } from "./App";
import { prepararSom } from "./som";
import "./tokens.css";
import "./estilos.css";

/**
 * Dia do nº 1. O acervo de dias anteriores começa aqui (pedido do Gabriel, 16/12/2026, para
 * gravar o jogo com uma lista de dias passados).
 */
export const LANCAMENTO = "2026-12-01";
/**
 * Dia em que saiu o primeiro termo da agenda. Era 16/12; foi para 15/12 para o termo de hoje
 * trocar e o da estreia virar o de ontem. Os dias entre LANCAMENTO e ESTREIA usam termos do fim
 * da agenda, puxados para o passado só para o protótipo ter dias anteriores.
 */
export const ESTREIA = "2026-12-15";

const banco = bancoJson as unknown as Banco;
const api = new ServidorLocal({ banco, lancamento: LANCAMENTO, estreia: ESTREIA });
// Quando a agenda muda, as partidas guardadas seriam reavaliadas contra outro termo. A chave nova
// começa o aparelho do zero (agenda-3: banco 1.2.0, regra do tamanho, 17/12/2026).
const GUARDA = `${CHAVE}.agenda-3`;
const sessao = new Sessao(api, new ArmazenamentoNavegador(GUARDA), new ArmazenamentoNavegador(`${GUARDA}.conta-simulada`));

prepararSom();
createRoot(document.getElementById("raiz")!).render(<App sessao={sessao} />);
