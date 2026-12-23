// Monta a página: cliente do serviço do jogo, armazenamento do aparelho, "nuvem" simulada e a tela.
// O banco e a agenda ficam no servidor (src/servidor/); a página só recebe o desafio do dia.
import { createRoot } from "react-dom/client";
import { Sessao } from "../app/sessao";
import { ApiHttp, enderecoDaApi } from "../persistencia/api-http";
import { ArmazenamentoNavegador } from "../persistencia/armazenamento";
import { CHAVE } from "../persistencia/formato";
import { App } from "./App";
import { prepararSom } from "./som";
import "./tokens.css";
import "./estilos.css";
import "./cruzada.css";

const api = new ApiHttp(enderecoDaApi(location.pathname));
// Quando a agenda muda, as partidas guardadas seriam reavaliadas contra outro termo. A chave nova
// começa o aparelho do zero (agenda-3: banco 1.2.0, regra do tamanho, 17/12/2026).
const GUARDA = `${CHAVE}.agenda-3`;
const sessao = new Sessao(
  api,
  new ArmazenamentoNavegador(GUARDA),
  new ArmazenamentoNavegador(`${GUARDA}.conta-simulada`),
  api.agora,
);

prepararSom();
// Acerta o relógio pelo servidor antes de desenhar: o dia do jogo é o de São Paulo, não o do aparelho.
// Sem conexão, a tela abre mesmo assim e mostra o aviso com o botão de tentar de novo.
void api
  .sincronizar()
  .catch(() => undefined)
  .then(() => createRoot(document.getElementById("raiz")!).render(<App sessao={sessao} cruzada={api} agora={api.agora} />));
