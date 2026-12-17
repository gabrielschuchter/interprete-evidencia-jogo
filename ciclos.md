# Ciclos de teste

Cada ciclo: o que foi testado, o que quebrou, o que mudou. A lista de aderência ao pedido de Gabriel está no fim e foi refeita no último ciclo.

Comando que repete tudo: `npm test` (339 testes, 9 arquivos) e `npm run tipos`. Banco: `psql -f implementacao/supabase/0001_jogos.sql`, depois `teste.sql` e `teste-concorrencia.sh`.

## Ciclo 1. Motor e regras da especificação 0.2

- Testado: cores em duas passadas (DESFECHO e EVIDENTE, letras repetidas, termo composto), acentos e Ç, dia civil de São Paulo com aparelho em UTC, Lisboa e Tóquio, sequência, estatística, regras da frente 01 isoladas em `config.ts`.
- Quebrou: texto vindo do banco em NFD comparado com teclado em NFC; cor do teclado sobrescrita por cor pior.
- Mudou: normalização única em `normalizar.ts`; teclado guarda a melhor cor por letra.
- Resultado: 112 testes passando.

## Ciclo 2. Especificação e arquitetura 0.3

- Testado: partida começada às 23:50 e terminada às 00:20 vale; palpite de ontem às 00:31 é recusado; aba de ontem sem partida começada vai para o termo de hoje; a partida guarda `versaoDesafio`; duas abas mandando palpite ao mesmo tempo; palpite depois da vitória em outra aba.
- Quebrou: o primeiro teste de concorrência esperava dois palpites gravados. A regra certa (arquitetura 5.2) é recusar a aba atrasada.
- Mudou: gravação por comparar e acrescentar (`acrescentarPalpite` com o número esperado de palpites). A aba atrasada recebe "Esta partida mudou em outra aba" e a tela é refeita com o que está gravado.

## Ciclo 3. Tela nos quatro jogos, em largura de celular (360 px, DOM simulado)

- Testado em cada jogo, de ponta a ponta pelo teclado da tela: Como jogar na primeira visita; palpite incompleto recusado; palpite errado com cores e rótulo de leitura de tela; dica 2 aparece; repetido recusado; vitória em 2 com "Leitura rápida."; termo com acento; explicação com referências numeradas, links e assinatura; Copiar resultado; convite da conta; teclado some. Também derrota em 6, recarregar a página no meio, alto contraste salvo, entrada na conta simulada com importação e ranking.
- Quebrou: testes estouravam o tempo por esperar a animação de 200 ms por casa.
- Mudou: o teste liga "reduzir movimento", como faria quem prefere sem animação.

## Ciclo 4. Grade (E6) e conteúdo

- Testado: tamanho da casa contra a tabela de E6 em 360 px (5, 9, 12 e 15 letras); termo composto quebra por palavra; os 120 desafios como o jogo os mostra (6 dicas em ordem, nenhuma dica contém o termo, letras do termo batem com o normalizado, toda marca `[ref:...]` existe e tem link).
- Quebrou: a letra ocupava 50% da casa; E6 pede cerca de 60%.
- Mudou: letra em 60%. Com 15 letras em 360 px a casa fica com 19,6 px e a letra com cerca de 12 px, como prevê E6. Em 320 px a casa cai para 16,9 px (letra de 10 px): apertado, a conferir no aparelho.
- Achado para a frente 04 e para a agenda: no banco atual, 21 dos 120 termos têm 13 a 15 letras, e o Evidência tinha 6 seguidos na ordem sugerida (dias 25 a 30). E4 pede no máximo um a cada dez dias. Corrigido no ciclo 7.

## Ciclo 5. Banco de dados

- Testado num Postgres 16 local e vazio: migração aplica limpa; id da agenda incoerente recusado; troca do termo de hoje e apagar dia passado recusados; `anulado` pode mudar; palpite fora de ordem, repetido, com caractere inválido ou depois da vitória recusado; palpite não se edita; uma partida por membro por dia; ranking só com partida da conta (APARELHO e equipe de conteúdo fora); papéis `anon` e `authenticated` não leem nada. Concorrência real com duas sessões: a segunda espera a trava e é recusada, fica 1 palpite.
- Quebrou: `force row level security` também bloquearia o dono das tabelas, que é como o Prisma conecta.
- Mudou: só `enable`; a barreira contra o navegador continua.

