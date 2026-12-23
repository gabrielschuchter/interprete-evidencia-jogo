// Sons do jogo com a Web Audio API. Teclas, botões e recusas usam toques gravados de um teclado
// mecânico de verdade (sons-teclas.ts, CC0; registro em docs/registro-de-sons.md), embutidos na
// página: nada a baixar. O resto é sintetizado na hora: marimba de madeira para as cores e o
// fim da partida, papel para janelas e dicas. Baixo e curto, para combinar com a mesa de estudo do
// Interprete; nada de bipe de fliperama. Sem botão de mudo (pedido do Gabriel, 16/12/2026): o
// volume do aparelho resolve. Revisão de 18/12/2026: tecla realista e menos timbre genérico.
//
// O navegador só deixa tocar depois de um gesto da pessoa. O contexto nasce no primeiro toque
// ou tecla; antes disso, as funções não fazem nada. Sem Web Audio (testes), também não.

import { PIANO } from "./sons-piano";
import { TECLAS } from "./sons-teclas";

type Ctx = AudioContext;

let ctx: Ctx | null = null;
let mestre: GainNode | null = null;
let ruido: AudioBuffer | null = null;
/** Toques gravados, [descida, subida], decodificados quando o áudio liga. */
let toques: [AudioBuffer, AudioBuffer][] = [];
let ultimoToque = -1;
/** Notas de piano da Cruzada, decodificadas quando o áudio liga; `inicio` pula o silêncio que o MP3 põe na frente. */
let piano: { midi: number; buf: AudioBuffer; inicio: number }[] = [];

const VOLUME = 0.32;

function criar(): Ctx | null {
  if (ctx) return ctx;
  const C =
    typeof window !== "undefined"
      ? (window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext)
      : undefined;
  if (!C) return null;
  try {
    ctx = new C();
    mestre = ctx.createGain();
    mestre.gain.value = VOLUME;
    // Um compressor leve segura os acordes da vitória sem estourar.
    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -18;
    comp.ratio.value = 3;
    mestre.connect(comp).connect(ctx.destination);
    ruido = ctx.createBuffer(1, Math.floor(ctx.sampleRate * 0.6), ctx.sampleRate);
    const d = ruido.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    void carregarToques(ctx);
    void carregarPiano(ctx);
  } catch {
    ctx = null;
  }
  return ctx;
}

function pronto(): Ctx | null {
  const c = ctx;
  if (!c || !mestre) return null;
  if (c.state === "suspended") void c.resume();
  return c;
}

/** Liga o áudio no primeiro gesto. Chamado uma vez, na montagem da página. */
export function prepararSom() {
  if (typeof window === "undefined") return;
  const ligar = () => {
    const c = criar();
    if (c?.state === "suspended") void c.resume();
  };
  window.addEventListener("pointerdown", ligar, { capture: true, passive: true });
  window.addEventListener("keydown", ligar, { capture: true });
  // Qualquer botão, chave ou link soa. Quem tem som próprio (teclado do jogo, por exemplo)
  // marca data-som e fica de fora deste toque genérico.
  window.addEventListener(
    "click",
    (ev) => {
      const alvo = (ev.target as HTMLElement | null)?.closest?.("button, a, input, [role='switch'], summary");
      if (!alvo) return;
      const marcado = alvo.closest<HTMLElement>("[data-som]");
      if (marcado) {
        if (marcado.dataset.som === "trocar") trocar();
        return;
      }
      if (alvo instanceof HTMLInputElement && alvo.type === "checkbox") chave(alvo.checked);
      else toque();
    },
    { capture: true },
  );
}

function decodificar(c: Ctx, b64: string) {
  const bin = atob(b64);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return c.decodeAudioData(bytes.buffer);
}

async function carregarToques(c: Ctx) {
  try {
    toques = await Promise.all(TECLAS.map(async ([b, s]) => [await decodificar(c, b), await decodificar(c, s)] as [AudioBuffer, AudioBuffer]));
  } catch {
    toques = [];
  }
}

