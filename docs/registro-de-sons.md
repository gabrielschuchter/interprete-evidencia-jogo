# Registro de sons

| Som | Onde | Origem | Licença |
|---|---|---|---|
| Toques de tecla (8 pares de descida e subida) | `src/ui/sons-teclas.ts`, gerado por `tools/preparar_teclas.py` | Gravação "ikki68 Aurora, hand-lubed WS Brown", de Reina0613 no Freesound (https://freesound.org/s/709460/), cortada em toques pelo projeto Patter (https://github.com/SupernovaIa/patter, `Resources/Packs/creamy`; créditos em `tools/REFERENCES.md` de lá) | CC0 1.0 (domínio público; crédito por cortesia) |
| Piano vertical (5 notas) | `src/ui/sons-piano.ts`, gerado por `tools/preparar_piano.py` | VSCO 2 Community Edition, de Sam Gossner / Versilian Studios (https://github.com/sgossner/VSCO-2-CE), pasta `Keys/Upright Piano`; os WAV vieram dos pacotes npm `@minicut/music-samples-1` e `-2` | CC0 1.0 (domínio público; crédito por cortesia) |
| Marimba, papel, baques graves | `src/ui/som.ts` | Sintetizados no navegador (Web Audio) | Código do projeto |

Uso no jogo: letra, apagar, enviar, recusa, toque de botão, chave e casa vermelha usam os toques gravados (com altura e filtro variando). Cores verde e amarela, dica, vitória, derrota, janelas e cópia são sintetizados.

## Cruzada

Funções `cz*` em `src/ui/som.ts`; o Evidência não usa nenhuma delas.

| Momento | Som |
|---|---|
| Letra | tecla gravada; a que enche a palavra desce mais fundo |
| Tecla sem efeito | toque abafado |
| Setas; trocar de sentido na mesma casa | tique leve; dois estalos, agudo na horizontal e grave na vertical |
| Palavra certa | uma nota por letra, junto com a casa que acende, até o degrau daquela palavra na escala do dia |
| Um terço e dois terços do quadro | o acorde da palavra ganha mais uma nota |
| Conferir sem erro; letra revelada | duas notas calmas; papel e nota baixa |
| Quadro cheio com erro | três notas que quase chegam |
| Quadro completo | a escala do dia inteira, uma nota por palavra, e o acorde final |
