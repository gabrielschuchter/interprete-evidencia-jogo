# Decisões do protótipo

Cada linha: o que decidi, por quê, e de onde veio. Onde a decisão é de Gabriel e ainda está em aberto, o protótipo segue o padrão provisório da especificação 0.3 (03-design) e a alternativa fica pronta em `src/motor/config.ts`.

## Regras do jogo

| Decisão | Motivo | Fonte |
|---|---|---|
| Seguir a especificação e a arquitetura 0.3, não a 0.2 | Pedido da coordenação às 12:19 de 16/12 | 03-design, histórico |
| 6 tentativas; qualquer sequência de letras vale; palpite repetido não gasta tentativa | Não há dicionário de termos técnicos em português; repetir é engano, não estratégia | E7, E10, D5, P6, P7 |
| Cada palpite aceito libera a dica seguinte; sem revelar letra | Dica é a recompensa da tentativa; o guia de autoria proíbe falar de letras | E11, D6c, D6d |
| Explicação também ao perder, no mesmo cartão | Errar e depois ver a resposta ensina | D6e |
| Acento e Ç não contam; a letra com acento aparece na casa verde | Convenção do Termo; ninguém perde por acento | D5a, E5 |
| Cores em duas passadas | Letras repetidas são onde os clones erram | D6a, E8 |
| Sequência por dias jogados (errar não zera) | Jogo tranquilo; a frente 01 propõe vitórias seguidas e está em `REGRAS_FRENTE_01` | D15, E18 |
| Texto compartilhado sem link, com 🟩🟨🟥 | Site não divulgado; emoji só fora da tela | D8, D13, E20 |
| Meia-noite: partida começada ontem aceita palpite até 00:30; aba de ontem sem partida vai para hoje | Ninguém perde a partida no meio por causa do relógio | E15, arquitetura 5.2, D-N10 |
| A partida guarda a versão do termo do primeiro palpite | Correção de texto não muda o que a pessoa jogou | E27, D-N1 |

## Arquitetura no protótipo

| Decisão | Motivo | Fonte |
|---|---|---|
| Motor em TypeScript puro, sem React e sem rede; tela em React 18; página única gerada pelo Vite | O mesmo motor roda no navegador e no servidor da área de membros | Arquitetura 2 |
| No protótipo o "servidor" (`ServidorLocal`) roda no navegador, atrás da mesma interface `ApiJogos` que as rotas reais | A página publicada não pode chamar servidor. Em produção a resposta nunca vai ao navegador antes do fim (arquitetura 4); aqui ela está no código da página, e isso só vale para protótipo | Arquitetura 4 |
| Uma interface de repositório com duas implementações: aparelho e conta simulada | Trocar a conta simulada pela real não muda a tela | Brief, passo 3 |
| A conta simulada guarda num segundo espaço do próprio navegador; nada sai do aparelho | Não acessar Supabase, Clerk, Vercel nem repositórios | Brief |
| Ao entrar na conta, oferecer levar as partidas do aparelho; elas entram como APARELHO, fora do ranking | Preserva a sequência sem abrir brecha no ranking | Arquitetura 8.2 |
| Gravação por "comparar e acrescentar": só grava se o número de palpites gravados é o que a aba viu | Equivalente local da transação com a Partida travada; impede palpite depois da vitória em outra aba | Arquitetura 5.2 |
| Aba atrasada recebe o motivo `outra_aba` e a tela é refeita com o que está gravado | A pessoa vê o estado certo em vez de um erro mudo | Inferência minha |
| Retomar partida usa `reavaliar: true` (relê palpites aceitos, sem palpite novo) | Sem isso, partida de ontem com 1 palpite não poderia nem ser mostrada depois das 00:00. O contrato 5.2 não tem esse campo; está proposto no guia | Inferência minha |
| Convite da conta só na tela final, uma vez por dia (`preferencias.conviteEm`) | E23 pede convite discreto | E23 |
| Dia 1 de cada jogo = 16/12/2026; termo do dia pela agenda de `agenda.ts` | Protótipo começa no dia em que foi feito. Em produção a tabela `Agenda`, gravada pelo script de agenda, decide | Arquitetura 6 e 10, P1 |
| Agenda: dia 1 fixo como saiu em 16/12; depois a `ordem_sugerida` da frente 04 (banco 0.4.0); nenhum termo longo nos dias 1 a 3; um termo só espera quando quebraria E4 (um de 13 a 15 letras a cada dez dias) ou E17 (dois níveis 3 seguidos); longo que não cabe fica fora | Dia que já foi ao ar não muda; os dias 2 a 4 ainda não tinham ido ao ar. A ordem é da frente 04; o motor só garante as regras | E4, E17, frente 04 0.4.0, pedidos da coordenação 12:43 e 12:54 |