async function carregarPiano(c: Ctx) {
  try {
    piano = await Promise.all(
      PIANO.map(async ([midi, b64]) => {
        const buf = await decodificar(c, b64);
        const d = buf.getChannelData(0);
        let i = 0;
        while (i < d.length && Math.abs(d[i]) < 0.02) i++;
        return { midi, buf, inicio: i < d.length ? Math.max(0, i / buf.sampleRate - 0.002) : 0 };
      }),
    );
  } catch {
    piano = []; // fica só a marimba sintetizada
  }
}

// ---------- Peças ----------

/** Toca um trecho gravado, com altura, volume e um passa-baixa opcionais. */
function amostra(c: Ctx, buf: AudioBuffer, quando: number, o: { taxa?: number; vol?: number; corte?: number } = {}) {
  const src = c.createBufferSource();
  src.buffer = buf;
  src.playbackRate.value = o.taxa ?? 1;
  const g = c.createGain();
  g.gain.value = o.vol ?? 1;
  let saida: AudioNode = src;
  if (o.corte) {
    const f = c.createBiquadFilter();
    f.type = "lowpass";
    f.frequency.value = o.corte;
    f.Q.value = 0.5;
    saida = src.connect(f);
  }
  saida.connect(g).connect(mestre!);
  src.start(quando);
}

/** Um toque de tecla de verdade: descida e, um instante depois, a subida mais fraca. Nunca repete o anterior. */
function toqueDeTecla(c: Ctx, quando: number, o: { taxa?: number; vol?: number; corte?: number; subida?: boolean } = {}): boolean {
  if (toques.length === 0) return false;
  let i = Math.floor(Math.random() * toques.length);
  if (i === ultimoToque) i = (i + 1) % toques.length;
  ultimoToque = i;
  const varia = 1 + (Math.random() - 0.5) * 0.04;
  const taxa = (o.taxa ?? 1) * varia;
  const vol = (o.vol ?? 1) * (0.9 + Math.random() * 0.1);
  amostra(c, toques[i][0], quando, { taxa, vol, corte: o.corte });
  if (o.subida !== false) amostra(c, toques[i][1], quando + 0.075 + Math.random() * 0.035, { taxa, vol: vol * 0.35, corte: o.corte });
  return true;
}

/** Nota com envelope de ataque rápido e queda exponencial. */
function nota(
  c: Ctx,
  freq: number,
  quando: number,
  o: { dur?: number; vol?: number; tipo?: OscillatorType; ataque?: number; destino?: AudioNode; desafina?: number } = {},
) {
  const dur = o.dur ?? 0.25;
  const vol = o.vol ?? 0.5;
  const osc = c.createOscillator();
  const g = c.createGain();
  osc.type = o.tipo ?? "sine";
  osc.frequency.setValueAtTime(freq, quando);
  if (o.desafina) osc.detune.setValueAtTime(o.desafina, quando);
  g.gain.setValueAtTime(0.0001, quando);
  g.gain.exponentialRampToValueAtTime(vol, quando + (o.ataque ?? 0.004));
  g.gain.exponentialRampToValueAtTime(0.0001, quando + dur);
  osc.connect(g).connect(o.destino ?? mestre!);
  osc.start(quando);
  osc.stop(quando + dur + 0.02);
}

/** Ruído filtrado: papel, madeira, sopro. */
function sopro(
  c: Ctx,
  quando: number,
  o: { dur?: number; vol?: number; de?: number; ate?: number; q?: number; tipo?: BiquadFilterType } = {},
) {
  if (!ruido) return;
  const dur = o.dur ?? 0.08;
  const src = c.createBufferSource();
  src.buffer = ruido;
  const f = c.createBiquadFilter();
  f.type = o.tipo ?? "bandpass";
  f.Q.value = o.q ?? 1.2;
  f.frequency.setValueAtTime(o.de ?? 2000, quando);
  if (o.ate) f.frequency.exponentialRampToValueAtTime(o.ate, quando + dur);
  const g = c.createGain();
  g.gain.setValueAtTime(0.0001, quando);
  g.gain.exponentialRampToValueAtTime(o.vol ?? 0.3, quando + Math.min(0.012, dur / 3));
  g.gain.exponentialRampToValueAtTime(0.0001, quando + dur);
  src.connect(f).connect(g).connect(mestre!);
  src.start(quando, Math.random() * 0.3);
  src.stop(quando + dur + 0.02);
}

