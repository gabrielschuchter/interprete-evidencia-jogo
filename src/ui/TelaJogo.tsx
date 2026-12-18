// Tela de um jogo (plano visual, seções 2 e 4.3 a 4.8): cabeçalho, dica, fileira das dicas,
// grade e teclado; no fim, na mesma tela, o termo, a explicação e as ações.
import * as som from "./som";
import { Fragment, type ReactNode, useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import type { EstadoJogo, Sessao } from "../app/sessao";
import { textoCompartilhar, textoCompartilharAcessivel } from "../motor/estatisticas";
import { parecePalavra } from "../motor/filtro";
import { normalizar } from "../motor/normalizar";
import { totalLetras } from "../motor/termo";
import { TENTATIVA_DESISTENCIA, TENTATIVA_PULADA, semLetras, type Cor, type ExplicacaoExibida, type JogoId } from "../motor/tipos";
import { Grade, type LinhaDaGrade } from "./Grade";
import { Brasao, Crivo, IconeNumeros, IconeSeta, Wordmark } from "./icones";
import { Teclado } from "./Teclado";
import { BotaoDesistir, BotaoPedirDica, ConfirmarDesistir, ConfirmarDica, podeDesistir, podePedirDica } from "./PedirDica";
import { type Rascunho, apagar as apagarLetra, completa, escrever, faltam, irPara, rascunhoVazio, temLetra } from "./edicao";
import { JOGOS_INFO, MENSAGENS_VITORIA, EDICAO, NOME_COMPLETO, NOME_COR, NOME_FAMILIA, ORDEM, contagem, rotuloDaData, SEM_CONEXAO, textoLetraFora, textoRecusa } from "./textos";

// Tempos do plano (seção 5), iguais aos tokens --jogo-dur-*.
const VIRAR = 350;
const TREMOR = 400;
const MENSAGEM = 1200;
const PULO = 500;
const ESCADA_PULO = 90;
const ANTES_DO_FIM = 600;
const FIM = 300;
const COPIADO = 3000;

const escadaDe = (n: number) => Math.min(250, 1000 / Math.max(1, n - 1));

type Fase = "jogando" | "saindo" | "fim";
type Mensagem = { texto: string; tipo: "erro" | "acerto" } | null;

export function TelaJogo(p: {
  sessao: Sessao;
  jogo: JogoId;
  /** Dia do acervo (AAAA-MM-DD), ou null para hoje. */
  dia?: string | null;
  versao: number; // muda quando a conta muda, para reabrir
  abrirFolha: (f: "numeros" | "jogos" | "anteriores") => void;
  irPara: (jogo: JogoId) => void;
  aoEntrar: () => void;
  aoTerminar: () => void;
  /** Volta para a tela inicial dos jogos (toque no brasão). */
  aoInicio?: () => void;
  agora?: () => Date;
}) {
  const { sessao, jogo } = p;
  const [estado, setEstado] = useState<EstadoJogo | null>(null);
  const [falhou, setFalhou] = useState(false);
  const [pedindoDica, setPedindoDica] = useState(false);
  const [desistindo, setDesistindo] = useState(false);
  const [digitado, setDigitado] = useState<Rascunho>(rascunhoVazio);
  const [anuncio, setAnuncio] = useState("");
  const [revelando, setRevelando] = useState<number | null>(null);
  const [teclado, setTeclado] = useState<Map<string, Cor>>(new Map());
  const [fase, setFase] = useState<Fase>("jogando");
  const [mensagem, setMensagem] = useState<Mensagem>(null);
  const [treme, setTreme] = useState(false);
  const [pula, setPula] = useState(false);
  // Quantas dicas a pilha mostra: a nova entra só depois que a linha termina de virar.
  const [dicasVistas, setDicasVistas] = useState(1);
  const ocupado = useRef(false);
  const timers = useRef<number[]>([]);
  const telaRef = useRef<HTMLDivElement>(null);

  const agendar = (f: () => void, ms: number) => {
    timers.current.push(window.setTimeout(f, ms));
  };

  const abrir = useCallback(async () => {
    let e: EstadoJogo;
    try {
      e = p.dia ? await sessao.abrirDia(jogo, p.dia) : await sessao.abrir(jogo);
    } catch {
      setFalhou(true);
      return;
    }
    setFalhou(false);
    setEstado(e);
    setDigitado(rascunhoVazio());
    setMensagem(null);
    setTeclado(e.teclado);
    setFase(e.status === "jogando" ? "jogando" : "fim");
    setRevelando(null);
    setPula(false);
    setDicasVistas(e.dicas.length);
    telaRef.current?.scrollTo?.(0, 0);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sessao, jogo, p.dia]);

  useEffect(() => {
    void abrir();
    const t = timers.current;
    return () => t.forEach((x) => clearTimeout(x));
  }, [abrir, p.versao]);

  const total = estado ? totalLetras(estado.segmentos) : 0;

  const recusar = useCallback((texto: string) => {
    som.recusa();
    setMensagem({ texto, tipo: "erro" });
    setAnuncio(texto);
    setTreme(true);
    agendar(() => setTreme(false), TREMOR);
    agendar(() => setMensagem((m) => (m?.texto === texto && m.tipo === "erro" ? null : m)), MENSAGEM);
  }, []);

  const terminar = useCallback(() => {
    setFase("saindo");
    agendar(() => {
      setFase("fim");
      p.aoTerminar();
      telaRef.current?.scrollTo?.(0, 0);
    }, FIM);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const enviar = useCallback(async (pular = false, desistir = false) => {
    if (!estado || estado.status !== "jogando" || ocupado.current || revelando !== null) return;
    if (desistir) pular = true; // sem letras: nada a conferir antes de mandar
    if (!pular && !completa(digitado, total)) {
      recusar(textoRecusa("tamanho_errado", faltam(digitado, total)));
      return;
    }
    // Aviso imediato; quem decide é o servidor, que aplica o mesmo filtro.
    if (!pular && !parecePalavra(normalizar(digitado.letras.join("")), tamanhosDasPalavras(estado.segmentos))) {
      recusar(textoRecusa("nao_parece_palavra", 0));
      return;
    }
    ocupado.current = true;
    try {
      let resposta: Awaited<ReturnType<Sessao["jogar"]>>;
      try {
        resposta = await sessao.jogar(estado, digitado.letras.join(""), desistir ? { desistir } : { pular });
      } catch {
        recusar(SEM_CONEXAO);
        return;
      }
      const { estado: novo, recusa } = resposta;
      if (recusa) {
        if (recusa === "outra_aba" || recusa === "partida_encerrada") {
          setEstado(novo);
          setTeclado(novo.teclado);
          setDicasVistas(novo.dicas.length);
          if (novo.status !== "jogando") {
            setDigitado(rascunhoVazio());
            setFase("fim");
          }
        }
        recusar(textoRecusa(recusa, 0));
        return;
      }
      setEstado(novo);
      setDigitado(rascunhoVazio());
      setMensagem(null);
      const linha = novo.palpites.length - 1;
      const duracao = escadaDe(total) * (total - 1) + VIRAR;
      som.enviar();
      som.revelar(novo.avaliacoes[linha] ?? [], escadaDe(total), VIRAR / 2);
      setRevelando(linha);
      agendar(() => {
        setRevelando(null);
        setTeclado(novo.teclado);
        setAnuncio(descreverTentativa(novo, linha));
        if (novo.status === "jogando") {
          setDicasVistas(novo.dicas.length);
          som.dica();
        } else if (novo.status === "ganhou") {
          setMensagem({ texto: MENSAGENS_VITORIA[novo.palpites.length - 1], tipo: "acerto" });
          setPula(true);
          som.vitoria();
          agendar(terminar, PULO + ESCADA_PULO * (total - 1) + ANTES_DO_FIM);
        } else {
          som.derrota();
          agendar(terminar, ANTES_DO_FIM);
        }
      }, duracao);
    } finally {
      ocupado.current = false;
    }
  }, [estado, digitado, total, sessao, revelando, recusar, terminar]);

  const letra = useCallback(
    (l: string) => {
      if (!estado || estado.status !== "jogando" || revelando !== null) return;
      if (teclado.get(l) === "vermelho") {
        recusar(textoLetraFora(l));
        return;
      }
      som.tecla(digitado.cursor);
      setMensagem((m) => (m?.tipo === "erro" ? null : m));
      setDigitado((d) => escrever(d, total, l));
    },
    [estado, total, revelando, digitado.cursor, teclado, recusar],
  );
  const selecionar = useCallback(
    (posicao: number) => {
      if (!estado || estado.status !== "jogando" || revelando !== null) return;
      setDigitado((d) => irPara(d, total, posicao));
    },
    [estado, total, revelando],
  );
  const apagar = useCallback(() => {
    if (revelando !== null) return;
    if (temLetra(digitado)) som.apagar();
    setMensagem((m) => (m?.tipo === "erro" ? null : m));
    setDigitado((d) => apagarLetra(d, total));
  }, [revelando, digitado, total]);

  function soltarFoco(alvo: HTMLElement | null) {
    if (alvo && alvo !== document.body && (alvo.tagName === "BUTTON" || alvo.tagName === "A")) alvo.blur();
  }

  // Teclado físico (E24): letras, Enter e Backspace. Acentuadas viram a letra base.
  useEffect(() => {
    function f(ev: KeyboardEvent) {
      if (ev.ctrlKey || ev.metaKey || ev.altKey) return;
      if (document.querySelector(".folha, .abertura")) return;
      const alvo = ev.target as HTMLElement | null;
      if (alvo && (alvo.tagName === "INPUT" || alvo.tagName === "TEXTAREA")) return;
      if (ev.key === "Enter") {
        if (alvo?.tagName === "BUTTON" || alvo?.tagName === "A") return; // Enter num botão aperta o botão
        ev.preventDefault();
        void enviar();
      } else if (ev.key === "Backspace" || ev.key === "Delete") {
        ev.preventDefault();
        soltarFoco(alvo);
        apagar();
      } else if (ev.key === "ArrowLeft" || ev.key === "ArrowRight") {
        if (alvo?.tagName === "BUTTON" && !alvo.classList.contains("casa")) return;
        ev.preventDefault();
        selecionar(digitado.cursor + (ev.key === "ArrowLeft" ? -1 : 1));
      } else if (ev.key.length === 1) {
        const n = normalizar(ev.key);
        if (/^[A-Z]$/.test(n)) {
          // Quem começa a digitar está no jogo: o foco sai do botão (Jogos do dia, por exemplo),
          // senão o Enter seguinte apertaria o botão em vez de enviar o palpite.
          soltarFoco(alvo);
          letra(n);
        }
      }
    }
    window.addEventListener("keydown", f);
    return () => window.removeEventListener("keydown", f);
  }, [enviar, apagar, letra, selecionar, digitado.cursor]);

  if (!estado && falhou)
    return (
      <div className="tela-jogo tela-falha" role="alert">
        <p>Não deu para abrir o jogo agora.</p>
        <p className="nota">Confira a conexão com a internet e tente de novo.</p>
        <button type="button" className="botao botao-principal" onClick={() => void abrir()}>
          Tentar de novo
        </button>
      </div>
    );
  if (!estado) return <div className="tela-jogo" aria-busy="true" />;

  const info = JOGOS_INFO[jogo];
  const terminou = estado.status !== "jogando";
  const noFim = fase === "fim";
  const linhas: LinhaDaGrade[] = [];
  const nLinhas = noFim ? estado.palpites.length : estado.maxTentativas;
  for (let r = 0; r < nLinhas; r++) {
    if (r < estado.palpites.length) {
      const pal = estado.palpites[r];
      const verdes = estado.verdesExibicao[r] ?? [];
      const pulada = semLetras(pal);
      linhas.push({
        letras: pulada ? [] : [...pal].map((c, i) => verdes[i] ?? c),
        pulada,
        cores: estado.avaliacoes[r],
        ativa: false,
        revelando: revelando === r,
        pula: pula && r === estado.palpites.length - 1,
      });
    } else if (r === estado.palpites.length && !terminou) {
      linhas.push({ letras: digitado.letras, cores: null, ativa: true, revelando: false, treme, cursor: digitado.cursor });
    } else {
      linhas.push({ letras: [], cores: null, ativa: false, revelando: false });
    }
  }

  return (
    <div className={`tela-jogo fase-${fase}`} ref={telaRef}>
      <header className="cabecalho">
        <span className="marca">
          {p.aoInicio ? (
            <button type="button" className="marca-inicio" aria-label="Voltar para os jogos" onClick={p.aoInicio}>
              <Brasao tamanho={26} />
              <Wordmark />
            </button>
          ) : (
            <>
              <Brasao tamanho={26} />
              <Wordmark />
            </>
          )}
        </span>
        <button type="button" className="botao-area" aria-label={`Jogos do dia, ${info.nome}`} onClick={() => p.abrirFolha("jogos")}>
          <span className="titulo-jogo" aria-hidden="true">
            {NOME_FAMILIA}
          </span>
          <span className="edicao" aria-hidden="true">
            {EDICAO[jogo]}
            <IconeSeta />
          </span>
        </button>
        <div className="controles">
          <button type="button" className="icone" aria-label="Estatísticas" onClick={() => p.abrirFolha("numeros")}>
            <IconeNumeros />
          </button>
        </div>
      </header>

      {!noFim && (
        <div className="coluna-dicas">
          <PilhaDicas
            dicas={estado.dicas.slice(0, dicasVistas)}
            pedir={
              !terminou && fase === "jogando" && podePedirDica(estado.palpites.length, estado.maxTentativas)
                ? () => setPedindoDica(true)
                : undefined
            }
            desistir={
              !terminou && fase === "jogando" && podeDesistir(estado.palpites.length, estado.maxTentativas)
                ? () => setDesistindo(true)
                : undefined
            }
            ocupado={revelando !== null}
          />
          {desistindo && <ConfirmarDesistir confirmar={() => void enviar(false, true)} fechar={() => setDesistindo(false)} arquivo={estado.arquivo} />}
          {pedindoDica && (
            <ConfirmarDica
              tentativa={estado.palpites.length + 1}
              max={estado.maxTentativas}
              casas={total}
              temLetras={temLetra(digitado)}
              confirmar={() => void enviar(true)}
              fechar={() => setPedindoDica(false)}
            />
          )}
        </div>
      )}

      <div className="coluna-jogo">
        {estado.arquivo && (
          <div className="faixa-acervo">
            <span>
              <strong>Nº {estado.numero}</strong> {rotuloDaData(estado.data)}
            </span>
            <button type="button" className="botao-texto" onClick={() => p.irPara(jogo)}>
              Voltar para hoje
            </button>
          </div>
        )}
        {estado.deOntem && !terminou && <p className="aviso-ontem">Partida de ontem: você pode terminar até a meia-noite e meia.</p>}
        {noFim && estado.deOntem && (
          <div className="ja-virou">
            <p>Já tem termo novo.</p>
            <button type="button" className="botao botao-fantasma" onClick={() => void abrir()}>
              Jogar o de hoje
            </button>
          </div>
        )}
        <div className="grade-envoltorio">
          {mensagem && !noFim && (
            <p key={mensagem.texto} className={`mensagem mensagem-${mensagem.tipo}`} role={mensagem.tipo === "erro" ? "alert" : "status"}>
              {mensagem.texto}
            </p>
          )}
          <Grade segmentos={estado.segmentos} linhas={linhas} medir={!noFim} aoEscolherCasa={selecionar} />
        </div>
      </div>

      <div className="coluna-lado">
        {!noFim && (
          <Teclado
            cores={teclado}
            aoLetra={letra}
            aoApagar={apagar}
            aoEnviar={() => void enviar()}
            ocupado={revelando !== null || terminou}
            pronto={completa(digitado, total)}
            saindo={fase === "saindo"}
          />
        )}
        {noFim && terminou && (
          <Fim
            sessao={sessao}
            estado={estado}
            irPara={p.irPara}
            anteriores={() => p.abrirFolha("anteriores")}
            agora={p.agora ?? (() => new Date())}
          />
        )}
      </div>

      <p className="so-leitor" aria-live="polite">
        {anuncio}
      </p>
    </div>
  );
}

/**
 * Pilha das dicas do Crivo: todas à vista, a mais nova em cima. Quando chega uma dica nova,
 * a de cima desce e encaixa na pilha, e a nova sobe de baixo dela até o topo (FLIP com a
 * Web Animations API; sem a API, a pilha só aparece no lugar novo).
 */
export function PilhaDicas({
  dicas,
  pedir,
  desistir,
  ocupado,
}: {
  dicas: string[];
  pedir?: () => void;
  desistir?: () => void;
  ocupado?: boolean;
}) {
  const lista = useRef<HTMLOListElement>(null);
  const antes = useRef<Map<number, number>>(new Map());
  const qtd = useRef(dicas.length);
  const [inteiras, setInteiras] = useState(false);
  const alturaAntes = useRef<number | null>(null);

  // Abrir e fechar a pilha: a altura vai da antiga para a nova (a grade embaixo acompanha, porque
  // ela se mede a cada quadro) e o texto das dicas antigas aparece aos poucos.
  const alternar = () => {
    alturaAntes.current = lista.current?.getBoundingClientRect().height ?? null;
    setInteiras((v) => !v);
  };
  useLayoutEffect(() => {
    const el = lista.current;
    const de = alturaAntes.current;
    alturaAntes.current = null;
    if (!el || de === null || typeof el.animate !== "function") return;
    const para = el.getBoundingClientRect().height;
    if (Math.abs(para - de) < 1) return;
    el.animate([{ height: `${de}px` }, { height: `${para}px` }], { duration: 320, easing: "cubic-bezier(.2, 0, 0, 1)" });
    for (const t of el.querySelectorAll<HTMLElement>(".carta-dica:not(.atual) .dica-texto")) {
      t.animate([{ opacity: 0.25 }, { opacity: 1 }], { duration: 360, easing: "ease-out" });
    }
  }, [inteiras]);

  useLayoutEffect(() => {
    const el = lista.current;
    if (!el) return;
    const itens = [...el.querySelectorAll<HTMLLIElement>("li[data-n]")];
    const novaChegou = dicas.length > qtd.current;
    const topoLista = el.getBoundingClientRect().top;
    if (novaChegou) {
      const novo = itens.find((li) => Number(li.dataset.n) === dicas.length - 1);
      const alturaNova = novo ? novo.getBoundingClientRect().height : 0;
      for (const li of itens) {
        if (typeof li.animate !== "function") continue;
        const n = Number(li.dataset.n);
        const topo = li.getBoundingClientRect().top - topoLista;
        if (n === dicas.length - 1) {
          // A nova vem de baixo da antiga: começa onde a antiga vai parar, atrás dela, e sobe.
          li.animate(
            [
              { transform: `translateY(${alturaNova + 8}px) scale(0.96)`, opacity: 0, zIndex: 0 },
              { transform: `translateY(${alturaNova + 8}px) scale(0.96)`, opacity: 0.6, zIndex: 0, offset: 0.35 },
              { transform: "none", opacity: 1, zIndex: 2 },
            ],
            { duration: 620, easing: "cubic-bezier(.2, 0, 0, 1)" },
          );
        } else {
          const antigo = antes.current.get(n);
          if (antigo === undefined) continue;
          const delta = antigo - topo;
          if (Math.abs(delta) < 1) continue;
          li.animate(
            n === dicas.length - 2
              ? [
                  { transform: `translateY(${delta}px)`, zIndex: 3 },
                  { transform: `translateY(${delta + 6}px) scale(0.985)`, zIndex: 3, offset: 0.3 },
                  { transform: "none", zIndex: 1 },
                ]
              : [{ transform: `translateY(${delta}px)` }, { transform: "none" }],
            { duration: 520, easing: "cubic-bezier(.2, 0, 0, 1)" },
          );
        }
      }
    }
    qtd.current = dicas.length;
    const mapa = new Map<number, number>();
    for (const li of itens) mapa.set(Number(li.dataset.n), li.getBoundingClientRect().top - topoLista);
    antes.current = mapa;
  }, [dicas.length]);

  const ordem = dicas.map((t, i) => ({ t, i })).reverse();
  return (
    <section className={`pilha-dicas${inteiras ? " inteiras" : ""}`} aria-label={`Dicas do Crivo, ${dicas.length} de 6`}>
      <div className="pilha-topo">
        <Crivo key={dicas.length} altura={42} atento={dicas.length > 1} />
        <span className="pilha-contagem" aria-hidden="true">
          {Array.from({ length: 6 }, (_, i) => (
            <span key={i} className={i < dicas.length ? "aberta" : undefined} />
          ))}
        </span>
        {dicas.length > 1 ? (
          <button
            type="button"
            className="abrir-pilha pilha-numero"
            aria-expanded={inteiras}
            aria-label={inteiras ? "Recolher as dicas" : "Mostrar todas as dicas inteiras"}
            onClick={alternar}
          >
            <span aria-hidden="true">
              Dica <b>{dicas.length}</b> de 6
            </span>
            <IconeSeta />
          </button>
        ) : (
          <span className="pilha-numero" aria-hidden="true">
            Dica <b>{dicas.length}</b> de 6
          </span>
        )}
        {pedir && <BotaoPedirDica pedir={pedir} desligado={ocupado} />}
        {desistir && <BotaoDesistir desistir={desistir} desligado={ocupado} />}
      </div>
      <ol className="pilha" ref={lista} onClick={() => dicas.length > 1 && alternar()}>
        {ordem.map(({ t, i }) => (
          <li key={i} data-n={i} className={`carta-dica${i === dicas.length - 1 ? " atual" : ""}`}>
            <span className="carta-n" aria-hidden="true">
              {String(i + 1).padStart(2, "0")}
            </span>
            <p className="dica-texto">
              <span className="so-leitor">Dica {i + 1}: </span>
              {t}
            </p>
          </li>
        ))}
      </ol>
    </section>
  );
}

function descreverTentativa(e: EstadoJogo, r: number): string {
  const pal = e.palpites[r];
  const cores = e.avaliacoes[r];
  if (pal === TENTATIVA_DESISTENCIA) return `Você desistiu. O termo era ${e.resposta}.`;
  if (pal === TENTATIVA_PULADA) return `Tentativa ${r + 1} de ${e.maxTentativas} trocada por dica. Dica ${e.dicas.length}: ${e.dicas[e.dicas.length - 1]}`;
  const partes = [...pal].map((c, i) => `${c} ${NOME_COR[cores[i]]}`).join(", ");
  let t = `Tentativa ${r + 1} de ${e.maxTentativas}: ${partes}.`;
  if (e.status === "ganhou") t += ` Você acertou. O termo é ${e.resposta}.`;
  else if (e.status === "perdeu") t += ` O termo era ${e.resposta}.`;
  else t += ` Dica ${e.dicas.length}: ${e.dicas[e.dicas.length - 1]}`;
  return t;
}

// ---------- Fim de partida (plano visual 4.8) ----------

function Fim(p: { sessao: Sessao; estado: EstadoJogo; irPara: (j: JogoId) => void; anteriores: () => void; agora: () => Date }) {
  const { sessao, estado } = p;
  const ganhou = estado.status === "ganhou";
  const [copiado, setCopiado] = useState<"" | "ok" | "manual">("");
  const [verDicas, setVerDicas] = useState(false);
  const [agora, setAgora] = useState(() => p.agora().getTime());
  useEffect(() => {
    const t = window.setInterval(() => setAgora(p.agora().getTime()), 1000);
    return () => clearInterval(t);
  }, []);
  useEffect(() => {
    if (copiado !== "ok") return;
    const t = window.setTimeout(() => setCopiado(""), COPIADO);
    return () => clearTimeout(t);
  }, [copiado]);

  const tamanhos = estado.segmentos.filter((s) => s.tipo === "letras").map((s) => (s.tipo === "letras" ? s.tamanho : 0));
  const dados = {
    nomeJogo: NOME_COMPLETO[estado.jogo],
    numero: estado.numero,
    status: estado.status,
    avaliacoes: estado.avaliacoes,
    tamanhos,
    regras: sessao.regras,
  };
  const texto = textoCompartilhar(dados);

  async function copiar() {
    try {
      await navigator.clipboard.writeText(texto);
      setCopiado("ok");
      som.copiado();
    } catch {
      setCopiado("manual");
    }
  }

  // Próximo jogo não terminado, na ordem Evidência, Nutrição, Medicina, Psicologia.
  const proximo = ORDEM.find((j) => {
    if (j === estado.jogo) return false;
    const s = sessao.resumoDeHoje(j).status;
    return s === "novo" || s === "jogando";
  });
  const faltaMs = Date.parse(estado.proximoEm) - agora;

  return (
    <section className="fim" aria-label="Resultado">
      <div className={`resultado resultado-${estado.status}`}>
        <Brasao tamanho={34} />
        <p className="frase-fim">
          {ganhou
            ? MENSAGENS_VITORIA[estado.palpites.length - 1]
            : estado.arquivo
              ? "O termo daquele dia era"
              : estado.deOntem
                ? "O termo de ontem era"
                : "O termo de hoje era"}
        </p>
        <p className="termo-revelado">
          {estado.resposta}
          <span className="ponto-final" aria-hidden="true">
            .
          </span>
        </p>
        <div className="acoes-fim">
          <button type="button" className="botao botao-principal" onClick={() => void copiar()}>
            Copiar resultado
          </button>
          {estado.arquivo ? (
            <>
              <button type="button" className="botao botao-secundario" onClick={p.anteriores}>
                Outro dia
              </button>
              <button type="button" className="botao botao-secundario proximo" data-som="trocar" onClick={() => p.irPara(estado.jogo)}>
                Voltar para hoje <span aria-hidden="true">→</span>
              </button>
            </>
          ) : (
            proximo && (
              <button type="button" className="botao botao-secundario proximo" data-som="trocar" onClick={() => p.irPara(proximo)}>
                Jogar {NOME_COMPLETO[proximo]} <span aria-hidden="true">→</span>
              </button>
            )
          )}
        </div>
        <p className="nota nota-copia" aria-live="polite">
          {copiado === "ok" ? "Copiado. O resultado mostra só as cores." : copiado === "manual" ? "Não deu para copiar. Selecione o texto abaixo." : ""}
        </p>
        {copiado === "manual" && <pre className="resultado-texto">{texto}</pre>}
        <p className="so-leitor">{textoCompartilharAcessivel(dados)}</p>
        {faltaMs > 0 && !estado.deOntem && !estado.arquivo && (
          <p className="contagem">
            Próximo termo em <time>{contagem(faltaMs)}</time>
          </p>
        )}
      </div>

      {estado.explicacao && <Explicacao explicacao={estado.explicacao} resposta={estado.resposta ?? ""} />}

      <div className="dicas-do-dia">
        <button type="button" className="botao-texto" aria-expanded={verDicas} onClick={() => setVerDicas((v) => !v)}>
          {verDicas ? "Esconder as 6 dicas" : "Ver as 6 dicas"}
        </button>
        {verDicas && (
          <ol className="lista-numerada">
            {estado.dicas.map((d, i) => (
              <li key={i}>
                <span className="n">{String(i + 1).padStart(2, "0")}</span>
                <span>{d}</span>
              </li>
            ))}
          </ol>
        )}
      </div>
    </section>
  );
}

/** Explicação do termo (E14): resumo, texto com chamadas numeradas, na prática, referências. */
function Explicacao({ explicacao, resposta }: { explicacao: ExplicacaoExibida; resposta: string }) {
  const [destaque, setDestaque] = useState<number | null>(null);
  const refs = useRef<Record<number, HTMLLIElement | null>>({});
  const irParaRef = (n: number) => {
    setDestaque(n);
    refs.current[n]?.scrollIntoView({ behavior: "smooth", block: "center" });
    refs.current[n]?.focus({ preventScroll: true });
  };
  const titulo = resposta.charAt(0) + resposta.slice(1).toLocaleLowerCase("pt-BR");
  return (
    <article className="explicacao" aria-label={`Explicação de ${titulo}`}>
      <p className="resumo">{explicacao.resumo}</p>
      {explicacao.paragrafos.map((par, i) => (
        <p key={i}>{comChamadas(par.texto, irParaRef)}</p>
      ))}
      <div className="na-pratica">
        <h3>Na prática</h3>
        <p>{explicacao.naPratica}</p>
      </div>
      <h3 className="titulo-referencias">Referências</h3>
      <ol className="referencias" aria-label="Referências">
        {explicacao.referencias.map((r) => (
          <li
            key={r.id}
            ref={(el) => {
              refs.current[r.numero] = el;
            }}
            tabIndex={-1}
            className={destaque === r.numero ? "destaque" : undefined}
          >
            <span className="n">{String(r.numero).padStart(2, "0")}</span>
            <span>
              {r.citacao}{" "}
              <a href={r.url} target="_blank" rel="noopener noreferrer">
                {r.doi ? `doi:${r.doi}` : r.pmid ? `PMID ${r.pmid}` : "Abrir fonte"}
              </a>
            </span>
          </li>
        ))}
      </ol>
      <p className="assinatura">Equipe Interprete.</p>
    </article>
  );
}

/** Troca " [n]" por número sobrescrito que leva à referência (sem mexer no endereço da página).
 *  A palavra antes e a pontuação depois ficam presas ao número, para ele nunca cair sozinho na linha. */
function comChamadas(texto: string, ir: (n: number) => void) {
  const partes = texto.split(/\s*\[(\d+)\]/);
  const textos = partes.filter((_, i) => i % 2 === 0);
  const nums = partes.filter((_, i) => i % 2 === 1);
  const saida: ReactNode[] = [];
  let resto = textos[0];
  nums.forEach((n, k) => {
    const antes = resto.match(/^([\s\S]*?)(\S*)$/) ?? ["", resto, ""];
    const depois = textos[k + 1].match(/^([.,;:)]*)([\s\S]*)$/) ?? ["", "", textos[k + 1]];
    saida.push(<Fragment key={`t${k}`}>{antes[1]}</Fragment>);
    saida.push(
      <span key={`c${k}`} className="chamada">
        {antes[2]}
        <sup>
          <button type="button" onClick={() => ir(Number(n))} aria-label={`referência ${n}`}>
            {n}
          </button>
        </sup>
        {depois[1]}
      </span>,
    );
    resto = depois[2];
  });
  saida.push(<Fragment key="fim">{resto}</Fragment>);
  return saida;
}

function tamanhosDasPalavras(segmentos: EstadoJogo["segmentos"]): number[] {
  return segmentos.flatMap((s) => (s.tipo === "letras" ? [s.tamanho] : []));
}
