# Guia para implementar na área de membros

Para quem vai levar o jogo para o monorepo da área de membros (Next.js, Clerk, Prisma sobre o Supabase). A arquitetura é a da 03-design v0.3; este guia diz o que do protótipo se aproveita, o que se troca e o que falta decidir.

## 1. O que se aproveita como está

| Peça | Arquivo | Vai para |
|---|---|---|
| Motor (cores, normalização, molde, dia de São Paulo, sequência, estatística) | `src/motor/*.ts` menos `servidor.ts` | Pacote `packages/jogos-nucleo` |
| Regras do servidor (o que vale, meia-noite, dicas liberadas, explicação montada) | `src/motor/servidor.ts`, função `palpiteSync` | Route handler `POST /api/jogos/{jogo}/palpites` |
| Tela | `src/ui/*` | Rota pública `/jogos` em `apps/app` |
| Sessão (retomar, gravar, outra aba) | `src/app/sessao.ts` | Cliente da rota `/jogos` |
| Formato do aparelho (versão 2, só fatos) | `src/persistencia/formato.ts` | Igual |
| Cliente das rotas | `src/persistencia/api-remota.ts` | Igual |
| Modelos | `implementacao/prisma/jogos.prisma` | `schema.prisma` |
| Migração, trava da agenda, guarda de palpites, ranking, RLS | `implementacao/supabase/0001_jogos.sql` | Migração (Prisma ou Supabase, uma só) |
| Testes | `testes/*`, `implementacao/supabase/teste.sql`, `teste-concorrencia.sh` | CI |

## 2. O que se troca

1. **Servidor no navegador → rotas.** Em `src/ui/main.tsx`, trocar `new ServidorLocal(...)` por `new ApiRemota("/api/jogos", () => temSessaoClerk)`. O banco de termos sai da página: `banco.json` não pode ir no pacote do navegador em produção, porque traz as respostas.
2. **Conta simulada → conta real.** `RepositorioContaSimulada` vira um repositório que chama `GET /api/jogos/estado`, `POST /api/jogos/importar` e grava pelo próprio `POST /palpites`. A interface `Repositorio` não muda.
3. **Agenda na hora → tabela `Agenda`.** `desafioDoDia` monta a agenda com `montarAgenda` (`src/motor/agenda.ts`) a cada chamada; em produção a mesma função roda no script de agenda (arquitetura 10, passo 3) e grava a tabela `Agenda` (P1). Os dias já publicados entram como `DIAS_PUBLICADOS`; em produção esse papel é da trava da tabela `Agenda`.
4. **Ranking.** A tela mostra só a pessoa; a view `RankingMensal` já calcula pontos de todos.

## 3. Nomes que mudam entre protótipo e rotas

`ApiRemota` traduz; o resto do código não vê diferença.

| Protótipo (tela, motor) | Rotas (arquitetura 5) |
|---|---|
| `verde`, `amarelo`, `vermelho` | `certa`, `deslocada`, `ausente` |
| `valido` | `aceito` |
| `palpite_repetido` | `repetido` |
| `segmentos: [{tipo: "letras", tamanho}]` | `molde: [{tipo: "palavra", tamanho}]` |
| `dicas: string[]` | `dicas: [{ordem, texto}]` |

## 4. O que o protótipo acrescenta ao contrato 5.2 (decidir antes de implementar)

- **`reavaliar: true`** no corpo, sem palpite novo: relê a partida para retomar depois de recarregar. Só muda a regra da meia-noite (partida de ontem com 1 palpite pode ser mostrada). Com conta, o servidor já tem os palpites e pode responder pelo `GET /estado`; então o campo só é necessário sem conta.
- **`verdesExibicao`** na resposta: a letra com acento nas casas verdes (E5). Não revela nada além da letra já acertada. Sem ele, a casa mostra a letra digitada.
- **`versaoDesafio`** em `hoje` e na resposta, para a linha "Corrigido em" (D-N1).
- **`outra_aba`**: com conta, quando a transação vê mais palpites do que a aba mandou, responder `aceito: false` com esse motivo e o estado gravado. A trigger `Palpite_guarda` já levanta esse erro como segunda barreira.

## 5. Gravar palpite com conta (arquitetura 5.2)

Numa transação:

1. `select ... from "Partida" where "membroId" = $1 and "agendaId" = $2 for update` (cria a partida se não existe, com `versaoDesafio` do desafio atual).
2. Se `terminadaEm` não é nulo: recusar `partida_encerrada`.
3. Contar palpites; avaliar o novo com o motor sobre os gravados (nunca sobre a lista do navegador).
4. Inserir `Palpite` com `ordem = n + 1`; se ganhou ou chegou a 6, gravar `terminadaEm`.

No Prisma: `prisma.$transaction(async (tx) => { await tx.$queryRaw\`select id from "Partida" where id = ${id} for update\`; ... })`. A trigger do banco recusa o que escapar disso.

## 6. Testes que ainda faltam

- Ponta a ponta num telefone de verdade (D-N18): abrir, digitar e enviar um palpite, ver cores e a dica seguinte. Não rodou aqui (ver `ciclos.md`, ciclo 6).
- Os da arquitetura 12 que dependem do servidor real: limite de chamadas, importação com palpites adulterados, segunda conta no mesmo aparelho, agenda de 60 dias.

## 7. Decisões abertas que mudam código

| Questão | Onde muda | Padrão no protótipo |
|---|---|---|
| D1 nome do jogo e das versões | `src/ui/textos.ts` | Evidência, Nutrição, Medicina, Psicologia |
| D3 / Q1 cor de "não existe" | `estilos.css` | Vermelho #6E0F29 |
| D4 palavras de ligação já escritas | `motor/termo.ts` | Sim |
| D5 / Q3 dicionário | `config.ts`, `exigirDicionario` | Não |
| D7 / Q5 jogar dias anteriores | não existe | Não |
| D8 link no texto compartilhado | `config.ts`, `linkCompartilhar` | Sem link |
| D9 "Meus termos" | não existe | Não |
| D10 nome no ranking | `PreferenciaJogo.aparecerNoRanking` | Não aparece |
| D11 onde o jogo mora | rotas | `/jogos` dentro de `apps/app` |
| D14 modo escuro | `estilos.css` | Só claro |
| D15 sequência | `config.ts`, `sequencia` | Dias jogados |
| Q7 da frente 01 (ranking congelado na comunidade) | ranking | Ranking existe, só da própria pessoa na tela |
