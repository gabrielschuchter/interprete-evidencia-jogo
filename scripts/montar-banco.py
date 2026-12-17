"""Monta src/conteudo/banco.json a partir da frente 04 (04-conteudo).

Regra (README da frente 04): o protótipo lê dados/banco-atual.json, que já está no formato
do schema. Se ele não existir, usa os lotes de rascunhos/; se não houver nada para um jogo,
usa a amostra provisória do protótipo e marca o jogo em "provisorio".
Antes de copiar, roda o validador da frente 04 e para se houver erro.
"""
import glob, json, os, subprocess, sys

RAIZ = os.environ.get("RAIZ_04", "/mnt/project-files/jogos-interprete/04-conteudo")
AQUI = os.path.dirname(os.path.abspath(__file__))
AMOSTRA = os.path.join(AQUI, "..", "src", "conteudo", "amostra-provisoria.json")
SAIDA = os.path.join(AQUI, "..", "src", "conteudo", "banco.json")
JOGOS = ["pbe", "nutricao", "medicina", "psicologia"]

def ler(p):
    with open(p, encoding="utf-8") as f:
        return json.load(f)

def validar(p):
    r = subprocess.run([sys.executable, "-I", "scripts/validar.py", p, "--rascunho"], cwd=RAIZ, capture_output=True, text=True)
    print(r.stdout.strip().splitlines()[-1] if r.stdout.strip() else r.stderr)
    if r.returncode != 0 and " 0 erros" not in r.stdout:
        sys.exit(f"validador da frente 04 achou erros em {p}")

atual = os.path.join(RAIZ, "dados", "banco-atual.json")
if os.path.exists(atual):
    validar(atual)
    b = ler(atual)
    b["desafios"] = [d for d in b["desafios"] if d.get("status") != "retirado"]
    b["provisorio"] = {j: not any(d["jogo"] == j for d in b["desafios"]) for j in JOGOS}
    b["fontes"] = {j: ["dados/banco-atual.json"] for j in JOGOS}
else:
    b = {"referencias": {}, "desafios": [], "provisorio": {}, "fontes": {}}
    amostra = ler(AMOSTRA)
    for jogo in JOGOS:
        lotes = sorted(glob.glob(f"{RAIZ}/rascunhos/{jogo}-lote*.json"))
        fonte = lotes and lotes or None
        if fonte:
            for p in lotes:
                d = ler(p)
                for x in d["desafios"]:
                    if x["jogo"] == jogo and x.get("status") != "retirado":
                        b["desafios"].append(x)
                        for r in x["referencias"]:
                            b["referencias"][r] = d["referencias"][r]
            b["fontes"][jogo] = [os.path.relpath(p, RAIZ) for p in lotes]
        else:
            for x in amostra["desafios"]:
                if x["jogo"] == jogo:
                    b["desafios"].append(x)
                    for r in x["referencias"]:
                        b["referencias"][r] = amostra["referencias"][r]
            b["fontes"][jogo] = ["amostra-provisoria (protótipo)"]
        b["provisorio"][jogo] = not fonte

with open(SAIDA, "w", encoding="utf-8") as f:
    json.dump(b, f, ensure_ascii=False, indent=1)
n = {j: sum(1 for d in b["desafios"] if d["jogo"] == j) for j in JOGOS}
print("banco.json:", n, len(b["referencias"]), "referências; provisório:", b["provisorio"])