## Tela

| Decisão | Motivo | Fonte |
|---|---|---|
| Casa = menor entre 56 px e a largura útil dividida pelas letras; vão 4 px até 12 letras, 3 px de 13 a 15; letra em 60% da casa | Conta de E6 para 360 px | E6 |
| Termo composto vai uma palavra por linha se as casas ficariam menores que 24 px; palavra de ligação já escrita, junto da seguinte | E6, D4 | E6, D4 |
| Verde #2E7D4F, amarelo #D4A72C com borda #8A6A12 e ponto, vermelho #6E0F29 com letra a 70%; alto contraste laranja e azul | Separáveis nas simulações de daltonismo da frente 03; forma além da cor | E9, D3 |
| Revelação casa a casa, 200 ms, sem giro; nada anima com "reduzir movimento" | Design system pede movimento mínimo | D6g, E24 |
| Mensagens de vitória e derrota sem bronca: "De primeira.", "Leitura rápida."... e "O termo de hoje era X." | E12, E13 | E12, E13 |
| Referências numeradas 01, 02 com link de DOI ou PubMed; "Equipe Interprete." no fim | Nada é assinado individualmente no design system | D6f |
| Página inicial: Evidência em destaque, os outros três em lista | Carro-chefe primeiro, sem travar os outros | D2a |
| Só tema claro | O design system só define tema claro | D14 |
| Nada de função extra: sem jogar dias anteriores, sem "Meus termos", sem modo difícil | Pedido de Gabriel: mínimo de funções, cada uma bem feita | D7, D9 (pendente), preferência de Gabriel |

## Conteúdo

| Decisão | Motivo | Fonte |
|---|---|---|
| Usar `04-conteudo/dados/banco-atual.json` inteiro: 120 desafios, 150 referências, validador da frente 04 sem erros | Conteúdo real em vez de amostra | `scripts/montar-banco.py` |
| Todos os desafios estão como "rascunho"; a página avisa "Termos e explicações em revisão pela equipe" | Nenhum foi revisado pela equipe ainda | Banco da frente 04 |
| Nenhuma referência criada aqui; o teste de conteúdo confere que toda marca `[ref:...]` existe no banco e tem link | Não inventar referência | Brief |
| As 150 referências vêm marcadas como verificadas pela frente 04 (146 artigos, 2 diretrizes, 2 páginas oficiais). Não conferi uma a uma neste trabalho | Conferência é da frente de conteúdo | Banco da frente 04 |

## Visual final (plano 09, 16/12 tarde)

| Decisão | Motivo | Fonte |
|---|---|---|
| Telas refeitas pelas 13 mudanças do plano 09: duas camadas de tokens (escola, depois `--jogo-*`), Cinzel só nas casas, sem caixas, sombras nem degradês | Plano visual fechado pela frente 09 | `09-plano-visual/plano.md`, `tokens.css` |
| Nenhuma consulta de movimento reduzido no código; o comentário de `tokens.css` que citava a consulta foi reescrito para o teste de texto passar | Pedido do Gabriel (14:23) e CA-28 | `testes/estilo.test.ts` |
| Crimson clássico só em quatro lugares: dica à mostra, ponto depois do termo, barra de hoje, brasão da abertura. Links, chamadas de referência e foco usam crimson-violet; o ponto do wordmark segue o tom da marca | CA-07; `--text-accent` e `--focus-ring` são crimson clássico | `estilos.css` |
| Foco com contorno de 2 px, sem anel de sombra | O plano proíbe sombra | `estilos.css` |
| A dica pode crescer para 4 linhas em vez de cortar; antes disso a fonte desce 1 px por vez até 13 px | A dica mais longa tem 137 caracteres (nutricao-011) | `TelaJogo.tsx` |
| A página carrega o banco enxuto (sem revisão, autores, títulos de referência, tags) por um módulo virtual do Vite | O arquivo passava de 700 KB (CA-46); o teste confere que agenda, termos, dicas e explicações são iguais nos dois bancos | `src/conteudo/paraPagina.ts`, `vite.config.ts`, `testes/pagina.test.ts` |
| A abertura do dia não tem ramo de falha: some sozinha em 1,2 s | O jogo roda sem rede; não há o que falhar | `Abertura.tsx` |
| Banco 1.1.1 (duas dicas encurtadas pela frente 08) | Cabia mal em 320 px | `04-conteudo/dados/banco-atual.json` |
