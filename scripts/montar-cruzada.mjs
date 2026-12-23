// Monta os quadros da Cruzada a partir do vocabulário e grava em src/conteudo/cruzada.json.
// Uso: npm run cruzada -- 7   (acrescenta 7 quadros no fim; os que já existem nunca mudam)
//
// Os quadros saem prontos daqui: o servidor só lê. Regras, conferidas também em testes/cruzada.test.ts:
//   11 x 11 no máximo, tudo ligado, nenhuma sequência de letras fora de uma palavra com pista;
//   de 13 a 16 palavras, e cada uma cruza pelo menos duas outras;
//   palavra só volta depois de DESCANSO quadros, e com outra pista;
//   no mesmo quadro, nada de palavras da mesma família, par quase sinônimo, ou pista ou explicação que cite outra
//   resposta (a explicação aparece no meio da partida, assim que a palavra fica certa).
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

export const LADO = 11;
export const DESCANSO = 10;
const MINIMO = 13;
const MAXIMO = 16;
const BUSCA_MS = Number(process.env.BUSCA_MS ?? 5000);

const ARQUIVO = fileURLToPath(new URL("../src/conteudo/cruzada.json", import.meta.url));
const semAcento = (s) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toUpperCase();

function sorteador(semente) {
  let s = semente | 0;
  return () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Palavras que não podem dividir o mesmo quadro. */
function incompativeis(palavras, sinonimos) {
  const ks = Object.keys(palavras);
  const mapa = new Map(ks.map((k) => [k, new Set()]));
  const ligar = (a, b) => {
    mapa.get(a)?.add(b);
    mapa.get(b)?.add(a);
  };
  const citadas = new Map(ks.map((k) => [k, new Set([...palavras[k].pistas, palavras[k].nota].flatMap((p) => semAcento(p).match(/[A-Z]+/g) ?? []))]));
  for (const a of ks)
    for (const b of ks) {
      if (a === b) continue;
      const familia = b.startsWith(a) || (a.length > 4 && b.length > 4 && a.slice(0, 4) === b.slice(0, 4));
      if (familia || citadas.get(a).has(b)) ligar(a, b);
    }
  for (const grupo of sinonimos) for (const a of grupo) for (const b of grupo) if (a !== b) ligar(a, b);
  return mapa;
}

// Um quadro em construção é uma lista de { w, x, y, h } num campo maior que o quadro final.
const CAMPO = 25;

function desenhar(lista) {
  const letra = new Array(CAMPO * CAMPO).fill("");
  const dir = new Uint8Array(CAMPO * CAMPO); // 1 horizontal, 2 vertical, 3 cruzamento
  let x0 = CAMPO, y0 = CAMPO, x1 = 0, y1 = 0;
  for (const { w, x, y, h } of lista)
    for (let i = 0; i < w.length; i++) {
      const a = h ? x + i : x;
      const b = h ? y : y + i;
      letra[b * CAMPO + a] = w[i];
      dir[b * CAMPO + a] |= h ? 1 : 2;
      x0 = Math.min(x0, a); x1 = Math.max(x1, a); y0 = Math.min(y0, b); y1 = Math.max(y1, b);
    }
  return { letra, dir, x0, y0, x1, y1 };
}

function encaixe(q, w, x, y, h) {
  const dx = h ? 1 : 0, dy = h ? 0 : 1, n = w.length;
  const fx = x + dx * (n - 1), fy = y + dy * (n - 1);
  if (x < 1 || y < 1 || fx > CAMPO - 2 || fy > CAMPO - 2) return 0;
  if (Math.max(q.x1, fx) - Math.min(q.x0, x) >= LADO || Math.max(q.y1, fy) - Math.min(q.y0, y) >= LADO) return 0;
  const { letra, dir } = q;
  if (letra[(y - dy) * CAMPO + x - dx] || letra[(fy + dy) * CAMPO + fx + dx]) return 0;
  const lado = h ? CAMPO : 1;
  let cruza = 0, ultimo = -2;
  for (let i = 0; i < n; i++) {
    const p = (y + dy * i) * CAMPO + x + dx * i;
    if (letra[p]) {
      if (letra[p] !== w[i] || dir[p] & (h ? 1 : 2) || ultimo === i - 1) return 0;
      ultimo = i;
      cruza++;
    } else if (letra[p + lado] || letra[p - lado]) return 0;
  }
  return cruza;
}

/** Preenche o quadro com a melhor palavra possível a cada passo, até não caber mais nenhuma. */
function completar(lista, candidatas, inimigas, r) {
  lista = [...lista];
  if (!lista.length) {
    const w = candidatas.find((c) => c.length >= 8) ?? candidatas[0];
    const h = r() < 0.5;
    lista.push({ w, x: 12 - (h ? w.length >> 1 : 0), y: 12 - (h ? 0 : w.length >> 1), h });
  }
  const proibidas = new Set(lista.flatMap((p) => [p.w, ...inimigas.get(p.w)]));
  while (lista.length < MAXIMO) {
    const q = desenhar(lista);
    let melhor = null, nota = -Infinity;
    for (const w of candidatas) {
      if (proibidas.has(w)) continue;
      for (const o of lista)
        for (let i = 0; i < w.length; i++)
          for (let j = 0; j < o.w.length; j++) {
            if (w[i] !== o.w[j]) continue;
            const h = !o.h;
            const x = h ? o.x - i : o.x + j;
            const y = h ? o.y + j : o.y - i;
            const c = encaixe(q, w, x, y, h);
            if (!c) continue;
            const s = c * 30 + w.length + r() * 10;
            if (s > nota) { nota = s; melhor = { w, x, y, h }; }
          }
    }
    if (!melhor) break;
    lista.push(melhor);
    proibidas.add(melhor.w);
    for (const i of inimigas.get(melhor.w)) proibidas.add(i);
  }
  return lista;
}

const cruzamentos = (lista, q = desenhar(lista)) =>
  lista.map(({ w, x, y, h }) => [...w].filter((_, i) => q.dir[(h ? y : y + i) * CAMPO + (h ? x + i : x)] === 3).length);

function avaliar(lista) {
  const c = cruzamentos(lista);
  const soltas = c.filter((n) => n < 2).length;
  return lista.length * 10 + c.reduce((a, b) => a + b, 0) * 3 - soltas * 28 + lista.filter((p) => p.w.length >= 8).length * 2;
}

/** O maior pedaço que continua ligado depois de tirar palavras. */
function ligadas(lista) {
  const casas = lista.map(({ w, x, y, h }) => new Set([...w].map((_, i) => (h ? y : y + i) * CAMPO + (h ? x + i : x))));
  const visto = new Set();
  let maior = [];
  lista.forEach((_, s) => {
    if (visto.has(s)) return;
    const fila = [s];
    visto.add(s);
    for (const a of fila) lista.forEach((__, b) => {
      if (!visto.has(b) && [...casas[a]].some((p) => casas[b].has(p))) { visto.add(b); fila.push(b); }
    });
    if (fila.length > maior.length) maior = fila;
  });
  return maior.map((i) => lista[i]);
}

/** Tira, uma leva por vez, as palavras com um cruzamento só, até todas terem pelo menos dois. */
function podar(lista) {
  for (;;) {
    const c = cruzamentos(lista);
    const bom = ligadas(lista.filter((_, i) => c[i] >= 2));
    if (bom.length === lista.length) return lista;
    lista = bom;
  }
}

/** Busca: monta, tira algumas palavras (as pouco cruzadas primeiro), completa de novo e fica com o melhor. */
function montarQuadro(livres, usadas, inimigas, semente, ms) {
  const r = sorteador(semente);
  // Palavra que ainda não apareceu tem preferência.
  const amostra = () => livres.map((w) => [r() + (usadas.has(w) ? 0.45 : 0), w]).sort((a, b) => a[0] - b[0]).slice(0, 110).map((a) => a[1]);
  const fim = Date.now() + ms;
  let campeao = [], notaCampea = -Infinity;
  while (Date.now() < fim) {
    let atual = completar([], amostra(), inimigas, r);
    let nota = -Infinity;
    for (let parado = 0; parado < 50 && Date.now() < fim; parado++) {
      const c = cruzamentos(atual);
      const resto = ligadas(atual.filter((_, i) => (c[i] < 2 ? r() > 0.7 : r() > 0.18)));
      const novo = completar(resto, amostra(), inimigas, r);
      const n = avaliar(novo);
      if (n >= nota) { if (n > nota) parado = 0; atual = novo; nota = n; }
      const pronto = podar(novo);
      const np = pronto.length ? avaliar(pronto) : -Infinity;
      if (np > notaCampea) { campeao = pronto; notaCampea = np; }
    }
  }
  return campeao;
}

function emLinhas(lista) {
  const q = desenhar(lista);
  const ox = q.x0 - ((LADO - (q.x1 - q.x0 + 1)) >> 1), oy = q.y0 - ((LADO - (q.y1 - q.y0 + 1)) >> 1);
  return Array.from({ length: LADO }, (_, l) => Array.from({ length: LADO }, (__, c) => q.letra[(oy + l) * CAMPO + ox + c] || ".").join(""));
}

/** Letras que já vêm no quadro: o menor número de casas em que toda palavra tem pelo menos uma. */
function letrasDadas(lista, r) {
  const linhas = emLinhas(lista);
  const q = desenhar(lista);
  const ox = q.x0 - ((LADO - (q.x1 - q.x0 + 1)) >> 1), oy = q.y0 - ((LADO - (q.y1 - q.y0 + 1)) >> 1);
  const pal = lista.map(({ w, x, y, h }) => [...w].map((_, i) => ((h ? y : y + i) - oy) * LADO + (h ? x + i : x) - ox));
  const de = new Map();
  pal.forEach((p, k) => p.forEach((i) => de.set(i, [...(de.get(i) ?? []), k])));
  let melhor = null, nota = Infinity;
  for (let t = 0; t < 4000; t++) {
    const n = pal.map(() => 0), s = [];
    for (;;) {
      const faltam = n.flatMap((x, k) => (x ? [] : [k]));
      if (!faltam.length) break;
      const k = faltam[(r() * faltam.length) | 0];
      const ops = pal[k].filter((i) => de.get(i).every((j) => n[j] < (pal[j].length <= 5 ? 1 : 2)));
      if (!ops.length) { s.length = 0; break; }
      const i = ops.map((o) => [de.get(o).filter((j) => !n[j]).length + r() * 0.9, o]).sort((a, b) => b[0] - a[0])[0][1];
      s.push(i);
      for (const j of de.get(i)) n[j]++;
    }
    if (!s.length) continue;
    // Prefere poucas letras, longe umas das outras, e evita entregar a primeira letra.
    let perto = 0;
    for (const a of s) for (const b of s) if (a < b && Math.abs(((a / LADO) | 0) - ((b / LADO) | 0)) + Math.abs((a % LADO) - (b % LADO)) <= 2) perto++;
    const iniciais = s.flatMap((i) => de.get(i).filter((j) => pal[j][0] === i)).length;
    const v = s.length * 10 + perto + iniciais * 2;
    if (v < nota) { nota = v; melhor = [...s].sort((a, b) => a - b); }
  }
  if (!melhor) throw new Error("sem letras dadas possíveis");
  return { linhas, dadas: melhor };
}

export function palavrasDoQuadro(linhas) {
  const tem = (l, c) => (linhas[l]?.[c] ?? ".") !== ".";
  const out = [];
  for (let l = 0; l < LADO; l++)
    for (let c = 0; c < LADO; c++)
      for (const [dl, dc] of [[0, 1], [1, 0]]) {
        if (!tem(l, c) || tem(l - dl, c - dc) || !tem(l + dl, c + dc)) continue;
        let w = "";
        for (let a = l, b = c; tem(a, b); a += dl, b += dc) w += linhas[a][b];
        out.push(w);
      }
  return out;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const quantos = Number(process.argv[2] ?? 7);
  const banco = JSON.parse(readFileSync(ARQUIVO, "utf8"));
  const inimigas = incompativeis(banco.palavras, banco.nao_juntar);
  for (let i = 0; i < quantos; i++) {
    const n = banco.quadros.length;
    const recentes = new Set(banco.quadros.slice(-DESCANSO).flatMap((q) => palavrasDoQuadro(q.linhas)));
    const usos = new Map();
    for (const w of banco.quadros.flatMap((q) => palavrasDoQuadro(q.linhas))) usos.set(w, (usos.get(w) ?? 0) + 1);
    const usadas = new Set(usos.keys());
    // Palavra só volta se ainda tiver pista que não apareceu.
    const livres = Object.keys(banco.palavras).filter((w) => !recentes.has(w) && banco.palavras[w].pistas.length > (usos.get(w) ?? 0));
    let lista = [];
    for (let t = 0; t < 3 && lista.length < MINIMO; t++) lista = montarQuadro(livres, usadas, inimigas, 1000 + n * 7919 + t, BUSCA_MS);
    if (lista.length < MINIMO) {
      console.error(`Parei no quadro ${n + 1}: só couberam ${lista.length} palavras. Faltam palavras novas (${livres.length} livres).`);
      break;
    }
    const { linhas, dadas } = letrasDadas(lista, sorteador(n + 1));
    banco.quadros.push({ linhas, dadas });
    console.log(`quadro ${n + 1}: ${lista.length} palavras, ${cruzamentos(lista).reduce((a, b) => a + b, 0) / 2} cruzamentos, ${dadas.length} letras dadas, ${livres.length} livres`);
  }
  writeFileSync(ARQUIVO, JSON.stringify(banco, null, 1) + "\n");
}
