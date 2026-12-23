# Jogos do dia

Quatro jogos diários (Evidência: Prática baseada em evidências, Nutrição, Medicina, Psicologia): um termo por dia, seis tentativas, uma dica do Crivo por tentativa e, no fim, a explicação com referências.

Mais a Cruzada: uma palavra cruzada grande por dia, só de prática baseada em evidências.

Versão aberta, sem cadastro e sem barra lateral. Gera um HTML de arquivo único (`dist/index.html`) mais uma função (`api/jogo.mjs`) que a Vercel publica a cada push na `main`. O progresso fica no `localStorage` do aparelho; não há conta nem ranking.

## Servidor do jogo

A página não leva o banco. Ela pede à função `GET /api/jogo?acao=...` o desafio do dia, a avaliação de cada palpite e, só no fim da partida, a resposta e a explicação. O dia segue o relógio do servidor no fuso de São Paulo: a página acerta o próprio relógio pela hora que vem em cada resposta, então o fuso e a hora do aparelho não mudam o dia, e dia futuro não abre nem pelo acervo. Não há banco de dados: a agenda sai do `banco.json` e das datas em `src/servidor/jogo.ts`.

O código do servidor (`src/servidor/http.ts`) só usa `Request` e `Response`, o padrão da web, e `api/jogo.mjs` exporta `{ fetch }`. Roda na Vercel com domínio próprio (o domínio da Hostinger só aponta o DNS para a Vercel) e em qualquer hospedagem que aceite esse formato. `npm run dev` e `npm run preview` atendem `/api/jogo` pelo mesmo código. Depois de mudar banco, motor ou servidor, rode `npm run api` (um teste avisa se esquecer).

Os alunos têm uma cópia do mesmo jogo dentro da área de membros (`interprete-area-de-membros`, pasta `jogos-diarios/`, rota `/jogos`). Mudanças de jogo ou de banco precisam ir para as duas. Diferenças desta cópia: sem o botão que abre a barra lateral da área e sem o script que leva o HTML para lá.

## Cruzada

Um quadro 11 x 11 por dia. `src/conteudo/cruzada.json` guarda as palavras (grafia, pistas, explicação) e os quadros prontos, na ordem dos dias; o dia 1 é `LANCAMENTO_CRUZADA`, em `src/servidor/cruzada.ts`. Depois do último quadro a lista recomeça.

A semana começa leve: o servidor acrescenta letras prontas conforme o dia (`LETRAS_NO_DIA`, 17 na segunda, uma ou duas a menos por dia, só as do quadro no domingo). O aparelho guarda, na mesma chave da partida, o primeiro fechamento de cada quadro (`fechadas`) e o caderno de palavras (`termos`); os dois só crescem, e recomeçar um quadro não mexe neles.

Só entra palavra que é termo de PBE, do básico ao intermediário, e a pista parte do uso dela em PBE. Se a ligação precisa ser forçada, a palavra fica fora. Os testes barram as que já saíram e pista sem nada de pesquisa ou clínica, mas quem escreve relê cada uma.

Para acrescentar quadros, inclua palavras novas em `palavras` e rode `npm run cruzada -- 7` (monta mais 7 sem mexer nos que existem) e `npm run api`. O montador só aceita quadro ligado, com cada palavra cruzando pelo menos duas outras, uma letra pronta em cada palavra e 10 quadros de descanso antes de uma palavra voltar, com outra pista. `testes/cruzada.test.ts` confere isso e a redação: nenhuma resposta do Evidência, pista de até 90 caracteres, sem a raiz da resposta.

A página recebe o desenho, as pistas e as letras prontas. Quem confere é o servidor, e as explicações só chegam com o quadro inteiro certo.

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
