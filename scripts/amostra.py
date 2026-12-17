# Gera a amostra provisória de desafios do protótipo, no formato do banco da frente 04.
# Referências conferidas em 16/12/2026 por um agente com as ferramentas do PubMed e o Crossref
# (relatório em 05-prototipo/docs/verificacao-referencias.md). Só entra afirmação confirmada.
import json, unicodedata, re

def norm(s):
    s = unicodedata.normalize("NFD", s)
    return "".join(c for c in s if unicodedata.category(c) != "Mn").upper()

V = {"status": "verificada", "em": "2026-12-16"}
def ref(rid, citacao, titulo, veiculo, ano, url, nota, pmid=None, doi=None, via="PubMed get_article_metadata e resumo"):
    r = {"tipo": "artigo", "citacao": citacao, "titulo": titulo, "veiculo": veiculo, "ano": ano, "url": url,
         "verificacao": {**V, "via": via, "nota": nota}}
    if pmid: r["pmid"] = pmid
    if doi: r["doi"] = doi
    return rid, r

refs = dict([
 ref("pmid-21487488", "Haidich AB. Meta-analysis in medical research. Hippokratia. 2010;14(Suppl 1):29-37.",
     "Meta-analysis in medical research.", "Hippokratia", 2010, "https://pubmed.ncbi.nlm.nih.gov/21487488/",
     "texto completo no PMC (PMC3049418): definição, Q de Cochran com alfa 0,10, I2, I2 acima de 75% substancial", pmid="21487488",
     via="PubMed get_article_metadata e texto completo no PMC"),
 ref("asa-valor-p-2016", "Wasserstein RL, Lazar NA. The ASA's statement on p-values: context, process, and purpose. Am Stat. 2016;70(2):129-33.",
     "The ASA's statement on p-values: context, process, and purpose.", "The American Statistician", 2016,
     "https://doi.org/10.1080/00031305.2016.1154108", "Crossref para metadados; seis princípios lidos no PDF publicado pela ASA; fora do PubMed",
     doi="10.1080/00031305.2016.1154108", via="Crossref e PDF da ASA"),
 ref("pmid-20091554", "Hróbjartsson A, Gøtzsche PC. Placebo interventions for all clinical conditions. Cochrane Database Syst Rev. 2010;(1):CD003974.",
     "Placebo interventions for all clinical conditions.", "Cochrane Database Syst Rev", 2010,
     "https://doi.org/10.1002/14651858.CD003974.pub3", "234 ensaios, RR 0,93 em desfechos binários, DPM -0,23 em contínuos, dor -0,28, náusea -0,25; conclusão dos autores lida",
     pmid="20091554", doi="10.1002/14651858.CD003974.pub3"),
 ref("pmid-26903338", "Singer M, Deutschman CS, Seymour CW, et al. The Third International Consensus Definitions for Sepsis and Septic Shock (Sepsis-3). JAMA. 2016;315(8):801-10.",
     "The Third International Consensus Definitions for Sepsis and Septic Shock (Sepsis-3).", "JAMA", 2016,
     "https://doi.org/10.1001/jama.2016.0287", "definição, SOFA de 2 pontos ou mais com mortalidade hospitalar acima de 10%, qSOFA com 2 de 3 critérios",
     pmid="26903338", doi="10.1001/jama.2016.0287"),
 ref("pmid-22683128", "Tabák AG, Herder C, Rathmann W, et al. Prediabetes: a high-risk state for diabetes development. Lancet. 2012;379(9833):2279-90.",
     "Prediabetes: a high-risk state for diabetes development.", "Lancet", 2012,
     "https://doi.org/10.1016/S0140-6736(12)60283-9", "5% a 10% por ano progridem, mesma proporção volta ao normal (resumo); até 70% ao longo da vida segundo painel da ADA citado no texto",
     pmid="22683128", doi="10.1016/S0140-6736(12)60283-9"),
 ref("pmid-33204386", "Cardona V, Ansotegui IJ, Ebisawa M, et al. World allergy organization anaphylaxis guidance 2020. World Allergy Organ J. 2020;13(10):100472.",
     "World allergy organization anaphylaxis guidance 2020.", "World Allergy Organ J", 2020,
     "https://doi.org/10.1016/j.waojou.2020.100472", "adrenalina IM como primeira linha, coxa anterolateral, 0,01 mg/kg até 0,5 mg, repetir a cada 5 a 15 min",
     pmid="33204386", doi="10.1016/j.waojou.2020.100472"),
 ref("pmid-26158958", "Nolen-Hoeksema S, Wisco BE, Lyubomirsky S. Rethinking rumination. Perspect Psychol Sci. 2008;3(5):400-24.",
     "Rethinking rumination.", "Perspect Psychol Sci", 2008,
     "https://doi.org/10.1111/j.1745-6924.2008.00088.x", "efeitos listados no resumo; prediz mais o início que a duração da depressão; duração só em interação com estilo cognitivo negativo",
     pmid="26158958", doi="10.1111/j.1745-6924.2008.00088.x"),
 ref("pmid-27265691", "Maslach C, Leiter MP. Understanding the burnout experience: recent research and its implications for psychiatry. World Psychiatry. 2016;15(2):103-11.",
     "Understanding the burnout experience: recent research and its implications for psychiatry.", "World Psychiatry", 2016,
     "https://doi.org/10.1002/wps.20311", "três dimensões citadas do texto completo (PMC4911781)",
     pmid="27265691", doi="10.1002/wps.20311", via="PubMed get_article_metadata e texto completo no PMC"),
 ref("pmid-30638909", "Reynolds A, Mann J, Cummings J, et al. Carbohydrate quality and human health: a series of systematic reviews and meta-analyses. Lancet. 2019;393(10170):434-45.",
     "Carbohydrate quality and human health: a series of systematic reviews and meta-analyses.", "Lancet", 2019,
     "https://doi.org/10.1016/S0140-6736(18)31809-9", "185 estudos prospectivos e 58 ensaios; redução de 15% a 30% com maior consumo (dados observacionais); maior redução com 25 a 29 g/dia; há errata no mesmo volume",
     pmid="30638909", doi="10.1016/S0140-6736(18)31809-9"),
])

