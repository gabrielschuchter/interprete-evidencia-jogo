// Raiz da tela (plano visual, seção 2). O endereço vazio abre a tela inicial dos jogos (Inicio.tsx);
// dela, o Evidência entra no primeiro jogo ainda não terminado hoje, na ordem Evidência, Nutrição,
// Medicina, Psicologia, e a Cruzada abre o quadro do dia. "#pbe", "#nutricao"... e "#cruzada" abrem
// um jogo direto, sem a tela inicial.
// O brasão no topo do jogo volta para a tela inicial. As folhas entram no histórico, então o voltar
// do Android fecha a folha em vez de sair da página.
import { useCallback, useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { CadernoCruzada, recadoDoInicio } from "../app/cruzada";
import type { Sessao } from "../app/sessao";
import type { ApiCruzada } from "../motor/cruzada";
import { dataSP } from "../motor/dia";
import { JOGOS, type JogoId } from "../motor/tipos";
import { Abertura, chaveAbertura } from "./Abertura";
import { ComoJogar, Estatisticas, Importar, type QualFolha } from "./Folhas";
import { DiasAnteriores } from "./Anteriores";
import { Inicio } from "./Inicio";
import { JogosDoDia } from "./JogosDoDia";
import { useModoDaTela } from "./layout";
import { TelaCruzada } from "./TelaCruzada";
import { TelaJogo } from "./TelaJogo";
import { type JogoDaPagina, ORDEM } from "./textos";

/** O que o endereço abre: uma edição do Evidência ou a Cruzada. */
type Rota = JogoId | "cruzada";

function rotaDoEndereco(): Rota | null {
  const h = (typeof location !== "undefined" ? location.hash : "").replace(/^#\/?/, "");
  return h === "cruzada" || (JOGOS as readonly string[]).includes(h) ? (h as Rota) : null;
}

function primeiroAberto(sessao: Sessao): JogoId {
  return (
    ORDEM.find((j) => {
      const s = sessao.resumoDeHoje(j).status;
      return s === "novo" || s === "jogando";
    }) ?? "pbe"
  );
}

// Dentro de um iframe (o artefato publicado, a área de membros), mexer no histórico mexe no
// histórico da página de fora: o voltar pode recarregar o jogo ou trocar de jogo sozinho.
// Lá as janelas e a troca de jogo vivem só no estado da tela.
function podeUsarHistorico(): boolean {
  try {
    return typeof window !== "undefined" && typeof history !== "undefined" && window.top === window.self;
  } catch {
    return false;
  }
}

function jaViuAberturaHoje(agora: Date): boolean {
  try {
    return localStorage.getItem(chaveAbertura(dataSP(agora))) === "1";
  } catch {
    return true;
  }
}

export function App({
  sessao,
  cruzada,
  agora = () => new Date(),
  abertura = true,
}: {
  sessao: Sessao;
  /** Serviço da Cruzada. */
  cruzada: ApiCruzada;
  agora?: () => Date;
  abertura?: boolean;
}) {
  useModoDaTela();
  const [rota, setRota] = useState<Rota>(() => rotaDoEndereco() ?? primeiroAberto(sessao));
  // Edição do Evidência: as janelas dele (estatísticas, dias anteriores) precisam de uma.
  const jogo: JogoId = rota === "cruzada" ? "pbe" : rota;
  const [caderno] = useState(() => new CadernoCruzada());
  // Dia do acervo aberto (AAAA-MM-DD), ou null para o dia de hoje.
  const [dia, setDia] = useState<string | null>(null);
  const rotaRef = useRef(rota);
  rotaRef.current = rota;
  const [folha, setFolha] = useState<QualFolha>(null);
  const [altoContraste, setAltoContraste] = useState(() => sessao.preferencias().altoContraste);
  const [versaoConta, setVersaoConta] = useState(0); // reabre o jogo quando a conta muda
  const [, setTique] = useState(0);
  const [mostrarAbertura, setMostrarAbertura] = useState(() => abertura && !jaViuAberturaHoje(agora()));
  const [historico] = useState(podeUsarHistorico);
  // Tela inicial: "visivel" na chegada sem jogo no endereço, "voltando" quando o brasão a traz de
  // volta, null com o jogo à vista. A tela do jogo fica montada por baixo o tempo todo.
  const [inicio, setInicio] = useState<"visivel" | "voltando" | null>(() => (rotaDoEndereco() ? null : "visivel"));
  // Jogo escolhido na folha enquanto o voltar ainda fecha a folha: aplicado no popstate.
  const pendente = useRef<{ jogo: Rota; dia: string | null } | null>(null);

  // Endereço trocado à mão ou pelo voltar.
  useEffect(() => {
    const f = () => {
      const r = rotaDoEndereco();
      if (!r) {
        // Voltar do navegador depois de entrar pela tela inicial: o endereço fica vazio de novo.
        setFolha(null);
        setInicio((i) => i ?? "voltando");
        return;
      }
      // Só troca quando o endereço aponta outro jogo: a troca feita aqui dentro também mexe no
      // endereço, e alguns navegadores avisam disso como hashchange.
      if (r && r !== rotaRef.current) {
        setRota(r);
        setDia(null);
      }
    };
    window.addEventListener("hashchange", f);
    return () => window.removeEventListener("hashchange", f);
  }, []);

  // Folha aberta ocupa uma entrada no histórico; o voltar a fecha.
  useEffect(() => {
    const f = () => {
      setFolha(null);
      const j = pendente.current;
      if (j) {
        pendente.current = null;
        trocarEndereco(j.jogo);
        setRota(j.jogo);
        setDia(j.dia);
      }
    };
    window.addEventListener("popstate", f);
    return () => window.removeEventListener("popstate", f);
  }, []);

  const abrirFolha = useCallback((f: Exclude<QualFolha, null>) => {
    setFolha((atual) => {
      if (atual === null && historico) {
        try {
          history.pushState({ folha: f }, "");
        } catch {
          /* sem histórico: a folha abre do mesmo jeito */
        }
      }
      return f;
    });
  }, [historico]);

  const naFolhaDoHistorico = () => {
    if (!historico) return false;
    const st = history.state as { folha?: string } | null;
    return Boolean(st?.folha);
  };

  const fechar = useCallback(() => {
    if (naFolhaDoHistorico()) history.back();
    else setFolha(null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [historico]);

  function trocarEndereco(j: Rota) {
    rotaRef.current = j; // antes do replaceState, que pode avisar hashchange na hora
    if (!historico) return;
    try {
      history.replaceState(history.state, "", `#${j}`);
    } catch {
      /* ambiente sem endereço */
    }
  }

  // Primeira visita: Como jogar abre sozinho uma vez (E26), depois da abertura e da tela inicial.
  useEffect(() => {
    if (mostrarAbertura || inicio || rota === "cruzada") return; // a Cruzada tem a sua
    const pref = sessao.preferencias();
    if (!pref.viuComoJogar) {
      sessao.gravarPreferencias({ viuComoJogar: true });
      if (sessao.resumoDeHoje(jogo).status === "novo") abrirFolha("ajuda");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mostrarAbertura, inicio, rota]);

  // Com a tela inicial à vista, o jogo por baixo não recebe foco nem toque.
  useEffect(() => {
    const tela = document.querySelector(".tela-jogo, .tela-cruzada");
    if (!tela) return;
    if (inicio) tela.setAttribute("inert", "");
    else tela.removeAttribute("inert");
  });

  // Entrar pela tela inicial: o jogo ganha uma entrada no histórico, e o voltar traz a tela inicial.
  const aoEscolherNoInicio = (qual: JogoDaPagina) => {
    const j: Rota = qual === "cruzada" ? "cruzada" : primeiroAberto(sessao);
    if (j !== rotaRef.current) {
      // Já desenha a tela do jogo: o Crivo voa para o lugar dele nela.
      flushSync(() => {
        setRota(j);
        setDia(null);
      });
    }
    rotaRef.current = j;
    if (!historico) return;
    try {
      history.pushState({ jogo: j }, "", `#${j}`);
    } catch {
      /* sem histórico: entra do mesmo jeito */
    }
  };

  const voltarAoInicio = useCallback(() => {
    setFolha(null);
    if (historico) {
      const st = history.state as { jogo?: string } | null;
      try {
        if (st?.jogo) {
          history.back(); // o hashchange do endereço vazio mostra a tela inicial
          return;
        }
        history.replaceState(null, "", location.pathname + location.search);
      } catch {
        /* ambiente sem endereço */
      }
    }
    setInicio("voltando");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [historico]);

  useEffect(() => {
    document.documentElement.classList.toggle("alto-contraste", altoContraste);
  }, [altoContraste]);

  const irPara = useCallback((j: Rota) => {
    trocarEndereco(j);
    setRota(j);
    setDia(null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [historico]);

  const escolher = (j: Rota, data: string | null = null) => {
    // Com a folha no histórico, o voltar a fecha e o popstate troca o jogo depois, já na entrada
    // certa; trocar antes faria o voltar trazer o endereço do jogo anterior de volta.
    if (naFolhaDoHistorico()) {
      pendente.current = { jogo: j, dia: data };
      history.back();
      return;
    }
    setFolha(null);
    irPara(j);
    setDia(data);
  };

  const entrar = () => {
    const quantas = sessao.partidasParaImportar();
    sessao.entrar();
    setVersaoConta((v) => v + 1);
    if (quantas > 0) {
      if (folha) setFolha("importar");
      else abrirFolha("importar");
    } else fechar();
  };
  const sair = () => {
    sessao.sair();
    setVersaoConta((v) => v + 1);
    fechar();
  };

  return (
    <>
      {rota === "cruzada" ? (
        <TelaCruzada
          key={dia ?? "hoje"}
          api={cruzada}
          caderno={caderno}
          agora={agora}
          dia={dia}
          escolherDia={(d) => escolher("cruzada", d)}
          folha={folha}
          abrirFolha={abrirFolha}
          fechar={fechar}
          aoInicio={voltarAoInicio}
          coberta={Boolean(inicio) || mostrarAbertura}
        />
      ) : (
        <TelaJogo
          key={`${rota}-${dia ?? "hoje"}-${versaoConta}`}
          sessao={sessao}
          jogo={rota}
          dia={dia}
          versao={versaoConta}
          abrirFolha={abrirFolha}
          irPara={irPara}
          aoEntrar={entrar}
          agora={agora}
          aoTerminar={() => setTique((t) => t + 1)}
          aoInicio={voltarAoInicio}
        />
      )}
      {inicio && (
        <Inicio
          key={inicio}
          entrando={inicio === "voltando"}
          recados={{ cruzada: recadoDoInicio(caderno, dataSP(agora())) ?? undefined }}
          aoEscolher={aoEscolherNoInicio}
          aoEntrar={() => setInicio(null)}
        />
      )}
      {folha === "ajuda" && <ComoJogar fechar={fechar} altoContraste={altoContraste} />}
      {folha === "numeros" && <Estatisticas fechar={fechar} sessao={sessao} jogo={jogo} agora={agora} />}
      {folha === "jogos" && (
        <JogosDoDia
          fechar={fechar}
          sessao={sessao}
          agora={agora}
          atual={jogo}
          escolher={escolher}
          altoContraste={altoContraste}
          mudarContraste={(v) => {
            setAltoContraste(v);
            sessao.gravarPreferencias({ altoContraste: v });
          }}
          comoJogar={() => setFolha("ajuda")}
          anteriores={() => setFolha("anteriores")}
        />
      )}
      {folha === "anteriores" && (
        <DiasAnteriores fechar={fechar} sessao={sessao} atual={jogo} diaAtual={dia} escolher={(j, d) => escolher(j, d)} />
      )}
      {folha === "importar" && (
        <Importar
          fechar={() => {
            fechar();
            setVersaoConta((v) => v + 1);
          }}
          quantas={sessao.partidasParaImportar()}
          importar={() => sessao.importar()}
        />
      )}
      {mostrarAbertura && (
        <Abertura
          aoSair={() => {
            try {
              localStorage.setItem(chaveAbertura(dataSP(agora())), "1");
            } catch {
              /* sem armazenamento: aparece de novo, sem problema */
            }
            setMostrarAbertura(false);
          }}
        />
      )}
    </>
  );
}
