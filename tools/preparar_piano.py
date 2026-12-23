"""Gera src/ui/sons-piano.ts com as notas de piano gravadas da Cruzada (22/12/2026).

Origem: piano vertical do VSCO 2 Community Edition, de Sam Gossner / Versilian Studios
(https://github.com/sgossner/VSCO-2-CE, pasta Keys/Upright Piano), CC0 1.0. As gravações em WAV
vieram dos pacotes npm @minicut/music-samples-1 e -2. Registro em docs/registro-de-sons.md.

Uso: python3 -I tools/preparar_piano.py <pasta com os Player_dyn2_rr1_*.wav> (pede ffmpeg)

Cada nota: mono, 24 kHz, 1,5 s, agudos amaciados, pico igual em todas, fim esmaecido, MP3 de
48 kbit/s em base64. A afinação medida vai junto, para a página corrigir a altura ao tocar.
"""
import base64
import subprocess
import sys
from pathlib import Path

import numpy as np

TAXA = 24000
DUR = 1.5
# Arquivo do pacote e nota MIDI: um a cada 8 semitons, então nenhuma muda mais de 4 ao tocar.
NOTAS = {"014": 49, "018": 57, "022": 65, "026": 73, "030": 81}


def ffmpeg(args: list[str], entrada: bytes | None = None) -> bytes:
    return subprocess.run(["ffmpeg", "-v", "error", *args], input=entrada, capture_output=True, check=True).stdout


def afinacao(x: np.ndarray, midi: int) -> float:
    """Nota MIDI exata: pico do espectro a menos de meio semitom da fundamental esperada."""
    n = 2**19
    trecho = x[TAXA // 20 : TAXA // 20 + TAXA]
    s = np.abs(np.fft.rfft(trecho * np.hanning(len(trecho)), n))
    f = np.fft.rfftfreq(n, 1 / TAXA)
    esperada = 440 * 2 ** ((midi - 69) / 12)
    faixa = (f > esperada * 0.972) & (f < esperada * 1.029)
    return 69 + 12 * float(np.log2(f[faixa][np.argmax(s[faixa])] / 440))


def main() -> None:
    pasta = Path(sys.argv[1])
    linhas = []
    for nome, midi in NOTAS.items():
        arquivo = pasta / f"Player_dyn2_rr1_{nome}.wav"
        cru = ffmpeg(["-i", str(arquivo), "-t", "3", "-af", "highpass=f=70,lowpass=f=5200:p=1", "-ac", "1", "-ar", str(TAXA), "-f", "f32le", "-"])
        x = np.frombuffer(cru, "<f4").astype(np.float64)
        inicio = max(0, int(np.argmax(np.abs(x) > 0.08 * np.abs(x).max())) - TAXA // 500)
        x = x[inicio : inicio + int(TAXA * DUR)].copy()
        x[: TAXA // 500] *= np.linspace(0, 1, TAXA // 500)
        x *= np.minimum(1, np.linspace(DUR / 0.6, 0, len(x))) ** 1.5
        x *= 10 ** (-3 / 20) / np.abs(x).max()
        mp3 = ffmpeg(["-f", "f32le", "-ar", str(TAXA), "-ac", "1", "-i", "-", "-b:a", "48k", "-f", "mp3", "-"], x.astype("<f4").tobytes())
        exata = afinacao(x, midi)
        print(nome, midi, round(exata, 2), len(mp3))
        linhas.append(f'  [{exata:.2f}, "{base64.b64encode(mp3).decode()}"],')
    destino = Path(__file__).resolve().parent.parent / "src/ui/sons-piano.ts"
    destino.write_text(
        "// GERADO por tools/preparar_piano.py. Não editar à mão.\n"
        "// Piano vertical do VSCO 2 Community Edition, CC0 1.0. Ver docs/registro-de-sons.md.\n"
        "/** [nota MIDI medida, MP3 em base64], do grave ao agudo. */\n"
        "export const PIANO: [number, string][] = [\n" + "\n".join(linhas) + "\n];\n"
    )


if __name__ == "__main__":
    main()