## Ciclo 6. Navegador de verdade

- Não deu. O navegador local não está instalado aqui e a instalação foi negada pelo modo automático; o navegador na nuvem não abre páginas do claude.ai. O teste de ponta a ponta no celular (D-N18) fica para a primeira abertura da página publicada num telefone.
- O que cobre a falta: os 9 testes de tela rodam o React de verdade num DOM simulado com 360 px de largura, clicando no teclado da tela.

## Ciclo 7. Agenda de cada jogo (E4 e E17)

- Pedido da coordenação: respeitar no máximo um termo longo (13 a 15 letras) a cada dez dias.
- Mudou: a ordem dos dias deixou de ser a ordem sugerida do banco. `src/motor/agenda.ts` monta a agenda: ordem sugerida, um termo longo assim que a janela de dez dias deixa (nunca nos dias 1 a 4), dois níveis 3 nunca em dias seguidos. Os dias 1 a 4 não mudaram, então quem já jogou hoje continua no mesmo termo.
- Testado: em qualquer janela de 10 dias de cada jogo há no máximo 1 termo longo; nenhum termo repete; nenhum par de níveis 3 seguidos.
- Resultado com o banco atual:

| Jogo | Dias cobertos sem quebrar E4 | Termos longos que sobram | Termos curtos que faltam para 30 dias |
|---|---|---|---|
| Evidência | 25 | 5 | 5 |
| Nutrição | 28 | 2 | 2 |
| Medicina | 30 | 0 | 0 |
| Psicologia | 28 | 2 | 2 |

Faltam 9 termos curtos (4 a 12 letras) para os quatro jogos terem 30 dias. No protótipo, depois do último dia a agenda recomeça do dia 1.

## Ciclo 8: banco 0.3.0 da frente 04, ordem dela

- Pedido da coordenação: puxar o banco 0.3.0 (9 termos curtos novos), seguir a `ordem_sugerida` dele e manter os dias 1 a 4 de hoje.
- Mudou: `montarAgenda` agora segue a ordem da frente 04 ao pé da letra. Os dias 1 a 4 ficam fixos em `DIAS_PUBLICADOS`. Um termo só espera quando quebraria E4 (um longo a cada dez dias) ou E17 (dois níveis 3 seguidos); aí sai o seguinte que cabe.
- Testado: dias 1 a 4 iguais aos da estreia; E4 em qualquer janela de 10 dias; sem repetição; sem níveis 3 seguidos. 361 testes passam.
- Resultado:

| Jogo | Termos no banco | Dias na agenda | Fora da agenda (longos que quebrariam E4) |
|---|---|---|---|
| Evidência | 35 | 30 | 5 |
| Nutrição | 32 | 30 | 2 |
| Medicina | 30 | 29 | 1 (Anticoagulação) |
| Psicologia | 32 | 29 | 3 |

- Medicina e psicologia ficam com 29 dias porque a própria `ordem_sugerida` põe dois termos longos a menos de 10 dias um do outro: medicina nos dias 23 e 30, psicologia nos dias 27 e 30. O do dia 30 espera e não sobra termo curto depois dele. Para fechar 30 dias, a frente 04 precisa de um termo curto a mais em cada um desses jogos, ou trocar a posição de um dos longos.
- Nutrição: como o dia 3 de hoje (nutricao-001) é diferente do dia 3 da ordem nova (Ultraprocessado), o Ultraprocessado saiu no dia 5 e o Realimentação, que vinha no 13, esperou até o 15.

## Ciclo 9: banco 0.4.0 da frente 04

