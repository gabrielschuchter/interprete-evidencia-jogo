# Jogos do dia

Quatro jogos diários (Evidência: Prática baseada em evidências, Nutrição, Medicina, Psicologia): um termo por dia, seis tentativas, uma dica do Crivo por tentativa e, no fim, a explicação com referências.

Versão aberta, sem cadastro e sem barra lateral. Gera um HTML de arquivo único (`dist/index.html`) que a Vercel publica como página estática a cada push na `main`. O progresso fica no `localStorage` do aparelho; não há conta nem ranking.

Os alunos têm uma cópia do mesmo jogo dentro da área de membros (`interprete-area-de-membros`, pasta `jogos-diarios/`, rota `/jogos`). Mudanças de jogo ou de banco precisam ir para as duas. Diferenças desta cópia: sem o botão que abre a barra lateral da área e sem o script que leva o HTML para lá.

## Publicar

```sh
npm install
npm test          # testes do motor, do conteúdo e da tela
npm run tipos     # TypeScript
npm run build     # gera dist/index.html
git push          # main publica sozinha na Vercel
```

## Pastas

| Pasta | O quê |
|---|---|
| `src/motor/` | Regras: cores, acentos, molde do termo, dia de São Paulo, sequência, estatística |
| `src/app/sessao.ts` | Liga tela, salvamento e o dia: retomar partida, gravar palpite, meia-noite |
| `src/persistencia/` | Salvamento no aparelho; o cliente das rotas remotas existe mas está desligado |
| `src/ui/` | Tela em React; tokens em `src/ui/tokens.css` |
| `src/conteudo/banco.json` | Banco de desafios e referências (gerado por `scripts/montar-banco.py` a partir do pacote de conteúdo, que não está neste repositório) |
| `tools/crivo_svg.py` | Gera o contorno com pelagem do Crivo usado em `src/ui/icones.tsx` |
