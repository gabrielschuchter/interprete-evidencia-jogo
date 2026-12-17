// Palpite errado que passa no filtro de palavras (src/motor/filtro.ts): consoante e vogal
// alternadas, uma consoante por k (depois de 20, as vogais giram). k = 0 começa com Z.
const CONSOANTES = "ZXJKWQVFGHBCDLMNPRST";
const VOGAIS = "AEIOU";

export function palpiteFalso(n: number, k = 0): string {
  const c = CONSOANTES[k % CONSOANTES.length];
  const giro = Math.floor(k / CONSOANTES.length);
  let s = "";
  for (let i = 0; i < n; i++) s += i % 2 === 0 ? c : VOGAIS[((i >> 1) + giro) % VOGAIS.length];
  return s;
}
