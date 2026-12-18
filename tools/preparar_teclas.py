"""Gera src/ui/sons-teclas.ts com os toques de tecla gravados (pedido do Gabriel, 18/12/2026).

Origem: gravação CC0 "ikki68 Aurora, hand-lubed WS Brown", de Reina0613 no Freesound
(https://freesound.org/s/709460/), já cortada em toques de descida e subida pelo projeto Patter
(https://github.com/SupernovaIa/patter, pasta Resources/Packs/creamy). Registro em
docs/registro-de-sons.md.

Uso: python3 -I tools/preparar_teclas.py <pasta do pacote creamy>

Cada toque: mono, 24 kHz, 16 bits, até 90 ms, fim com 8 ms de esmaecimento, pico igualado em
-3 dBFS. Saem em WAV dentro de base64; a página decodifica com decodeAudioData, sem baixar nada.
"""
import base64
import io
import json
import sys
import wave
from pathlib import Path

import numpy as np

TAXA = 24000
MAX_MS = 90
FADE_MS = 8
# Descidas com o ataque mais limpo e o corpo mais grave do pacote (centroide abaixo de 5 kHz).
TOQUES = ["down-01", "down-02", "down-05", "down-07", "down-09", "down-11", "down-21", "down-22"]


def ler(caminho: Path) -> tuple[np.ndarray, int]:
    with wave.open(str(caminho)) as w:
        if w.getsampwidth() != 2:
            raise SystemExit(f"{caminho}: esperado 16 bits")
        x = np.frombuffer(w.readframes(w.getnframes()), dtype="<i2").astype(np.float64) / 32768
        if w.getnchannels() > 1:
            x = x.reshape(-1, w.getnchannels()).mean(axis=1)
        return x, w.getframerate()


def reamostrar(x: np.ndarray, de: int, para: int) -> np.ndarray:
    if de == para:
        return x
    # Passa-baixa simples (janela de Hann) antes de reduzir a taxa, para não dobrar agudos.
    corte = 0.45 * para / de
    n = 63
    t = np.arange(n) - (n - 1) / 2
    h = np.sinc(2 * corte * t) * np.hanning(n)
    h /= h.sum()
    y = np.convolve(x, h, mode="same")
    pos = np.arange(0, len(y) - 1, de / para)
    return np.interp(pos, np.arange(len(y)), y)


def tratar(x: np.ndarray, taxa: int) -> bytes:
    y = reamostrar(x, taxa, TAXA)
    y = y - y.mean()
    y = y[: int(TAXA * MAX_MS / 1000)]
    f = int(TAXA * FADE_MS / 1000)
    y[-f:] *= np.linspace(1, 0, f)
    y *= 10 ** (-3 / 20) / max(1e-9, np.abs(y).max())
    buf = io.BytesIO()
    with wave.open(buf, "wb") as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(TAXA)
        w.writeframes((np.clip(y, -1, 1) * 32767).astype("<i2").tobytes())
    return buf.getvalue()


def main() -> None:
    pasta = Path(sys.argv[1])
    pacote = json.loads((pasta / "pack.json").read_text())
    if pacote["source"]["license"] != "CC0-1.0":
        raise SystemExit("licença do pacote não é CC0")
    pares = {t["down"].removesuffix(".wav"): t["up"].removesuffix(".wav") for t in pacote["takes"]}
    saida = []
    for nome in TOQUES:
        baixo = tratar(*ler(pasta / f"{nome}.wav"))
        cima = tratar(*ler(pasta / f"{pares[nome]}.wav"))
        saida.append((base64.b64encode(baixo).decode(), base64.b64encode(cima).decode()))
    destino = Path(__file__).resolve().parent.parent / "src/ui/sons-teclas.ts"
    linhas = [
        "// Gerado por tools/preparar_teclas.py; não editar à mão.",
        "// Toques de tecla gravados: CC0, Reina0613 no Freesound (https://freesound.org/s/709460/),",
        "// cortados pelo projeto Patter. Registro em docs/registro-de-sons.md.",
        "/** Pares [descida, subida] de toques, WAV mono de 24 kHz em base64. */",
        "export const TECLAS: readonly (readonly [string, string])[] = [",
    ]
    linhas += [f'  ["{b}", "{c}"],' for b, c in saida]
    linhas += ["];", ""]
    destino.write_text("\n".join(linhas))
    print(f"{destino}: {len(saida)} toques, {destino.stat().st_size // 1024} KB")


if __name__ == "__main__":
    main()
