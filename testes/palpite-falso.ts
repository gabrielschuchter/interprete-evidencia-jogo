// Palpite errado que passa no filtro de palavras (src/motor/filtro.ts): consoante e vogal
// alternadas, uma consoante por k (depois de 20, as vogais giram). k = 0 começa com Z.
// Com a resposta, as vogais saem só das que ela tem: assim nenhuma vogal fica fora do termo e a
// regra das letras eliminadas (18/12/2026) não recusa os palpites seguintes. As consoantes mudam
// a cada k, então uma consoante eliminada não volta.
const CONSOANTES = "ZXJKWQVFGHBCDLMNPRST";
const VOGAIS = "AEIOU";

export function palpiteFalso(n: number, k = 0, resposta?: string): string {
  const daResposta = resposta ? [...new Set([...resposta.toUpperCase()].filter((l) => VOGAIS.includes(l)))].join("") : "";
  const vogais = daResposta || VOGAIS;
  const c = CONSOANTES[k % CONSOANTES.length];
  const giro = Math.floor(k / CONSOANTES.length);
  let s = "";
  for (let i = 0; i < n; i++) s += i % 2 === 0 ? c : vogais[((i >> 1) + giro) % vogais.length];
  return s;
}