- Pedido da coordenação: puxar o banco 0.4.0 (ordem corrigida, nenhum termo longo nos dias 1 a 3, dicas revisadas) e seguir a ordem dele.
- A ordem nova troca os termos dos dias 1 a 4 nos quatro jogos. Só o dia 1 (16/12) foi ao ar; os dias 2 a 4 ainda não. Decisão: manter o dia 1 de cada jogo como saiu (Cegamento, Creatina, Febre, Ansiedade) e seguir a ordem da 0.4.0 a partir do dia 2. Antes eu travava os dias 1 a 4; agora `DIAS_PUBLICADOS` tem só o dia 1.
- O motor passou a garantir também a regra nova: nenhum termo de 13 a 15 letras nos dias 1 a 3 (`PRIMEIRO_DIA_COM_LONGO = 4`).
- O teste da frente 01 "próximos 60 dias têm desafio" passou a usar o banco real em vez da amostra provisória, que só tem termos longos e não cabe mais nos dias 1 a 3. A amostra não entra na página desde que os quatro jogos têm conteúdo da frente 04.
- Resultado: 30 dias em cada jogo, 365 testes passam.

| Jogo | Termos | Dias | Termos longos nos dias | Fora da agenda |
|---|---|---|---|---|
| Evidência | 35 | 30 | 8, 18, 28 | 5 |
| Nutrição | 32 | 30 | 5, 15, 25 | 2 |
| Medicina | 30 | 30 | 5, 18, 29 | 0 |
| Psicologia | 32 | 30 | 6, 17, 28 | 2 |

- Os longos andaram um dia em Evidência, nutrição e psicologia porque o termo do dia 1 que ficou no ar empurra a ordem em uma posição até o lugar dele na ordem nova.

## Ciclo 10: banco 1.0.0 da frente 04

- Pedido da coordenação: puxar a 1.0.0 (129 desafios, dicas revisadas, mesmo formato), mantendo o termo do dia 1.
- Validador da frente 04: 0 erros, 0 avisos. Ordem igual à da 0.4.0: mesma agenda do ciclo 9, 30 dias nos 4 jogos. 365 testes passam.

## Ciclo 11: banco 1.0.1 (errata)

- Só mudou o desafio Anabolismo (nutricao-024, versão 2) e as referências ligadas a ele; ordem igual. Validador: 0 erros, 0 avisos. Mesma agenda, 365 testes passam.

## Ciclo 12: banco 1.1.0 (revisão de redação)

- 111 dos 129 desafios mudaram só no texto; termos, ordem e referências iguais. Validador: 0 erros, 0 avisos. Mesma agenda, 365 testes passam. Visual e microcópia da página não mudaram (ficam para o plano visual).

## Aderência ao pedido de Gabriel (refeita no ciclo 5)

## Ciclo 10: visual final (plano 09) e banco 1.1.1

- 405 testes passam (12 arquivos); `tsc` sem erro; página de 548 KB (168 KB comprimida).
- Testes novos: os 10 tamanhos do plano (320x448 a 1440x810, mais dois deitados) conferem modo da tela, altura de tecla, linhas de dica e casa entre 16 e 64 px; abertura do dia aparece uma vez e não volta na recarga; Esc e voltar do navegador fecham a folha; endereço vazio abre o primeiro jogo não terminado; texto do CSS (classes de cor, raio, sem sombra, sem degradê, sem movimento reduzido); banco enxuto igual ao completo em 60 dias x 4 jogos.
- Não verificado aqui, por falta de navegador real: desenho de verdade, fontes carregadas, animações a olho, medição pelo ResizeObserver, áreas seguras do iPhone, zoom de 200%, contraste com axe e as capturas do CA-47. No happy-dom a grade usa a caixa estimada pela tabela do plano.

