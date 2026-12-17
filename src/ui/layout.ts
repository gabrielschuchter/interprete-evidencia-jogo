// Medidas da tela de jogo (plano visual da frente 09, seções 2.1, 3 e 3.1).
// Função pura para os testes e para estimar a casa quando a grade não está sendo medida;
// na tela real a casa sai da medição do contêiner da grade (Grade.tsx).
import { useEffect } from "react";

export type Modo = "normal" | "compacto" | "deitado";

export interface Medidas {
  modo: Modo;
  margem: number;
  corpoDica: number;
  linhasDica: number;
  teclaAlt: number;
  teclaLarg: number;
  /** Altura que sobra para a grade. */
  alturaGrade: number;
  /** Largura útil da coluna do jogo. */
  larguraUtil: number;
  vao: number;
  casa: number;
}

const COLUNA_MAX = 520;
export const CASA_MAX = 64;
export const CASA_MIN = 16;

export const ehDeitado = (largura: number, alturaUtil: number) => largura > alturaUtil && alturaUtil < 560;
export const modoDe = (largura: number, alturaUtil: number): Modo =>
  ehDeitado(largura, alturaUtil) ? "deitado" : alturaUtil < 620 ? "compacto" : "normal";

/** Casa que cabe numa caixa: N casas e (palavras − 1) vãos de 0,45 casa na largura, 6 linhas na altura. */
export function casaQueCabe(largura: number, altura: number, n: number, palavras = 1, vao = 5, linhas = 6): number {
  const unidades = n + 0.45 * (palavras - 1);
  const porLargura = (largura - (n - 1) * vao) / unidades;
  const porAltura = (altura - (linhas - 1) * vao) / linhas;
  return Math.max(0, Math.floor(Math.min(CASA_MAX, porLargura, porAltura)));
}

export function medidas(largura: number, alturaUtil: number, n: number, palavras = 1): Medidas {
  if (ehDeitado(largura, alturaUtil)) {
    const esq = Math.min(largura * 0.52, COLUNA_MAX);
    const margem = 16;
    const cw = esq - 2 * margem;
    const corpoDica = cw < 340 ? 15 : 16;
    const linhasDica = 2;
    const dica = linhasDica * Math.round(corpoDica * 1.35);
    const vao = 4;
    const alturaGrade = alturaUtil - 40 - dica - 28 - (4 + 4 + 8);
    const dir = largura - esq - 24;
    const teclaAlt = Math.min(48, (alturaUtil - 2 * 5 - 24) / 3);
    return {
      modo: "deitado",
      margem,
      corpoDica,
      linhasDica,
      teclaAlt,
      teclaLarg: (dir - 9 * 4) / 10,
      alturaGrade,
      larguraUtil: cw,
      vao,
      casa: casaQueCabe(cw, alturaGrade, n, palavras, vao),
    };
  }
  const compacto = alturaUtil < 620;
  const col = Math.min(largura, COLUNA_MAX);
  const margem = largura < 360 ? 12 : 16;
  const cw = col - 2 * margem;
  const corpoDica = cw < 340 ? 15 : cw >= 470 ? 17 : 16;
  const linhasDica = 3;
  const dica = linhasDica * Math.round(corpoDica * 1.35);
  const cab = compacto ? 40 : 48;
  const pontos = compacto ? 28 : 32;
  const teclaAlt = compacto ? 42 : Math.max(44, Math.min(0.07 * alturaUtil, 58));
  const vaoFileira = compacto ? 5 : 6;
  const teclado = 3 * teclaAlt + 2 * vaoFileira;
  const vao = compacto ? 4 : 5;
  const vaos = compacto ? 4 + 8 + 12 + 8 : 8 + 8 + 12 + 8;
  const alturaGrade = alturaUtil - cab - dica - pontos - teclado - vaos;
  return {
    modo: compacto ? "compacto" : "normal",
    margem,
    corpoDica,
    linhasDica,
    teclaAlt,
    teclaLarg: (col - 12 - 9 * 4) / 10,
    alturaGrade,
    larguraUtil: cw,
    vao,
    casa: casaQueCabe(cw, alturaGrade, n, palavras, vao),
  };
}

/** Altura útil da janela: a área visível de fato (no celular, sem a barra do navegador). */
export function alturaUtilDaJanela(): number {
  if (typeof window === "undefined") return 800;
  return Math.round(window.visualViewport?.height ?? window.innerHeight);
}

/**
 * Marca o modo da tela no <html> (data-modo) e publica as medidas que o CSS usa:
 * margem lateral, corpo da dica, linhas da dica, altura e largura das teclas.
 */
export function aplicarModo(largura: number, alturaUtil: number) {
  const m = medidas(largura, alturaUtil, 5);
  const html = document.documentElement;
  html.dataset.modo = m.modo;
  const s = html.style;
  s.setProperty("--margem", `${m.margem}px`);
  s.setProperty("--dica-corpo", `${m.corpoDica}px`);
  s.setProperty("--dica-linhas", String(m.linhasDica));
  s.setProperty("--tecla-alt", `${Math.floor(m.teclaAlt)}px`);
  s.setProperty("--altura-util", `${alturaUtil}px`);
  return m;
}

export function useModoDaTela() {
  useEffect(() => {
    const f = () => aplicarModo(window.innerWidth, alturaUtilDaJanela());
    f();
    window.addEventListener("resize", f);
    window.visualViewport?.addEventListener("resize", f);
    window.addEventListener("orientationchange", f);
    return () => {
      window.removeEventListener("resize", f);
      window.visualViewport?.removeEventListener("resize", f);
      window.removeEventListener("orientationchange", f);
    };
  }, []);
}
