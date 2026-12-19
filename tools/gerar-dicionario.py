"""Gera src/servidor/dicionario.json a partir do VERO (dados/vero/pt_BR.dic e pt_BR.aff).

O VERO é o verificador ortográfico do LibreOffice para o português do Brasil (LGPLv3 e MPL,
ver dados/vero/README_pt_BR.txt). O jogo compara tudo sem acento e em maiúsculas, então este
script tira os acentos de radicais, afixos e condições. Onde tirar o acento podia fazer o
dicionário recusar uma palavra que ele aceita (classe negada como [^ã]), a condição fica mais
larga: o erro possível é aceitar a mais, nunca recusar a mais.

Uso: python3 -I tools/gerar-dicionario.py
"""

import json
import re
import unicodedata
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
ORIGEM = RAIZ / "dados" / "vero"
DESTINO = RAIZ / "src" / "servidor" / "dicionario.json"


def sem_acento(s: str) -> str:
    s = unicodedata.normalize("NFD", s)
    return "".join(c for c in s if unicodedata.category(c) != "Mn").upper()


def letras(s: str) -> bool:
    return re.fullmatch(r"[A-Z]+", s) is not None


def condicao(c: str) -> str:
    """Condição do hunspell (., [abc], [^abc], letras) para expressão regular sem acento."""
    if c == ".":
        return ""
    saida = []
    i = 0
    while i < len(c):
        ch = c[i]
        if ch == "[":
            fim = c.index("]", i)
            dentro = c[i + 1 : fim]
            negada = dentro.startswith("^")
            if negada:
                dentro = dentro[1:]
            if negada:
                # Só nega o que não muda ao tirar o acento: [^ã] não pode passar a recusar "a".
                conj = sorted({sem_acento(x) for x in dentro if sem_acento(x) == x.upper()} - {""})
                saida.append("[^" + "".join(conj) + "]" if conj else ".")
            else:
                conj = sorted({sem_acento(x) for x in dentro} - {""})
                saida.append("[" + "".join(conj) + "]")
            i = fim + 1
        elif ch == ".":
            saida.append(".")
            i += 1
        else:
            saida.append(sem_acento(ch))
            i += 1
    return "".join(saida)


def ler_afixos():
    sfx, pfx = [], []
    for linha in (ORIGEM / "pt_BR.aff").read_text(encoding="utf-8").splitlines():
        partes = linha.split()
        if len(partes) < 5 or partes[0] not in ("SFX", "PFX"):
            continue
        tipo, flag, retira, poe, cond = partes[:5]
        retira = "" if retira == "0" else sem_acento(retira)
        poe = poe.split("/")[0]
        poe = "" if poe == "0" else sem_acento(poe)
        if not (retira == "" or letras(retira)) or not (poe == "" or letras(poe)):
            continue  # afixo com hífen ou ponto: o jogo só tem letras
        regra = [flag, retira, poe, condicao(cond)]
        (sfx if tipo == "SFX" else pfx).append(regra)
    cruzam = {}
    for linha in (ORIGEM / "pt_BR.aff").read_text(encoding="utf-8").splitlines():
        partes = linha.split()
        if len(partes) == 4 and partes[0] in ("SFX", "PFX"):
            cruzam[(partes[0], partes[1])] = partes[2] == "Y"
    for r in sfx:
        r.append(1 if cruzam.get(("SFX", r[0])) else 0)
    for r in pfx:
        r.append(1 if cruzam.get(("PFX", r[0])) else 0)
    unicos = lambda regras: [list(x) for x in dict.fromkeys(tuple(r) for r in regras)]
    return unicos(sfx), unicos(pfx)


def ler_radicais():
    radicais: dict[str, set[str]] = {}

    def por(r: str, flags: str):
        if letras(r):
            radicais.setdefault(r, set()).update(flags)

    linhas = (ORIGEM / "pt_BR.dic").read_text(encoding="utf-8-sig").splitlines()[1:]
    for linha in linhas:
        linha = linha.strip()
        if not linha:
            continue
        palavra, _, flags = linha.partition("/")
        flags = flags.replace("ý", "")  # FORBIDDENWORD: sem acento não dá para separar a forma proibida
        n = sem_acento(palavra)
        if "-" in n:
            # Termo composto: cada pedaço vale sozinho e o termo colado vale com as flexões dele.
            for p in n.split("-"):
                por(p, "")
            por(n.replace("-", ""), flags)
        else:
            por(n, flags)
    return radicais


def compactar(radicais):
    """Lista ordenada com prefixo comum: um caractere diz quantas letras repetir da anterior."""
    saida = []
    anterior = ""
    for r in sorted(radicais):
        comum = 0
        while comum < min(len(r), len(anterior), 40) and r[comum] == anterior[comum]:
            comum += 1
        flags = "".join(sorted(radicais[r]))
        saida.append(chr(48 + comum) + r[comum:] + ("/" + flags if flags else ""))
        anterior = r
    return "\n".join(saida)


def main():
    sfx, pfx = ler_afixos()
    radicais = ler_radicais()
    dados = {
        "fonte": "VERO pt_BR (LibreOffice dictionaries), LGPLv3/MPL; ver dados/vero/README_pt_BR.txt",
        "sufixos": sfx,
        "prefixos": pfx,
        "radicais": compactar(radicais),
    }
    DESTINO.write_text(json.dumps(dados, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
    print(f"{DESTINO.relative_to(RAIZ)}: {len(radicais)} radicais, {len(sfx)} sufixos, {len(pfx)} prefixos, "
          f"{DESTINO.stat().st_size // 1024} KB")


if __name__ == "__main__":
    main()