/** Batida de madeira: um estalo curto com corpo grave. */
function madeira(c: Ctx, quando: number, altura = 1, vol = 1) {
  sopro(c, quando, { dur: 0.03, vol: 0.22 * vol, de: 3200 * altura, q: 2.5 });
  nota(c, 520 * altura, quando, { dur: 0.06, vol: 0.18 * vol, tipo: "triangle", ataque: 0.002 });
  nota(c, 190 * altura, quando, { dur: 0.08, vol: 0.12 * vol, ataque: 0.002 });
}

// Escala do jogo: ré dórico, grave (combina com o vinho e o osso da paleta).
const RE = 293.66;
const ESCALA = [0, 2, 3, 5, 7, 9, 10, 12, 14, 15].map((s) => RE * 2 ** (s / 12));

/**
 * Lâmina de marimba: fundamental de madeira, o parcial de 3,9x que dá o "toc" do instrumento e um
 * estalo curto da baqueta. Mais quente que um sino puro.
 */
function marimba(c: Ctx, freq: number, quando: number, vol = 0.3, dur = 0.7) {
  nota(c, freq, quando, { dur, vol, ataque: 0.002 });
  nota(c, freq * 3.93, quando, { dur: dur * 0.18, vol: vol * 0.32, ataque: 0.001 });
  nota(c, freq * 9.2, quando, { dur: dur * 0.05, vol: vol * 0.1, ataque: 0.001 });
  sopro(c, quando, { dur: 0.012, vol: vol * 0.35, de: 5200, q: 1.4 });
}

/** Papel: ruído com pequenas rajadas irregulares, como uma folha passando pelos dedos. */
function papel(c: Ctx, quando: number, o: { dur?: number; vol?: number; de?: number; ate?: number } = {}) {
  if (!ruido) return;
  const dur = o.dur ?? 0.2;
  const vol = o.vol ?? 0.14;
  const src = c.createBufferSource();
  src.buffer = ruido;
  const passa = c.createBiquadFilter();
  passa.type = "bandpass";
  passa.Q.value = 0.9;
  passa.frequency.setValueAtTime(o.de ?? 1200, quando);
  passa.frequency.exponentialRampToValueAtTime(o.ate ?? 3600, quando + dur);
  const agudo = c.createBiquadFilter();
  agudo.type = "highpass";
  agudo.frequency.value = 500;
  const g = c.createGain();
  g.gain.setValueAtTime(0.0001, quando);
  // Rajadas: o volume sobe e cai em passos irregulares, mais forte no meio do gesto.
  const passos = Math.max(4, Math.round(dur / 0.012));
  for (let i = 1; i <= passos; i++) {
    const t = quando + (i / passos) * dur;
    const forma = Math.sin((Math.PI * i) / passos);
    g.gain.exponentialRampToValueAtTime(Math.max(0.0001, vol * forma * (0.45 + Math.random() * 0.55)), t);
  }
  g.gain.exponentialRampToValueAtTime(0.0001, quando + dur + 0.02);
  src.connect(passa).connect(agudo).connect(g).connect(mestre!);
  src.start(quando, Math.random() * 0.3);
  src.stop(quando + dur + 0.05);
}

// ---------- Sons do jogo ----------

/** Toque genérico de botão: a subida de uma tecla, leve. */
export function toque() {
  const c = pronto();
  if (!c) return;
  if (toques.length) {
    amostra(c, toques[Math.floor(Math.random() * toques.length)][1], c.currentTime, { taxa: 0.95, vol: 0.55 });
    return;
  }
  madeira(c, c.currentTime, 1.15, 0.7);
}

