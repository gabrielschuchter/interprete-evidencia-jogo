# Jogos do dia

Quatro jogos diários (Evidência: Prática baseada em evidências, Nutrição, Medicina, Psicologia): um termo por dia, seis tentativas, uma dica do Crivo por tentativa e, no fim, a explicação com referências.

Versão aberta, sem cadastro e sem barra lateral. Gera um HTML de arquivo único (`dist/index.html`) mais uma função (`api/jogo.mjs`) que a Vercel publica a cada push na `main`. O progresso fica no `localStorage` do aparelho; não há conta nem ranking.

## Servidor do jogo

A página não leva o banco. Ela pede à função `GET /api/jogo?acao=...` o desafio do dia, a avaliação de cada palpite e, só no fim da partida, a resposta e a explicação. O dia segue o relógio do servidor no fuso de São Paulo: a página acerta o próprio relógio pela hora que vem em cada resposta, então o fuso e a hora do aparelho não mudam o dia, e dia futuro não abre nem pelo acervo. Não há banco de dados: a agenda sai do `banco.json` e das datas em `src/servidor/jogo.ts`.

O código do servidor (`src/servidor/http.ts`) só usa `Request` e `Response`, o padrão da web, e `api/jogo.mjs` exporta `{ fetch }`. Roda na Vercel com domínio próprio (o domínio da Hostinger só aponta o DNS para a Vercel) e em qualquer hospedagem que aceite esse formato. `npm run dev` e `npm run preview` atendem `/api/jogo` pelo mesmo código. Depois de mudar banco, motor ou servidor, rode `npm run api` (um teste avisa se esquecer).

Os alunos têm uma cópia do mesmo jogo dentro da área de membros (`interprete-area-de-membros`, pasta `jogos-diarios/`, rota `/jogos`). Mudanças de jogo ou de banco precisam ir para as duas. Diferenças desta cópia: sem o botão que abre a barra lateral da área e sem o script que leva o HTML para lá.

## Publicar

```sh
npm install
npm test          # testes do motor, do conteúdo e da tela
npm run tipos     # TypeScript
npm run api       # gera api/jogo.mjs (servidor com o banco)
npm run build     # gera dist/index.html
git push          # main publica sozinha na Vercel
```

## Pastas

| Pasta | O quê |
|---|---|
| `src/motor/` | Regras: cores, acentos, molde do termo, dia de São Paulo, sequência, estatística |
| `src/app/sessao.ts` | Liga tela, salvamento e o dia: retomar partida, gravar palpite, meia-noite |
| `src/servidor/` | Servidor do jogo: agenda, banco e o tratador HTTP |
| `src/persistencia/` | Salvamento no aparelho e o cliente do servidor (`api-http.ts`) |
| `src/ui/` | Tela em React; tokens em `src/ui/tokens.css` |
| `src/conteudo/banco.json` | Banco de desafios e referências (gerado por `scripts/montar-banco.py` a partir do pacote de conteúdo, que não está neste repositório) |
| `tools/crivo_svg.py` | Gera o contorno com pelagem do Crivo usado em `src/ui/icones.tsx` |
