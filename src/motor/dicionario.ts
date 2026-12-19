// Dicionário do servidor (pedido do Gabriel em 19/12/2026): só aceita palavra que exista.
// Duas fontes: o VERO, verificador ortográfico do LibreOffice para o português do Brasil, com
// as regras de prefixo e sufixo dele (src/servidor/dicionario.json, gerado por
// tools/gerar-dicionario.py), e o vocabulário do próprio jogo (vocabulario.ts), que cobre termo
// técnico e estrangeirismo que o VERO não tem. Tudo sem acento e em maiúsculas.
//
// A busca segue a do hunspell sem palavras compostas: a palavra pode ser um radical, um radical
// com sufixo, com prefixo, ou com os dois quando as duas regras permitem cruzar.

/** [flag, retira, põe, condição, cruza (1 ou 0)] */
type Regra = [string, string, string, string, number];

export interface DadosDicionario {
  sufixos: Regra[];
  prefixos: Regra[];
  /** Radicais ordenados, um por linha: 1º caractere = letras repetidas da linha anterior (código - 48). */
  radicais: string;
}

interface Afixo {
  flag: string;
  retira: string;
  poe: string;
  cond: RegExp | null;
  cruza: boolean;
}

export type Verificador = (palavra: string) => boolean;

function lerRadicais(texto: string): Map<string, string> {
  const mapa = new Map<string, string>();
  let anterior = "";
  for (const linha of texto.split("\n")) {
    const comum = linha.charCodeAt(0) - 48;
    const barra = linha.indexOf("/", 1);
    const resto = barra < 0 ? linha.slice(1) : linha.slice(1, barra);
    const radical = anterior.slice(0, comum) + resto;
    mapa.set(radical, barra < 0 ? "" : linha.slice(barra + 1));
    anterior = radical;
  }
  return mapa;
}

function indexar(regras: Regra[], fim: boolean): Map<string, Afixo[]> {
  const porAfixo = new Map<string, Afixo[]>();
  for (const [flag, retira, poe, cond, cruza] of regras) {
    const afixo: Afixo = {
      flag,
      retira,
      poe,
      cond: cond ? new RegExp(fim ? `${cond}$` : `^${cond}`) : null,
      cruza: cruza === 1,
    };
    const lista = porAfixo.get(poe);
    if (lista) lista.push(afixo);
    else porAfixo.set(poe, [afixo]);
  }
  return porAfixo;
}

/** Monta o verificador do VERO. Custa uns 300 ms na primeira chamada; depois cada busca é rápida. */
export function criarVerificador(dados: DadosDicionario): Verificador {
  const radicais = lerRadicais(dados.radicais);
  const sufixos = indexar(dados.sufixos, true);
  const prefixos = indexar(dados.prefixos, false);
  const maiorSufixo = Math.max(...[...sufixos.keys()].map((k) => k.length));
  const maiorPrefixo = Math.max(...[...prefixos.keys()].map((k) => k.length));

  const temFlag = (radical: string, flag: string) => {
    const f = radicais.get(radical);
    return f !== undefined && f.includes(flag);
  };

  /** Tira um sufixo de `w`; com `pfx`, só vale sufixo que cruza e radical com as duas flags. */
  const porSufixo = (w: string, pfx: Afixo | null): boolean => {
    for (let k = 0; k <= Math.min(maiorSufixo, w.length - 1); k++) {
      const lista = sufixos.get(k === 0 ? "" : w.slice(-k));
      if (!lista) continue;
      const base = w.slice(0, w.length - k);
      for (const s of lista) {
        if (pfx && !s.cruza) continue;
        const radical = base + s.retira;
        if (s.cond && !s.cond.test(radical)) continue;
        if (pfx && pfx.cond && !pfx.cond.test(radical)) continue;
        if (temFlag(radical, s.flag) && (!pfx || temFlag(radical, pfx.flag))) return true;
      }
    }
    return false;
  };

  return (w: string) => {
    if (radicais.has(w) || porSufixo(w, null)) return true;
    for (let k = 1; k <= Math.min(maiorPrefixo, w.length - 1); k++) {
      const lista = prefixos.get(w.slice(0, k));
      if (!lista) continue;
      for (const p of lista) {
        const resto = p.retira + w.slice(k);
        if (p.cond && p.cond.test(resto) && temFlag(resto, p.flag)) return true;
        if (!p.cond && temFlag(resto, p.flag)) return true;
        if (p.cruza && porSufixo(resto, p)) return true;
      }
    }
    return false;
  };
}