/** Chave liga e desliga: dois estalos, subindo ou descendo. */
export function chave(ligada: boolean) {
  const c = pronto();
  if (!c) return;
  const t = c.currentTime;
  if (toqueDeTecla(c, t, { taxa: ligada ? 1 : 0.9, vol: 0.6, subida: false })) {
    toqueDeTecla(c, t + 0.07, { taxa: ligada ? 1.08 : 0.84, vol: 0.5, subida: false });
    return;
  }
  madeira(c, t, ligada ? 1 : 1.3, 0.7);
  madeira(c, t + 0.06, ligada ? 1.3 : 1, 0.7);
}

/** Letra entrou na casa: tecla de teclado mecânico gravada, um quase nada mais aguda a cada casa. */
export function tecla(posicao = 0) {
  const c = pronto();
  if (!c) return;
  const t = c.currentTime;
  if (toqueDeTecla(c, t, { taxa: 1 + Math.min(posicao, 14) * 0.006, vol: 0.95 })) return;
  const a = 1 + Math.min(posicao, 14) * 0.018 + (Math.random() - 0.5) * 0.03;
  sopro(c, t, { dur: 0.025, vol: 0.25, de: 4200 * a, q: 3 });
  nota(c, 880 * a, t, { dur: 0.045, vol: 0.12, tipo: "triangle", ataque: 0.002 });
  nota(c, 220 * a, t, { dur: 0.05, vol: 0.1, ataque: 0.002 });
}

/** Letra apagada: a tecla de apagar, maior, soa mais grave e abafada. */
export function apagar() {
  const c = pronto();
  if (!c) return;
  const t = c.currentTime;
  if (toqueDeTecla(c, t, { taxa: 0.86, vol: 0.85, corte: 5200 })) return;
  sopro(c, t, { dur: 0.04, vol: 0.18, de: 1400, ate: 700, q: 2 });
  nota(c, 160, t, { dur: 0.07, vol: 0.14, ataque: 0.002 });
}

/** Palpite enviado: a tecla Enter, grande e grave, com um baque de mesa por baixo. */
export function enviar() {
  const c = pronto();
  if (!c) return;
  const t = c.currentTime;
  if (toqueDeTecla(c, t, { taxa: 0.74, vol: 1, corte: 4200 })) {
    nota(c, 82, t + 0.004, { dur: 0.12, vol: 0.18, ataque: 0.004 });
    return;
  }
  sopro(c, t, { dur: 0.06, vol: 0.3, de: 1800, ate: 500, q: 1 });
  nota(c, 110, t, { dur: 0.14, vol: 0.32, ataque: 0.003 });
}

/** Recusado (faltam letras, repetido, letra fora do termo): duas batidas abafadas, como tecla travada. */
export function recusa() {
  const c = pronto();
  if (!c) return;
  const t = c.currentTime;
  if (toques.length) {
    for (const d of [0, 0.1]) toqueDeTecla(c, t + d, { taxa: 0.62, vol: 0.9, corte: 1400, subida: false });
    nota(c, 73.4, t, { dur: 0.18, vol: 0.12, ataque: 0.004 });
    return;
  }
  for (const d of [0, 0.11]) {
    nota(c, 98, t + d, { dur: 0.09, vol: 0.3, tipo: "triangle" });
    sopro(c, t + d, { dur: 0.05, vol: 0.12, de: 600, q: 1.5 });
  }
}

/**
 * Linha virando: cada casa gira com um toque seco e, quando a cor aparece, verde é marimba na
 * escala subindo; amarelo, marimba mais baixa e curta; vermelho, só a batida abafada.
 */