NOTA = "Desafio provisório do protótipo (frente 05). Substituir pelo banco da frente 04 assim que a área tiver desafios revisados."
def desafio(id, jogo, exib, nivel, subtema, dicas, resumo, texto, pratica, refs_, motivo, ordem):
    n = norm(exib)
    letras = re.sub(r"[ \-]", "", n)
    seps = [{"posicao": i, "caractere": c} for i, c in enumerate(n) if c in " -"]
    tipos = ["categoria", "funcao", "exemplo", "contraste", "detalhe", "quase_entrega"]
    return {"id": id, "jogo": jogo, "versao": 1, "status": "rascunho", "ordem_sugerida": ordem,
            "termo": {"exibicao": exib, "normalizado": n, "tamanho": len(letras), "separadores": seps, "classe": "substantivo"},
            "nivel": nivel, "subtema": subtema, "tags": [],
            "dicas": [{"ordem": i + 1, "tipo": tipos[i], "texto": t} for i, t in enumerate(dicas)],
            "explicacao": {"resumo": resumo, "texto": texto, "na_pratica": pratica},
            "referencias": refs_, "motivo_inclusao": motivo,
            "revisao": {"criado_em": "2026-12-16", "revisado_em": "2026-12-16", "ciclos": [], "notas": [NOTA]}}

