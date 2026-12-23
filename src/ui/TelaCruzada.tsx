// Cruzada: uma palavra cruzada grande por dia, só de prática baseada em evidências. O quadro em
// cima, a pista da palavra escolhida com o Crivo e o teclado embaixo. Palavra certa acende, trava
// e enche a barra. Quem confere é o servidor; a página nunca tem as respostas.
import { type ReactNode, useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import {
  type CadernoCruzada,
  type Cursor,
  type DiaDaSemana,
  type PartidaCruzada,
  amanha,
  type PassoGuia,
  TEXTO_GUIA,
  andar,
  apagarLetra,
  aplicarResposta,
  casaCerta,
  casaPresa,
  casasDoQuadro,
  comecou,
  escreverLetra,
  irParaPalavra,
  maisFacil,
  marcaAnterior,
  marcaDoQuadro,
  melhorProxima,
  outraPalavra,
  palavraEmTexto,
  palavrasPorConferir,
  parteDaPalavra,
  partidaNova,
  proximaMarca,
  revelarLetra,
  tempoCurto,
  textoAjudas,
  textoResultado,
  tocarCasa,
} from "../app/cruzada";
import { REGRAS_PADRAO } from "../motor/config";
import { type ApiCruzada, CASAS, type CruzadaPublica, LADO, type NotaCruzada, letrasEmTexto } from "../motor/cruzada";
import { dataSP, somarDias } from "../motor/dia";
import { diaCurto, useColunas, vaoDoPrimeiro } from "./Anteriores";
import { Folha, type QualFolha, useSairDaFolha } from "./Folhas";
import { Brasao, Crivo, IconeAcerto, IconeApagar, IconeAvancar, IconeCalendario, IconeNumeros, IconeVoltar, Wordmark } from "./icones";
import * as som from "./som";
import { EDICAO, NOME_CRUZADA, SEM_CONEXAO, rotuloDaData } from "./textos";

const FILEIRAS = ["QWERTYUIOP", "ASDFGHJKL", "ZXCVBNM"];
const AVISO = 2600;
const nomeDirecao = { h: "horizontal", v: "vertical" } as const;
const vazio = Array.from({ length: CASAS }, (_, i) => i);

export function TelaCruzada(p: {
  api: ApiCruzada;
  caderno: CadernoCruzada;
  agora: () => Date;
  /** Dia do acervo (AAAA-MM-DD), ou null para hoje. */
  dia: string | null;
  escolherDia: (data: string | null) => void;
  folha: QualFolha;
  abrirFolha: (f: Exclude<QualFolha, null>) => void;
  fechar: () => void;
  aoInicio: () => void;
  /** A tela inicial ou a abertura está por cima: nada de relógio nem de janela. */
  coberta: boolean;
}) {
  const { api, caderno } = p;
  const [q, setQ] = useState<CruzadaPublica | null>(null);
  const [falhou, setFalhou] = useState(false);
  const [tentativa, setTentativa] = useState(0);
  const [m, setM] = useState<PartidaCruzada | null>(null);
  const [c, setC] = useState<Cursor>({ palavra: 0, casa: 0 });
  const [aviso, setAviso] = useState("");
  const [notas, setNotas] = useState<NotaCruzada[] | null>(null);
  const [explicadas, setExplicadas] = useState<Record<number, NotaCruzada>>({});
  const [nova, setNova] = useState(-1);
  const [treme, setTreme] = useState(0);
  const [festa, setFesta] = useState(false);
  const [recusadas, setRecusadas] = useState<ReadonlySet<string>>(new Set());
  const [guia, setGuia] = useState<PassoGuia | null>(null);
  const quadro = useRef<HTMLDivElement>(null);
  const area = useRef<HTMLDivElement>(null);
  const conta = useRef<HTMLSpanElement>(null);
  const crivo = useRef<HTMLSpanElement>(null);

  // Estado mais novo para o que chega depois (rede, relógio, teclado).
  const vivo = useRef({ q, m, c, notas });
  vivo.current = { q, m, c, notas };
  const perguntadas = useRef(new Set<string>());
  const ocupado = useRef(false);
  /** Palavras que a pessoa deixou para depois desde a última certa: a Próxima mostra outras antes. */
  const adiadas = useRef(new Set<number>());
  const relogioAviso = useRef(0);
  const relogioFim = useRef(0);
  /** Palavras completas que o servidor não confirmou, com as letras que tinham. */
  const negadas = useRef(new Set<string>());

  const avisar = useCallback((t: string) => {
    setAviso(t);
    window.clearTimeout(relogioAviso.current);
    relogioAviso.current = window.setTimeout(() => setAviso(""), AVISO);
  }, []);

  const gravar = useCallback(
    (nova: PartidaCruzada, noAparelho = true) => {
      const { q } = vivo.current;
      if (!q) return;
      vivo.current.m = nova;
      setM(nova);
      if (noAparelho) caderno.guardar(q.data, nova);
    },
    [caderno],
  );

  const mover = useCallback((n: Cursor) => {
    vivo.current.c = n;
    setC(n);
  }, []);

  // ---------- Abrir o quadro ----------

  useEffect(() => {
    let ativo = true;
    setFalhou(false);
    (p.dia ? api.cruzadaDia(p.dia) : api.cruzadaHoje()).then(
      (novo) => {
        if (!ativo) return;
        const partida = caderno.ler(novo);
        esquecer();
        adiadas.current.clear();
        vivo.current = { ...vivo.current, q: novo, m: partida, notas: null };
        setQ(novo);
        setM(partida);
        setNotas(null);
        setExplicadas({});
        setFesta(false);
        mover(irParaPalavra(novo, partida, maisFacil(novo, partida)));
        setGuia(caderno.viuComoJogar || partida.fim ? null : partida.certas.length ? "andar" : "escrever");
        void verificar(true, partida.certas.length > 0);
      },
      () => {
        if (ativo) setFalhou(true);
      },
    );
    return () => {
      ativo = false;
      window.clearTimeout(relogioFim.current);
      window.clearTimeout(relogioAviso.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [p.dia, tentativa]);

  // Virou o dia com a página aberta: quem ainda não começou recebe o quadro novo.
  useEffect(() => {
    const f = () => {
      const { q, m } = vivo.current;
      if (document.hidden || p.dia || !q || !m || dataSP(p.agora()) === q.data) return;
      if (!comecou(q, m) || m.fim) setTentativa((t) => t + 1);
    };
    document.addEventListener("visibilitychange", f);
    return () => document.removeEventListener("visibilitychange", f);
  }, [p.dia, p.agora]);

  // Primeira visita: o guia ensina durante a partida, no lugar das ajudas. Não há janela para ler antes.
  const encerrarGuia = () => {
    if (!caderno.viuComoJogar) caderno.marcarComoJogar();
    setGuia(null);
  };

  const esquecer = () => {
    perguntadas.current.clear();
    negadas.current.clear();
    setRecusadas(new Set());
  };

  // ---------- Conferir com o servidor ----------

  const acender = (novas: number[]) => {
    const { q } = vivo.current;
    novas.forEach((k, ordem) =>
      q?.palavras[k].casas.forEach((i, x) => {
        const casa = quadro.current?.querySelector(`[data-casa="${i}"]`);
        // Casa que já era certa (cruzamento) só pula. As outras esperam a vez e viram peça verde.
        const cor = casa?.classList.contains("certa")
          ? [{}]
          : [
              { backgroundColor: "var(--cruzada-linha)", color: "var(--text-primary)" },
              { backgroundColor: "var(--cruzada-certa)", color: "var(--jogo-certa-letra)", offset: 0.15 },
            ];
        casa?.animate?.(
          [...cor, { transform: "translateY(-30%) scale(1.08)", offset: 0.4 }, { transform: "translateY(4%) scale(1, 0.95)", offset: 0.75 }, {}],
          { duration: 440, delay: ordem * 160 + x * 50, easing: "ease-out", fill: "backwards" },
        );
      }),
    );
    conta.current?.animate?.([{ transform: "none" }, { transform: "scale(1.25)" }, { transform: "none" }], { duration: 380, easing: "ease-out" });
    pulinho();
  };

  const pulinho = () =>
    crivo.current?.animate?.(
      [{ transform: "none" }, { transform: "translateY(-7px) scale(0.96, 1.05)", offset: 0.4 }, { transform: "scale(1.05, 0.95)", offset: 0.8 }, { transform: "none" }],
      { duration: 360, easing: "ease-out" },
    );

  /** Palavra completa com letra errada: só ela balança, e o aviso diz o que houve. */
  const estranhar = (k: number) => {
    som.czQuase();
    encerrarGuia(); // as ajudas voltam bem na hora em que servem
    avisar("Completa, mas tem letra errada.");
    vivo.current.q?.palavras[k].casas.forEach((i) =>
      quadro.current
        ?.querySelector(`[data-casa="${i}"]`)
        ?.animate?.([{}, { transform: "translateX(-4px)" }, { transform: "translateX(4px)" }, { transform: "translateX(-3px)" }, {}], { duration: 340 }),
    );
  };

  const recusar = (t: string, tocar = som.recusa) => {
    tocar();
    setTreme((n) => n + 1);
    avisar(t);
  };

  /**
   * Pergunta ao servidor só quando alguma palavra ficou cheia e ele ainda não a viu, ou ao reabrir
   * uma partida, para trazer de volta as explicações das palavras já certas.
   */
  const verificar = async (calado = false, reabriu = false) => {
    const { q, m, c, notas } = vivo.current;
    if (!q || !m) return;
    const porVer = palavrasPorConferir(q, m).filter((t) => !perguntadas.current.has(t));
    if (!porVer.length && !reabriu && !(m.fim && !notas)) {
      // Refez a mesma palavra errada: o servidor já respondeu essa.
      if (!calado && negadas.current.has(palavraEmTexto(q, m, c.palavra))) estranhar(c.palavra);
      return;
    }
    porVer.forEach((t) => perguntadas.current.add(t));
    const enviadas = m.letras;
    try {
      const r = await api.cruzadaVer(q.data, letrasEmTexto(enviadas));
      if (vivo.current.q !== q || !vivo.current.m) return;
      const { partida: junta, novas } = aplicarResposta(q, vivo.current.m, enviadas, r);
      const entraram = caderno.anotar(r.notas ?? Object.values(r.explicadas));
      const partida = { ...junta, ganho: (junta.ganho ?? 0) + entraram };
      const total = q.palavras.length;
      const negou = porVer.filter((t) => !r.certas.includes(Number(t.split(":")[0])));
      if (negou.length) {
        negou.forEach((t) => negadas.current.add(t));
        setRecusadas(new Set(negadas.current));
      }
      setExplicadas((antes) => ({ ...antes, ...r.explicadas }));
      if (r.notas && partida.certas.length === total) {
        vivo.current.notas = r.notas;
        setNotas(r.notas);
        if (!partida.fim) {
          gravar({ ...partida, fim: true, noDia: partida.noDia || dataSP(p.agora()) === q.data });
          setAviso("");
          setFesta(true);
          som.czCompleto(total);
          relogioFim.current = window.setTimeout(() => p.abrirFolha("cruzada-fim"), 1500);
        }
        return;
      }
      if (novas.length) {
        const embalo = (partida.embalo ?? 0) + novas.length;
        gravar({ ...partida, embalo });
        som.czCertas(partida.certas.length - novas.length, partida.certas.length, total, novas.map((k) => q.palavras[k].casas.length));
        acender(novas);
        if (guia === "escrever") setGuia("cruzar");
        else if (guia === "cruzar") setGuia("andar");
        else if (guia) encerrarGuia();
        adiadas.current.clear();
        if (passouDaMetade(novas.length, partida.certas.length, total)) window.setTimeout(som.czMarco, 700);
        avisar(textoCerta(novas.length, partida.certas.length, total, embalo));
        return;
      }
      if (porVer.length && partida.embalo) gravar({ ...partida, embalo: 0 });
      if (r.faltam && Object.keys(vivo.current.m.letras).length === casasDoQuadro(q).length) {
        recusar(r.faltam === 1 ? "Falta corrigir 1 letra." : `Faltam corrigir ${r.faltam} letras.`, som.czQuase);
      } else if (!calado && negou.includes(palavraEmTexto(q, vivo.current.m, vivo.current.c.palavra))) estranhar(vivo.current.c.palavra);
    } catch {
      porVer.forEach((t) => perguntadas.current.delete(t)); // tenta de novo na próxima letra
      if (vivo.current.q === q) avisar(SEM_CONEXAO);
    }
  };

  useEffect(() => {
    const f = () => void verificar();
    window.addEventListener("online", f);
    return () => window.removeEventListener("online", f);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // ---------- Ações ----------

  const abrirFim = () => {
    if (vivo.current.notas) p.abrirFolha("cruzada-fim");
    else void verificar();
  };

  const irPara = (n: Cursor) => {
    if (n.palavra !== vivo.current.c.palavra) pulinho();
    setAviso("");
    mover(n);
  };

  const tocar = (i: number) => {
    const { q, m, c } = vivo.current;
    if (!q || !m) return;
    if (guia === "escrever" || guia === "cruzar") setGuia("andar");
    const n = tocarCasa(q, m, c, i);
    if (n.casa === c.casa && n.palavra !== c.palavra) som.czVirar(q.palavras[n.palavra].d);
    else som.toque();
    irPara(n);
  };

  const escrever = (l: string) => {
    const { q, m, c } = vivo.current;
    if (!q || !m || m.fim) return;
    // A palavra já acendeu e a explicação dela está na tela: escrever leva à próxima. Só não conta
    // a letra pronta do fim, que ainda pode ser digitada.
    if (m.certas.includes(c.palavra) && m.letras[c.saltadas?.[0] ?? -1] !== l) return proxima();
    const r = escreverLetra(q, m, c, l);
    if (!r) return som.czSemEfeito();
    const { casas } = q.palavras[c.palavra];
    som.czLetra(casas.indexOf(r.casa), !m.letras[r.casa] && casas.every((i) => r.partida.letras[i]));
    if (r.partida !== m) gravar(r.partida);
    setNova(r.casa);
    setAviso("");
    mover(r.cursor);
    if (r.partida !== m) void verificar();
  };

  const apagar = () => {
    const { q, m, c } = vivo.current;
    if (!q || !m || m.fim) return;
    const r = apagarLetra(q, m, c);
    if (!r) return som.czSemEfeito();
    if (m.letras[r.cursor.casa]) som.apagar();
    else som.czAndar();
    gravar(r.partida);
    setAviso("");
    mover(r.cursor);
  };

  const pular = (passo: 1 | -1, soAbertas: boolean) => {
    const { q, m, c } = vivo.current;
    if (!q || !m) return;
    som.toque();
    if (guia === "escrever" || guia === "cruzar") setGuia("andar");
    irPara(outraPalavra(q, m, c, passo, soAbertas && !m.fim));
  };

  const proxima = () => {
    if (vivo.current.m?.fim) {
      som.toque();
      abrirFim();
      return;
    }
    const { q, m, c } = vivo.current;
    if (!q || !m) return;
    adiadas.current.add(c.palavra);
    if (q.palavras.every((_, k) => m.certas.includes(k) || adiadas.current.has(k))) adiadas.current = new Set([c.palavra]);
    const k = melhorProxima(q, m, c.palavra, adiadas.current);
    if (k === null) return pular(1, true);
    som.toque();
    if (guia === "escrever" || guia === "cruzar") setGuia("andar");
    irPara(irParaPalavra(q, m, k));
  };

  /** Conferir e Revelar letra: contam como ajuda só depois que o servidor responde. */
  const pedirAjuda = async (qual: "conferir" | "revelar") => {
    const { q, m, c } = vivo.current;
    if (!q || !m || m.fim || ocupado.current) return;
    if (qual === "conferir" && !comecou(q, m)) return avisar("Escreva alguma letra antes.");
    // Numa casa que já está certa, revela a próxima da palavra que ainda pode mudar.
    const casas = q.palavras[c.palavra].casas;
    const livre = (i: number) => !casaPresa(q, m, i);
    const alvo = livre(c.casa) ? c.casa : (casas.find((i) => livre(i) && !m.letras[i]) ?? casas.find(livre));
    if (qual === "revelar" && alvo === undefined) return avisar("Esta palavra já está certa. Escolha outra.");
    ocupado.current = true;
    const enviadas = m.letras;
    try {
      const r = await api.cruzadaVer(q.data, letrasEmTexto(enviadas), qual === "conferir" ? { conferir: true } : { revelar: alvo });
      if (vivo.current.q !== q || !vivo.current.m) return;
      if (qual === "conferir") {
        const { partida } = aplicarResposta(q, vivo.current.m, enviadas, { ...r, certas: [] });
        gravar({ ...partida, conferidas: partida.conferidas + 1, embalo: 0 });
        const n = partida.erradas.length;
        if (n) recusar(n === 1 ? "1 letra errada." : `${n} letras erradas.`);
        else {
          som.czTudoCerto();
          avisar("Até aqui, tudo certo.");
        }
      } else if (r.letra && alvo !== undefined) {
        const nova = { ...revelarLetra(vivo.current.m, alvo, r.letra), embalo: 0 };
        som.czRevelada();
        gravar(nova);
        setNova(alvo);
        const prox = casas.find((i) => !nova.letras[i]);
        if (prox !== undefined && vivo.current.c.casa === c.casa) mover({ palavra: c.palavra, casa: prox });
        void verificar();
      }
    } catch {
      avisar(SEM_CONEXAO);
    } finally {
      ocupado.current = false;
    }
  };

  const recomecar = () => {
    const { q } = vivo.current;
    if (!q) return;
    window.clearTimeout(relogioFim.current);
    esquecer();
    // Quem já terminou no dia não perde a sequência por jogar de novo.
    const nova = { ...partidaNova(q), noDia: vivo.current.m?.noDia ?? false };
    gravar(nova);
    vivo.current.notas = null;
    setNotas(null);
    setExplicadas({});
    setFesta(false);
    adiadas.current.clear();
    mover(irParaPalavra(q, nova, maisFacil(q, nova)));
  };

  // ---------- Teclado físico, relógio e medida ----------

  const acoes = useRef({ escrever, apagar, pular, proxima, tocar, irPara });
  acoes.current = { escrever, apagar, pular, proxima, tocar, irPara };
  useEffect(() => {
    if (p.folha || p.coberta) return;
    const f = (ev: KeyboardEvent) => {
      const { q, c } = vivo.current;
      if (!q || ev.ctrlKey || ev.metaKey || ev.altKey) return;
      const a = acoes.current;
      const foco = document.activeElement;
      const noJogo = !foco || foco === document.body || Boolean(foco.closest(".cz-quadro, .teclado"));
      const seta = ({ ArrowLeft: [0, -1], ArrowRight: [0, 1], ArrowUp: [-1, 0], ArrowDown: [1, 0] } as Record<string, [number, number]>)[ev.key];
      if (seta) {
        const n = andar(q, c, ...seta);
        if (n.casa !== c.casa) som.czAndar();
        else if (n.palavra !== c.palavra) som.czVirar(q.palavras[n.palavra].d);
        a.irPara(n);
      }
      else if (ev.key === "Backspace" || ev.key === "Delete") a.apagar();
      else if (ev.key === "Enter" && noJogo) ev.shiftKey ? a.pular(-1, true) : a.proxima();
      else if (ev.key === " " && noJogo) a.tocar(c.casa);
      else if (ev.key.length === 1) {
        const l = ev.key.normalize("NFD")[0].toUpperCase();
        if (!/[A-Z]/.test(l)) return;
        // Quem escreve já voltou ao quadro: o Enter seguinte é Próxima, e não o botão que ficou com o foco.
        if (!noJogo) (foco as HTMLElement).blur();
        a.escrever(l);
      } else return;
      ev.preventDefault();
    };
    window.addEventListener("keydown", f);
    return () => window.removeEventListener("keydown", f);
  }, [p.folha, p.coberta]);

  // O tempo só corre com o jogo à vista e depois da primeira letra.
  useEffect(() => {
    if (p.folha || p.coberta) return;
    const t = window.setInterval(() => {
      const { q, m } = vivo.current;
      if (document.hidden || !q || !m || m.fim || !comecou(q, m)) return;
      gravar({ ...m, segundos: m.segundos + 1 }, m.segundos % 5 === 4);
    }, 1000);
    const guardar = () => {
      const { q, m } = vivo.current;
      if (q && m && comecou(q, m)) caderno.guardar(q.data, m);
    };
    window.addEventListener("pagehide", guardar);
    return () => {
      window.clearInterval(t);
      window.removeEventListener("pagehide", guardar);
      guardar();
    };
  }, [p.folha, p.coberta, gravar, caderno]);

  // A casa é a maior que cabe na área que sobra.
  useLayoutEffect(() => {
    const el = area.current;
    if (!el) return;
    const medir = () => {
      const r = el.getBoundingClientRect();
      const lado = Math.floor((Math.min(r.width, r.height, 540) - LADO - 3) / LADO);
      el.style.setProperty("--cz", `${Math.max(16, lado)}px`);
    };
    medir();
    if (typeof ResizeObserver !== "function") return;
    const ro = new ResizeObserver(medir);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // ---------- Desenho ----------

  const atual = q?.palavras[c.palavra];
  // Palavra certa: a explicação entra no lugar da pista, na hora em que a pessoa acabou de acertar.
  const nota = m?.certas.includes(c.palavra) ? (explicadas[c.palavra] ?? null) : null;
  const total = q?.palavras.length ?? 0;
  const certas = m?.certas.length ?? 0;
  const numeros = new Map(q?.palavras.map((x) => [x.casas[0], x.n]));
  const pronta = Boolean(m && atual && (m.fim || (atual.casas.every((i) => m.letras[i]) && !recusadas.has(palavraEmTexto(q!, m, c.palavra)))));
  // Casas que ainda podem mudar nas palavras completas com letra errada.
  const emDuvida = new Set(q && m ? q.palavras.flatMap((x, k) => (recusadas.has(palavraEmTexto(q, m, k)) ? x.casas.filter((i) => !casaPresa(q, m, i)) : [])) : []);
  const textoGuia = guia && q && m && !m.fim ? TEXTO_GUIA[guia === "escrever" && comecou(q, m) ? "continuar" : guia] : "";
  const textoPista = nota ? nota.nota : (atual?.pista ?? "");
  const cabecaPista = aviso || (nota ? nota.grafia : atual ? `${atual.n} ${nomeDirecao[atual.d]}, ${atual.casas.length} letras` : "");

  return (
    <div className="tela-cruzada">
      <header className="cabecalho">
        <span className="marca">
          <button type="button" className="marca-inicio" aria-label="Voltar para os jogos" onClick={p.aoInicio}>
            <Brasao tamanho={26} />
            <Wordmark />
          </button>
        </span>
        <h1 className={`cz-titulo${p.dia ? " acervo" : ""}`}>
          <span className="titulo-jogo">{NOME_CRUZADA}</span>
          <span className="cz-edicao">{p.dia ? rotuloDaData(p.dia) : EDICAO.pbe}</span>
        </h1>
        <div className="controles">
          <button type="button" className="icone" aria-label="Seu progresso" onClick={() => p.abrirFolha("cruzada-progresso")}>
            <IconeNumeros />
          </button>
          <button type="button" className="icone" aria-label="Dias anteriores" onClick={() => p.abrirFolha("cruzada-dias")}>
            <IconeCalendario />
          </button>
        </div>
      </header>

      <div className="cz-avanco">
        <span className="cz-barra" role="progressbar" aria-label="Palavras certas" aria-valuemin={0} aria-valuemax={total} aria-valuenow={certas}>
          {q?.palavras.map((_, k) => (
            <i key={k} className={k < certas ? "cheia" : undefined}>
              {k === certas && m && !m.fim && <b style={{ transform: `scaleX(${parteDaPalavra(q, m, c.palavra)})` }} />}
            </i>
          ))}
        </span>
        <span className="cz-conta" ref={conta}>
          {q ? `${certas} de ${total}` : ""}
        </span>
      </div>

      <div className="cz-area" ref={area}>
        {falhou && !q ? (
          <div className="cz-falha">
            <p>Não deu para carregar o quadro. Confira a conexão.</p>
            <button type="button" className="botao botao-principal" onClick={() => setTentativa((t) => t + 1)}>
              Tentar de novo
            </button>
          </div>
        ) : (
          <div
            key={treme}
            ref={quadro}
            className={`cz-quadro${treme ? " treme" : q ? " chega" : ""}${festa ? " festa" : ""}${q ? "" : " carregando"}`}
            role="group"
            aria-label="Quadro da palavra cruzada"
            data-som="proprio"
          >
            {vazio.map((i) => {
              if (!q || !m || !q.palavras.some((x) => x.casas.includes(i))) return <span key={i} />;
              const l = m.letras[i] ?? "";
              const certa = casaCerta(q, m, i);
              const errada = m.erradas.includes(i);
              const pronto = i in q.dadas;
              const classes = [
                "cz-casa",
                atual?.casas.includes(i) && "linha",
                i === c.casa && !m.fim && "aqui",
                emDuvida.has(i) && "duvida",
                errada && "errada",
                certa && "certa",
                pronto && "dada",
                m.reveladas.includes(i) && "revelada",
                i === nova && "nova",
              ];
              return (
                <button
                  key={i}
                  type="button"
                  data-casa={i}
                  className={classes.filter(Boolean).join(" ")}
                  style={{ "--ordem": Math.floor(i / LADO) + (i % LADO), "--lugar": Math.max(0, atual?.casas.indexOf(i) ?? 0) } as React.CSSProperties}
                  tabIndex={i === c.casa ? 0 : -1}
                  aria-label={`Linha ${Math.floor(i / LADO) + 1}, coluna ${(i % LADO) + 1}, ${l || "vazia"}${errada ? ", errada" : emDuvida.has(i) ? ", palavra com letra errada" : certa ? ", certa" : pronto ? ", já preenchida" : ""}`}
                  onClick={() => tocar(i)}
                >
                  <small>{numeros.get(i) ?? ""}</small>
                  <span>{l}</span>
                </button>
              );
            })}
          </div>
        )}
      </div>

      <div className="cz-lado">
        <div className={nota ? "cz-pista explica" : "cz-pista"} data-som="proprio">
          <button type="button" className="cz-seta" aria-label="Pista anterior" onClick={() => pular(-1, false)}>
            <IconeVoltar />
          </button>
          <button
            type="button"
            className="cz-abre"
            aria-label={`${cabecaPista}. ${textoPista} Ver todas as pistas.`}
            onClick={() => p.abrirFolha("cruzada-pistas")}
          >
            <span className="cz-crivo" ref={crivo}>
              <Crivo altura={38} />
            </span>
            <TextoQueCabe chave={`${cabecaPista}|${textoPista}`}>
              <b className={aviso ? "aviso" : undefined}>{cabecaPista}</b>
              {textoPista}
            </TextoQueCabe>
          </button>
          <button type="button" className="cz-seta" aria-label="Próxima pista" onClick={() => pular(1, false)}>
            <IconeAvancar />
          </button>
          <span className="so-leitor" aria-live="polite">
            {aviso && nota ? `${aviso} ${nota.grafia}. ${nota.nota}` : aviso}
          </span>
        </div>

        <div className={`cz-ajudas${textoGuia ? " com-guia" : ""}`}>
          {textoGuia && (
            <div className="cz-guia" role="status">
              <p>{textoGuia}</p>
              <button type="button" onClick={encerrarGuia}>
                Entendi
              </button>
            </div>
          )}
          {!m?.fim && (
            <>
              <button type="button" onClick={() => void pedirAjuda("conferir")}>
                Conferir
              </button>
              <button type="button" onClick={() => void pedirAjuda("revelar")}>
                Revelar letra
              </button>
            </>
          )}
          <button type="button" onClick={() => p.abrirFolha("cruzada-pistas")}>
            Pistas
          </button>
          <button type="button" onClick={() => p.abrirFolha("cruzada-ajuda")}>
            Como jogar
          </button>
        </div>

        <div className="teclado" role="group" aria-label="Teclado" data-som="proprio">
          {FILEIRAS.map((f, n) => (
            <div className="fileira" key={f}>
              {[...f].map((l) => (
                <button key={l} type="button" className="tecla" onClick={() => escrever(l)}>
                  {l}
                </button>
              ))}
              {n === 1 && (
                <button type="button" className="tecla apagar" aria-label="Apagar" onClick={apagar}>
                  <IconeApagar />
                </button>
              )}
              {n === 2 && (
                <button type="button" className={`tecla enviar${pronta ? " pronto" : ""}`} onClick={proxima}>
                  {m?.fim ? "Resultado" : "Próxima"}
                </button>
              )}
            </div>
          ))}
        </div>
      </div>

      {p.folha === "cruzada-ajuda" && <ComoJogarCruzada fechar={p.fechar} />}
      {p.folha === "cruzada-pistas" && q && m && (
        <Folha titulo="Pistas" fechar={p.fechar} classe="folha-cruzada">
          <Pistas q={q} m={m} explicadas={explicadas} atual={c.palavra} escolher={(k) => irPara(irParaPalavra(q, vivo.current.m ?? m, k))} recomecar={recomecar} />
        </Folha>
      )}
      {p.folha === "cruzada-fim" && q && m && notas && (
        <Folha titulo="Quadro completo." fechar={p.fechar} classe="folha-cruzada" antesDoTitulo={<Brasao tamanho={44} />}>
          <Fim q={q} m={m} notas={notas} sequencia={m.noDia ? caderno.sequencia(q.data) : 0} hoje={dataSP(p.agora()) === q.data} jogarHoje={() => p.escolherDia(null)} caderno={caderno} ganho={festa ? (m.ganho ?? 0) : 0} dataDeHoje={dataSP(p.agora())} abrirDia={p.escolherDia} />
        </Folha>
      )}
      {p.folha === "cruzada-progresso" && (
        <Folha titulo="Seu progresso" fechar={p.fechar} classe="folha-cruzada">
          <Progresso caderno={caderno} hoje={dataSP(p.agora())} lancamento={q ? somarDias(q.data, 1 - q.numero) : null} abrirDia={p.escolherDia} />
        </Folha>
      )}
      {p.folha === "cruzada-dias" && (
        <Folha titulo="Dias anteriores" fechar={p.fechar} classe="folha-anteriores">
          <DiasDaCruzada api={api} caderno={caderno} aberto={p.dia} total={total} escolher={p.escolherDia} />
        </Folha>
      )}
    </div>
  );
}

/** Texto da pista: diminui de meio em meio pixel até caber inteiro no espaço, sem cortar. */
function TextoQueCabe({ chave, children }: { chave: string; children: ReactNode }) {
  const ref = useRef<HTMLSpanElement>(null);
  useLayoutEffect(() => {
    const el = ref.current;
    const caixa = el?.parentElement;
    if (!el || !caixa) return;
    const ajustar = () => {
      let f = 17;
      el.style.fontSize = `${f}px`;
      while (f > 12.5 && el.offsetHeight > caixa.clientHeight) el.style.fontSize = `${(f -= 0.5)}px`;
    };
    ajustar();
    void document.fonts?.ready.then(ajustar);
    if (typeof ResizeObserver !== "function") return;
    const ro = new ResizeObserver(ajustar);
    ro.observe(caixa);
    return () => ro.disconnect();
  }, [chave]);
  return (
    <span className="cz-texto" ref={ref} aria-hidden="true">
      {children}
    </span>
  );
}

function Pistas(p: { q: CruzadaPublica; m: PartidaCruzada; explicadas: Record<number, NotaCruzada>; atual: number; escolher: (k: number) => void; recomecar: () => void }) {
  const sair = useSairDaFolha();
  const [certeza, setCerteza] = useState(false);
  const lista = (d: "h" | "v") => (
    <ul className="cz-lista">
      {p.q.palavras.map((x, k) => {
        if (x.d !== d) return null;
        const certa = p.m.certas.includes(k);
        return (
          <li key={k}>
            <button
              type="button"
              className={`${certa ? "feita" : ""}${k === p.atual ? " atual" : ""}`}
              onClick={() => {
                p.escolher(k);
                sair();
              }}
            >
              <b>{x.n}</b>
              <span>
                {x.pista}
                {certa && p.explicadas[k] && (
                  <small>
                    <strong>{p.explicadas[k].grafia}.</strong> {p.explicadas[k].nota}
                  </small>
                )}
              </span>
              {certa && <IconeAcerto />}
            </button>
          </li>
        );
      })}
    </ul>
  );
  return (
    <div className="texto-folha">
      <h3 className="cz-subtitulo">Horizontais</h3>
      {lista("h")}
      <h3 className="cz-subtitulo">Verticais</h3>
      {lista("v")}
      {comecou(p.q, p.m) && (
        <button
          type="button"
          className="botao botao-fantasma largo"
          onClick={() => {
            if (!certeza) return setCerteza(true);
            p.recomecar();
            sair();
          }}
        >
          {certeza ? "Apagar tudo e recomeçar" : "Recomeçar este quadro"}
        </button>
      )}
    </div>
  );
}

const passouDaMetade = (novas: number, certas: number, total: number) => {
  const meio = Math.ceil(total / 2);
  return certas >= meio && certas - novas < meio && certas < total - 1;
};

/** O aviso da palavra certa: sempre diz quanto falta e, quando há, o que a pessoa conseguiu. */
export function textoCerta(novas: number, certas: number, total: number, embalo: number): string {
  const falta = total - certas;
  const resto = falta === 1 ? "Só falta 1 palavra." : `Faltam ${falta}.`;
  if (falta === 1) return `Certa. ${resto}`;
  if (passouDaMetade(novas, certas, total)) return `Metade do quadro pronta. ${resto}`;
  if (novas > 1) return `${novas} palavras certas de uma vez. ${resto}`;
  if ([3, 5, 10].includes(embalo)) return `${embalo} certas seguidas. ${resto}`;
  return `Certa. ${resto}`;
}

const INICIAIS = ["S", "T", "Q", "Q", "S", "S", "D"];
const ESTADO_DIA: Record<DiaDaSemana["estado"], string> = { fechado: "fechado", hoje: "hoje, em aberto", aberto: "em aberto", futuro: "ainda não saiu" };

/** A semana em sete casas, de segunda a domingo. Dia em aberto que já passou abre o quadro dele. */
function Semana(p: { convite?: boolean; caderno: CadernoCruzada; hoje: string; lancamento: string | null; abrirDia: (data: string | null) => void }) {
  const dias = p.caderno.semana(p.hoje).map((d) => ({ ...d, existe: d.estado !== "futuro" && (!p.lancamento || d.data >= p.lancamento) }));
  const fechados = dias.filter((d) => d.estado === "fechado").length;
  const atrasados = dias.some((d) => d.existe && d.estado === "aberto");
  return (
    <div className="cz-semana">
      <ul aria-label="Quadros desta semana">
        {dias.map((d, i) => {
          const rotulo = `${rotuloDaData(d.data)}: ${d.existe || d.estado === "futuro" ? ESTADO_DIA[d.estado] : "sem quadro"}`;
          const classe = `cz-dia ${d.existe ? d.estado : "futuro"}`;
          return (
            <li key={d.data}>
              {d.existe && d.estado !== "fechado" ? (
                <button type="button" className={classe} aria-label={rotulo} onClick={() => p.abrirDia(d.data === p.hoje ? null : d.data)}>
                  {INICIAIS[i]}
                </button>
              ) : (
                <span className={classe} role="img" aria-label={rotulo}>
                  {INICIAIS[i]}
                </span>
              )}
            </li>
          );
        })}
      </ul>
      <p>
        {fechados === 7
          ? "Semana completa, os sete quadros fechados."
          : fechados === 0
            ? "Cada quadro que você fecha pinta um dia da semana."
            : `Você fechou ${fechados} ${fechados === 1 ? "quadro" : "quadros"} nesta semana.`}
        {p.convite && atrasados && " Um dia que passou ainda pode ser fechado: toque nele."}
      </p>
    </div>
  );
}

/** O caderno de palavras: quantas já são e quanto falta para a próxima marca. A barra parte de onde estava. */
function Caderno({ total, ganho }: { total: number; ganho: number }) {
  const de = marcaAnterior(total);
  const ate = proximaMarca(total);
  const parte = (n: number) => Math.max(0, (n - de) / (ate - de));
  const passou = ganho > 0 && de > 0 && total - ganho < de;
  const falta = ate - total;
  return (
    <div className="cz-caderno">
      <p>
        {passou
          ? `Seu caderno passou de ${de} palavras. Já são ${total}.`
          : ganho > 0
            ? `${ganho === 1 ? "1 palavra nova" : `${ganho} palavras novas`} no seu caderno. Já são ${total}.`
            : `Seu caderno tem ${total} ${total === 1 ? "palavra" : "palavras"}.`}{" "}
        {falta === 1 ? "Falta 1" : `Faltam ${falta}`} para chegar a {ate}.
      </p>
      <span className="cz-caderno-barra" role="img" aria-label={`${total} de ${ate} palavras`}>
        <i style={{ transform: `scaleX(${parte(total)})`, "--de": parte(total - ganho) } as React.CSSProperties} />
      </span>
    </div>
  );
}

function Progresso(p: { caderno: CadernoCruzada; hoje: string; lancamento: string | null; abrirDia: (data: string | null) => void }) {
  const termos = p.caderno.termos();
  const fechadas = Object.values(p.caderno.fechadas());
  const semAjuda = fechadas.filter((f) => f.ajudas === 0).length;
  const seguidos = p.caderno.sequencia(p.hoje);
  return (
    <div className="texto-folha">
      <Semana convite caderno={p.caderno} hoje={p.hoje} lancamento={p.lancamento} abrirDia={p.abrirDia} />
      {fechadas.length === 0 && (
        <p>Feche o primeiro quadro e as palavras dele ficam guardadas aqui, com a explicação de cada uma.</p>
      )}
      {fechadas.length > 0 && (
        <p className="abertura-texto">
          {fechadas.length === 1 ? "Você já fechou 1 quadro" : `Você já fechou ${fechadas.length} quadros`}
          {semAjuda > 0 && (fechadas.length === 1 ? ", sem ajuda" : `, ${semAjuda} sem ajuda`)}. O mais rápido levou {tempoCurto(Math.min(...fechadas.map((f) => f.segundos)))}.
          {seguidos > 1 && ` São ${seguidos} dias seguidos.`}
        </p>
      )}
      {termos.length > 0 && (
        <>
          <Caderno total={termos.length} ganho={0} />
          <ListaDeNotas notas={termos} />
        </>
      )}
    </div>
  );
}

const ListaDeNotas = ({ notas }: { notas: NotaCruzada[] }) => (
  <dl className="cz-notas">
    {notas.map((n) => (
      <div key={n.grafia}>
        <dt>{n.grafia}</dt>
        <dd>{n.nota}</dd>
      </div>
    ))}
  </dl>
);

/** O desenho do quadro terminado, sem letras: verde o que a pessoa escreveu, amarelo o que revelou. */
function MiniQuadro({ q, m }: { q: CruzadaPublica; m: PartidaCruzada }) {
  return (
    <span className="cz-mini" aria-hidden="true">
      {casasDoQuadro(q).map((i) => {
        const [l, k] = [Math.floor(i / LADO), i % LADO];
        return (
          <i
            key={i}
            className={m.reveladas.includes(i) ? "ajuda" : undefined}
            style={{ gridArea: `${l + 1} / ${k + 1}`, "--ordem": l + k } as React.CSSProperties}
          />
        );
      })}
    </span>
  );
}

function Fim(p: {
  q: CruzadaPublica;
  m: PartidaCruzada;
  notas: NotaCruzada[];
  sequencia: number;
  hoje: boolean;
  jogarHoje: () => void;
  caderno: CadernoCruzada;
  /** Palavras que entraram no caderno agora; 0 quando a janela é só reaberta. */
  ganho: number;
  dataDeHoje: string;
  abrirDia: (data: string | null) => void;
}) {
  const marca = marcaDoQuadro(p.q.data, p.caderno.fechadas());
  // Recorde ou marca do caderno, só quando o quadro acabou de ser fechado.
  const total = p.caderno.termos().length;
  const marcou = p.ganho > 0 && (marca !== null || total - p.ganho < marcaAnterior(total));
  useEffect(() => {
    if (!marcou) return;
    const t = window.setTimeout(som.czMarco, 900);
    return () => window.clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const [copiado, setCopiado] = useState("");
  const copiar = async () => {
    try {
      await navigator.clipboard.writeText(textoResultado(p.q.numero, p.m, REGRAS_PADRAO.linkCompartilhar));
      som.copiado();
      setCopiado("Copiado");
    } catch {
      setCopiado("Não deu para copiar");
    }
    window.setTimeout(() => setCopiado(""), 3000);
  };
  return (
    <div className="texto-folha">
      <div className="cz-feito">
        <MiniQuadro q={p.q} m={p.m} />
        <p className="abertura-texto">
          Você fechou a Cruzada nº {p.q.numero} em {tempoCurto(p.m.segundos)}, {textoAjudas(p.m)}.
          {marca && ` ${marca}`}
          {p.sequencia > 1 && ` São ${p.sequencia} dias seguidos.`}
        </p>
      </div>
      <Caderno total={total} ganho={p.ganho} />
      <Semana caderno={p.caderno} hoje={p.dataDeHoje} lancamento={somarDias(p.q.data, 1 - p.q.numero)} abrirDia={p.abrirDia} />
      {p.hoje && <p>{amanha(p.q.data)}</p>}
      <button type="button" className="botao botao-principal largo" data-som="proprio" onClick={() => void copiar()}>
        {copiado || "Copiar resultado"}
      </button>
      {!p.hoje && (
        <button
          type="button"
          className="botao botao-fantasma largo"
          onClick={p.jogarHoje}
        >
          Jogar o de hoje
        </button>
      )}
      <ListaDeNotas notas={p.notas} />
    </div>
  );
}

function ComoJogarCruzada({ fechar }: { fechar: () => void }) {
  return (
    <Folha titulo="Como jogar" fechar={fechar} classe="folha-cruzada" antesDoTitulo={<Brasao tamanho={44} />}>
      <ComoJogarCorpo />
    </Folha>
  );
}

/** Uma regra com o desenho dela ao lado, nas mesmas cores do quadro. */
function Regra({ letras, classes, children }: { letras: string[]; classes: string[]; children: ReactNode }) {
  return (
    <li>
      <span className="cz-exemplo" aria-hidden="true">
        {letras.map((l, i) => (
          <span key={i} className={`cz-casa ${classes[i]}`}>
            {l}
          </span>
        ))}
      </span>
      <span>{children}</span>
    </li>
  );
}

function ComoJogarCorpo() {
  const sair = useSairDaFolha();
  return (
    <div className="texto-folha cz-como">
      <p className="abertura-texto">Um quadro novo por dia. Na segunda ele traz mais letras prontas, e no domingo, menos.</p>
      <ul className="cz-regras">
        <Regra letras={["", "A", "", ""]} classes={["linha aqui", "linha dada", "linha", "linha"]}>
          Leia a pista e escreva, sem acento nem cedilha.
        </Regra>
        <Regra letras={["G", "A", "T", "O"]} classes={["certa", "certa", "certa", "certa"]}>
          Palavra certa acende, trava e mostra uma explicação curta.
        </Regra>
        <Regra letras={["G", "A", "L", "O"]} classes={["duvida", "duvida", "duvida", "duvida"]}>
          Traço embaixo: completa, mas com letra errada.
        </Regra>
        <Regra letras={["G", "A", "L", "O"]} classes={["", "", "errada", ""]}>
          Conferir pinta as letras erradas. Revelar letra preenche uma casa. As duas contam como ajuda.
        </Regra>
      </ul>
      <p>Toque de novo na mesma casa para trocar a direção.</p>
      <button type="button" className="botao botao-principal largo" onClick={sair}>
        Jogar
      </button>
    </div>
  );
}

function DiasDaCruzada(p: { api: ApiCruzada; caderno: CadernoCruzada; aberto: string | null; total: number; escolher: (data: string | null) => void }) {
  const [dias, setDias] = useState<{ data: string; numero: number }[] | null>(null);
  const [falhou, setFalhou] = useState(false);
  useEffect(() => {
    let vivo = true;
    p.api.cruzadaDias().then(
      (d) => vivo && setDias(d),
      () => vivo && setFalhou(true),
    );
    return () => {
      vivo = false;
    };
  }, [p.api]);
  const grade = useRef<HTMLUListElement>(null);
  const vao = vaoDoPrimeiro(dias?.length ?? 0, useColunas(grade, dias));
  const estado = (data: string) => {
    const m = p.caderno.resumo(data);
    if (!m) return { classe: "novo", texto: "Jogar" };
    if (m.fim) return { classe: "ganhou", texto: tempoCurto(m.segundos) };
    return { classe: "jogando", texto: m.certas.length === 1 ? "1 certa" : `${m.certas.length} certas` };
  };
  return (
    <div className="texto-folha anteriores">
      {falhou && <p className="resumo-acervo">Não deu para carregar os dias anteriores. Confira a conexão e abra de novo.</p>}
      {dias && (
        <p className="resumo-acervo">
          {dias.length ? "Quadros daqui não mudam a sua sequência." : "Ainda não há dias anteriores. O primeiro aparece amanhã."}
        </p>
      )}
      {p.aberto && (
        <button type="button" className="botao botao-principal largo" onClick={() => p.escolher(null)}>
          Voltar para o de hoje
        </button>
      )}
      <ul className="grade-dias" ref={grade} aria-label="Dias anteriores da Cruzada">
        {dias?.map((d, i) => {
          const x = diaCurto(d.data);
          const e = estado(d.data);
          const largo = i === 0 && vao > 1;
          return (
            <li key={d.data} className={largo ? "dia-largo" : undefined} style={largo ? { gridColumn: `span ${vao}` } : undefined}>
              <button
                type="button"
                data-som="trocar"
                className={`cartao-dia dia-${e.classe}${p.aberto === d.data ? " atual" : ""}`}
                aria-label={`Nº ${d.numero}, ${x.dia} de ${x.mes} ${x.semana}: ${e.texto}`}
                onClick={() => p.escolher(d.data)}
              >
                <span className="dia-numero">nº {d.numero}</span>
                <span className="dia-data">
                  <strong>{x.dia}</strong> {x.mes}
                </span>
                <span className="dia-semana">{x.semana}</span>
                <span className="dia-pe">
                  <span className="dia-estado">{e.texto}</span>
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