export function revelar(cores: ("verde" | "amarelo" | "vermelho")[], escadaMs: number, meioDoGiroMs: number) {
  const c = pronto();
  if (!c) return;
  const t0 = c.currentTime + meioDoGiroMs / 1000;
  cores.forEach((cor, i) => {
    const t = t0 + (i * escadaMs) / 1000;
    const altura = ESCALA[Math.min(i, ESCALA.length - 1)];
    if (cor === "verde") marimba(c, altura * 2, t, 0.24, 0.6);
    else if (cor === "amarelo") marimba(c, altura, t, 0.17, 0.32);
    else if (!toqueDeTecla(c, t, { taxa: 0.55, vol: 0.55, corte: 1100, subida: false })) madeira(c, t, 0.7, 0.8);
  });
}

/** Dica nova do Crivo: folha de papel passando e uma nota de marimba baixa. */
export function dica() {
  const c = pronto();
  if (!c) return;
  const t = c.currentTime;
  papel(c, t, { dur: 0.24, vol: 0.13, de: 900, ate: 3400 });
  marimba(c, ESCALA[4], t + 0.16, 0.16, 0.7);
}

/** Acertou: arpejo de marimba subindo e o acorde no fim, com um grave longo por baixo. */
export function vitoria() {
  const c = pronto();
  if (!c) return;
  const t = c.currentTime;
  const passos = [0, 2, 4, 7];
  passos.forEach((p, i) => marimba(c, ESCALA[p] * 2, t + i * 0.085, 0.22, 0.8));
  const fim = t + passos.length * 0.085 + 0.06;
  for (const p of [0, 4, 7]) marimba(c, ESCALA[p] * 2, fim, 0.15, 1.6);
  nota(c, RE / 2, fim, { dur: 1.4, vol: 0.12, ataque: 0.03 });
}

/** Não acertou (ou desistiu): três notas descendo, graves, sem drama. */
export function derrota() {
  const c = pronto();
  if (!c) return;
  const t = c.currentTime;
  [4, 2, 0].forEach((p, i) => marimba(c, ESCALA[p], t + i * 0.18, 0.2, 0.9));
  nota(c, RE / 2, t + 0.36, { dur: 1, vol: 0.12, ataque: 0.03 });
}

/** Janela abrindo: papel deslizando para cima. */
export function abrirJanela() {
  const c = pronto();
  if (!c) return;
  papel(c, c.currentTime, { dur: 0.2, vol: 0.11, de: 700, ate: 2800 });
}

/** Janela fechando: papel deslizando para baixo, mais curto. */
export function fecharJanela() {
  const c = pronto();
  if (!c) return;
  papel(c, c.currentTime, { dur: 0.16, vol: 0.09, de: 2600, ate: 650 });
}

/** Resultado copiado: duas notas curtas de marimba. */
export function copiado() {
  const c = pronto();
  if (!c) return;
  const t = c.currentTime;
  marimba(c, ESCALA[4] * 2, t, 0.16, 0.4);
  marimba(c, ESCALA[7] * 2, t + 0.08, 0.16, 0.5);
}

/** Jogo ou dia escolhido: página virando, com uma tecla no fim. */
export function trocar() {
  const c = pronto();
  if (!c) return;
  const t = c.currentTime;
  papel(c, t, { dur: 0.22, vol: 0.13, de: 3000, ate: 900 });
  if (!toqueDeTecla(c, t + 0.18, { taxa: 0.9, vol: 0.5, subida: false })) madeira(c, t + 0.16, 0.9, 0.6);
}

/** Abertura: acorde grave de marimba quando o brasão aparece. */
export function abertura() {
  const c = pronto();
  if (!c) return;
  const t = c.currentTime;
  marimba(c, RE, t, 0.16, 1.8);
  marimba(c, ESCALA[4], t + 0.06, 0.1, 1.6);
  nota(c, RE / 2, t, { dur: 1.6, vol: 0.08, ataque: 0.05 });
}

// ---------- Cruzada ----------
//
// O quadro inteiro é uma escala de duas oitavas em ré dórico. Cada palavra certa sobe até o seu
// degrau; a penúltima para logo abaixo do ré, e só a última chega nele. O timbre é piano gravado
// com a batida da marimba, e engrossa por terços do quadro.

