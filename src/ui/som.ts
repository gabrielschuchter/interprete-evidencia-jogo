// Sons do jogo, sintetizados na hora com a Web Audio API: nenhum arquivo de áudio, nada a
// baixar. Timbre de madeira, papel e sino pequeno, baixo e curto, para combinar com a mesa de
// estudo do Interprete; nada de bipe de fliperama. Sem botão de mudo (pedido do Gabriel,
// 16/12/2026): o volume do aparelho resolve.
//
// O navegador só deixa tocar depois de um gesto da pessoa. O contexto nasce no primeiro toque
// ou tecla; antes disso, as funções não fazem nada. Sem Web Audio (testes), também não.

type Ctx = AudioContext;

let ctx: Ctx | null = null;
let mestre: GainNode | null = null;
let ruido: AudioBuffer | null = null;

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

// ---------- Peças ----------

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

/** Sino pequeno: fundamental mais parciais inarmônicas que somem antes. */
function sino(c: Ctx, freq: number, quando: number, vol = 0.32, dur = 0.9) {
  nota(c, freq, quando, { dur, vol, ataque: 0.003 });
  nota(c, freq * 2.76, quando, { dur: dur * 0.35, vol: vol * 0.22, ataque: 0.002 });
  nota(c, freq * 5.4, quando, { dur: dur * 0.15, vol: vol * 0.08, ataque: 0.002 });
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

// Escala do jogo: ré dórico, grave e de madeira (combina com o vinho e o osso da paleta).
const RE = 293.66;
const ESCALA = [0, 2, 3, 5, 7, 9, 10, 12, 14, 15].map((s) => RE * 2 ** (s / 12));

// ---------- Sons do jogo ----------

/** Toque genérico de botão. */
export function toque() {
  const c = pronto();
  if (!c) return;
  madeira(c, c.currentTime, 1.15, 0.7);
}

/** Chave liga e desliga: dois estalos, subindo ou descendo. */
export function chave(ligada: boolean) {
  const c = pronto();
  if (!c) return;
  const t = c.currentTime;
  madeira(c, t, ligada ? 1 : 1.3, 0.7);
  madeira(c, t + 0.06, ligada ? 1.3 : 1, 0.7);
}

/** Letra entrou na casa: estalo de tecla de máquina de escrever, um pouco mais agudo a cada casa. */
export function tecla(posicao = 0) {
  const c = pronto();
  if (!c) return;
  const t = c.currentTime;
  const a = 1 + Math.min(posicao, 14) * 0.018 + (Math.random() - 0.5) * 0.03;
  sopro(c, t, { dur: 0.025, vol: 0.25, de: 4200 * a, q: 3 });
  nota(c, 880 * a, t, { dur: 0.045, vol: 0.12, tipo: "triangle", ataque: 0.002 });
  nota(c, 220 * a, t, { dur: 0.05, vol: 0.1, ataque: 0.002 });
}

/** Letra apagada: estalo mais grave e abafado. */
export function apagar() {
  const c = pronto();
  if (!c) return;
  const t = c.currentTime;
  sopro(c, t, { dur: 0.04, vol: 0.18, de: 1400, ate: 700, q: 2 });
  nota(c, 160, t, { dur: 0.07, vol: 0.14, ataque: 0.002 });
}

/** Palpite enviado: carimbo. */
export function enviar() {
  const c = pronto();
  if (!c) return;
  const t = c.currentTime;
  sopro(c, t, { dur: 0.06, vol: 0.3, de: 1800, ate: 500, q: 1 });
  nota(c, 110, t, { dur: 0.14, vol: 0.32, ataque: 0.003 });
  nota(c, 165, t + 0.005, { dur: 0.09, vol: 0.12, tipo: "triangle" });
}

/** Palpite recusado (faltam letras, repetido): duas batidas secas e graves. */
export function recusa() {
  const c = pronto();
  if (!c) return;
  const t = c.currentTime;
  for (const d of [0, 0.11]) {
    nota(c, 98, t + d, { dur: 0.09, vol: 0.3, tipo: "triangle" });
    sopro(c, t + d, { dur: 0.05, vol: 0.12, de: 600, q: 1.5 });
  }
}

/**
 * Linha virando: uma nota por casa, no meio do giro, quando a cor aparece. Verde é sino na
 * escala subindo; amarelo, sino mais baixo e curto; vermelho, batida de madeira abafada.
 */
export function revelar(cores: ("verde" | "amarelo" | "vermelho")[], escadaMs: number, meioDoGiroMs: number) {
  const c = pronto();
  if (!c) return;
  const t0 = c.currentTime + meioDoGiroMs / 1000;
  cores.forEach((cor, i) => {
    const t = t0 + (i * escadaMs) / 1000;
    sopro(c, t - 0.02, { dur: 0.05, vol: 0.08, de: 2600, ate: 1200, q: 0.8 });
    if (cor === "verde") sino(c, ESCALA[Math.min(i, ESCALA.length - 1)] * 2, t, 0.2, 0.6);
    else if (cor === "amarelo") sino(c, ESCALA[Math.min(i, ESCALA.length - 1)], t, 0.14, 0.35);
    else madeira(c, t, 0.7, 0.8);
  });
}

/** Dica nova do Crivo: folha de papel virando e um sino baixo. */
export function dica() {
  const c = pronto();
  if (!c) return;
  const t = c.currentTime;
  sopro(c, t, { dur: 0.22, vol: 0.16, de: 900, ate: 3200, q: 0.7 });
  sino(c, ESCALA[4], t + 0.12, 0.12, 0.7);
}

/** Acertou: arpejo em sino, subindo, com o acorde no fim. */
export function vitoria() {
  const c = pronto();
  if (!c) return;
  const t = c.currentTime;
  const passos = [0, 2, 4, 7];
  passos.forEach((p, i) => sino(c, ESCALA[p] * 2, t + i * 0.09, 0.2, 0.9));
  const fim = t + passos.length * 0.09 + 0.05;
  for (const p of [0, 4, 7]) sino(c, ESCALA[p] * 2, fim, 0.13, 1.6);
  nota(c, RE / 2, fim, { dur: 1.2, vol: 0.14, tipo: "triangle", ataque: 0.02 });
}

/** Não acertou: três notas descendo, graves, sem drama. */
export function derrota() {
  const c = pronto();
  if (!c) return;
  const t = c.currentTime;
  [4, 2, 0].forEach((p, i) => nota(c, ESCALA[p], t + i * 0.16, { dur: 0.5, vol: 0.2, tipo: "triangle", ataque: 0.01 }));
  nota(c, RE / 2, t + 0.32, { dur: 0.9, vol: 0.14, ataque: 0.02 });
}

/** Janela abrindo: sopro que sobe. */
export function abrirJanela() {
  const c = pronto();
  if (!c) return;
  sopro(c, c.currentTime, { dur: 0.18, vol: 0.12, de: 500, ate: 2400, q: 0.8 });
}

/** Janela fechando: sopro que desce. */
export function fecharJanela() {
  const c = pronto();
  if (!c) return;
  sopro(c, c.currentTime, { dur: 0.16, vol: 0.1, de: 2200, ate: 450, q: 0.8 });
}

/** Resultado copiado: dois sinos curtos. */
export function copiado() {
  const c = pronto();
  if (!c) return;
  const t = c.currentTime;
  sino(c, ESCALA[4] * 2, t, 0.14, 0.4);
  sino(c, ESCALA[7] * 2, t + 0.08, 0.14, 0.5);
}

/** Jogo ou dia escolhido: página virando, com um estalo no fim. */
export function trocar() {
  const c = pronto();
  if (!c) return;
  const t = c.currentTime;
  sopro(c, t, { dur: 0.2, vol: 0.14, de: 3000, ate: 800, q: 0.6 });
  madeira(c, t + 0.16, 0.9, 0.6);
}

/** Abertura: acorde grave de sino quando o brasão aparece. */
export function abertura() {
  const c = pronto();
  if (!c) return;
  const t = c.currentTime;
  sino(c, RE, t, 0.14, 1.8);
  sino(c, ESCALA[4], t + 0.05, 0.08, 1.6);
}