| Pedido (mensagens de 16/12, 11:40 e 11:49) | Situação | Onde |
|---|---|---|
| Jogo diário no estilo do Termo, termo de tamanho variável em caixinhas | Feito; 4 a 15 letras no banco, motor aceita compostos e hífen | `Grade.tsx`, `motor/termo.ts` |
| Verde, amarelo e vermelho | Feito, com marca de forma no amarelo, vermelho mais apagado e modo de alto contraste | `estilos.css`, E9 |
| Dica inicial do conceito e uma dica por tentativa | Feito; "Dica n de 6", anteriores recolhidas | `TelaJogo.tsx` |
| Explicação baseada em evidência, com referências, ao ganhar e ao perder | Feito; referências numeradas com DOI ou PMID, só as verificadas pela frente 04 | `CartaoExplicacao` |
| Um por dia | Feito; dia civil de São Paulo, troca à meia-noite com tolerância até 00:30 | `motor/dia.ts`, `servidor.ts` |
| Quatro jogos, mesmo motor: PBE (carro-chefe), nutrição, medicina, psicologia | Feito; Evidência primeiro na página inicial | `Inicio.tsx` |
| Nível tranquilo | Em parte: errar termina com a explicação, sem bronca; o banco tem 24 termos de nível 3 de 120, mistura 40/40/20 da E17 | conteúdo da frente 04 |
| Jogar sem conta com salvamento local | Feito | `persistencia/repositorio.ts` |
| Com conta da área de membros, salvar na nuvem e ranking | Simulado no aparelho; SQL, RLS e cliente da API escritos e testados, desligados | `implementacao/`, `api-remota.ts` |
| Design system do Interprete | Feito com o "Interprete."; o "Interprete (jogo)" é do RPG | `docs/design-system.md` |
| Documentar decisão e motivo para implementar na área de membros | Feito | `decisoes.md`, `guia-de-implementacao.md` |
| Ciclos de iteração e teste | 10 ciclos registrados acima; o do navegador real ficou pendente | este arquivo |

## Banco 1.1.3: dicas em frases completas (17/12/2026)

- Pedido de Gabriel: dicas sem frase cortada ("Indicador usado em saúde pública" virou "É um indicador usado em saúde pública"), com artigo e verbo, e sem pronome que entregue o gênero da resposta quando havia saída natural ("esse número", "essa medida", "isso").
- Mudou: texto das 774 dicas (129 desafios). Termo, ordem, tipo, números, referências e explicação ficaram iguais. Cada desafio ganhou a nota "ciclo12" em `revisao.notas`.
- Testado: validador da frente 04 com 0 erros e 0 avisos (uma dica que continha um trecho do termo foi trocada), limite de 140 caracteres, `npm test` (422 testes) e `npm run tipos`.
- O mesmo `banco.json` foi para o repositório da versão pública (interprete-evidencia-jogo).

## Banco 1.2.0: regra do tamanho e 24 desafios novos (17/12/2026)

- Pedido de Gabriel: o tamanho da grade só ajuda a pensar quando existem outros chutes plausíveis com o mesmo número de letras. Cada desafio agora guarda, em `ambiguidade.concorrentes`, de 8 a 16 chutes que as dicas 1 e 2 sugerem, listados sem olhar o tamanho, e em `ambiguidade.mesmo_tamanho` quantos têm o tamanho da resposta.
- Agenda (`motor/agenda.ts`): com 2 ou mais, dia normal; com 1, dia difícil (nunca nos dias 1 a 3 e no máximo um a cada 10 dias); com 0, fora da agenda. Substitui a E4 (termos de 13 a 15 letras).
- Trava do pacote: `revisao.selo` liga termo, dicas e lista de chutes. Mudar um sem rever os outros quebra `testes/tamanho.test.ts`; depois de rever o pacote, `npm run selar -- <id>`.
- Gabriel liberou mexer também nos dias que já tinham ido ao ar (só ele jogou). A agenda recomeçou do zero e a chave do aparelho virou `agenda-3`, para o salvamento antigo não conflitar.
- Conserto: pbe-019 (dica 2) e pbe-035 (dica 1) reescritas para abrir chutes do mesmo tamanho; listas completadas com chutes plausíveis que faltavam. Resultado: 129 + 24 = 153 desafios; 23 dias difíceis; 1 desafio fora (pbe-026).
- Novos (6 por jogo), com referência conferida no PubMed e texto limitado ao que o resumo diz: PBE 036 a 041, Nutrição 033 a 038, Medicina 031 a 036, Psicologia 033 a 038. Entram nas posições 4, 9, 14, 19, 24 e 29 de cada jogo.
- Dias por jogo antes de repetir: PBE 37, Nutrição 35, Medicina 36, Psicologia 33. Os dias difíceis que não cabem na janela de 10 dias esperam em `foraDaAgenda`.
- Testado: validador da frente 04 (modo rascunho) com 0 erros e 0 avisos; o modo completo só acusa o schema antigo, que não conhece `ambiguidade`, `selo`, `fontes` e `provisorio`. `npm test` com 623 testes, `npm run tipos` e `npm run build`.