const DORICO = [0, 2, 3, 5, 7, 9, 10];
const RE4 = 62;
const DEGRAUS = 14;
/** Tempos de `acender` em TelaCruzada.tsx: a nota soa quando a casa está subindo. */
const ENTRE_LETRAS = 0.045;
const ENTRE_PALAVRAS = 0.16;
const ATE_A_COR = 0.09;

/** Nota MIDI de um degrau da escala; negativo desce abaixo do ré central. */
export const midiDoDegrau = (g: number) => RE4 + 12 * Math.floor(g / 7) + DORICO[((g % 7) + 7) % 7];
/** Degrau onde para a n-ésima palavra certa: a primeira no 0, a última do quadro no 14 (ré agudo). */
export const degrauDaPalavra = (n: number, total: number) => (total < 2 ? DEGRAUS : Math.floor(((Math.max(1, Math.min(n, total)) - 1) * DEGRAUS) / (total - 1)));

/** Piano gravado com a batida da marimba por cima. Sem a gravação, só a marimba, mais forte. */
function tecladoDaCruzada(c: Ctx, midi: number, quando: number, vol = 0.3, dur = 1.2) {
  const freq = 440 * 2 ** ((midi - 69) / 12);
  if (!piano.length) return marimba(c, freq, quando, vol, Math.min(dur, 0.8));
  const a = piano.reduce((x, y) => (Math.abs(y.midi - midi) < Math.abs(x.midi - midi) ? y : x));
  const src = c.createBufferSource();
  src.buffer = a.buf;
  src.playbackRate.value = 2 ** ((midi - a.midi) / 12);
  const g = c.createGain();
  g.gain.setValueAtTime(vol * 1.5, quando);
  g.gain.setTargetAtTime(0, quando + dur * 0.6, dur * 0.15);
  src.connect(g).connect(mestre!);
  src.start(quando, a.inicio);
  src.stop(quando + dur * 1.6);
  marimba(c, freq, quando, vol * 0.4, Math.min(dur, 0.35));
}

/** Letra na casa: a tecla de sempre. A que enche a palavra desce mais fundo, com o baque da mesa. */
export function czLetra(posicao: number, encheu: boolean) {
  tecla(posicao);
  const c = pronto();
  if (!c || !encheu) return;
  const t = c.currentTime;
  toqueDeTecla(c, t + 0.012, { taxa: 0.7, vol: 0.8, corte: 2600, subida: false });
  nota(c, 165, t + 0.004, { dur: 0.11, vol: 0.2, ataque: 0.003 });
}

/** Tecla sem efeito (casa travada, nada a apagar): toque curto e abafado. */
export function czSemEfeito() {
  const c = pronto();
  if (c) toqueDeTecla(c, c.currentTime, { taxa: 0.68, vol: 1.3, corte: 1800, subida: false });
}

/** Cursor andou: só a subida de uma tecla, mais leve que escrever. */
export function czAndar() {
  const c = pronto();
  if (!c || !toques.length) return;
  amostra(c, toques[Math.floor(Math.random() * toques.length)][1], c.currentTime, { taxa: 1.1, vol: 0.4 });
}

/** A mesma casa trocou de sentido: dois estalos, para o agudo na horizontal e para o grave na vertical. */
export function czVirar(sentido: "h" | "v") {
  const c = pronto();
  if (!c) return;
  const t = c.currentTime;
  const h = sentido === "h";
  toqueDeTecla(c, t, { taxa: h ? 0.9 : 1.15, vol: 0.5, subida: false });
  toqueDeTecla(c, t + 0.065, { taxa: h ? 1.15 : 0.9, vol: 0.55, subida: false });
}

/**
 * Palavras certas (de `antes` para `agora`, com o número de letras de cada uma): uma nota por letra,
 * junto com a casa que acende, subindo até o degrau da palavra.
 */