D = [
 desafio("pbe-901", "pbe", "Heterogeneidade", 2, "revisões sistemáticas", [
   "Conceito de revisões sistemáticas, usado quando vários estudos são combinados num número só.",
   "Descreve o quanto os resultados dos estudos incluídos variam além do que o acaso explicaria.",
   "Numa metanálise, um ensaio mostra benefício grande, outro nenhum e outro dano: o gráfico de floresta fica espalhado.",
   "Não é viés de publicação, que trata dos estudos que nem chegaram a ser publicados.",
   "Costuma ser medida pelo I²; acima de 75% ela é considerada substancial.",
   "O oposto de homogeneidade: resultados que não falam a mesma língua.",
  ],
  "Variação entre os resultados dos estudos de uma revisão maior do que o acaso explicaria. Quando é grande, um efeito médio único pode esconder respostas diferentes.",
  ["Uma metanálise é um procedimento estatístico que integra os resultados de vários estudos independentes. Antes de confiar no número combinado, é preciso perguntar se esses estudos medem, de fato, a mesma coisa [ref:pmid-21487488].",
   "Duas ferramentas aparecem em quase toda revisão. O teste Q de Cochran tem pouco poder com poucos estudos, por isso costuma ser lido com alfa de 0,10, não 0,05. O I² quantifica a proporção da variação que não se deve ao acaso; valores negativos viram zero, e acima de 75% a variação é considerada substancial [ref:pmid-21487488]."],
  "Antes do diamante do gráfico de floresta, olhe o I² e a dispersão dos estudos. Com variação substancial, procure a explicação (população, dose, desenho) antes de aplicar o efeito médio ao seu paciente.",
  ["pmid-21487488"], "Aparece em toda metanálise e decide se o número combinado faz sentido.", 1),
 desafio("pbe-902", "pbe", "Significância", 1, "bioestatística", [
   "Conceito de bioestatística que aparece em quase toda seção de resultados de um artigo.",
   "Indica se um resultado passou de um limiar combinado antes, em geral 5% para o valor de p.",
   "Um ensaio com 40 mil pessoas encontra diferença mínima na pressão arterial e a declara assim, com p menor que 0,001.",
   "Não informa o tamanho do efeito nem se ele importa para o paciente.",
   "Em 2016, a American Statistical Association publicou seis princípios para não abusar dela.",
   "O resultado que a alcança é chamado de estatisticamente ____, palavra da mesma família.",
  ],
  "Rótulo dado a um resultado cujo valor de p fica abaixo de um limiar escolhido, quase sempre 0,05. Diz pouco sobre o tamanho e a importância do efeito.",
  ["Em 2016, a American Statistical Association publicou seis princípios sobre o valor de p. Entre eles: o valor de p indica o quanto os dados são incompatíveis com um modelo estatístico, mas não mede a probabilidade de a hipótese estudada ser verdadeira nem a de os dados serem obra só do acaso [ref:asa-valor-p-2016].",
   "O documento afirma também que conclusões científicas e decisões não devem se basear apenas em o valor de p passar de um limiar, e que o valor de p não mede o tamanho de um efeito nem a importância de um resultado. Por si só, não é uma boa medida de evidência sobre uma hipótese [ref:asa-valor-p-2016]."],
  "Ao ler \"diferença significativa\", procure o tamanho do efeito e o intervalo de confiança. Um efeito mínimo pode ser significativo num estudo enorme, e um efeito relevante pode não ser num estudo pequeno.",
  ["asa-valor-p-2016"], "É o rótulo mais lido e mais mal interpretado de um artigo.", 2),
 desafio("pbe-903", "pbe", "Placebo", 1, "ensaios clínicos", [
   "Termo de ensaios clínicos que descreve o que o grupo de comparação pode receber.",
   "Intervenção sem princípio ativo, feita para parecer igual ao tratamento testado.",
   "Comprimido de amido com a mesma cor, o mesmo tamanho e o mesmo gosto do remédio do estudo.",
   "Não é o mesmo que nenhuma intervenção: no grupo sem tratamento, a pessoa sabe que nada recebeu.",
   "Uma revisão Cochrane de 2010 reuniu 234 ensaios que o comparavam com nenhum tratamento.",
   "Do latim, \"agradarei\". A palavra é a mesma em inglês.",
  ],
  "Intervenção sem efeito específico, idêntica na aparência ao tratamento testado. Permite separar o efeito do tratamento do efeito de ser tratado e acompanhado.",
  ["Uma revisão Cochrane comparou grupos que receberam essa intervenção com grupos sem tratamento em 234 ensaios de 60 condições. Nos desfechos binários, o risco relativo foi 0,93 (IC 95% 0,88 a 0,99), sem efeito significativo em dor ou náusea. Nos desfechos contínuos, a diferença padronizada foi de -0,23, com -0,28 para dor e -0,25 para náusea [ref:pmid-20091554].",
   "Os autores concluíram que não encontraram efeitos clínicos importantes em geral, mas que em certos contextos há influência em desfechos relatados pelo paciente, sobretudo dor e náusea. Ressalvaram que é difícil separar esse efeito do relato enviesado [ref:pmid-20091554]."],
  "Em ensaio com desfecho subjetivo, o grupo controle ativo e o cegamento importam: parte da melhora some quando a comparação é bem feita. Desconfie de efeito grande medido só por autorrelato sem controle adequado.",
  ["pmid-20091554"], "Está em todo ensaio controlado e é alvo de mitos sobre seu efeito.", 3),
 desafio("medicina-901", "medicina", "Sepse", 1, "emergência", [
   "Diagnóstico de emergência e terapia intensiva, ligado a infecção.",
   "Disfunção orgânica que ameaça a vida, causada por resposta desregulada do organismo a uma infecção.",
   "Paciente com pneumonia fica confuso, com frequência respiratória de 24 e pressão sistólica de 95 mmHg.",
   "Não é bacteremia: pode haver germe no sangue sem disfunção de órgão, e vice-versa.",
   "O consenso de 2016 usa aumento de 2 pontos ou mais no escore SOFA para defini-la.",
   "Em inglês, sepsis. A definição atual é a do terceiro consenso internacional.",
  ],
  "Disfunção orgânica ameaçadora à vida causada por resposta desregulada do hospedeiro à infecção, segundo o consenso internacional de 2016.",
  ["O terceiro consenso internacional, de 2016, trocou a ideia de inflamação sistêmica pela de disfunção orgânica. Operacionalmente, ela é identificada por aumento de 2 pontos ou mais no escore SOFA, que se associou a mortalidade hospitalar acima de 10% [ref:pmid-26903338].",
   "Fora da UTI, o mesmo documento propôs o qSOFA: ao menos 2 de 3 critérios entre frequência respiratória de 22/min ou mais, alteração do estado mental e pressão sistólica de 100 mmHg ou menos. Ele sinaliza o paciente com infecção e maior risco de evolução ruim [ref:pmid-26903338]."],
  "Em paciente com infecção, contar frequência respiratória, nível de consciência e pressão sistólica leva segundos e aponta quem precisa de avaliação de órgãos já. Estudos com definições antigas não são diretamente comparáveis aos atuais.",
  ["pmid-26903338"], "Definição mudou em 2016 e ainda convive com critérios antigos na literatura.", 1),
 desafio("medicina-902", "medicina", "Pré-diabetes", 1, "endocrinologia", [
   "Categoria diagnóstica do metabolismo da glicose, comum em atenção primária.",
   "Descreve glicemia acima do normal, mas abaixo do limiar que define a doença instalada.",
   "Exame de rotina mostra glicemia de jejum alterada e hemoglobina glicada um pouco elevada, sem sintomas.",
   "Não é a doença instalada: parte das pessoas volta à glicemia normal sem nunca progredir.",
   "Uma revisão no Lancet estima que 5% a 10% das pessoas nessa faixa progridem a cada ano.",
   "Também chamada de hiperglicemia intermediária; o nome junta um prefixo de antes à doença.",
  ],
  "Faixa de glicemia acima do normal e abaixo do limiar diagnóstico de diabetes. É um estado de risco, não uma sentença.",
  ["Segundo revisão publicada no Lancet, de 5% a 10% das pessoas nessa faixa progridem para diabetes a cada ano, e a mesma proporção volta à glicemia normal. O artigo cita ainda um painel da Associação Americana de Diabetes segundo o qual até 70% delas desenvolveriam a doença ao longo da vida [ref:pmid-22683128].",
   "O número de 70% é uma estimativa de painel citada no artigo, não um resultado próprio dele, e a progressão varia com o critério usado para definir a faixa (glicemia de jejum, teste oral ou hemoglobina glicada) [ref:pmid-22683128]."],
  "Diante do laudo, explique o risco sem alarmismo: reverter é tão frequente quanto progredir a cada ano. Ao ler estudos, confira qual critério definiu a faixa, porque ele muda o risco do grupo.",
  ["pmid-22683128"], "Diagnóstico frequente em consulta e mal explicado ao paciente.", 2),
 desafio("medicina-903", "medicina", "Anafilaxia", 2, "emergência", [
   "Emergência alérgica atendida em pronto-socorro, consultório e até na escola.",
   "Reação alérgica sistêmica grave, de início rápido, que pode matar por via aérea ou choque.",
   "Minutos depois de comer amendoim, a criança tem urticária, chiado no peito e pressão baixa.",
   "Não se trata primeiro com anti-histamínico nem corticoide: eles não substituem a droga de primeira linha.",
   "A diretriz da World Allergy Organization de 2020 recomenda adrenalina intramuscular na coxa.",
   "Em inglês, anaphylaxis. O nome sugere o contrário de proteção.",
  ],
  "Reação alérgica sistêmica grave e de início rápido. O tratamento de primeira linha é adrenalina por via intramuscular, sem demora.",
  ["A orientação de 2020 da World Allergy Organization mantém a adrenalina intramuscular como primeira linha. A aplicação é no vasto lateral, na face anterolateral da coxa, na dose de 0,01 mg/kg da solução de 1 mg/mL, até o máximo de 0,5 mg [ref:pmid-33204386].",
   "Se o quadro não responde, a dose pode ser repetida a cada 5 a 15 minutos. A diretriz traz máximos por idade: 0,5 mg para adolescentes e adultos, 0,3 mg de 6 a 12 anos e 0,15 mg de 1 a 5 anos [ref:pmid-33204386]."],
  "Diante da suspeita, aplique adrenalina intramuscular na coxa primeiro e pense em anti-histamínico depois. Atraso na adrenalina é o erro mais caro desse atendimento.",
  ["pmid-33204386"], "Erro de primeira conduta é comum e custa caro.", 3),
 desafio("psicologia-901", "psicologia", "Ruminação", 2, "processos cognitivos", [
   "Processo cognitivo estudado em depressão e ansiedade.",
   "Voltar sempre ao mesmo pensamento sobre o próprio mal-estar, sem chegar a uma ação.",
   "Depois de uma briga, a pessoa passa a noite repassando o que disse e por que se sente tão mal.",
   "Não é resolver problemas: costuma atrapalhar a busca de saídas e a ação.",
   "Revisão de 2008 mostra que ela prediz mais o início da depressão do que a duração.",
   "Vem do comportamento de bois e vacas que voltam a mastigar o que já engoliram.",
  ],
  "Modo de responder ao humor deprimido voltando repetidamente ao próprio sofrimento. Revisão de 2008 reúne evidência de que agrava a depressão.",
  ["Uma revisão de 2008 reuniu evidências de que esse estilo de pensamento agrava a depressão, aumenta o pensamento negativo, prejudica a resolução de problemas, atrapalha o comportamento instrumental e desgasta o apoio social [ref:pmid-26158958].",
   "Os autores observaram que ele prediz de forma mais consistente o início da depressão do que a duração dela. Para a duração, a predição aparece em interação com estilos cognitivos negativos. A revisão também associa o processo a outros quadros além da depressão, como ansiedade, compulsão alimentar e consumo excessivo de álcool [ref:pmid-26158958].",
   "Distrações positivas não se correlacionaram de forma consistente com menos sintomas nos estudos correlacionais, embora dezenas de experimentos mostrem que aliviam o humor deprimido no momento. A diferença entre os dois tipos de estudo é um lembrete de que associação e efeito de intervenção respondem a perguntas distintas [ref:pmid-26158958]."],
  "Ao avaliar alguém com humor deprimido, pergunte como a pessoa lida com o que sente, não só o que sente. Ensaios sobre o tema muitas vezes medem só esse processo, um desfecho intermediário.",
  ["pmid-26158958"], "Conceito central em terapias cognitivas e comum na clínica.", 1),
 desafio("psicologia-902", "psicologia", "Esgotamento", 1, "saúde do trabalhador", [
   "Termo de saúde do trabalhador e psicologia organizacional.",
   "Resposta prolongada a estressores crônicos do trabalho.",
   "Enfermeira de UTI sente-se exausta, distante dos pacientes e convencida de que seu trabalho já não rende.",
   "Não é diagnóstico de depressão, embora as duas condições possam coexistir.",
   "Maslach e Leiter descrevem três dimensões: exaustão, cinismo e sensação de ineficácia.",
   "Em inglês, burnout. Na língua portuguesa, recebe o adjetivo profissional.",
  ],
  "Resposta prolongada a estressores crônicos do trabalho, com exaustão, cinismo e sensação de ineficácia.",
  ["Maslach e Leiter, autoras do instrumento de medida mais usado no tema, descrevem três dimensões principais dessa resposta: exaustão avassaladora, sentimentos de cinismo e distanciamento do trabalho, e sensação de ineficácia e falta de realização [ref:pmid-27265691].",
   "A maior parte da pesquisa vem de ocupações de atendimento a pessoas, sobretudo da saúde. Entre as questões em aberto, as autoras citam a relação com doença mental, as tentativas de redefinir o quadro apenas como exaustão e a escassez de pesquisa avaliativa sobre intervenções para tratar ou prevenir o problema [ref:pmid-27265691].",
   "Como o objetivo do tratamento costuma ser a volta ao trabalho com bom desempenho, as autoras defendem que a psiquiatria ajude a identificar as estratégias mais eficazes para isso [ref:pmid-27265691]."],
  "Ao rastrear o quadro, avalie as três dimensões, não só o cansaço. Estudos que medem apenas exaustão capturam uma parte do construto.",
  ["pmid-27265691"], "Tema frequente em saúde, com confusão entre cansaço e síndrome.", 2),
 desafio("nutricao-901", "nutricao", "Fibra alimentar", 1, "carboidratos", [
   "Componente da dieta estudado em prevenção de doenças crônicas.",
   "Parte dos carboidratos vegetais que o intestino delgado não digere.",
   "Trocar pão branco por integral e incluir feijão e frutas com casca aumenta o consumo diário dela.",
   "Não é o mesmo que índice glicêmico: são medidas diferentes da qualidade do carboidrato.",
   "Meta-análises no Lancet viram maior redução de risco com 25 a 29 g por dia.",
   "Em inglês, dietary fiber. Está no rótulo, logo abaixo dos carboidratos.",
  ],
  "Carboidratos vegetais que o intestino delgado não digere. Maior consumo se associa a menos mortalidade e doenças crônicas em estudos observacionais.",
  ["Uma série de revisões sistemáticas no Lancet reuniu 185 estudos prospectivos e 58 ensaios. Comparando quem mais consumia com quem menos consumia, os estudos observacionais mostraram reduções de 15% a 30% em mortalidade geral e cardiovascular, doença coronariana, AVC, diabetes tipo 2 e câncer colorretal [ref:pmid-30638909].",
   "A maior redução de risco apareceu com 25 a 29 g por dia, e as curvas de dose e resposta sugerem benefício ainda maior acima disso. A certeza da evidência foi classificada como moderada [ref:pmid-30638909]."],
  "A associação vem sobretudo de coortes: quem come mais desse componente difere em outros hábitos. Ainda assim, chegar perto de 25 g por dia é uma meta concreta para orientar.",
  ["pmid-30638909"], "Exemplo de termo composto para testar a grade com duas palavras.", 99),
]

banco = {"referencias": refs, "desafios": D, "pendencias": [
  "Amostra provisória da frente 05: só cobre lacunas enquanto a frente 04 entrega os lotes. Não publicar.",
 ], "candidatos": []}
json.dump(banco, open("/home/user/proto/src/conteudo/amostra-provisoria.json", "w"), ensure_ascii=False, indent=1)
print(len(D), "desafios")