export function czCertas(antes: number, agora: number, total: number, tamanhos: number[]) {
  const c = pronto();
  if (!c) return;
  const t0 = c.currentTime + ATE_A_COR;
  const parte = agora / total;
  tamanhos.forEach((letras, ordem) => {
    const alvo = degrauDaPalavra(antes + ordem + 1, total);
    const inicio = t0 + ordem * ENTRE_PALAVRAS;
    for (let x = 0; x < letras - 1; x++) {
      const g = Math.max(-7, alvo - (letras - 1 - x));
      tecladoDaCruzada(c, midiDoDegrau(g), inicio + x * ENTRE_LETRAS, 0.09 + 0.07 * (x / letras), 0.3);
    }
    if (ordem < tamanhos.length - 1) return;
    // A última letra da última palavra é a chegada: nota firme, com a terça e a quinta por baixo.
    const fim = inicio + (letras - 1) * ENTRE_LETRAS;
    tecladoDaCruzada(c, midiDoDegrau(alvo), fim, 0.3, 1.2);
    tecladoDaCruzada(c, midiDoDegrau(alvo - 2), fim + 0.008, 0.13, 1);
    if (parte > 1 / 3) tecladoDaCruzada(c, midiDoDegrau(alvo - 4), fim + 0.016, 0.13, 1);
    if (parte > 2 / 3) tecladoDaCruzada(c, midiDoDegrau(alvo - 7), fim + 0.024, 0.15, 1.2);
  });
}

/** Marco no caminho (metade do quadro, sequência de dias): quinta e oitava, curtas e quentes. */
export function czMarco() {
  const c = pronto();
  if (!c) return;
  const t = c.currentTime;
  [0, 4, 7].forEach((g, i) => tecladoDaCruzada(c, midiDoDegrau(g), t + i * 0.09, 0.2, 1));
}

/** Conferir sem erro: duas notas calmas, sem a subida de quem acertou uma palavra. */
export function czTudoCerto() {
  const c = pronto();
  if (!c) return;
  const t = c.currentTime;
  tecladoDaCruzada(c, midiDoDegrau(4), t, 0.24, 0.7);
  tecladoDaCruzada(c, midiDoDegrau(4), t + 0.13, 0.2, 0.9);
}

/** Letra revelada: papel e uma nota baixa. Ajuda, não conquista. */
export function czRevelada() {
  const c = pronto();
  if (!c) return;
  const t = c.currentTime;
  papel(c, t, { dur: 0.2, vol: 0.13, de: 900, ate: 3200 });
  tecladoDaCruzada(c, midiDoDegrau(0), t + 0.14, 0.15, 0.6);
}

/** Quadro cheio com letra errada: a escala quase chega e volta um passo. Falta pouco, não é bronca. */
export function czQuase() {
  const c = pronto();
  if (!c) return;
  const t = c.currentTime;
  [4, 6, 5].forEach((g, i) => tecladoDaCruzada(c, midiDoDegrau(g), t + i * 0.13, i === 2 ? 0.22 : 0.16, i === 2 ? 1 : 0.35));
}

/** Quadro completo: a escala do dia inteira, uma nota por palavra, e o acorde de ré que ela esperava. */
export function czCompleto(total: number) {
  const c = pronto();
  if (!c) return;
  const t = c.currentTime + ATE_A_COR;
  // Sobe em menos de um segundo, para o acorde soar antes de a janela do resultado abrir (1,5 s).
  const passo = Math.min(0.075, 0.9 / Math.max(1, total));
  for (let n = 1; n < total; n++) tecladoDaCruzada(c, midiDoDegrau(degrauDaPalavra(n, total)), t + (n - 1) * passo, 0.13 + 0.09 * (n / total), 0.4);
  const fim = t + (total - 1) * passo + 0.05;
  [-7, -3, 0, 4, 7, 9, 14].forEach((g, i) => tecladoDaCruzada(c, midiDoDegrau(g), fim + i * 0.022, g === 14 ? 0.3 : 0.17, 2));
}
