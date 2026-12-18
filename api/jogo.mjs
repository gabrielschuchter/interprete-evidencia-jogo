// GERADO por scripts/montar-api.mjs (npm run api). Não editar à mão.
// fontes: e8459688af460eef
// src/conteudo/banco.json
var banco_default = {
  versao: "1.2.2",
  gerado_em: "2026-12-18",
  observacao: "Gerado por scripts/consolidar.py a partir dos rascunhos. Ver README.md e revisoes.md.",
  regras_de_jogo: {
    tentativas_max: 6,
    dicas_por_desafio: 6,
    normalizacao: "Mai\xFAsculas; acentos e cedilha removidos (NFD sem marcas); s\xF3 A-Z nas casas jog\xE1veis; h\xEDfen e espa\xE7o s\xE3o separadores fixos.",
    marcador_referencia: "\\[ref:([a-z0-9-]+)\\] dentro de explicacao.texto, resumo ou na_pratica; o id aponta para a chave em referencias."
  },
  jogos: [
    {
      id: "pbe",
      nome: "Evid\xEAncia",
      carro_chefe: true,
      escopo: "Sa\xFAde, medicina e pr\xE1tica baseadas em evid\xEAncias, epidemiologia cl\xEDnica e bioestat\xEDstica cl\xEDnica."
    },
    {
      id: "nutricao",
      nome: "Nutri\xE7\xE3o",
      carro_chefe: false,
      escopo: "Nutri\xE7\xE3o cl\xEDnica e esportiva, alimentos e nutrientes, metabolismo, avalia\xE7\xE3o nutricional, alimenta\xE7\xE3o e sa\xFAde p\xFAblica."
    },
    {
      id: "medicina",
      nome: "Medicina",
      carro_chefe: false,
      escopo: "Cl\xEDnica m\xE9dica geral, sinais e sintomas, condi\xE7\xF5es comuns, farmacologia cl\xEDnica b\xE1sica, preven\xE7\xE3o e seguran\xE7a do paciente."
    },
    {
      id: "psicologia",
      nome: "Psicologia",
      carro_chefe: false,
      escopo: "Psicologia cl\xEDnica e da sa\xFAde, aprendizagem e comportamento, cogni\xE7\xE3o, emo\xE7\xE3o e psicoterapias com evid\xEAncia."
    }
  ],
  referencias: {
    "ms-guia-alimentar-2014": {
      tipo: "diretriz",
      citacao: "Brasil. Minist\xE9rio da Sa\xFAde. Guia alimentar para a popula\xE7\xE3o brasileira. 2. ed. Bras\xEDlia: Minist\xE9rio da Sa\xFAde; 2014.",
      autores: "Brasil. Minist\xE9rio da Sa\xFAde",
      titulo: "Guia alimentar para a popula\xE7\xE3o brasileira. 2\xAA edi\xE7\xE3o.",
      veiculo: "Minist\xE9rio da Sa\xFAde",
      ano: 2014,
      url: "https://www.gov.br/secretariageral/pt-br/consea/acervo/publicacoes/alimentacao-adequada-e-saudavel/guia-alimentar-para-a-populacao-brasileira-2014.pdf",
      acessado_em: "2026-12-16",
      verificacao: {
        status: "verificada",
        via: "WebFetch do PDF (c\xF3pia no gov.br)",
        em: "2026-12-16",
        nota: "defini\xE7\xE3o de ultraprocessados, quatro categorias e regra de ouro lidas no texto; o PDF do bvsms.saude.gov.br n\xE3o abriu"
      }
    },
    "oms-aleitamento-wpro": {
      tipo: "pagina_oficial",
      citacao: "World Health Organization. Regional Office for the Western Pacific. Breastfeeding [p\xE1gina tem\xE1tica]. Manila: WHO WPRO [acesso em 16 dez 2026].",
      autores: "World Health Organization, Regional Office for the Western Pacific",
      titulo: "Breastfeeding",
      veiculo: "WHO Western Pacific, health topics",
      ano: 2026,
      url: "https://www.who.int/westernpacific/health-topics/breastfeeding",
      acessado_em: "2026-12-16",
      verificacao: {
        status: "verificada",
        via: "WebFetch",
        em: "2026-12-16",
        nota: "descri\xE7\xE3o do colostro, in\xEDcio na primeira hora e exclusividade at\xE9 6 meses lidos na p\xE1gina; a p\xE1gina n\xE3o mostra data de atualiza\xE7\xE3o (ano 2026 tirado do rodap\xE9)"
      }
    },
    "oms-sodio-2026": {
      tipo: "pagina_oficial",
      citacao: "World Health Organization. Sodium reduction [fact sheet]. Geneva: WHO; 2026 [atualizada em 11 maio 2026; acesso em 16 dez 2026].",
      autores: "World Health Organization",
      titulo: "Sodium reduction",
      veiculo: "WHO fact sheets",
      ano: 2026,
      url: "https://www.who.int/news-room/fact-sheets/detail/sodium-reduction",
      acessado_em: "2026-12-16",
      verificacao: {
        status: "verificada",
        via: "WebFetch",
        em: "2026-12-16",
        nota: "meta de <2000 mg de s\xF3dio (<5 g de sal), m\xE9dia global de 4278 mg/dia em 2021, fontes e substitutos com pot\xE1ssio lidos na p\xE1gina de 11/05/2026"
      }
    },
    "pmid-10088984": {
      tipo: "artigo",
      citacao: "Salminen JK, Saarij\xE4rvi S, A\xE4rel\xE4 E, Toikka T, Kauhanen J. Prevalence of alexithymia and its association with sociodemographic variables in the general population of Finland. J Psychosom Res. 1999;46(1):75-82.",
      autores: "Salminen JK, Saarij\xE4rvi S, A\xE4rel\xE4 E, Toikka T, Kauhanen J",
      titulo: "Prevalence of alexithymia and its association with sociodemographic variables in the general population of Finland.",
      veiculo: "J Psychosom Res",
      ano: 1999,
      pmid: "10088984",
      doi: "10.1016/s0022-3999(98)00053-1",
      url: "https://doi.org/10.1016/s0022-3999(98)00053-1",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-16",
        nota: "t\xEDtulo, autores, revista, ano, volume, p\xE1ginas e DOI conferidos; resumo lido; 1.285 pessoas, TAS-20, 13%, 17% e 10%"
      }
    },
    "pmid-10365981": {
      tipo: "artigo",
      citacao: "Hellerstein MK. De novo lipogenesis in humans: metabolic and regulatory aspects. Eur J Clin Nutr. 1999;53 Suppl 1:S53-65.",
      autores: "Hellerstein MK",
      titulo: "De novo lipogenesis in humans: metabolic and regulatory aspects.",
      veiculo: "Eur J Clin Nutr",
      ano: 1999,
      pmid: "10365981",
      doi: "10.1038/sj.ejcn.1600744",
      url: "https://doi.org/10.1038/sj.ejcn.1600744",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-16",
        nota: "t\xEDtulo, autor, ano, volume, p\xE1ginas e DOI conferidos; resumo lido"
      }
    },
    "pmid-10922423": {
      tipo: "artigo",
      citacao: "Suissa S, Ernst P, Benayoun S, Baltzan M, Cai B. Low-dose inhaled corticosteroids and the prevention of death from asthma. N Engl J Med. 2000;343(5):332-6.",
      autores: "Suissa S, Ernst P, Benayoun S, Baltzan M, Cai B",
      titulo: "Low-dose inhaled corticosteroids and the prevention of death from asthma.",
      veiculo: "N Engl J Med",
      ano: 2e3,
      pmid: "10922423",
      doi: "10.1056/NEJM200008033430504",
      url: "https://doi.org/10.1056/NEJM200008033430504",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-16",
        nota: "t\xEDtulo, autores, revista, ano, volume, p\xE1ginas e DOI conferidos; resumo lido; 30.569 indiv\xEDduos, RR 0,79 e risco ap\xF3s suspens\xE3o tirados do resumo"
      }
    },
    "pmid-11015800": {
      tipo: "artigo",
      citacao: "McLellan AT, Lewis DC, O'Brien CP, Kleber HD. Drug dependence, a chronic medical illness: implications for treatment, insurance, and outcomes evaluation. JAMA. 2000;284(13):1689-95.",
      autores: "McLellan AT, Lewis DC, O'Brien CP, Kleber HD",
      titulo: "Drug dependence, a chronic medical illness: implications for treatment, insurance, and outcomes evaluation.",
      veiculo: "JAMA",
      ano: 2e3,
      pmid: "11015800",
      doi: "10.1001/jama.284.13.1689",
      url: "https://doi.org/10.1001/jama.284.13.1689",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-16",
        nota: "t\xEDtulo, autores, revista, ano, volume, p\xE1ginas e DOI conferidos; resumo lido"
      }
    },
    "pmid-11809274": {
      tipo: "artigo",
      citacao: "Grimes DA, Schulz KF. Descriptive studies: what they can and cannot do. Lancet. 2002;359(9301):145-9.",
      autores: "Grimes DA, Schulz KF",
      titulo: "Descriptive studies: what they can and cannot do.",
      veiculo: "Lancet",
      ano: 2002,
      pmid: "11809274",
      doi: "10.1016/S0140-6736(02)07373-7",
      url: "https://doi.org/10.1016/S0140-6736(02)07373-7",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-16",
        nota: "t\xEDtulo, autores, revista, ano, volume, p\xE1ginas e DOI conferidos; resumo lido"
      }
    },
    "pmid-11812579": {
      tipo: "artigo",
      citacao: "Grimes DA, Schulz KF. Bias and causal associations in observational research. Lancet. 2002;359(9302):248-52.",
      autores: "Grimes DA, Schulz KF",
      titulo: "Bias and causal associations in observational research.",
      veiculo: "Lancet",
      ano: 2002,
      pmid: "11812579",
      doi: "10.1016/S0140-6736(02)07451-2",
      url: "https://doi.org/10.1016/S0140-6736(02)07451-2",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-16",
        nota: "t\xEDtulo, autores, revista, ano, volume, p\xE1ginas e DOI conferidos; resumo lido"
      }
    },
    "pmid-11830217": {
      tipo: "artigo",
      citacao: "Grimes DA, Schulz KF. Cohort studies: marching towards outcomes. Lancet. 2002;359(9303):341-5.",
      autores: "Grimes DA, Schulz KF",
      titulo: "Cohort studies: marching towards outcomes.",
      veiculo: "Lancet",
      ano: 2002,
      pmid: "11830217",
      doi: "10.1016/S0140-6736(02)07500-1",
      url: "https://doi.org/10.1016/S0140-6736(02)07500-1",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-16",
        nota: "t\xEDtulo, autores, revista, ano, volume, p\xE1ginas e DOI conferidos; resumo lido"
      }
    },
    "pmid-11830606": {
      tipo: "artigo",
      citacao: "Black WC, Haggstrom DA, Welch HG. All-cause mortality in randomized trials of cancer screening. J Natl Cancer Inst. 2002;94(3):167-73.",
      autores: "Black WC, Haggstrom DA, Welch HG",
      titulo: "All-cause mortality in randomized trials of cancer screening.",
      veiculo: "J Natl Cancer Inst",
      ano: 2002,
      pmid: "11830606",
      doi: "10.1093/jnci/94.3.167",
      url: "https://doi.org/10.1093/jnci/94.3.167",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-16",
        nota: "t\xEDtulo, autores, revista, ano, volume, p\xE1ginas e DOI conferidos; resumo lido; n\xFAmeros (12 ensaios, 5 em dire\xE7\xF5es opostas, 7 inconsistentes) tirados do resumo"
      }
    },
    "pmid-11879884": {
      tipo: "artigo",
      citacao: "Schulz KF, Grimes DA. Blinding in randomised trials: hiding who got what. Lancet. 2002;359(9307):696-700.",
      autores: "Schulz KF, Grimes DA",
      titulo: "Blinding in randomised trials: hiding who got what.",
      veiculo: "Lancet",
      ano: 2002,
      pmid: "11879884",
      doi: "10.1016/S0140-6736(02)07816-9",
      url: "https://doi.org/10.1016/S0140-6736(02)07816-9",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-16",
        nota: "t\xEDtulo, autores, ano, volume, p\xE1ginas e DOI conferidos; resumo lido"
      }
    },
    "pmid-11897304": {
      tipo: "artigo",
      citacao: "Grimes DA, Schulz KF. Uses and abuses of screening tests. Lancet. 2002;359(9309):881-4.",
      autores: "Grimes DA, Schulz KF",
      titulo: "Uses and abuses of screening tests.",
      veiculo: "Lancet",
      ano: 2002,
      pmid: "11897304",
      doi: "10.1016/S0140-6736(02)07948-5",
      url: "https://doi.org/10.1016/S0140-6736(02)07948-5",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-16",
        nota: "t\xEDtulo, autores, revista, ano, volume, p\xE1ginas e DOI conferidos; resumo lido; PubMed registra corre\xE7\xE3o publicada em Lancet. 2008;371(9629):1998"
      }
    },
    "pmid-12111919": {
      tipo: "artigo",
      citacao: "Higgins JP, Thompson SG. Quantifying heterogeneity in a meta-analysis. Stat Med. 2002;21(11):1539-58.",
      autores: "Higgins JP, Thompson SG",
      titulo: "Quantifying heterogeneity in a meta-analysis.",
      veiculo: "Stat Med",
      ano: 2002,
      pmid: "12111919",
      doi: "10.1002/sim.1186",
      url: "https://doi.org/10.1002/sim.1186",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-16",
        nota: "t\xEDtulo, autores, revista, ano, volume, p\xE1ginas e DOI conferidos; resumo lido"
      }
    },
    "pmid-12606176": {
      tipo: "artigo",
      citacao: "Geddes JR, Carney SM, Davies C, Furukawa TA, Kupfer DJ, Frank E, et al. Relapse prevention with antidepressant drug treatment in depressive disorders: a systematic review. Lancet. 2003;361(9358):653-61.",
      autores: "Geddes JR, Carney SM, Davies C, et al.",
      titulo: "Relapse prevention with antidepressant drug treatment in depressive disorders: a systematic review.",
      veiculo: "Lancet",
      ano: 2003,
      pmid: "12606176",
      doi: "10.1016/S0140-6736(03)12599-8",
      url: "https://doi.org/10.1016/S0140-6736(03)12599-8",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-16",
        nota: "t\xEDtulo, autores, revista, ano, volume, p\xE1ginas e DOI conferidos; resumo lido; n\xFAmeros (31 ensaios, 4.410 participantes, redu\xE7\xE3o de 70% nas chances, 41% vs 18%) tirados do resumo"
      }
    },
    "pmid-1302471": {
      tipo: "artigo",
      citacao: "Mackowiak PA, Wasserman SS, Levine MM. A critical appraisal of 98.6 degrees F, the upper limit of the normal body temperature, and other legacies of Carl Reinhold August Wunderlich. JAMA. 1992;268(12):1578-80.",
      autores: "Mackowiak PA, Wasserman SS, Levine MM",
      titulo: "A critical appraisal of 98.6 degrees F, the upper limit of the normal body temperature, and other legacies of Carl Reinhold August Wunderlich.",
      veiculo: "JAMA",
      ano: 1992,
      pmid: "1302471",
      url: "https://pubmed.ncbi.nlm.nih.gov/1302471/",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-16",
        nota: "t\xEDtulo, autores, revista, ano, volume e p\xE1ginas conferidos (registro sem DOI no PubMed); resumo lido; n\xFAmeros (148 adultos, 36,8 \xB0C, 37,7 \xB0C, nadir 6 h, pico 16 a 18 h) do resumo"
      }
    },
    "pmid-14507948": {
      tipo: "artigo",
      citacao: "Wells PS, Anderson DR, Rodger M, Forgie M, Kearon C, Dreyer J, et al. Evaluation of D-dimer in the diagnosis of suspected deep-vein thrombosis. N Engl J Med. 2003;349(13):1227-35.",
      autores: "Wells PS, Anderson DR, Rodger M, Forgie M, Kearon C, Dreyer J, et al",
      titulo: "Evaluation of D-dimer in the diagnosis of suspected deep-vein thrombosis.",
      veiculo: "N Engl J Med",
      ano: 2003,
      pmid: "14507948",
      doi: "10.1056/NEJMoa023153",
      url: "https://doi.org/10.1056/NEJMoa023153",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-16",
        nota: "t\xEDtulo, autores, revista, ano, volume, p\xE1ginas e DOI conferidos; resumo lido; 530 + 566 pacientes, 0,4% e 39% tirados do resumo"
      }
    },
    "pmid-15333621": {
      tipo: "artigo",
      citacao: "Barnett AG, van der Pols JC, Dobson AJ. Regression to the mean: what it is and how to deal with it. Int J Epidemiol. 2005;34(1):215-20.",
      autores: "Barnett AG, van der Pols JC, Dobson AJ",
      titulo: "Regression to the mean: what it is and how to deal with it.",
      veiculo: "Int J Epidemiol",
      ano: 2005,
      pmid: "15333621",
      doi: "10.1093/ije/dyh299",
      url: "https://doi.org/10.1093/ije/dyh299",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-16",
        nota: "t\xEDtulo, autores, revista, ano, volume, p\xE1ginas e DOI conferidos; resumo lido; PubMed registra corre\xE7\xE3o em Int J Epidemiol. 2015;44(5):1748"
      }
    },
    "pmid-15380917": {
      tipo: "artigo",
      citacao: "Kyle UG, Bosaeus I, De Lorenzo AD, Deurenberg P, Elia M, G\xF3mez JM, et al. Bioelectrical impedance analysis--part I: review of principles and methods. Clin Nutr. 2004;23(5):1226-43.",
      autores: "Kyle UG, Bosaeus I, De Lorenzo AD, et al.",
      titulo: "Bioelectrical impedance analysis--part I: review of principles and methods.",
      veiculo: "Clin Nutr",
      ano: 2004,
      pmid: "15380917",
      doi: "10.1016/j.clnu.2004.06.004",
      url: "https://doi.org/10.1016/j.clnu.2004.06.004",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-16",
        nota: "t\xEDtulo, autores, ano, volume, p\xE1ginas e DOI conferidos; resumo lido"
      }
    },
    "pmid-15507147": {
      tipo: "artigo",
      citacao: "Westerterp KR. Diet induced thermogenesis. Nutr Metab (Lond). 2004;1(1):5.",
      autores: "Westerterp KR",
      titulo: "Diet induced thermogenesis.",
      veiculo: "Nutr Metab (Lond)",
      ano: 2004,
      pmid: "15507147",
      doi: "10.1186/1743-7075-1-5",
      url: "https://doi.org/10.1186/1743-7075-1-5",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-16",
        nota: "t\xEDtulo, autor, ano e DOI conferidos; 5% a 15% e hierarquia de macronutrientes tirados do resumo"
      }
    },
    "pmid-15639683": {
      tipo: "artigo",
      citacao: 'Rothwell PM. External validity of randomised controlled trials: "to whom do the results of this trial apply?". Lancet. 2005;365(9453):82-93.',
      autores: "Rothwell PM",
      titulo: 'External validity of randomised controlled trials: "to whom do the results of this trial apply?".',
      veiculo: "Lancet",
      ano: 2005,
      pmid: "15639683",
      doi: "10.1016/S0140-6736(04)17670-8",
      url: "https://doi.org/10.1016/S0140-6736(04)17670-8",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-16",
        nota: "t\xEDtulo, autores, revista, ano, volume, p\xE1ginas e DOI conferidos; resumo lido"
      }
    },
    "pmid-15823387": {
      tipo: "artigo",
      citacao: "Schulz KF, Grimes DA. Sample size calculations in randomised trials: mandatory and mystical. Lancet. 2005;365(9467):1348-53.",
      autores: "Schulz KF, Grimes DA",
      titulo: "Sample size calculations in randomised trials: mandatory and mystical.",
      veiculo: "Lancet",
      ano: 2005,
      pmid: "15823387",
      doi: "10.1016/S0140-6736(05)61034-3",
      url: "https://doi.org/10.1016/S0140-6736(05)61034-3",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-16",
        nota: "t\xEDtulo, autores, revista, ano, volume, p\xE1ginas e DOI conferidos; resumo lido"
      }
    },
    "pmid-15826439": {
      tipo: "artigo",
      citacao: "Rubak S, Sandbaek A, Lauritzen T, Christensen B. Motivational interviewing: a systematic review and meta-analysis. Br J Gen Pract. 2005;55(513):305-12.",
      autores: "Rubak S, Sandbaek A, Lauritzen T, Christensen B",
      titulo: "Motivational interviewing: a systematic review and meta-analysis.",
      veiculo: "Br J Gen Pract",
      ano: 2005,
      pmid: "15826439",
      url: "https://pubmed.ncbi.nlm.nih.gov/15826439/",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-16",
        nota: "t\xEDtulo, autores, revista, ano, volume, p\xE1ginas conferidos; resumo lido; 72 ensaios, 80% e 46%; PubMed n\xE3o devolveu DOI"
      }
    },
    "pmid-15836892": {
      tipo: "artigo",
      citacao: "Grimes DA, Schulz KF. Compared to what? Finding controls for case-control studies. Lancet. 2005;365(9468):1429-33.",
      autores: "Grimes DA, Schulz KF",
      titulo: "Compared to what? Finding controls for case-control studies.",
      veiculo: "Lancet",
      ano: 2005,
      pmid: "15836892",
      doi: "10.1016/S0140-6736(05)66379-9",
      url: "https://doi.org/10.1016/S0140-6736(05)66379-9",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-16",
        nota: "t\xEDtulo, autores, revista, ano, volume, p\xE1ginas e DOI conferidos; resumo lido"
      }
    },
    "pmid-15866314": {
      tipo: "artigo",
      citacao: "Schulz KF, Grimes DA. Multiplicity in randomised trials I: endpoints and treatments. Lancet. 2005;365(9470):1591-5.",
      autores: "Schulz KF, Grimes DA",
      titulo: "Multiplicity in randomised trials I: endpoints and treatments.",
      veiculo: "Lancet",
      ano: 2005,
      pmid: "15866314",
      doi: "10.1016/S0140-6736(05)66461-6",
      url: "https://doi.org/10.1016/S0140-6736(05)66461-6",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-16",
        nota: "t\xEDtulo, autores, revista, ano, volume, p\xE1ginas e DOI conferidos; resumo lido"
      }
    },
    "pmid-15885299": {
      tipo: "artigo",
      citacao: "Schulz KF, Grimes DA. Multiplicity in randomised trials II: subgroup and interim analyses. Lancet. 2005;365(9471):1657-61.",
      autores: "Schulz KF, Grimes DA",
      titulo: "Multiplicity in randomised trials II: subgroup and interim analyses.",
      veiculo: "Lancet",
      ano: 2005,
      pmid: "15885299",
      doi: "10.1016/S0140-6736(05)66516-6",
      url: "https://doi.org/10.1016/S0140-6736(05)66516-6",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-16",
        nota: "t\xEDtulo, autores, revista, ano, volume, p\xE1ginas e DOI conferidos; resumo lido"
      }
    },
    "pmid-16234501": {
      tipo: "artigo",
      citacao: "Wang CS, FitzGerald JM, Schulzer M, Mak E, Ayas NT. Does this dyspneic patient in the emergency department have congestive heart failure? JAMA. 2005;294(15):1944-56.",
      autores: "Wang CS, FitzGerald JM, Schulzer M, Mak E, Ayas NT",
      titulo: "Does this dyspneic patient in the emergency department have congestive heart failure?",
      veiculo: "JAMA",
      ano: 2005,
      pmid: "16234501",
      doi: "10.1001/jama.294.15.1944",
      url: "https://doi.org/10.1001/jama.294.15.1944",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-16",
        nota: "t\xEDtulo, autores, revista, ano, volume, p\xE1ginas e DOI conferidos; resumo lido; 22 estudos, LR+ 5,8 e LR- 0,11 do BNP tirados do resumo"
      }
    },
    "pmid-16790458": {
      tipo: "artigo",
      citacao: "Simpson SH, Eurich DT, Majumdar SR, Padwal RS, Tsuyuki RT, Varney J, et al. A meta-analysis of the association between adherence to drug therapy and mortality. BMJ. 2006;333(7557):15.",
      autores: "Simpson SH, Eurich DT, Majumdar SR, et al.",
      titulo: "A meta-analysis of the association between adherence to drug therapy and mortality.",
      veiculo: "BMJ",
      ano: 2006,
      pmid: "16790458",
      doi: "10.1136/bmj.38875.675486.55",
      url: "https://doi.org/10.1136/bmj.38875.675486.55",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-16",
        nota: "t\xEDtulo, autores, revista, ano, volume, p\xE1ginas e DOI conferidos; resumo lido; n\xFAmeros (21 estudos, 46.847 participantes, OR 0,56 geral e com placebo) tirados do resumo"
      }
    },
    "pmid-17034434": {
      tipo: "artigo",
      citacao: "Prendergast M, Podus D, Finney J, Greenwell L, Roll J. Contingency management for treatment of substance use disorders: a meta-analysis. Addiction. 2006;101(11):1546-60.",
      autores: "Prendergast M, Podus D, Finney J, Greenwell L, Roll J",
      titulo: "Contingency management for treatment of substance use disorders: a meta-analysis.",
      veiculo: "Addiction",
      ano: 2006,
      pmid: "17034434",
      doi: "10.1111/j.1360-0443.2006.01581.x",
      url: "https://doi.org/10.1111/j.1360-0443.2006.01581.x",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-16",
        nota: "t\xEDtulo, autores, revista, ano, volume, p\xE1ginas e DOI conferidos; resumo lido; 47 compara\xE7\xF5es, d = 0,42, 0,65, 0,66 e 0,31"
      }
    },
    "pmid-17201571": {
      tipo: "artigo",
      citacao: "Steel P. The nature of procrastination: a meta-analytic and theoretical review of quintessential self-regulatory failure. Psychol Bull. 2007;133(1):65-94.",
      autores: "Steel P",
      titulo: "The nature of procrastination: a meta-analytic and theoretical review of quintessential self-regulatory failure.",
      veiculo: "Psychol Bull",
      ano: 2007,
      pmid: "17201571",
      doi: "10.1037/0033-2909.133.1.65",
      url: "https://doi.org/10.1037/0033-2909.133.1.65",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-16",
        nota: "t\xEDtulo, autores, revista, ano, volume, p\xE1ginas e DOI conferidos; resumo lido; 691 correla\xE7\xF5es e preditores fortes e fracos tirados do resumo"
      }
    },
    "pmid-17277604": {
      tipo: "artigo",
      citacao: "American College of Sports Medicine; Sawka MN, Burke LM, Eichner ER, Maughan RJ, Montain SJ, Stachenfeld NS. American College of Sports Medicine position stand. Exercise and fluid replacement. Med Sci Sports Exerc. 2007;39(2):377-90.",
      autores: "American College of Sports Medicine; Sawka MN, Burke LM, et al.",
      titulo: "American College of Sports Medicine position stand. Exercise and fluid replacement.",
      veiculo: "Med Sci Sports Exerc",
      ano: 2007,
      pmid: "17277604",
      doi: "10.1249/mss.0b013e31802ca597",
      url: "https://doi.org/10.1249/mss.0b013e31802ca597",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-16",
        nota: "t\xEDtulo, autores, ano, volume, p\xE1ginas e DOI conferidos; meta de 2% e pesagem antes e depois tiradas do resumo"
      }
    },
    "pmid-17835457": {
      tipo: "artigo",
      citacao: "Tversky A, Kahneman D. Judgment under Uncertainty: Heuristics and Biases. Science. 1974;185(4157):1124-31.",
      autores: "Tversky A, Kahneman D",
      titulo: "Judgment under Uncertainty: Heuristics and Biases.",
      veiculo: "Science",
      ano: 1974,
      pmid: "17835457",
      doi: "10.1126/science.185.4157.1124",
      url: "https://doi.org/10.1126/science.185.4157.1124",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-16",
        nota: "t\xEDtulo, autores, revista, ano, volume, p\xE1ginas e DOI conferidos; resumo lido; tr\xEAs heur\xEDsticas e erros sistem\xE1ticos tirados do resumo"
      }
    },
    "pmid-17935683": {
      tipo: "artigo",
      citacao: "Keogh-Brown MR, Bachmann MO, Shepstone L, Hewitt C, Howe A, Ramsay CR, et al. Contamination in trials of educational interventions. Health Technol Assess. 2007;11(43):iii, ix-107.",
      autores: "Keogh-Brown MR, Bachmann MO, Shepstone L, et al.",
      titulo: "Contamination in trials of educational interventions.",
      veiculo: "Health Technol Assess",
      ano: 2007,
      pmid: "17935683",
      doi: "10.3310/hta11430",
      url: "https://doi.org/10.3310/hta11430",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-16",
        nota: "t\xEDtulo, autores, revista, ano, volume, p\xE1ginas e DOI conferidos; resumo lido"
      }
    },
    "pmid-18262211": {
      tipo: "artigo",
      citacao: "Jocken JW, Blaak EE. Catecholamine-induced lipolysis in adipose tissue and skeletal muscle in obesity. Physiol Behav. 2008;94(2):219-30.",
      autores: "Jocken JW, Blaak EE",
      titulo: "Catecholamine-induced lipolysis in adipose tissue and skeletal muscle in obesity.",
      veiculo: "Physiol Behav",
      ano: 2008,
      pmid: "18262211",
      doi: "10.1016/j.physbeh.2008.01.002",
      url: "https://doi.org/10.1016/j.physbeh.2008.01.002",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-16",
        nota: "t\xEDtulo, autores, revista, ano, volume, p\xE1ginas e DOI conferidos; resumo lido"
      }
    },
    "pmid-18298268": {
      tipo: "artigo",
      citacao: "Watkins ER. Constructive and unconstructive repetitive thought. Psychol Bull. 2008;134(2):163-206.",
      autores: "Watkins ER",
      titulo: "Constructive and unconstructive repetitive thought.",
      veiculo: "Psychol Bull",
      ano: 2008,
      pmid: "18298268",
      doi: "10.1037/0033-2909.134.2.163",
      url: "https://doi.org/10.1037/0033-2909.134.2.163",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-16",
        nota: "t\xEDtulo, autores, revista, ano, volume, p\xE1ginas e DOI conferidos; resumo lido; consequ\xEAncias construtivas e princ\xEDpios (val\xEAncia, contexto, n\xEDvel de abstra\xE7\xE3o)"
      }
    },
    "pmid-18377128": {
      tipo: "artigo",
      citacao: "Stice E, Marti CN, Spoor S, Presnell K, Shaw H. Dissonance and healthy weight eating disorder prevention programs: long-term effects from a randomized efficacy trial. J Consult Clin Psychol. 2008;76(2):329-40.",
      autores: "Stice E, Marti CN, Spoor S, Presnell K, Shaw H",
      titulo: "Dissonance and healthy weight eating disorder prevention programs: long-term effects from a randomized efficacy trial.",
      veiculo: "J Consult Clin Psychol",
      ano: 2008,
      pmid: "18377128",
      doi: "10.1037/0022-006X.76.2.329",
      url: "https://doi.org/10.1037/0022-006X.76.2.329",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-16",
        nota: "t\xEDtulo, autores, revista, ano, volume, p\xE1ginas e DOI conferidos; resumo lido; 481 adolescentes, redu\xE7\xE3o de 60% no risco em 3 anos"
      }
    },
    "pmid-18854219": {
      tipo: "artigo",
      citacao: "Rankin CH, Abrams T, Barry RJ, Bhatnagar S, Clayton DF, Colombo J, et al.. Habituation revisited: an updated and revised description of the behavioral characteristics of habituation. Neurobiol Learn Mem. 2009;92(2):135-8.",
      autores: "Rankin CH, Abrams T, Barry RJ, Bhatnagar S, Clayton DF, Colombo J, et al.",
      titulo: "Habituation revisited: an updated and revised description of the behavioral characteristics of habituation.",
      veiculo: "Neurobiol Learn Mem",
      ano: 2009,
      pmid: "18854219",
      doi: "10.1016/j.nlm.2008.09.012",
      url: "https://doi.org/10.1016/j.nlm.2008.09.012",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-16",
        nota: "t\xEDtulo, autores, revista, ano, volume, p\xE1ginas e DOI conferidos; resumo lido; revis\xE3o das caracter\xEDsticas cl\xE1ssicas e acr\xE9scimo da habitua\xE7\xE3o de longo prazo"
      }
    },
    "pmid-19028825": {
      tipo: "artigo",
      citacao: "McGreevy KM, Lipsitz SR, Linder JA, Rimm E, Hoel DG. Using median regression to obtain adjusted estimates of central tendency for skewed laboratory and epidemiologic data. Clin Chem. 2009;55(1):165-9.",
      autores: "McGreevy KM, Lipsitz SR, Linder JA, Rimm E, Hoel DG",
      titulo: "Using median regression to obtain adjusted estimates of central tendency for skewed laboratory and epidemiologic data.",
      veiculo: "Clin Chem",
      ano: 2009,
      pmid: "19028825",
      doi: "10.1373/clinchem.2008.106260",
      url: "https://doi.org/10.1373/clinchem.2008.106260",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-16",
        nota: "t\xEDtulo, autores, revista, ano, volume, p\xE1ginas e DOI conferidos; resumo lido"
      }
    },
    "pmid-19244190": {
      tipo: "artigo",
      citacao: "Tricoci P, Allen JM, Kramer JM, Califf RM, Smith SC. Scientific evidence underlying the ACC/AHA clinical practice guidelines. JAMA. 2009;301(8):831-41.",
      autores: "Tricoci P, Allen JM, Kramer JM, Califf RM, Smith SC",
      titulo: "Scientific evidence underlying the ACC/AHA clinical practice guidelines.",
      veiculo: "JAMA",
      ano: 2009,
      pmid: "19244190",
      doi: "10.1001/jama.2009.205",
      url: "https://doi.org/10.1001/jama.2009.205",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-16",
        nota: "t\xEDtulo, autores, revista, ano, volume, p\xE1ginas e DOI conferidos; resumo lido; n\xFAmeros (mediana 11% n\xEDvel A, 48% n\xEDvel C, 19% das classe I com n\xEDvel A) tirados do resumo. Errata lida em 16/12/2026 (JAMA 2009;301(15):1544, 'Data Errors in Table in: Scientific Evidence Underlying the ACC/AHA Clinical Practice Guidelines', DOI 10.1001/jama.301.15.1544-a, p\xE1gina da JAMA Network): corrige contagens da Tabela 1 (angina inst\xE1vel 2007, CABG 2004, varia\xE7\xE3o no n\xFAmero de recomenda\xE7\xF5es) e os aumentos brutos citados na p. 833. N\xE3o toca os n\xFAmeros usados no banco."
      }
    },
    "pmid-19402782": {
      tipo: "artigo",
      citacao: "Quartana PJ, Campbell CM, Edwards RR. Pain catastrophizing: a critical review. Expert Rev Neurother. 2009;9(5):745-58.",
      autores: "Quartana PJ, Campbell CM, Edwards RR",
      titulo: "Pain catastrophizing: a critical review.",
      veiculo: "Expert Rev Neurother",
      ano: 2009,
      pmid: "19402782",
      doi: "10.1586/ern.09.34",
      url: "https://doi.org/10.1586/ern.09.34",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-16",
        nota: "t\xEDtulo, autores, revista, ano, volume, p\xE1ginas e DOI conferidos; resumo lido; defini\xE7\xE3o e mecanismos citados no resumo"
      }
    },
    "pmid-19449983": {
      tipo: "artigo",
      citacao: "Lahey BB. Public health significance of neuroticism. Am Psychol. 2009;64(4):241-56.",
      autores: "Lahey BB",
      titulo: "Public health significance of neuroticism.",
      veiculo: "Am Psychol",
      ano: 2009,
      pmid: "19449983",
      doi: "10.1037/a0015309",
      url: "https://doi.org/10.1037/a0015309",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-16",
        nota: "t\xEDtulo, autores, revista, ano, volume, p\xE1ginas e DOI conferidos; resumo lido; defini\xE7\xE3o e associa\xE7\xF5es tiradas do resumo"
      }
    },
    "pmid-19464318": {
      tipo: "artigo",
      citacao: "Lafontan M, Langin D. Lipolysis and lipid mobilization in human adipose tissue. Prog Lipid Res. 2009;48(5):275-97.",
      autores: "Lafontan M, Langin D",
      titulo: "Lipolysis and lipid mobilization in human adipose tissue.",
      veiculo: "Prog Lipid Res",
      ano: 2009,
      pmid: "19464318",
      doi: "10.1016/j.plipres.2009.05.001",
      url: "https://doi.org/10.1016/j.plipres.2009.05.001",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-16",
        nota: "t\xEDtulo, autores, revista, ano, volume, p\xE1ginas e DOI conferidos; resumo lido"
      }
    },
    "pmid-19482214": {
      tipo: "artigo",
      citacao: "Antithrombotic Trialists' (ATT) Collaboration; Baigent C, Blackwell L, Collins R, Emberson J, Godwin J, Peto R, et al. Aspirin in the primary and secondary prevention of vascular disease: collaborative meta-analysis of individual participant data from randomised trials. Lancet. 2009;373(9678):1849-60.",
      autores: "Antithrombotic Trialists' (ATT) Collaboration; Baigent C, Blackwell L, Collins R, Emberson J, Godwin J, Peto R, et al",
      titulo: "Aspirin in the primary and secondary prevention of vascular disease: collaborative meta-analysis of individual participant data from randomised trials.",
      veiculo: "Lancet",
      ano: 2009,
      pmid: "19482214",
      doi: "10.1016/S0140-6736(09)60503-1",
      url: "https://doi.org/10.1016/S0140-6736(09)60503-1",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-16",
        nota: "t\xEDtulo, autores, revista, ano, volume, p\xE1ginas e DOI conferidos; resumo lido; 12% de redu\xE7\xE3o e sangramentos 0,10% contra 0,07% ao ano tirados do resumo"
      }
    },
    "pmid-20015347": {
      tipo: "artigo",
      citacao: "Donker T, Griffiths KM, Cuijpers P, Christensen H. Psychoeducation for depression, anxiety and psychological distress: a meta-analysis. BMC Med. 2009;7:79.",
      autores: "Donker T, Griffiths KM, Cuijpers P, Christensen H",
      titulo: "Psychoeducation for depression, anxiety and psychological distress: a meta-analysis.",
      veiculo: "BMC Med",
      ano: 2009,
      pmid: "20015347",
      doi: "10.1186/1741-7015-7-79",
      url: "https://doi.org/10.1186/1741-7015-7-79",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-16",
        nota: "t\xEDtulo, autores, revista, ano, volume, p\xE1ginas e DOI conferidos; resumo lido; 4 estudos, d = 0,20 (0,01 a 0,40), NNT 9"
      }
    },
    "pmid-20091554": {
      tipo: "artigo",
      citacao: "Hr\xF3bjartsson A, G\xF8tzsche PC. Placebo interventions for all clinical conditions. Cochrane Database Syst Rev. 2010;2010(1):CD003974.",
      autores: "Hr\xF3bjartsson A, G\xF8tzsche PC",
      titulo: "Placebo interventions for all clinical conditions.",
      veiculo: "Cochrane Database Syst Rev",
      ano: 2010,
      pmid: "20091554",
      doi: "10.1002/14651858.CD003974.pub3",
      url: "https://doi.org/10.1002/14651858.CD003974.pub3",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-16",
        nota: "t\xEDtulo, autores, revista, ano, volume, p\xE1ginas e DOI conferidos; resumo lido; vers\xE3o pub3 (2010); n\xFAmeros (234 ensaios, 60 condi\xE7\xF5es, 44 estudos, RR 0,93, DMP -0,23) tirados do resumo"
      }
    },
    "pmid-20173345": {
      tipo: "artigo",
      citacao: "Noordzij M, Dekker FW, Zoccali C, Jager KJ. Measures of disease frequency: prevalence and incidence. Nephron Clin Pract. 2010;115(1):c17-20.",
      autores: "Noordzij M, Dekker FW, Zoccali C, Jager KJ",
      titulo: "Measures of disease frequency: prevalence and incidence.",
      veiculo: "Nephron Clin Pract",
      ano: 2010,
      pmid: "20173345",
      doi: "10.1159/000286345",
      url: "https://doi.org/10.1159/000286345",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-16",
        nota: "t\xEDtulo, autores, revista, ano, volume, p\xE1ginas e DOI conferidos; resumo lido"
      }
    },
    "pmid-20404262": {
      tipo: "artigo",
      citacao: "Shaukat A, Levitt MD, Taylor BC, MacDonald R, Shamliyan TA, Kane RL, et al. Systematic review: effective management strategies for lactose intolerance. Ann Intern Med. 2010;152(12):797-803.",
      autores: "Shaukat A, Levitt MD, Taylor BC, et al.",
      titulo: "Systematic review: effective management strategies for lactose intolerance.",
      veiculo: "Ann Intern Med",
      ano: 2010,
      pmid: "20404262",
      doi: "10.7326/0003-4819-152-12-201006150-00241",
      url: "https://doi.org/10.7326/0003-4819-152-12-201006150-00241",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-16",
        nota: "t\xEDtulo, autores, ano, volume, p\xE1ginas e DOI conferidos; 36 ensaios e 12 a 15 g tirados do resumo"
      }
    },
    "pmid-20413742": {
      tipo: "artigo",
      citacao: "Welch HG, Black WC. Overdiagnosis in cancer. J Natl Cancer Inst. 2010;102(9):605-13.",
      autores: "Welch HG, Black WC",
      titulo: "Overdiagnosis in cancer.",
      veiculo: "J Natl Cancer Inst",
      ano: 2010,
      pmid: "20413742",
      doi: "10.1093/jnci/djq099",
      url: "https://doi.org/10.1093/jnci/djq099",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-16",
        nota: "t\xEDtulo, autores, revista, ano, volume, p\xE1ginas e DOI conferidos; resumo lido; n\xFAmeros (25%, 50%, 60%) tirados do resumo"
      }
    },
    "pmid-20438450": {
      tipo: "artigo",
      citacao: "Fearon RP, Bakermans-Kranenburg MJ, van Ijzendoorn MH, Lapsley AM, Roisman GI. The significance of insecure attachment and disorganization in the development of children's externalizing behavior: a meta-analytic study. Child Dev. 2010;81(2):435-56.",
      autores: "Fearon RP, Bakermans-Kranenburg MJ, van Ijzendoorn MH, Lapsley AM, Roisman GI",
      titulo: "The significance of insecure attachment and disorganization in the development of children's externalizing behavior: a meta-analytic study.",
      veiculo: "Child Dev",
      ano: 2010,
      pmid: "20438450",
      doi: "10.1111/j.1467-8624.2009.01405.x",
      url: "https://doi.org/10.1111/j.1467-8624.2009.01405.x",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-16",
        nota: "t\xEDtulo, autores, revista, ano, volume, p\xE1ginas e DOI conferidos; resumo lido; 69 amostras, 5.947 crian\xE7as, d = 0,31, 0,34, 0,12 e 0,11"
      }
    },
    "pmid-20483949": {
      tipo: "artigo",
      citacao: "Costelloe C, Metcalfe C, Lovering A, Mant D, Hay AD. Effect of antibiotic prescribing in primary care on antimicrobial resistance in individual patients: systematic review and meta-analysis. BMJ. 2010;340:c2096.",
      autores: "Costelloe C, Metcalfe C, Lovering A, Mant D, Hay AD",
      titulo: "Effect of antibiotic prescribing in primary care on antimicrobial resistance in individual patients: systematic review and meta-analysis.",
      veiculo: "BMJ",
      ano: 2010,
      pmid: "20483949",
      doi: "10.1136/bmj.c2096",
      url: "https://doi.org/10.1136/bmj.c2096",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-16",
        nota: "t\xEDtulo, autores, revista, ano, volume, p\xE1ginas e DOI conferidos; resumo lido; 24 estudos, OR 2,5, 1,33 e 2,4 tirados do resumo"
      }
    },
    "pmid-20554319": {
      tipo: "artigo",
      citacao: "CRASH-2 trial collaborators; Shakur H, Roberts I, Bautista R, Caballero J, Coats T, Dewan Y, et al. Effects of tranexamic acid on death, vascular occlusive events, and blood transfusion in trauma patients with significant haemorrhage (CRASH-2): a randomised, placebo-controlled trial. Lancet. 2010;376(9734):23-32.",
      autores: "CRASH-2 trial collaborators; Shakur H, Roberts I, Bautista R, Caballero J, Coats T, Dewan Y, et al",
      titulo: "Effects of tranexamic acid on death, vascular occlusive events, and blood transfusion in trauma patients with significant haemorrhage (CRASH-2): a randomised, placebo-controlled trial.",
      veiculo: "Lancet",
      ano: 2010,
      pmid: "20554319",
      doi: "10.1016/S0140-6736(10)60835-5",
      url: "https://doi.org/10.1016/S0140-6736(10)60835-5",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-16",
        nota: "t\xEDtulo, autores, revista, ano, volume, p\xE1ginas e DOI conferidos; resumo lido; 20.211 pacientes, 14,5% contra 16,0% e 4,9% contra 5,7% tirados do resumo"
      }
    },
    "pmid-20603146": {
      tipo: "artigo",
      citacao: "Treadway MT, Zald DH. Reconsidering anhedonia in depression: lessons from translational neuroscience. Neurosci Biobehav Rev. 2011;35(3):537-55.",
      autores: "Treadway MT, Zald DH",
      titulo: "Reconsidering anhedonia in depression: lessons from translational neuroscience.",
      veiculo: "Neurosci Biobehav Rev",
      ano: 2011,
      pmid: "20603146",
      doi: "10.1016/j.neubiorev.2010.06.006",
      url: "https://doi.org/10.1016/j.neubiorev.2010.06.006",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-16",
        nota: "t\xEDtulo, autores, revista, ano, volume, p\xE1ginas e DOI conferidos; resumo lido; distin\xE7\xE3o prazer e motiva\xE7\xE3o, anedonia decisional"
      }
    },
    "pmid-20804236": {
      tipo: "artigo",
      citacao: 'Kotov R, Gamez W, Schmidt F, Watson D. Linking "big" personality traits to anxiety, depressive, and substance use disorders: a meta-analysis. Psychol Bull. 2010;136(5):768-821.',
      autores: "Kotov R, Gamez W, Schmidt F, Watson D",
      titulo: 'Linking "big" personality traits to anxiety, depressive, and substance use disorders: a meta-analysis.',
      veiculo: "Psychol Bull",
      ano: 2010,
      pmid: "20804236",
      doi: "10.1037/a0020327",
      url: "https://doi.org/10.1037/a0020327",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-16",
        nota: "t\xEDtulo, autores, revista, ano, volume, p\xE1ginas e DOI conferidos; resumo lido; 175 estudos, d = 1,65 neuroticismo e -1,01 conscienciosidade"
      }
    },
    "pmid-20925543": {
      tipo: "artigo",
      citacao: "Zoungas S, Patel A, Chalmers J, de Galan BE, Li Q, Billot L, et al. Severe hypoglycemia and risks of vascular events and death. N Engl J Med. 2010;363(15):1410-8.",
      autores: "Zoungas S, Patel A, Chalmers J, de Galan BE, Li Q, Billot L, et al",
      titulo: "Severe hypoglycemia and risks of vascular events and death.",
      veiculo: "N Engl J Med",
      ano: 2010,
      pmid: "20925543",
      doi: "10.1056/NEJMoa1003795",
      url: "https://doi.org/10.1056/NEJMoa1003795",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-16",
        nota: "t\xEDtulo, autores, revista, ano, volume, p\xE1ginas e DOI conferidos; resumo lido; 11.140 pacientes, 2,7% e 1,5%, HR 2,88 e 2,69 tirados do resumo"
      }
    },
    "pmid-21067804": {
      tipo: "artigo",
      citacao: "Cholesterol Treatment Trialists' (CTT) Collaboration; Baigent C, Blackwell L, Emberson J, Holland LE, Reith C, Bhala N, et al. Efficacy and safety of more intensive lowering of LDL cholesterol: a meta-analysis of data from 170,000 participants in 26 randomised trials. Lancet. 2010;376(9753):1670-81.",
      autores: "Cholesterol Treatment Trialists' (CTT) Collaboration; Baigent C, Blackwell L, Emberson J, Holland LE, Reith C, Bhala N, et al",
      titulo: "Efficacy and safety of more intensive lowering of LDL cholesterol: a meta-analysis of data from 170,000 participants in 26 randomised trials.",
      veiculo: "Lancet",
      ano: 2010,
      pmid: "21067804",
      doi: "10.1016/S0140-6736(10)61350-5",
      url: "https://doi.org/10.1016/S0140-6736(10)61350-5",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-16",
        nota: "t\xEDtulo, autores, revista, ano, volume, p\xE1ginas e DOI conferidos; resumo lido; RR 0,78 por mmol/L, 10% de mortalidade, 15% adicional e aus\xEAncia de efeito em c\xE2ncer tirados do resumo"
      }
    },
    "pmid-21130937": {
      tipo: "artigo",
      citacao: "Wittouck C, Van Autreve S, De Jaegere E, Portzky G, van Heeringen K. The prevention and treatment of complicated grief: a meta-analysis. Clin Psychol Rev. 2011;31(1):69-78.",
      autores: "Wittouck C, Van Autreve S, De Jaegere E, Portzky G, van Heeringen K",
      titulo: "The prevention and treatment of complicated grief: a meta-analysis.",
      veiculo: "Clin Psychol Rev",
      ano: 2011,
      pmid: "21130937",
      doi: "10.1016/j.cpr.2010.09.005",
      url: "https://doi.org/10.1016/j.cpr.2010.09.005",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-16",
        nota: "t\xEDtulo, autores, revista, ano, volume, p\xE1ginas e DOI conferidos; resumo lido; 14 ensaios randomizados, conforme o resumo"
      }
    },
    "pmid-21208779": {
      tipo: "artigo",
      citacao: "Balshem H, Helfand M, Sch\xFCnemann HJ, Oxman AD, Kunz R, Brozek J, et al. GRADE guidelines: 3. Rating the quality of evidence. J Clin Epidemiol. 2011;64(4):401-6.",
      autores: "Balshem H, Helfand M, Sch\xFCnemann HJ, et al.",
      titulo: "GRADE guidelines: 3. Rating the quality of evidence.",
      veiculo: "J Clin Epidemiol",
      ano: 2011,
      pmid: "21208779",
      doi: "10.1016/j.jclinepi.2010.07.015",
      url: "https://doi.org/10.1016/j.jclinepi.2010.07.015",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-16",
        nota: "t\xEDtulo, autores, revista, ano, volume, p\xE1ginas e DOI conferidos; resumo lido"
      }
    },
    "pmid-21262822": {
      tipo: "artigo",
      citacao: "Moffitt TE, Arseneault L, Belsky D, Dickson N, Hancox RJ, Harrington H, et al.. A gradient of childhood self-control predicts health, wealth, and public safety. Proc Natl Acad Sci U S A. 2011;108(7):2693-8.",
      autores: "Moffitt TE, Arseneault L, Belsky D, Dickson N, Hancox RJ, Harrington H, et al.",
      titulo: "A gradient of childhood self-control predicts health, wealth, and public safety.",
      veiculo: "Proc Natl Acad Sci U S A",
      ano: 2011,
      pmid: "21262822",
      doi: "10.1073/pnas.1010076108",
      url: "https://doi.org/10.1073/pnas.1010076108",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-16",
        nota: "t\xEDtulo, autores, revista, ano, volume, p\xE1ginas e DOI conferidos; resumo lido; coorte de 1.000 crian\xE7as at\xE9 32 anos e 500 pares de irm\xE3os"
      }
    },
    "pmid-21296615": {
      tipo: "artigo",
      citacao: "Fearon K, Strasser F, Anker SD, Bosaeus I, Bruera E, Fainsinger RL, et al. Definition and classification of cancer cachexia: an international consensus. Lancet Oncol. 2011;12(5):489-95.",
      autores: "Fearon K, Strasser F, Anker SD, et al.",
      titulo: "Definition and classification of cancer cachexia: an international consensus.",
      veiculo: "Lancet Oncol",
      ano: 2011,
      pmid: "21296615",
      doi: "10.1016/S1470-2045(10)70218-7",
      url: "https://doi.org/10.1016/S1470-2045(10)70218-7",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-16",
        nota: "t\xEDtulo, autores, ano, volume, p\xE1ginas e DOI conferidos; crit\xE9rios (5%, 2%, IMC <20) e est\xE1gios do resumo"
      }
    },
    "pmid-21439633": {
      tipo: "artigo",
      citacao: "CRASH-2 collaborators; Roberts I, Shakur H, Afolabi A, Brohi K, Coats T, Dewan Y, et al. The importance of early treatment with tranexamic acid in bleeding trauma patients: an exploratory analysis of the CRASH-2 randomised controlled trial. Lancet. 2011;377(9771):1096-101.",
      autores: "CRASH-2 collaborators; Roberts I, Shakur H, Afolabi A, Brohi K, Coats T, Dewan Y, et al",
      titulo: "The importance of early treatment with tranexamic acid in bleeding trauma patients: an exploratory analysis of the CRASH-2 randomised controlled trial.",
      veiculo: "Lancet",
      ano: 2011,
      pmid: "21439633",
      doi: "10.1016/S0140-6736(11)60278-X",
      url: "https://doi.org/10.1016/S0140-6736(11)60278-X",
      verificacao: {
        status: "verificada",
        via: "PubMed MCP",
        em: "2026-12-16",
        nota: "t\xEDtulo, autores, revista, ano, volume, p\xE1ginas e DOI conferidos com get_article_metadata; resumo lido; at\xE9 1 h RR 0,68, de 1 a 3 h RR 0,79, ap\xF3s 3 h RR 1,44 para morte por sangramento"
      }
    },
    "pmid-21660838": {
      tipo: "artigo",
      citacao: "Burke LM, Hawley JA, Wong SH, Jeukendrup AE. Carbohydrates for training and competition. J Sports Sci. 2011;29 Suppl 1:S17-27.",
      autores: "Burke LM, Hawley JA, Wong SH, Jeukendrup AE",
      titulo: "Carbohydrates for training and competition.",
      veiculo: "J Sports Sci",
      ano: 2011,
      pmid: "21660838",
      doi: "10.1080/02640414.2011.585473",
      url: "https://doi.org/10.1080/02640414.2011.585473",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-16",
        nota: "t\xEDtulo, autores, ano, volume, p\xE1ginas e DOI conferidos; 30 a 60 g/h e 90 g/h do resumo"
      }
    },
    "pmid-21803546": {
      tipo: "artigo",
      citacao: "Guyatt GH, Oxman AD, Kunz R, Woodcock J, Brozek J, Helfand M, et al. GRADE guidelines: 7. Rating the quality of evidence--inconsistency. J Clin Epidemiol. 2011;64(12):1294-302.",
      autores: "Guyatt GH, Oxman AD, Kunz R, et al.",
      titulo: "GRADE guidelines: 7. Rating the quality of evidence--inconsistency.",
      veiculo: "J Clin Epidemiol",
      ano: 2011,
      pmid: "21803546",
      doi: "10.1016/j.jclinepi.2011.03.017",
      url: "https://doi.org/10.1016/j.jclinepi.2011.03.017",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-16",
        nota: "t\xEDtulo, autores, revista, ano, volume, p\xE1ginas e DOI conferidos; resumo lido"
      }
    },
    "pmid-21839614": {
      tipo: "artigo",
      citacao: "Guyatt GH, Oxman AD, Kunz R, Brozek J, Alonso-Coello P, Rind D, et al. GRADE guidelines 6. Rating the quality of evidence--imprecision. J Clin Epidemiol. 2011;64(12):1283-93.",
      autores: "Guyatt GH, Oxman AD, Kunz R, et al.",
      titulo: "GRADE guidelines 6. Rating the quality of evidence--imprecision.",
      veiculo: "J Clin Epidemiol",
      ano: 2011,
      pmid: "21839614",
      doi: "10.1016/j.jclinepi.2011.01.012",
      url: "https://doi.org/10.1016/j.jclinepi.2011.01.012",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-16",
        nota: "t\xEDtulo, autores, revista, ano, volume, p\xE1ginas e DOI conferidos; resumo lido; limiares RR 0,75 e 1,25 tirados do resumo; PubMed registra corre\xE7\xE3o em 2021"
      }
    },
    "pmid-22242976": {
      tipo: "artigo",
      citacao: "Schomerus G, Schwahn C, Holzinger A, Corrigan PW, Grabe HJ, Carta MG, et al.. Evolution of public attitudes about mental illness: a systematic review and meta-analysis. Acta Psychiatr Scand. 2012;125(6):440-52.",
      autores: "Schomerus G, Schwahn C, Holzinger A, Corrigan PW, Grabe HJ, Carta MG, et al.",
      titulo: "Evolution of public attitudes about mental illness: a systematic review and meta-analysis.",
      veiculo: "Acta Psychiatr Scand",
      ano: 2012,
      pmid: "22242976",
      doi: "10.1111/j.1600-0447.2012.01826.x",
      url: "https://doi.org/10.1111/j.1600-0447.2012.01826.x",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-16",
        nota: "t\xEDtulo, autores, revista, ano, volume, p\xE1ginas e DOI conferidos; resumo lido; tend\xEAncias de conhecimento e atitudes tiradas do resumo"
      }
    },
    "pmid-22336677": {
      tipo: "artigo",
      citacao: "Parshall MB, Schwartzstein RM, Adams L, Banzett RB, Manning HL, Bourbeau J, et al. An official American Thoracic Society statement: update on the mechanisms, assessment, and management of dyspnea. Am J Respir Crit Care Med. 2012;185(4):435-52.",
      autores: "Parshall MB, Schwartzstein RM, Adams L, Banzett RB, Manning HL, Bourbeau J, et al",
      titulo: "An official American Thoracic Society statement: update on the mechanisms, assessment, and management of dyspnea.",
      veiculo: "Am J Respir Crit Care Med",
      ano: 2012,
      pmid: "22336677",
      doi: "10.1164/rccm.201111-2042ST",
      url: "https://doi.org/10.1164/rccm.201111-2042ST",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-16",
        nota: "t\xEDtulo, autores, revista, ano, volume, p\xE1ginas e DOI conferidos; resumo lido; sensa\xE7\xF5es distintas, \xE1reas c\xF3rtico-l\xEDmbicas e opioides tirados do resumo"
      }
    },
    "pmid-22371859": {
      tipo: "artigo",
      citacao: "Hr\xF3bjartsson A, Thomsen AS, Emanuelsson F, Tendal B, Hilden J, Boutron I, et al. Observer bias in randomised clinical trials with binary outcomes: systematic review of trials with both blinded and non-blinded outcome assessors. BMJ. 2012;344:e1119.",
      autores: "Hr\xF3bjartsson A, Thomsen AS, Emanuelsson F, et al.",
      titulo: "Observer bias in randomised clinical trials with binary outcomes: systematic review of trials with both blinded and non-blinded outcome assessors.",
      veiculo: "BMJ",
      ano: 2012,
      pmid: "22371859",
      doi: "10.1136/bmj.e1119",
      url: "https://doi.org/10.1136/bmj.e1119",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-16",
        nota: "t\xEDtulo, autores, ano e DOI conferidos; n\xFAmeros (21 ensaios, ROR 0,64, 36%, 3%) tirados do resumo"
      }
    },
    "pmid-22419320": {
      tipo: "artigo",
      citacao: "Bjelakovic G, Nikolova D, Gluud LL, Simonetti RG, Gluud C. Antioxidant supplements for prevention of mortality in healthy participants and patients with various diseases. Cochrane Database Syst Rev. 2012;2012(3):CD007176.",
      autores: "Bjelakovic G, Nikolova D, Gluud LL, Simonetti RG, Gluud C",
      titulo: "Antioxidant supplements for prevention of mortality in healthy participants and patients with various diseases.",
      veiculo: "Cochrane Database Syst Rev",
      ano: 2012,
      pmid: "22419320",
      doi: "10.1002/14651858.CD007176.pub2",
      url: "https://doi.org/10.1002/14651858.CD007176.pub2",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-16",
        nota: "t\xEDtulo, autores, ano e DOI conferidos; n\xFAmeros (78 ensaios, 296.707, RR 1,02, RR 1,04, RR 1,05, RR 1,03) do resumo"
      }
    },
    "pmid-22422832": {
      tipo: "artigo",
      citacao: "Sun X, Briel M, Busse JW, You JJ, Akl EA, Mejza F, et al. Credibility of claims of subgroup effects in randomised controlled trials: systematic review. BMJ. 2012;344:e1553.",
      autores: "Sun X, Briel M, Busse JW, et al.",
      titulo: "Credibility of claims of subgroup effects in randomised controlled trials: systematic review.",
      veiculo: "BMJ",
      ano: 2012,
      pmid: "22422832",
      doi: "10.1136/bmj.e1553",
      url: "https://doi.org/10.1136/bmj.e1553",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-16",
        nota: "t\xEDtulo, autores, revista, ano, volume, p\xE1ginas e DOI conferidos; resumo lido; n\xFAmeros (207, 64, 31%, 26, 41%, 6, 9%, 54, 84%) tirados do resumo"
      }
    },
    "pmid-22521308": {
      tipo: "artigo",
      citacao: "Makani H, Messerli FH, Romero J, Wever-Pinzon O, Korniyenko A, Berrios RS, et al. Meta-analysis of randomized trials of angioedema as an adverse event of renin-angiotensin system inhibitors. Am J Cardiol. 2012;110(3):383-91.",
      autores: "Makani H, Messerli FH, Romero J, Wever-Pinzon O, Korniyenko A, Berrios RS, et al",
      titulo: "Meta-analysis of randomized trials of angioedema as an adverse event of renin-angiotensin system inhibitors.",
      veiculo: "Am J Cardiol",
      ano: 2012,
      pmid: "22521308",
      doi: "10.1016/j.amjcard.2012.03.034",
      url: "https://doi.org/10.1016/j.amjcard.2012.03.034",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-16",
        nota: "t\xEDtulo, autores, revista, ano, volume, p\xE1ginas e DOI conferidos; resumo lido; 0,30%, 0,11%, 0,13%, 0,07% e 2,2 vezes tirados do resumo"
      }
    },
    "pmid-22579043": {
      tipo: "artigo",
      citacao: "Barnett K, Mercer SW, Norbury M, Watt G, Wyke S, Guthrie B. Epidemiology of multimorbidity and implications for health care, research, and medical education: a cross-sectional study. Lancet. 2012;380(9836):37-43.",
      autores: "Barnett K, Mercer SW, Norbury M, Watt G, Wyke S, Guthrie B",
      titulo: "Epidemiology of multimorbidity and implications for health care, research, and medical education: a cross-sectional study.",
      veiculo: "Lancet",
      ano: 2012,
      pmid: "22579043",
      doi: "10.1016/S0140-6736(12)60240-2",
      url: "https://doi.org/10.1016/S0140-6736(12)60240-2",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-16",
        nota: "t\xEDtulo, autores, revista, ano, volume, p\xE1ginas e DOI conferidos; resumo lido; 1.751.841 pessoas, 42,2%, 23,2%, 11,0% contra 5,9% e OR 6,74 tirados do resumo"
      }
    },
    "pmid-22611167": {
      tipo: "artigo",
      citacao: "Akl EA, Briel M, You JJ, Sun X, Johnston BC, Busse JW, et al. Potential impact on estimated treatment effects of information lost to follow-up in randomised controlled trials (LOST-IT): systematic review. BMJ. 2012;344:e2809.",
      autores: "Akl EA, Briel M, You JJ, et al.",
      titulo: "Potential impact on estimated treatment effects of information lost to follow-up in randomised controlled trials (LOST-IT): systematic review.",
      veiculo: "BMJ",
      ano: 2012,
      pmid: "22611167",
      doi: "10.1136/bmj.e2809",
      url: "https://doi.org/10.1136/bmj.e2809",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-16",
        nota: "t\xEDtulo, autores, revista, ano, volume, p\xE1ginas e DOI conferidos; resumo lido; n\xFAmeros (235 relatos, 13%, mediana 6%, IIQ 2 a 14%, 19%, 58%, 0 a 33%) tirados do resumo"
      }
    },
    "pmid-22730921": {
      tipo: "artigo",
      citacao: "Sowislo JF, Orth U. Does low self-esteem predict depression and anxiety? A meta-analysis of longitudinal studies. Psychol Bull. 2013;139(1):213-240.",
      autores: "Sowislo JF, Orth U",
      titulo: "Does low self-esteem predict depression and anxiety? A meta-analysis of longitudinal studies.",
      veiculo: "Psychol Bull",
      ano: 2013,
      pmid: "22730921",
      doi: "10.1037/a0028931",
      url: "https://doi.org/10.1037/a0028931",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-16",
        nota: "t\xEDtulo, autores, revista, ano, volume, p\xE1ginas e DOI conferidos; resumo lido; 77 estudos, betas -0,16 e -0,08; ansiedade -0,10 e -0,08"
      }
    },
    "pmid-22760489": {
      tipo: "artigo",
      citacao: "Theunissen M, Peters ML, Bruce J, Gramke HF, Marcus MA. Preoperative anxiety and catastrophizing: a systematic review and meta-analysis of the association with chronic postsurgical pain. Clin J Pain. 2012;28(9):819-41.",
      autores: "Theunissen M, Peters ML, Bruce J, Gramke HF, Marcus MA",
      titulo: "Preoperative anxiety and catastrophizing: a systematic review and meta-analysis of the association with chronic postsurgical pain.",
      veiculo: "Clin J Pain",
      ano: 2012,
      pmid: "22760489",
      doi: "10.1097/AJP.0b013e31824549d6",
      url: "https://doi.org/10.1097/AJP.0b013e31824549d6",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-16",
        nota: "t\xEDtulo, autores, revista, ano, volume, p\xE1ginas e DOI conferidos; resumo lido; 29 estudos, 55%, OR 1,55 a 2,10, 14 instrumentos"
      }
    },
    "pmid-22796446": {
      tipo: "artigo",
      citacao: "MacBeth A, Gumley A. Exploring compassion: a meta-analysis of the association between self-compassion and psychopathology. Clin Psychol Rev. 2012;32(6):545-52.",
      autores: "MacBeth A, Gumley A",
      titulo: "Exploring compassion: a meta-analysis of the association between self-compassion and psychopathology.",
      veiculo: "Clin Psychol Rev",
      ano: 2012,
      pmid: "22796446",
      doi: "10.1016/j.cpr.2012.06.003",
      url: "https://doi.org/10.1016/j.cpr.2012.06.003",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-16",
        nota: "t\xEDtulo, autores, revista, ano, volume, p\xE1ginas e DOI conferidos; resumo lido; 20 amostras de 14 estudos, r = -0,54"
      }
    },
    "pmid-22945832": {
      tipo: "artigo",
      citacao: "Savovi\u0107 J, Jones HE, Altman DG, Harris RJ, J\xFCni P, Pildal J, et al. Influence of reported study design characteristics on intervention effect estimates from randomized, controlled trials. Ann Intern Med. 2012;157(6):429-38.",
      autores: "Savovi\u0107 J, Jones HE, Altman DG, et al.",
      titulo: "Influence of reported study design characteristics on intervention effect estimates from randomized, controlled trials.",
      veiculo: "Ann Intern Med",
      ano: 2012,
      pmid: "22945832",
      doi: "10.7326/0003-4819-157-6-201209180-00537",
      url: "https://doi.org/10.7326/0003-4819-157-6-201209180-00537",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-16",
        nota: "t\xEDtulo, autores, revista, ano, volume, p\xE1ginas e DOI conferidos; resumo lido; n\xFAmeros (234 metan\xE1lises, 1973 ensaios, 13%) tirados do resumo"
      }
    },
    "pmid-23021481": {
      tipo: "artigo",
      citacao: "Clauss JA, Blackford JU. Behavioral inhibition and risk for developing social anxiety disorder: a meta-analytic study. J Am Acad Child Adolesc Psychiatry. 2012;51(10):1066-1075.e1.",
      autores: "Clauss JA, Blackford JU",
      titulo: "Behavioral inhibition and risk for developing social anxiety disorder: a meta-analytic study.",
      veiculo: "J Am Acad Child Adolesc Psychiatry",
      ano: 2012,
      pmid: "23021481",
      doi: "10.1016/j.jaac.2012.08.002",
      url: "https://doi.org/10.1016/j.jaac.2012.08.002",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-16",
        nota: "t\xEDtulo, autores, revista, ano, volume, p\xE1ginas e DOI conferidos; resumo lido; 7 estudos, OR 7,59, 15% e quase metade"
      }
    },
    "pmid-23092060": {
      tipo: "artigo",
      citacao: "McHugh ML. Interrater reliability: the kappa statistic. Biochem Med (Zagreb). 2012;22(3):276-82.",
      autores: "McHugh ML",
      titulo: "Interrater reliability: the kappa statistic.",
      veiculo: "Biochem Med (Zagreb)",
      ano: 2012,
      pmid: "23092060",
      url: "https://pubmed.ncbi.nlm.nih.gov/23092060/",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-16",
        nota: "t\xEDtulo, autor, revista, ano, volume e p\xE1ginas conferidos; PubMed n\xE3o devolveu DOI, url aponta para o PubMed; resumo lido (1960, -1 a +1, 0,41)"
      }
    },
    "pmid-23299844": {
      tipo: "artigo",
      citacao: "Lapi F, Azoulay L, Yin H, Nessim SJ, Suissa S. Concurrent use of diuretics, angiotensin converting enzyme inhibitors, and angiotensin receptor blockers with non-steroidal anti-inflammatory drugs and risk of acute kidney injury: nested case-control study. BMJ. 2013;346:e8525.",
      autores: "Lapi F, Azoulay L, Yin H, Nessim SJ, Suissa S",
      titulo: "Concurrent use of diuretics, angiotensin converting enzyme inhibitors, and angiotensin receptor blockers with non-steroidal anti-inflammatory drugs and risk of acute kidney injury: nested case-control study.",
      veiculo: "BMJ",
      ano: 2013,
      pmid: "23299844",
      doi: "10.1136/bmj.e8525",
      url: "https://doi.org/10.1136/bmj.e8525",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-16",
        nota: "t\xEDtulo, autores, revista, ano, volume, p\xE1ginas e DOI conferidos; resumo lido; 487.372 usu\xE1rios, RR 1,31 e 1,82 e incid\xEAncia tirados do resumo"
      }
    },
    "pmid-23360719": {
      tipo: "artigo",
      citacao: "Ciani O, Buyse M, Garside R, Pavey T, Stein K, Sterne JA, et al. Comparison of treatment effect sizes associated with surrogate and final patient relevant outcomes in randomised controlled trials: meta-epidemiological study. BMJ. 2013;346:f457.",
      autores: "Ciani O, Buyse M, Garside R, et al.",
      titulo: "Comparison of treatment effect sizes associated with surrogate and final patient relevant outcomes in randomised controlled trials: meta-epidemiological study.",
      veiculo: "BMJ",
      ano: 2013,
      pmid: "23360719",
      doi: "10.1136/bmj.f457",
      url: "https://doi.org/10.1136/bmj.f457",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-16",
        nota: "t\xEDtulo, autores, revista, ano, volume, p\xE1ginas e DOI conferidos; resumo lido; n\xFAmeros (84 e 101 ensaios, OR 0,51 e 0,76, ROR ajustada 1,46, medianas 371 e 741) tirados do resumo"
      }
    },
    "pmid-23386360": {
      tipo: "artigo",
      citacao: "Hemingway H, Croft P, Perel P, Hayden JA, Abrams K, Timmis A, et al. Prognosis research strategy (PROGRESS) 1: a framework for researching clinical outcomes. BMJ. 2013;346:e5595.",
      autores: "Hemingway H, Croft P, Perel P, et al.",
      titulo: "Prognosis research strategy (PROGRESS) 1: a framework for researching clinical outcomes.",
      veiculo: "BMJ",
      ano: 2013,
      pmid: "23386360",
      doi: "10.1136/bmj.e5595",
      url: "https://doi.org/10.1136/bmj.e5595",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-16",
        nota: "t\xEDtulo, autores, revista, ano, volume, p\xE1ginas e DOI conferidos; resumo lido"
      }
    },
    "pmid-23393429": {
      tipo: "artigo",
      citacao: "Riley RD, Hayden JA, Steyerberg EW, Moons KG, Abrams K, Kyzas PA, et al. Prognosis Research Strategy (PROGRESS) 2: prognostic factor research. PLoS Med. 2013;10(2):e1001380.",
      autores: "Riley RD, Hayden JA, Steyerberg EW, et al.",
      titulo: "Prognosis Research Strategy (PROGRESS) 2: prognostic factor research.",
      veiculo: "PLoS Med",
      ano: 2013,
      pmid: "23393429",
      doi: "10.1371/journal.pmed.1001380",
      url: "https://doi.org/10.1371/journal.pmed.1001380",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-16",
        nota: "t\xEDtulo, autores, revista, ano, volume, p\xE1ginas e DOI conferidos; resumo lido"
      }
    },
    "pmid-23395245": {
      tipo: "artigo",
      citacao: "Clegg A, Young J, Iliffe S, Rikkert MO, Rockwood K. Frailty in elderly people. Lancet. 2013;381(9868):752-62.",
      autores: "Clegg A, Young J, Iliffe S, Rikkert MO, Rockwood K",
      titulo: "Frailty in elderly people.",
      veiculo: "Lancet",
      ano: 2013,
      pmid: "23395245",
      doi: "10.1016/S0140-6736(12)62167-9",
      url: "https://doi.org/10.1016/S0140-6736(12)62167-9",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-16",
        nota: "t\xEDtulo, autores, revista, ano, volume, p\xE1ginas e DOI conferidos; resumo lido; defini\xE7\xE3o e necessidade de detec\xE7\xE3o na pr\xE1tica tirados do resumo; h\xE1 errata publicada"
      }
    },
    "pmid-23537484": {
      tipo: "artigo",
      citacao: "Vervliet B, Craske MG, Hermans D. Fear extinction and relapse: state of the art. Annu Rev Clin Psychol. 2013;9:215-48.",
      autores: "Vervliet B, Craske MG, Hermans D",
      titulo: "Fear extinction and relapse: state of the art.",
      veiculo: "Annu Rev Clin Psychol",
      ano: 2013,
      pmid: "23537484",
      doi: "10.1146/annurev-clinpsy-050212-185542",
      url: "https://doi.org/10.1146/annurev-clinpsy-050212-185542",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-16",
        nota: "t\xEDtulo, autores, revista, ano, volume, p\xE1ginas e DOI conferidos; resumo lido; f\xE1cil de aprender e dif\xEDcil de lembrar"
      }
    },
    "pmid-23558162": {
      tipo: "artigo",
      citacao: "He FJ, Li J, Macgregor GA. Effect of longer term modest salt reduction on blood pressure: Cochrane systematic review and meta-analysis of randomised trials. BMJ. 2013;346:f1325.",
      autores: "He FJ, Li J, Macgregor GA",
      titulo: "Effect of longer term modest salt reduction on blood pressure: Cochrane systematic review and meta-analysis of randomised trials.",
      veiculo: "BMJ",
      ano: 2013,
      pmid: "23558162",
      doi: "10.1136/bmj.f1325",
      url: "https://doi.org/10.1136/bmj.f1325",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-16",
        nota: "t\xEDtulo, autores, ano, volume e DOI conferidos; n\xFAmeros (34 ensaios, 3230 participantes, -75 mmol, 4,4 g, -4,18, -5,39, -2,42 mmHg) tirados do resumo"
      }
    },
    "pmid-23571845": {
      tipo: "artigo",
      citacao: "Button KS, Ioannidis JP, Mokrysz C, Nosek BA, Flint J, Robinson ES, et al. Power failure: why small sample size undermines the reliability of neuroscience. Nat Rev Neurosci. 2013;14(5):365-76.",
      autores: "Button KS, Ioannidis JP, Mokrysz C, et al.",
      titulo: "Power failure: why small sample size undermines the reliability of neuroscience.",
      veiculo: "Nat Rev Neurosci",
      ano: 2013,
      pmid: "23571845",
      doi: "10.1038/nrn3475",
      url: "https://doi.org/10.1038/nrn3475",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-16",
        nota: "t\xEDtulo, autores, revista, ano, volume, p\xE1ginas e DOI conferidos; resumo lido; o resumo diz que o poder m\xE9dio \xE9 muito baixo, sem n\xFAmero; PubMed registra corre\xE7\xE3o em 2013"
      }
    },
    "pmid-23798453": {
      tipo: "artigo",
      citacao: "Leeflang MM, Rutjes AW, Reitsma JB, Hooft L, Bossuyt PM. Variation of a test's sensitivity and specificity with disease prevalence. CMAJ. 2013;185(11):E537-44.",
      autores: "Leeflang MM, Rutjes AW, Reitsma JB, Hooft L, Bossuyt PM",
      titulo: "Variation of a test's sensitivity and specificity with disease prevalence.",
      veiculo: "CMAJ",
      ano: 2013,
      pmid: "23798453",
      doi: "10.1503/cmaj.121286",
      url: "https://doi.org/10.1503/cmaj.121286",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-16",
        nota: "t\xEDtulo, autores, revista, ano, volume, p\xE1ginas e DOI conferidos; resumo lido; n\xFAmeros (23 metan\xE1lises, 416 estudos, 0 a 40 pontos percentuais) tirados do resumo"
      }
    },
    "pmid-23939641": {
      tipo: "artigo",
      citacao: "Trayes KP, Studdiford JS, Pickle S, Tully AS. Edema: diagnosis and management. Am Fam Physician. 2013;88(2):102-10.",
      autores: "Trayes KP, Studdiford JS, Pickle S, Tully AS",
      titulo: "Edema: diagnosis and management.",
      veiculo: "Am Fam Physician",
      ano: 2013,
      pmid: "23939641",
      url: "https://pubmed.ncbi.nlm.nih.gov/23939641/",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-16",
        nota: "t\xEDtulo, autores, revista, ano, volume e p\xE1ginas conferidos (registro sem DOI no PubMed); resumo lido; mecanismo, insufici\xEAncia venosa, apneia do sono e linfedema tirados do resumo"
      }
    },
    "pmid-24297872": {
      tipo: "artigo",
      citacao: "Kassebaum NJ, Jasrasaria R, Naghavi M, Wulf SK, Johns N, Lozano R, et al. A systematic analysis of global anemia burden from 1990 to 2010. Blood. 2014;123(5):615-24.",
      autores: "Kassebaum NJ, Jasrasaria R, Naghavi M, Wulf SK, Johns N, Lozano R, et al",
      titulo: "A systematic analysis of global anemia burden from 1990 to 2010.",
      veiculo: "Blood",
      ano: 2014,
      pmid: "24297872",
      doi: "10.1182/blood-2013-06-508325",
      url: "https://doi.org/10.1182/blood-2013-06-508325",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-16",
        nota: "t\xEDtulo, autores, revista, ano, volume, p\xE1ginas e DOI conferidos; resumo lido; 32,9%, 68,36 milh\xF5es de YLD e causas tirados do resumo"
      }
    },
    "pmid-24315724": {
      tipo: "artigo",
      citacao: "Ruff CT, Giugliano RP, Braunwald E, Hoffman EB, Deenadayalu N, Ezekowitz MD, et al. Comparison of the efficacy and safety of new oral anticoagulants with warfarin in patients with atrial fibrillation: a meta-analysis of randomised trials. Lancet. 2014;383(9921):955-62.",
      autores: "Ruff CT, Giugliano RP, Braunwald E, Hoffman EB, Deenadayalu N, Ezekowitz MD, et al",
      titulo: "Comparison of the efficacy and safety of new oral anticoagulants with warfarin in patients with atrial fibrillation: a meta-analysis of randomised trials.",
      veiculo: "Lancet",
      ano: 2014,
      pmid: "24315724",
      doi: "10.1016/S0140-6736(13)62343-0",
      url: "https://doi.org/10.1016/S0140-6736(13)62343-0",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-16",
        nota: "t\xEDtulo, autores, revista, ano, volume, p\xE1ginas e DOI conferidos; resumo lido; 71.683 participantes e RR de AVC, mortalidade e sangramentos tirados do resumo"
      }
    },
    "pmid-24336217": {
      tipo: "artigo",
      citacao: "David LA, Maurice CF, Carmody RN, Gootenberg DB, Button JE, Wolfe BE, et al. Diet rapidly and reproducibly alters the human gut microbiome. Nature. 2014;505(7484):559-63.",
      autores: "David LA, Maurice CF, Carmody RN, et al.",
      titulo: "Diet rapidly and reproducibly alters the human gut microbiome.",
      veiculo: "Nature",
      ano: 2014,
      pmid: "24336217",
      doi: "10.1038/nature12820",
      url: "https://doi.org/10.1038/nature12820",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-16",
        nota: "t\xEDtulo, autores, ano, volume, p\xE1ginas e DOI conferidos; resumo lido"
      }
    },
    "pmid-24569086": {
      tipo: "artigo",
      citacao: "Clement S, Schauman O, Graham T, Maggioni F, Evans-Lacko S, Bezborodovs N, et al.. What is the impact of mental health-related stigma on help-seeking? A systematic review of quantitative and qualitative studies. Psychol Med. 2015;45(1):11-27.",
      autores: "Clement S, Schauman O, Graham T, Maggioni F, Evans-Lacko S, Bezborodovs N, et al.",
      titulo: "What is the impact of mental health-related stigma on help-seeking? A systematic review of quantitative and qualitative studies.",
      veiculo: "Psychol Med",
      ano: 2015,
      pmid: "24569086",
      doi: "10.1017/S0033291714000129",
      url: "https://doi.org/10.1017/S0033291714000129",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-16",
        nota: "t\xEDtulo, autores, revista, ano, volume, p\xE1ginas e DOI conferidos; resumo lido; 144 estudos, 90.189 participantes, d = -0,27, quarta barreira"
      }
    },
    "pmid-24569125": {
      tipo: "diretriz",
      citacao: "Spasovski G, Vanholder R, Allolio B, Annane D, Ball S, Bichet D, et al. Clinical practice guideline on diagnosis and treatment of hyponatraemia. Eur J Endocrinol. 2014;170(3):G1-47.",
      autores: "Spasovski G, Vanholder R, Allolio B, Annane D, Ball S, Bichet D, et al",
      titulo: "Clinical practice guideline on diagnosis and treatment of hyponatraemia.",
      veiculo: "Eur J Endocrinol",
      ano: 2014,
      pmid: "24569125",
      doi: "10.1530/EJE-13-1020",
      url: "https://doi.org/10.1530/EJE-13-1020",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-16",
        nota: "t\xEDtulo, autores, revista, ano, volume, p\xE1ginas e DOI conferidos; resumo lido; corte de 135 mmol/l e associa\xE7\xF5es tiradas do resumo; h\xE1 errata publicada"
      }
    },
    "pmid-24864005": {
      tipo: "artigo",
      citacao: "Craske MG, Treanor M, Conway CC, Zbozinek T, Vervliet B. Maximizing exposure therapy: an inhibitory learning approach. Behav Res Ther. 2014;58:10-23.",
      autores: "Craske MG, Treanor M, Conway CC, Zbozinek T, Vervliet B",
      titulo: "Maximizing exposure therapy: an inhibitory learning approach.",
      veiculo: "Behav Res Ther",
      ano: 2014,
      pmid: "24864005",
      doi: "10.1016/j.brat.2014.04.006",
      url: "https://doi.org/10.1016/j.brat.2014.04.006",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-16",
        nota: "t\xEDtulo, autores, revista, ano, volume, p\xE1ginas e DOI conferidos; resumo lido; estrat\xE9gias de otimiza\xE7\xE3o listadas no resumo"
      }
    },
    "pmid-24912386": {
      tipo: "artigo",
      citacao: "Hill C, Guarner F, Reid G, Gibson GR, Merenstein DJ, Pot B, et al. Expert consensus document. The International Scientific Association for Probiotics and Prebiotics consensus statement on the scope and appropriate use of the term probiotic. Nat Rev Gastroenterol Hepatol. 2014;11(8):506-14.",
      autores: "Hill C, Guarner F, Reid G, et al.",
      titulo: "Expert consensus document. The International Scientific Association for Probiotics and Prebiotics consensus statement on the scope and appropriate use of the term probiotic.",
      veiculo: "Nat Rev Gastroenterol Hepatol",
      ano: 2014,
      pmid: "24912386",
      doi: "10.1038/nrgastro.2014.66",
      url: "https://doi.org/10.1038/nrgastro.2014.66",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-16",
        nota: "t\xEDtulo, autores, ano, volume, p\xE1ginas e DOI conferidos; defini\xE7\xE3o FAO/OMS copiada do resumo"
      }
    },
    "pmid-25412402": {
      tipo: "artigo",
      citacao: "Nieuwlaat R, Wilczynski N, Navarro T, Hobson N, Jeffery R, Keepanasseril A, et al. Interventions for enhancing medication adherence. Cochrane Database Syst Rev. 2014;2014(11):CD000011.",
      autores: "Nieuwlaat R, Wilczynski N, Navarro T, et al.",
      titulo: "Interventions for enhancing medication adherence.",
      veiculo: "Cochrane Database Syst Rev",
      ano: 2014,
      pmid: "25412402",
      doi: "10.1002/14651858.CD000011.pub4",
      url: "https://doi.org/10.1002/14651858.CD000011.pub4",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-16",
        nota: "t\xEDtulo, autores, revista, ano, volume, p\xE1ginas e DOI conferidos; resumo lido; n\xFAmeros (cerca de metade das doses, 182 ensaios, 17 de menor risco de vi\xE9s, 5 com melhora dupla) tirados do resumo"
      }
    },
    "pmid-25798731": {
      tipo: "artigo",
      citacao: "Scott IA, Hilmer SN, Reeve E, Potter K, Le Couteur D, Rigby D, et al. Reducing inappropriate polypharmacy: the process of deprescribing. JAMA Intern Med. 2015;175(5):827-34.",
      autores: "Scott IA, Hilmer SN, Reeve E, Potter K, Le Couteur D, Rigby D, et al",
      titulo: "Reducing inappropriate polypharmacy: the process of deprescribing.",
      veiculo: "JAMA Intern Med",
      ano: 2015,
      pmid: "25798731",
      doi: "10.1001/jamainternmed.2015.0324",
      url: "https://doi.org/10.1001/jamainternmed.2015.0324",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-16",
        nota: "t\xEDtulo, autores, revista, ano, volume, p\xE1ginas e DOI conferidos; resumo lido; defini\xE7\xE3o e protocolo de 5 passos tirados do resumo"
      }
    },
    "pmid-25809808": {
      tipo: "artigo",
      citacao: "Komar B, Schwingshackl L, Hoffmann G. Effects of leucine-rich protein supplements on anthropometric parameter and muscle strength in the elderly: a systematic review and meta-analysis. J Nutr Health Aging. 2015;19(4):437-46.",
      autores: "Komar B, Schwingshackl L, Hoffmann G",
      titulo: "Effects of leucine-rich protein supplements on anthropometric parameter and muscle strength in the elderly: a systematic review and meta-analysis.",
      veiculo: "J Nutr Health Aging",
      ano: 2015,
      pmid: "25809808",
      doi: "10.1007/s12603-014-0559-4",
      url: "https://doi.org/10.1007/s12603-014-0559-4",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-16",
        nota: "t\xEDtulo, autores, revista, ano, volume, p\xE1ginas e DOI conferidos; resumo lido; n\xFAmeros (16 estudos, 999 participantes, massa magra 0,99 kg, peso 1,02 kg, IMC 0,33 kg/m\xB2) tirados do resumo"
      }
    },
    "pmid-26054060": {
      tipo: "artigo",
      citacao: "Trauer JM, Qian MY, Doyle JS, Rajaratnam SMW, Cunnington D. Cognitive Behavioral Therapy for Chronic Insomnia: A Systematic Review and Meta-analysis. Ann Intern Med. 2015;163(3):191-204.",
      autores: "Trauer JM, Qian MY, Doyle JS, Rajaratnam SMW, Cunnington D",
      titulo: "Cognitive Behavioral Therapy for Chronic Insomnia: A Systematic Review and Meta-analysis.",
      veiculo: "Ann Intern Med",
      ano: 2015,
      pmid: "26054060",
      doi: "10.7326/M14-2841",
      url: "https://doi.org/10.7326/M14-2841",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-16",
        nota: "t\xEDtulo, autores, revista, ano, volume, p\xE1ginas e DOI conferidos; resumo lido; 20 estudos, 1.162 participantes, lat\xEAncia 19,03 min, WASO 26,00 min, efici\xEAncia 9,91%"
      }
    },
    "pmid-26062135": {
      tipo: "artigo",
      citacao: "Harned MS, Ruork AK, Liu J, Tkachuck MA. Emotional Activation and Habituation During Imaginal Exposure for PTSD Among Women With Borderline Personality Disorder. J Trauma Stress. 2015;28(3):253-7.",
      autores: "Harned MS, Ruork AK, Liu J, Tkachuck MA",
      titulo: "Emotional Activation and Habituation During Imaginal Exposure for PTSD Among Women With Borderline Personality Disorder.",
      veiculo: "J Trauma Stress",
      ano: 2015,
      pmid: "26062135",
      doi: "10.1002/jts.22013",
      url: "https://doi.org/10.1002/jts.22013",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-16",
        nota: "t\xEDtulo, autores, revista, ano, volume, p\xE1ginas e DOI conferidos; resumo lido; 16 mulheres; habitua\xE7\xE3o entre sess\xF5es previu desfecho, dentro da sess\xE3o n\xE3o"
      }
    },
    "pmid-26076949": {
      tipo: "artigo",
      citacao: "Heit JA. Epidemiology of venous thromboembolism. Nat Rev Cardiol. 2015;12(8):464-74.",
      autores: "Heit JA",
      titulo: "Epidemiology of venous thromboembolism.",
      veiculo: "Nat Rev Cardiol",
      ano: 2015,
      pmid: "26076949",
      doi: "10.1038/nrcardio.2015.83",
      url: "https://doi.org/10.1038/nrcardio.2015.83",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-16",
        nota: "t\xEDtulo, autores, revista, ano, volume, p\xE1ginas e DOI conferidos; resumo lido; fatores de risco e recorr\xEAncia tirados do resumo"
      }
    },
    "pmid-26151640": {
      tipo: "artigo",
      citacao: "Baumeister RF, Campbell JD, Krueger JI, Vohs KD. Does High Self-Esteem Cause Better Performance, Interpersonal Success, Happiness, or Healthier Lifestyles? Psychol Sci Public Interest. 2003;4(1):1-44.",
      autores: "Baumeister RF, Campbell JD, Krueger JI, Vohs KD",
      titulo: "Does High Self-Esteem Cause Better Performance, Interpersonal Success, Happiness, or Healthier Lifestyles?",
      veiculo: "Psychol Sci Public Interest",
      ano: 2003,
      pmid: "26151640",
      doi: "10.1111/1529-1006.01431",
      url: "https://doi.org/10.1111/1529-1006.01431",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-16",
        nota: "t\xEDtulo, autores, revista, ano, volume, p\xE1ginas e DOI conferidos; resumo lido; conclus\xF5es sobre desempenho, programas e elogio tiradas do resumo"
      }
    },
    "pmid-26158958": {
      tipo: "artigo",
      citacao: "Nolen-Hoeksema S, Wisco BE, Lyubomirsky S. Rethinking Rumination. Perspect Psychol Sci. 2008;3(5):400-24.",
      autores: "Nolen-Hoeksema S, Wisco BE, Lyubomirsky S",
      titulo: "Rethinking Rumination.",
      veiculo: "Perspect Psychol Sci",
      ano: 2008,
      pmid: "26158958",
      doi: "10.1111/j.1745-6924.2008.00088.x",
      url: "https://doi.org/10.1111/j.1745-6924.2008.00088.x",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-16",
        nota: "t\xEDtulo, autores, revista, ano, volume, p\xE1ginas e DOI conferidos; resumo lido; efeitos e transtornos associados tirados do resumo"
      }
    },
    "pmid-26425136": {
      tipo: "artigo",
      citacao: "Fedak KM, Bernal A, Capshaw ZA, Gross S. Applying the Bradford Hill criteria in the 21st century: how data integration has changed causal inference in molecular epidemiology. Emerg Themes Epidemiol. 2015;12:14.",
      autores: "Fedak KM, Bernal A, Capshaw ZA, Gross S",
      titulo: "Applying the Bradford Hill criteria in the 21st century: how data integration has changed causal inference in molecular epidemiology.",
      veiculo: "Emerg Themes Epidemiol",
      ano: 2015,
      pmid: "26425136",
      doi: "10.1186/s12982-015-0037-4",
      url: "https://doi.org/10.1186/s12982-015-0037-4",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-16",
        nota: "t\xEDtulo, autores, revista, ano, volume, p\xE1ginas e DOI conferidos; resumo lido"
      }
    },
    "pmid-26487813": {
      tipo: "artigo",
      citacao: "Bandelow B, Michaelis S. Epidemiology of anxiety disorders in the 21st century. Dialogues Clin Neurosci. 2015;17(3):327-35.",
      autores: "Bandelow B, Michaelis S",
      titulo: "Epidemiology of anxiety disorders in the 21st century.",
      veiculo: "Dialogues Clin Neurosci",
      ano: 2015,
      pmid: "26487813",
      doi: "10.31887/DCNS.2015.17.3/bbandelow",
      url: "https://doi.org/10.31887/DCNS.2015.17.3/bbandelow",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-16",
        nota: "t\xEDtulo, autores, revista, ano, volume, p\xE1ginas e DOI conferidos; resumo lido; at\xE9 33,7% ao longo da vida"
      }
    },
    "pmid-26562127": {
      tipo: "artigo",
      citacao: "Atta CA, Fiest KM, Frolkis AD, Jette N, Pringsheim T, St Germaine-Smith C, et al. Global Birth Prevalence of Spina Bifida by Folic Acid Fortification Status: A Systematic Review and Meta-Analysis. Am J Public Health. 2016;106(1):e24-34.",
      autores: "Atta CA, Fiest KM, Frolkis AD, et al.",
      titulo: "Global Birth Prevalence of Spina Bifida by Folic Acid Fortification Status: A Systematic Review and Meta-Analysis.",
      veiculo: "Am J Public Health",
      ano: 2016,
      pmid: "26562127",
      doi: "10.2105/AJPH.2015.302902",
      url: "https://doi.org/10.2105/AJPH.2015.302902",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-16",
        nota: "t\xEDtulo, autores, ano, volume, p\xE1ginas e DOI conferidos; preval\xEAncias por 100.000 do resumo"
      }
    },
    "pmid-26598376": {
      tipo: "artigo",
      citacao: "Zhang D, Shen X, Qi X. Resting heart rate and all-cause and cardiovascular mortality in the general population: a meta-analysis. CMAJ. 2016;188(3):E53-E63.",
      autores: "Zhang D, Shen X, Qi X",
      titulo: "Resting heart rate and all-cause and cardiovascular mortality in the general population: a meta-analysis.",
      veiculo: "CMAJ",
      ano: 2016,
      pmid: "26598376",
      doi: "10.1503/cmaj.150535",
      url: "https://doi.org/10.1503/cmaj.150535",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-16",
        nota: "t\xEDtulo, autores, revista, ano, volume, p\xE1ginas e DOI conferidos; resumo lido; 46 estudos, RR 1,09, 1,08 e 1,45 e vi\xE9s de publica\xE7\xE3o tirados do resumo"
      }
    },
    "pmid-26662928": {
      tipo: "artigo",
      citacao: "De-Regil LM, Pe\xF1a-Rosas JP, Fern\xE1ndez-Gaxiola AC, Rayco-Solon P. Effects and safety of periconceptional oral folate supplementation for preventing birth defects. Cochrane Database Syst Rev. 2015;2015(12):CD007950.",
      autores: "De-Regil LM, Pe\xF1a-Rosas JP, Fern\xE1ndez-Gaxiola AC, Rayco-Solon P",
      titulo: "Effects and safety of periconceptional oral folate supplementation for preventing birth defects.",
      veiculo: "Cochrane Database Syst Rev",
      ano: 2015,
      pmid: "26662928",
      doi: "10.1002/14651858.CD007950.pub3",
      url: "https://doi.org/10.1002/14651858.CD007950.pub3",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-16",
        nota: "t\xEDtulo, autores, ano e DOI conferidos; n\xFAmeros (5 ensaios, 7391, RR 0,31, RR 0,34, 400 \xB5g) do resumo"
      }
    },
    "pmid-26724178": {
      tipo: "artigo",
      citacao: "Ettehad D, Emdin CA, Kiran A, Anderson SG, Callender T, Emberson J, et al. Blood pressure lowering for prevention of cardiovascular disease and death: a systematic review and meta-analysis. Lancet. 2016;387(10022):957-967.",
      autores: "Ettehad D, Emdin CA, Kiran A, Anderson SG, Callender T, Emberson J, et al",
      titulo: "Blood pressure lowering for prevention of cardiovascular disease and death: a systematic review and meta-analysis.",
      veiculo: "Lancet",
      ano: 2016,
      pmid: "26724178",
      doi: "10.1016/S0140-6736(15)01225-8",
      url: "https://doi.org/10.1016/S0140-6736(15)01225-8",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-16",
        nota: "t\xEDtulo, autores, revista, ano, volume, p\xE1ginas e DOI conferidos; resumo lido; 123 estudos, 613.815 participantes e RR por 10 mmHg tirados do resumo"
      }
    },
    "pmid-26903338": {
      tipo: "artigo",
      citacao: "Singer M, Deutschman CS, Seymour CW, Shankar-Hari M, Annane D, Bauer M, et al. The Third International Consensus Definitions for Sepsis and Septic Shock (Sepsis-3). JAMA. 2016;315(8):801-10.",
      autores: "Singer M, Deutschman CS, Seymour CW, Shankar-Hari M, Annane D, Bauer M, et al",
      titulo: "The Third International Consensus Definitions for Sepsis and Septic Shock (Sepsis-3).",
      veiculo: "JAMA",
      ano: 2016,
      pmid: "26903338",
      doi: "10.1001/jama.2016.0287",
      url: "https://doi.org/10.1001/jama.2016.0287",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-16",
        nota: "t\xEDtulo, autores, revista, ano, volume, p\xE1ginas e DOI conferidos; resumo lido; defini\xE7\xE3o, SOFA, choque s\xE9ptico e crit\xE9rios do qSOFA tirados do resumo"
      }
    },
    "pmid-26916049": {
      tipo: "artigo",
      citacao: "Pearce N. Analysis of matched case-control studies. BMJ. 2016;352:i969.",
      autores: "Pearce N",
      titulo: "Analysis of matched case-control studies.",
      veiculo: "BMJ",
      ano: 2016,
      pmid: "26916049",
      doi: "10.1136/bmj.i969",
      url: "https://doi.org/10.1136/bmj.i969",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-16",
        nota: "t\xEDtulo, autores, revista, ano, volume, p\xE1ginas e DOI conferidos; resumo lido"
      }
    },
    "pmid-27055181": {
      tipo: "artigo",
      citacao: "Gershoff ET, Grogan-Kaylor A. Spanking and child outcomes: Old controversies and new meta-analyses. J Fam Psychol. 2016;30(4):453-69.",
      autores: "Gershoff ET, Grogan-Kaylor A",
      titulo: "Spanking and child outcomes: Old controversies and new meta-analyses.",
      veiculo: "J Fam Psychol",
      ano: 2016,
      pmid: "27055181",
      doi: "10.1037/fam0000191",
      url: "https://doi.org/10.1037/fam0000191",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-16",
        nota: "t\xEDtulo, autores, revista, ano, volume, p\xE1ginas e DOI conferidos; resumo lido; 111 tamanhos de efeito, 160.927 crian\xE7as, 13 de 17"
      }
    },
    "pmid-27136449": {
      tipo: "artigo",
      citacao: "Qaseem A, Kansagara D, Forciea MA, Cooke M, Denberg TD; Clinical Guidelines Committee of the American College of Physicians. Management of Chronic Insomnia Disorder in Adults: A Clinical Practice Guideline From the American College of Physicians. Ann Intern Med. 2016;165(2):125-33.",
      autores: "Qaseem A, Kansagara D, Forciea MA, Cooke M, Denberg TD; Clinical Guidelines Committee of the American College of Physicians",
      titulo: "Management of Chronic Insomnia Disorder in Adults: A Clinical Practice Guideline From the American College of Physicians.",
      veiculo: "Ann Intern Med",
      ano: 2016,
      pmid: "27136449",
      doi: "10.7326/M15-2175",
      url: "https://doi.org/10.7326/M15-2175",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-16",
        nota: "t\xEDtulo, autores, revista, ano, volume, p\xE1ginas e DOI conferidos; resumo lido; recomenda\xE7\xF5es 1 e 2 e graus de evid\xEAncia"
      }
    },
    "pmid-27209009": {
      tipo: "artigo",
      citacao: "Greenland S, Senn SJ, Rothman KJ, Carlin JB, Poole C, Goodman SN, et al. Statistical tests, P values, confidence intervals, and power: a guide to misinterpretations. Eur J Epidemiol. 2016;31(4):337-50.",
      autores: "Greenland S, Senn SJ, Rothman KJ, et al.",
      titulo: "Statistical tests, P values, confidence intervals, and power: a guide to misinterpretations.",
      veiculo: "Eur J Epidemiol",
      ano: 2016,
      pmid: "27209009",
      doi: "10.1007/s10654-016-0149-3",
      url: "https://doi.org/10.1007/s10654-016-0149-3",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-16",
        nota: "t\xEDtulo, autores, revista, ano, volume, p\xE1ginas e DOI conferidos; resumo lido; n\xFAmero (25 interpreta\xE7\xF5es equivocadas) tirado do resumo"
      }
    },
    "pmid-27280365": {
      tipo: "artigo",
      citacao: "Sheeran P, Maki A, Montanaro E, Avishai-Yitshak A, Bryan A, Klein WMP, et al.. The impact of changing attitudes, norms, and self-efficacy on health-related intentions and behavior: A meta-analysis. Health Psychol. 2016;35(11):1178-1188.",
      autores: "Sheeran P, Maki A, Montanaro E, Avishai-Yitshak A, Bryan A, Klein WMP, et al.",
      titulo: "The impact of changing attitudes, norms, and self-efficacy on health-related intentions and behavior: A meta-analysis.",
      veiculo: "Health Psychol",
      ano: 2016,
      pmid: "27280365",
      doi: "10.1037/hea0000387",
      url: "https://doi.org/10.1037/hea0000387",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-16",
        nota: "t\xEDtulo, autores, revista, ano, volume, p\xE1ginas e DOI conferidos; resumo lido; 204 testes experimentais, d = 0,51 e 0,47"
      }
    },
    "pmid-27293245": {
      tipo: "artigo",
      citacao: "Setia MS. Methodology Series Module 3: Cross-sectional Studies. Indian J Dermatol. 2016;61(3):261-4.",
      autores: "Setia MS",
      titulo: "Methodology Series Module 3: Cross-sectional Studies.",
      veiculo: "Indian J Dermatol",
      ano: 2016,
      pmid: "27293245",
      doi: "10.4103/0019-5154.182410",
      url: "https://doi.org/10.4103/0019-5154.182410",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-16",
        nota: "t\xEDtulo, autores, revista, ano, volume, p\xE1ginas e DOI conferidos; resumo lido"
      }
    },
    "pmid-27474142": {
      tipo: "artigo",
      citacao: "Hagger MS, Chatzisarantis NLD, Alberts H, Anggono CO, Batailler C, Birt AR, et al.. A Multilab Preregistered Replication of the Ego-Depletion Effect. Perspect Psychol Sci. 2016;11(4):546-73.",
      autores: "Hagger MS, Chatzisarantis NLD, Alberts H, Anggono CO, Batailler C, Birt AR, et al.",
      titulo: "A Multilab Preregistered Replication of the Ego-Depletion Effect.",
      veiculo: "Perspect Psychol Sci",
      ano: 2016,
      pmid: "27474142",
      doi: "10.1177/1745691616652873",
      url: "https://doi.org/10.1177/1745691616652873",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-16",
        nota: "t\xEDtulo, autores, revista, ano, volume, p\xE1ginas e DOI conferidos; resumo lido; 23 laborat\xF3rios, N = 2.141, d = 0,04 (IC -0,07 a 0,15)"
      }
    },
    "pmid-27809908": {
      tipo: "artigo",
      citacao: "Saposnik G, Redelmeier D, Ruff CC, Tobler PN. Cognitive biases associated with medical decisions: a systematic review. BMC Med Inform Decis Mak. 2016;16(1):138.",
      autores: "Saposnik G, Redelmeier D, Ruff CC, Tobler PN",
      titulo: "Cognitive biases associated with medical decisions: a systematic review.",
      veiculo: "BMC Med Inform Decis Mak",
      ano: 2016,
      pmid: "27809908",
      doi: "10.1186/s12911-016-0377-1",
      url: "https://doi.org/10.1186/s12911-016-0377-1",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-16",
        nota: "t\xEDtulo, autores, revista, ano, volume, p\xE1ginas e DOI conferidos; resumo lido; 20 estudos, 6.810 m\xE9dicos, 36,5% a 77%, 60% baixa qualidade"
      }
    },
    "pmid-27913916": {
      tipo: "artigo",
      citacao: "Cichero JA, Lam P, Steele CM, Hanson B, Chen J, Dantas RO, et al. Development of International Terminology and Definitions for Texture-Modified Foods and Thickened Fluids Used in Dysphagia Management: The IDDSI Framework. Dysphagia. 2017;32(2):293-314.",
      autores: "Cichero JA, Lam P, Steele CM, et al.",
      titulo: "Development of International Terminology and Definitions for Texture-Modified Foods and Thickened Fluids Used in Dysphagia Management: The IDDSI Framework.",
      veiculo: "Dysphagia",
      ano: 2017,
      pmid: "27913916",
      doi: "10.1007/s00455-016-9758-y",
      url: "https://doi.org/10.1007/s00455-016-9758-y",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-16",
        nota: "t\xEDtulo, autores, ano, volume, p\xE1ginas e DOI conferidos; n\xFAmeros (8%, 590 milh\xF5es, 54 e 27 nomes, 8 n\xEDveis) do resumo"
      }
    },
    "pmid-28026869": {
      tipo: "artigo",
      citacao: "Limburg K, Watson HJ, Hagger MS, Egan SJ. The Relationship Between Perfectionism and Psychopathology: A Meta-Analysis. J Clin Psychol. 2017;73(10):1301-1326.",
      autores: "Limburg K, Watson HJ, Hagger MS, Egan SJ",
      titulo: "The Relationship Between Perfectionism and Psychopathology: A Meta-Analysis.",
      veiculo: "J Clin Psychol",
      ano: 2017,
      pmid: "28026869",
      doi: "10.1002/jclp.22435",
      url: "https://doi.org/10.1002/jclp.22435",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-16",
        nota: "t\xEDtulo, autores, revista, ano, volume, p\xE1ginas e DOI conferidos; resumo lido; 284 estudos, 2.047 tamanhos de efeito, fator transdiagn\xF3stico"
      }
    },
    "pmid-28167398": {
      tipo: "artigo",
      citacao: "Lundorff M, Holmgren H, Zachariae R, Farver-Vestergaard I, O'Connor M. Prevalence of prolonged grief disorder in adult bereavement: A systematic review and meta-analysis. J Affect Disord. 2017;212:138-149.",
      autores: "Lundorff M, Holmgren H, Zachariae R, Farver-Vestergaard I, O'Connor M",
      titulo: "Prevalence of prolonged grief disorder in adult bereavement: A systematic review and meta-analysis.",
      veiculo: "J Affect Disord",
      ano: 2017,
      pmid: "28167398",
      doi: "10.1016/j.jad.2017.01.030",
      url: "https://doi.org/10.1016/j.jad.2017.01.030",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-16",
        nota: "t\xEDtulo, autores, revista, ano, volume, p\xE1ginas e DOI conferidos; resumo lido; n\xFAmeros (14 estudos, 9,8%, IC 95% 6,8 a 14,0) tirados do resumo"
      }
    },
    "pmid-28549662": {
      tipo: "artigo",
      citacao: "van der Hulle T, Cheung WY, Kooij S, Beenen LFM, van Bemmel T, van Es J, et al. Simplified diagnostic management of suspected pulmonary embolism (the YEARS study): a prospective, multicentre, cohort study. Lancet. 2017;390(10091):289-297.",
      autores: "van der Hulle T, Cheung WY, Kooij S, Beenen LFM, van Bemmel T, van Es J, et al",
      titulo: "Simplified diagnostic management of suspected pulmonary embolism (the YEARS study): a prospective, multicentre, cohort study.",
      veiculo: "Lancet",
      ano: 2017,
      pmid: "28549662",
      doi: "10.1016/S0140-6736(17)30885-1",
      url: "https://doi.org/10.1016/S0140-6736(17)30885-1",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-16",
        nota: "t\xEDtulo, autores, revista, ano, volume, p\xE1ginas e DOI conferidos; resumo lido; 3.465 pacientes, itens, 0,61%, 48% contra 34% tirados do resumo; h\xE1 errata publicada"
      }
    },
    "pmid-28611480": {
      tipo: "artigo",
      citacao: "Gibson GR, Hutkins R, Sanders ME, Prescott SL, Reimer RA, Salminen SJ, et al. Expert consensus document: The International Scientific Association for Probiotics and Prebiotics (ISAPP) consensus statement on the definition and scope of prebiotics. Nat Rev Gastroenterol Hepatol. 2017;14(8):491-502.",
      autores: "Gibson GR, Hutkins R, Sanders ME, et al.",
      titulo: "Expert consensus document: The International Scientific Association for Probiotics and Prebiotics (ISAPP) consensus statement on the definition and scope of prebiotics.",
      veiculo: "Nat Rev Gastroenterol Hepatol",
      ano: 2017,
      pmid: "28611480",
      doi: "10.1038/nrgastro.2017.75",
      url: "https://doi.org/10.1038/nrgastro.2017.75",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-16",
        nota: "t\xEDtulo, autores, ano, volume, p\xE1ginas e DOI conferidos; defini\xE7\xE3o copiada do resumo"
      }
    },
    "pmid-28615996": {
      tipo: "artigo",
      citacao: "Kreider RB, Kalman DS, Antonio J, Ziegenfuss TN, Wildman R, Collins R, et al. International Society of Sports Nutrition position stand: safety and efficacy of creatine supplementation in exercise, sport, and medicine. J Int Soc Sports Nutr. 2017;14:18.",
      autores: "Kreider RB, Kalman DS, Antonio J, et al.",
      titulo: "International Society of Sports Nutrition position stand: safety and efficacy of creatine supplementation in exercise, sport, and medicine.",
      veiculo: "J Int Soc Sports Nutr",
      ano: 2017,
      pmid: "28615996",
      doi: "10.1186/s12970-017-0173-z",
      url: "https://doi.org/10.1186/s12970-017-0173-z",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-16",
        nota: "t\xEDtulo, autores, ano, volume e DOI conferidos; n\xFAmeros (30 g/dia por 5 anos, 3 g/dia) do resumo; afilia\xE7\xF5es de autores com empresas conferidas nos metadados"
      }
    },
    "pmid-28698222": {
      tipo: "artigo",
      citacao: "Morton RW, Murphy KT, McKellar SR, Schoenfeld BJ, Henselmans M, Helms E, et al. A systematic review, meta-analysis and meta-regression of the effect of protein supplementation on resistance training-induced gains in muscle mass and strength in healthy adults. Br J Sports Med. 2018;52(6):376-384.",
      autores: "Morton RW, Murphy KT, McKellar SR, et al.",
      titulo: "A systematic review, meta-analysis and meta-regression of the effect of protein supplementation on resistance training-induced gains in muscle mass and strength in healthy adults.",
      veiculo: "Br J Sports Med",
      ano: 2018,
      pmid: "28698222",
      doi: "10.1136/bjsports-2017-097608",
      url: "https://doi.org/10.1136/bjsports-2017-097608",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-16",
        nota: "t\xEDtulo, autores, ano, volume, p\xE1ginas e DOI conferidos; n\xFAmeros (49 estudos, 1863, 2,49 kg, 0,30 kg, 1,62 g/kg/dia) do resumo; h\xE1 corre\xE7\xE3o publicada (PMID 32943392)"
      }
    },
    "pmid-28746353": {
      tipo: "artigo",
      citacao: "Smith ER, Hurt L, Chowdhury R, Sinha B, Fawzi W, Edmond KM, et al. Delayed breastfeeding initiation and infant survival: A systematic review and meta-analysis. PLoS One. 2017;12(7):e0180722.",
      autores: "Smith ER, Hurt L, Chowdhury R, et al.",
      titulo: "Delayed breastfeeding initiation and infant survival: A systematic review and meta-analysis.",
      veiculo: "PLoS One",
      ano: 2017,
      pmid: "28746353",
      doi: "10.1371/journal.pone.0180722",
      url: "https://doi.org/10.1371/journal.pone.0180722",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-16",
        nota: "t\xEDtulo, autores, ano, volume e DOI conferidos; n\xFAmeros (5 estudos, 136.047, 33%, 2,19 vezes, 85%) do resumo"
      }
    },
    "pmid-28822787": {
      tipo: "artigo",
      citacao: "GBD 2015 Chronic Respiratory Disease Collaborators. Global, regional, and national deaths, prevalence, disability-adjusted life years, and years lived with disability for chronic obstructive pulmonary disease and asthma, 1990-2015: a systematic analysis for the Global Burden of Disease Study 2015. Lancet Respir Med. 2017;5(9):691-706.",
      autores: "GBD 2015 Chronic Respiratory Disease Collaborators",
      titulo: "Global, regional, and national deaths, prevalence, disability-adjusted life years, and years lived with disability for chronic obstructive pulmonary disease and asthma, 1990-2015: a systematic analysis for the Global Burden of Disease Study 2015.",
      veiculo: "Lancet Respir Med",
      ano: 2017,
      pmid: "28822787",
      doi: "10.1016/S2213-2600(17)30293-X",
      url: "https://doi.org/10.1016/S2213-2600(17)30293-X",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-16",
        nota: "t\xEDtulo, autores, revista, ano, volume, p\xE1ginas e DOI conferidos; resumo lido; preval\xEAncia, 0,40 milh\xE3o de mortes, -26,7% e -58,8% tirados do resumo; h\xE1 errata publicada"
      }
    },
    "pmid-29017448": {
      tipo: "artigo",
      citacao: "Masnoon N, Shakib S, Kalisch-Ellett L, Caughey GE. What is polypharmacy? A systematic review of definitions. BMC Geriatr. 2017;17(1):230.",
      autores: "Masnoon N, Shakib S, Kalisch-Ellett L, Caughey GE",
      titulo: "What is polypharmacy? A systematic review of definitions.",
      veiculo: "BMC Geriatr",
      ano: 2017,
      pmid: "29017448",
      doi: "10.1186/s12877-017-0621-2",
      url: "https://doi.org/10.1186/s12877-017-0621-2",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-16",
        nota: "t\xEDtulo, autores, revista, ano, volume, p\xE1ginas e DOI conferidos; resumo lido; 138 defini\xE7\xF5es, 110 artigos, 46,4% e 6,4% tirados do resumo"
      }
    },
    "pmid-29029675": {
      tipo: "artigo",
      citacao: "Kirby JN, Tellegen CL, Steindl SR. A Meta-Analysis of Compassion-Based Interventions: Current State of Knowledge and Future Directions. Behav Ther. 2017;48(6):778-792.",
      autores: "Kirby JN, Tellegen CL, Steindl SR",
      titulo: "A Meta-Analysis of Compassion-Based Interventions: Current State of Knowledge and Future Directions.",
      veiculo: "Behav Ther",
      ano: 2017,
      pmid: "29029675",
      doi: "10.1016/j.beth.2017.06.003",
      url: "https://doi.org/10.1016/j.beth.2017.06.003",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-16",
        nota: "t\xEDtulo, autores, revista, ano, volume, p\xE1ginas e DOI conferidos; resumo lido; 21 ECR, 1.285 participantes, d = 0,70, 0,64 e 0,49"
      }
    },
    "pmid-29103656": {
      tipo: "artigo",
      citacao: "Al-Lamee R, Thompson D, Dehbi HM, Sen S, Tang K, Davies J, et al. Percutaneous coronary intervention in stable angina (ORBITA): a double-blind, randomised controlled trial. Lancet. 2018;391(10115):31-40.",
      autores: "Al-Lamee R, Thompson D, Dehbi HM, Sen S, Tang K, Davies J, et al",
      titulo: "Percutaneous coronary intervention in stable angina (ORBITA): a double-blind, randomised controlled trial.",
      veiculo: "Lancet",
      ano: 2018,
      pmid: "29103656",
      doi: "10.1016/S0140-6736(17)32714-9",
      url: "https://doi.org/10.1016/S0140-6736(17)32714-9",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-16",
        nota: "t\xEDtulo, autores, revista, ano, volume, p\xE1ginas e DOI conferidos; resumo lido; 200 randomizados, diferen\xE7a de 16,6 s e conclus\xE3o tirados do resumo; h\xE1 errata publicada"
      }
    },
    "pmid-29209603": {
      tipo: "artigo",
      citacao: "Trevethan R. Sensitivity, Specificity, and Predictive Values: Foundations, Pliabilities, and Pitfalls in Research and Practice. Front Public Health. 2017;5:307.",
      autores: "Trevethan R",
      titulo: "Sensitivity, Specificity, and Predictive Values: Foundations, Pliabilities, and Pitfalls in Research and Practice.",
      veiculo: "Front Public Health",
      ano: 2017,
      pmid: "29209603",
      doi: "10.3389/fpubh.2017.00307",
      url: "https://doi.org/10.3389/fpubh.2017.00307",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-16",
        nota: "t\xEDtulo, autores, revista, ano, volume, p\xE1ginas e DOI conferidos; resumo lido"
      }
    },
    "pmid-29283599": {
      tipo: "artigo",
      citacao: "Curran T, Hill AP. Perfectionism is increasing over time: A meta-analysis of birth cohort differences from 1989 to 2016. Psychol Bull. 2019;145(4):410-429.",
      autores: "Curran T, Hill AP",
      titulo: "Perfectionism is increasing over time: A meta-analysis of birth cohort differences from 1989 to 2016.",
      veiculo: "Psychol Bull",
      ano: 2019,
      pmid: "29283599",
      doi: "10.1037/bul0000138",
      url: "https://doi.org/10.1037/bul0000138",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-16",
        nota: "t\xEDtulo, autores, revista, ano, volume, p\xE1ginas e DOI conferidos; resumo lido; 164 amostras, 41.641 universit\xE1rios, aumento linear das tr\xEAs formas"
      }
    },
    "pmid-29451967": {
      tipo: "artigo",
      citacao: "Carpenter JK, Andrews LA, Witcraft SM, Powers MB, Smits JAJ, Hofmann SG. Cognitive behavioral therapy for anxiety and related disorders: A meta-analysis of randomized placebo-controlled trials. Depress Anxiety. 2018;35(6):502-514.",
      autores: "Carpenter JK, Andrews LA, Witcraft SM, Powers MB, Smits JAJ, Hofmann SG",
      titulo: "Cognitive behavioral therapy for anxiety and related disorders: A meta-analysis of randomized placebo-controlled trials.",
      veiculo: "Depress Anxiety",
      ano: 2018,
      pmid: "29451967",
      doi: "10.1002/da.22728",
      url: "https://doi.org/10.1002/da.22728",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-16",
        nota: "t\xEDtulo, autores, revista, ano, volume, p\xE1ginas e DOI conferidos; resumo lido; 41 estudos, 2.843 pacientes, g = 0,56, OR 2,97"
      }
    },
    "pmid-29498691": {
      tipo: "artigo",
      citacao: "Hearris MA, Hammond KM, Fell JM, Morton JP. Regulation of Muscle Glycogen Metabolism during Exercise: Implications for Endurance Performance and Training Adaptations. Nutrients. 2018;10(3):298.",
      autores: "Hearris MA, Hammond KM, Fell JM, Morton JP",
      titulo: "Regulation of Muscle Glycogen Metabolism during Exercise: Implications for Endurance Performance and Training Adaptations.",
      veiculo: "Nutrients",
      ano: 2018,
      pmid: "29498691",
      doi: "10.3390/nu10030298",
      url: "https://doi.org/10.3390/nu10030298",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-16",
        nota: "t\xEDtulo, autores, ano, volume e DOI conferidos (PubMed n\xE3o traz pagina\xE7\xE3o; o artigo \xE9 o 298 do volume 10, conforme o DOI); resumo lido"
      }
    },
    "pmid-29550689": {
      tipo: "artigo",
      citacao: "Hofmann SG, Hay AC. Rethinking avoidance: Toward a balanced approach to avoidance in treating anxiety disorders. J Anxiety Disord. 2018;55:14-21.",
      autores: "Hofmann SG, Hay AC",
      titulo: "Rethinking avoidance: Toward a balanced approach to avoidance in treating anxiety disorders.",
      veiculo: "J Anxiety Disord",
      ano: 2018,
      pmid: "29550689",
      doi: "10.1016/j.janxdis.2018.03.004",
      url: "https://doi.org/10.1016/j.janxdis.2018.03.004",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-16",
        nota: "t\xEDtulo, autores, revista, ano, volume, p\xE1ginas e DOI conferidos; resumo lido; argumento da revis\xE3o sobre fun\xE7\xE3o da esquiva"
      }
    },
    "pmid-29551598": {
      tipo: "artigo",
      citacao: "Singh P, Arora A, Strand TA, Leffler DA, Catassi C, Green PH, et al. Global Prevalence of Celiac Disease: Systematic Review and Meta-analysis. Clin Gastroenterol Hepatol. 2018;16(6):823-836.e2.",
      autores: "Singh P, Arora A, Strand TA, et al.",
      titulo: "Global Prevalence of Celiac Disease: Systematic Review and Meta-analysis.",
      veiculo: "Clin Gastroenterol Hepatol",
      ano: 2018,
      pmid: "29551598",
      doi: "10.1016/j.cgh.2017.06.037",
      url: "https://doi.org/10.1016/j.cgh.2017.06.037",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-16",
        nota: "t\xEDtulo, autores, ano, volume, p\xE1ginas e DOI conferidos; preval\xEAncias (1,4%, 0,7%, por regi\xE3o, sexo e idade) tiradas do resumo"
      }
    },
    "pmid-29587888": {
      tipo: "artigo",
      citacao: "Ribeiro JD, Huang X, Fox KR, Franklin JC. Depression and hopelessness as risk factors for suicide ideation, attempts and death: meta-analysis of longitudinal studies. Br J Psychiatry. 2018;212(5):279-286.",
      autores: "Ribeiro JD, Huang X, Fox KR, Franklin JC",
      titulo: "Depression and hopelessness as risk factors for suicide ideation, attempts and death: meta-analysis of longitudinal studies.",
      veiculo: "Br J Psychiatry",
      ano: 2018,
      pmid: "29587888",
      doi: "10.1192/bjp.2018.27",
      url: "https://doi.org/10.1192/bjp.2018.27",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-16",
        nota: "t\xEDtulo, autores, revista, ano, volume, p\xE1ginas e DOI conferidos; resumo lido; OR 1,96, 1,63 e 1,33 e redu\xE7\xE3o ap\xF3s ajuste para vi\xE9s de publica\xE7\xE3o"
      }
    },
    "pmid-29726345": {
      tipo: "artigo",
      citacao: "Chu DK, Kim LH, Young PJ, Zamiri N, Almenawer SA, Jaeschke R, et al. Mortality and morbidity in acutely ill adults treated with liberal versus conservative oxygen therapy (IOTA): a systematic review and meta-analysis. Lancet. 2018;391(10131):1693-1705.",
      autores: "Chu DK, Kim LH, Young PJ, Zamiri N, Almenawer SA, Jaeschke R, et al",
      titulo: "Mortality and morbidity in acutely ill adults treated with liberal versus conservative oxygen therapy (IOTA): a systematic review and meta-analysis.",
      veiculo: "Lancet",
      ano: 2018,
      pmid: "29726345",
      doi: "10.1016/S0140-6736(18)30479-3",
      url: "https://doi.org/10.1016/S0140-6736(18)30479-3",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-16",
        nota: "t\xEDtulo, autores, revista, ano, volume, p\xE1ginas e DOI conferidos; resumo lido; 25 ensaios, 16.037 pacientes, RR 1,21 e 1,14 e faixa de 94% a 96% tirados do resumo"
      }
    },
    "pmid-29902711": {
      tipo: "artigo",
      citacao: "Galatzer-Levy IR, Huang SH, Bonanno GA. Trajectories of resilience and dysfunction following potential trauma: A review and statistical evaluation. Clin Psychol Rev. 2018;63:41-55.",
      autores: "Galatzer-Levy IR, Huang SH, Bonanno GA",
      titulo: "Trajectories of resilience and dysfunction following potential trauma: A review and statistical evaluation.",
      veiculo: "Clin Psychol Rev",
      ano: 2018,
      pmid: "29902711",
      doi: "10.1016/j.cpr.2018.05.008",
      url: "https://doi.org/10.1016/j.cpr.2018.05.008",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-16",
        nota: "t\xEDtulo, autores, revista, ano, volume, p\xE1ginas e DOI conferidos; resumo lido; 54 estudos, 65,7%, 20,8%, 10,6% e 8,9%"
      }
    },
    "pmid-30312372": {
      tipo: "artigo",
      citacao: "Cruz-Jentoft AJ, Bahat G, Bauer J, Boirie Y, Bruy\xE8re O, Cederholm T, et al. Sarcopenia: revised European consensus on definition and diagnosis. Age Ageing. 2019;48(1):16-31.",
      autores: "Cruz-Jentoft AJ, Bahat G, Bauer J, et al.",
      titulo: "Sarcopenia: revised European consensus on definition and diagnosis.",
      veiculo: "Age Ageing",
      ano: 2019,
      pmid: "30312372",
      doi: "10.1093/ageing/afy169",
      url: "https://doi.org/10.1093/ageing/afy169",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-16",
        nota: "t\xEDtulo, autores, ano, volume, p\xE1ginas e DOI conferidos; resumo lido; h\xE1 corre\xE7\xE3o publicada (PMID 31081853) que n\xE3o altera o que \xE9 citado"
      }
    },
    "pmid-30335453": {
      tipo: "artigo",
      citacao: "Elliott R, Bohart AC, Watson JC, Murphy D. Therapist empathy and client outcome: An updated meta-analysis. Psychotherapy (Chic). 2018;55(4):399-410.",
      autores: "Elliott R, Bohart AC, Watson JC, Murphy D",
      titulo: "Therapist empathy and client outcome: An updated meta-analysis.",
      veiculo: "Psychotherapy (Chic)",
      ano: 2018,
      pmid: "30335453",
      doi: "10.1037/pst0000175",
      url: "https://doi.org/10.1037/pst0000175",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-16",
        nota: "t\xEDtulo, autores, revista, ano, volume, p\xE1ginas e DOI conferidos; resumo lido; r = 0,28, d = 0,58, 82 amostras, 6.138 clientes"
      }
    },
    "pmid-30487770": {
      tipo: "artigo",
      citacao: "Normann N, Morina N. The Efficacy of Metacognitive Therapy: A Systematic Review and Meta-Analysis. Front Psychol. 2018;9:2211.",
      autores: "Normann N, Morina N",
      titulo: "The Efficacy of Metacognitive Therapy: A Systematic Review and Meta-Analysis.",
      veiculo: "Front Psychol",
      ano: 2018,
      pmid: "30487770",
      doi: "10.3389/fpsyg.2018.02211",
      url: "https://doi.org/10.3389/fpsyg.2018.02211",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-16",
        nota: "t\xEDtulo, autores, revista, ano, volume, p\xE1ginas e DOI conferidos; resumo lido; 25 estudos, 15 ECR, g = 2,06, 0,69 e 0,37"
      }
    },
    "pmid-30526685": {
      tipo: "artigo",
      citacao: "Howick J, Webster R, Kirby N, Hood K. Rapid overview of systematic reviews of nocebo effects reported by patients taking placebos in clinical trials. Trials. 2018;19(1):674.",
      autores: "Howick J, Webster R, Kirby N, Hood K",
      titulo: "Rapid overview of systematic reviews of nocebo effects reported by patients taking placebos in clinical trials.",
      veiculo: "Trials",
      ano: 2018,
      pmid: "30526685",
      doi: "10.1186/s13063-018-3042-4",
      url: "https://doi.org/10.1186/s13063-018-3042-4",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-16",
        nota: "t\xEDtulo, autores, revista, ano, volume, p\xE1ginas e DOI conferidos; resumo lido; n\xFAmeros (20 revis\xF5es, 1271 ensaios, 250.726 pacientes, 49,1%, 5%, 6,51% e 4,25%) tirados do resumo"
      }
    },
    "pmid-30638909": {
      tipo: "artigo",
      citacao: "Reynolds A, Mann J, Cummings J, Winter N, Mete E, Te Morenga L. Carbohydrate quality and human health: a series of systematic reviews and meta-analyses. Lancet. 2019;393(10170):434-445.",
      autores: "Reynolds A, Mann J, Cummings J, Winter N, Mete E, Te Morenga L",
      titulo: "Carbohydrate quality and human health: a series of systematic reviews and meta-analyses.",
      veiculo: "Lancet",
      ano: 2019,
      pmid: "30638909",
      doi: "10.1016/S0140-6736(18)31809-9",
      url: "https://doi.org/10.1016/S0140-6736(18)31809-9",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-16",
        nota: "t\xEDtulo, autores, ano, volume, p\xE1ginas e DOI conferidos; n\xFAmeros (185 estudos, 58 ensaios, 15% a 30%, 25 a 29 g, GRADE) do resumo; h\xE1 corre\xE7\xE3o publicada (PMID 30712898)"
      }
    },
    "pmid-31004832": {
      tipo: "artigo",
      citacao: "Stice E, Marti CN, Shaw H, Rohde P. Meta-analytic review of dissonance-based eating disorder prevention programs: Intervention, participant, and facilitator features that predict larger effects. Clin Psychol Rev. 2019;70:91-107.",
      autores: "Stice E, Marti CN, Shaw H, Rohde P",
      titulo: "Meta-analytic review of dissonance-based eating disorder prevention programs: Intervention, participant, and facilitator features that predict larger effects.",
      veiculo: "Clin Psychol Rev",
      ano: 2019,
      pmid: "31004832",
      doi: "10.1016/j.cpr.2019.04.004",
      url: "https://doi.org/10.1016/j.cpr.2019.04.004",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-16",
        nota: "t\xEDtulo, autores, revista, ano, volume, p\xE1ginas e DOI conferidos; resumo lido; 56 ensaios, 7.808 participantes, d = 0,31 e 0,13 em sintomas"
      }
    },
    "pmid-31039287": {
      tipo: "artigo",
      citacao: "Guo Q, Goldenberg JZ, Humphrey C, El Dib R, Johnston BC. Probiotics for the prevention of pediatric antibiotic-associated diarrhea. Cochrane Database Syst Rev. 2019;4(4):CD004827.",
      autores: "Guo Q, Goldenberg JZ, Humphrey C, El Dib R, Johnston BC",
      titulo: "Probiotics for the prevention of pediatric antibiotic-associated diarrhea.",
      veiculo: "Cochrane Database Syst Rev",
      ano: 2019,
      pmid: "31039287",
      doi: "10.1002/14651858.CD004827.pub5",
      url: "https://doi.org/10.1002/14651858.CD004827.pub5",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-16",
        nota: "t\xEDtulo, autores, ano e DOI conferidos; n\xFAmeros (33 estudos, 6352 participantes, 8% vs 19%, RR 0,45, NNTB 9 e 6, 5 bilh\xF5es UFC) tirados do resumo"
      }
    },
    "pmid-31315828": {
      tipo: "artigo",
      citacao: "Panagioti M, Khan K, Keers RN, Abuzour A, Phipps D, Kontopantelis E, et al. Prevalence, severity, and nature of preventable patient harm across medical care settings: systematic review and meta-analysis. BMJ. 2019;366:l4185.",
      autores: "Panagioti M, Khan K, Keers RN, Abuzour A, Phipps D, Kontopantelis E, et al",
      titulo: "Prevalence, severity, and nature of preventable patient harm across medical care settings: systematic review and meta-analysis.",
      veiculo: "BMJ",
      ano: 2019,
      pmid: "31315828",
      doi: "10.1136/bmj.l4185",
      url: "https://doi.org/10.1136/bmj.l4185",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-16",
        nota: "t\xEDtulo, autores, revista, ano, volume, p\xE1ginas e DOI conferidos; resumo lido; 70 estudos, 337.025 pacientes, 6%, 12%, 25% e 24% tirados do resumo"
      }
    },
    "pmid-32020062": {
      tipo: "artigo",
      citacao: "Ross R, Neeland IJ, Yamashita S, Shai I, Seidell J, Magni P, et al. Waist circumference as a vital sign in clinical practice: a Consensus Statement from the IAS and ICCR Working Group on Visceral Obesity. Nat Rev Endocrinol. 2020;16(3):177-189.",
      autores: "Ross R, Neeland IJ, Yamashita S, et al.",
      titulo: "Waist circumference as a vital sign in clinical practice: a Consensus Statement from the IAS and ICCR Working Group on Visceral Obesity.",
      veiculo: "Nat Rev Endocrinol",
      ano: 2020,
      pmid: "32020062",
      doi: "10.1038/s41574-019-0310-7",
      url: "https://doi.org/10.1038/s41574-019-0310-7",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-16",
        nota: "t\xEDtulo, autores, ano, volume, p\xE1ginas e DOI conferidos; resumo lido"
      }
    },
    "pmid-32115791": {
      tipo: "artigo",
      citacao: "da Silva JSV, Seres DS, Sabino K, Adams SC, Berdahl GJ, Citty SW, et al. ASPEN Consensus Recommendations for Refeeding Syndrome. Nutr Clin Pract. 2020;35(2):178-195.",
      autores: "da Silva JSV, Seres DS, Sabino K, et al.",
      titulo: "ASPEN Consensus Recommendations for Refeeding Syndrome.",
      veiculo: "Nutr Clin Pract",
      ano: 2020,
      pmid: "32115791",
      doi: "10.1002/ncp.10474",
      url: "https://doi.org/10.1002/ncp.10474",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-16",
        nota: "t\xEDtulo, autores, ano, volume, p\xE1ginas e DOI conferidos; crit\xE9rios (10% a 20%, 20% a 30%, >30%, 5 dias) tirados do resumo; h\xE1 corre\xE7\xE3o publicada (PMID 32383800)"
      }
    },
    "pmid-32444481": {
      tipo: "artigo",
      citacao: "Abdollahi E, Champredon D, Langley JM, Galvani AP, Moghadas SM. Temporal estimates of case-fatality rate for COVID-19 outbreaks in Canada and the United States. CMAJ. 2020;192(25):E666-E670.",
      autores: "Abdollahi E, Champredon D, Langley JM, Galvani AP, Moghadas SM",
      titulo: "Temporal estimates of case-fatality rate for COVID-19 outbreaks in Canada and the United States.",
      veiculo: "CMAJ",
      ano: 2020,
      pmid: "32444481",
      doi: "10.1503/cmaj.200711",
      url: "https://doi.org/10.1503/cmaj.200711",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-16",
        nota: "t\xEDtulo, autores, revista, ano, volume, p\xE1ginas e DOI conferidos; resumo lido; n\xFAmeros (4,9%, 5,5%, 1,6%, 5,4%, 1,78%) tirados do resumo"
      }
    },
    "pmid-32483625": {
      tipo: "artigo",
      citacao: "Gielen E, Beckw\xE9e D, Delaere A, De Breucker S, Vandewoude M, Bautmans I, et al. Nutritional interventions to improve muscle mass, muscle strength, and physical performance in older people: an umbrella review of systematic reviews and meta-analyses. Nutr Rev. 2021;79(2):121-147.",
      autores: "Gielen E, Beckw\xE9e D, Delaere A, et al.",
      titulo: "Nutritional interventions to improve muscle mass, muscle strength, and physical performance in older people: an umbrella review of systematic reviews and meta-analyses.",
      veiculo: "Nutr Rev",
      ano: 2021,
      pmid: "32483625",
      doi: "10.1093/nutrit/nuaa011",
      url: "https://doi.org/10.1093/nutrit/nuaa011",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-16",
        nota: "t\xEDtulo, autores, revista, ano, volume, p\xE1ginas e DOI conferidos; resumo lido"
      }
    },
    "pmid-32588435": {
      tipo: "artigo",
      citacao: "Martin-McGill KJ, Bresnahan R, Levy RG, Cooper PN. Ketogenic diets for drug-resistant epilepsy. Cochrane Database Syst Rev. 2020;6(6):CD001903.",
      autores: "Martin-McGill KJ, Bresnahan R, Levy RG, Cooper PN",
      titulo: "Ketogenic diets for drug-resistant epilepsy.",
      veiculo: "Cochrane Database Syst Rev",
      ano: 2020,
      pmid: "32588435",
      doi: "10.1002/14651858.CD001903.pub5",
      url: "https://doi.org/10.1002/14651858.CD001903.pub5",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-16",
        nota: "t\xEDtulo, autores, ano e DOI conferidos; n\xFAmeros (13 estudos, 932, RR 3,16, RR 5,80, certeza baixa a muito baixa) do resumo"
      }
    },
    "pmid-33125495": {
      tipo: "artigo",
      citacao: "Tan E, Braithwaite I, McKinlay CJD, Dalziel SR. Comparison of Acetaminophen (Paracetamol) With Ibuprofen for Treatment of Fever or Pain in Children Younger Than 2 Years: A Systematic Review and Meta-analysis. JAMA Netw Open. 2020;3(10):e2022398.",
      autores: "Tan E, Braithwaite I, McKinlay CJD, Dalziel SR",
      titulo: "Comparison of Acetaminophen (Paracetamol) With Ibuprofen for Treatment of Fever or Pain in Children Younger Than 2 Years: A Systematic Review and Meta-analysis.",
      veiculo: "JAMA Netw Open",
      ano: 2020,
      pmid: "33125495",
      doi: "10.1001/jamanetworkopen.2020.22398",
      url: "https://doi.org/10.1001/jamanetworkopen.2020.22398",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-16",
        nota: "t\xEDtulo, autores, revista, ano, volume, p\xE1ginas e DOI conferidos; resumo lido; 19 estudos e perfil de seguran\xE7a semelhante tirados do resumo"
      }
    },
    "pmid-33204386": {
      tipo: "artigo",
      citacao: "Cardona V, Ansotegui IJ, Ebisawa M, El-Gamal Y, Fernandez Rivas M, Fineman S, et al. World allergy organization anaphylaxis guidance 2020. World Allergy Organ J. 2020;13(10):100472.",
      autores: "Cardona V, Ansotegui IJ, Ebisawa M, El-Gamal Y, Fernandez Rivas M, Fineman S, et al",
      titulo: "World allergy organization anaphylaxis guidance 2020.",
      veiculo: "World Allergy Organ J",
      ano: 2020,
      pmid: "33204386",
      doi: "10.1016/j.waojou.2020.100472",
      url: "https://doi.org/10.1016/j.waojou.2020.100472",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-16",
        nota: "t\xEDtulo, autores, revista, ano, volume, p\xE1ginas e DOI conferidos; resumo lido; adrenalina IM como primeira linha, uso sub\xF3timo e encaminhamento tirados do resumo"
      }
    },
    "pmid-33382159": {
      tipo: "artigo",
      citacao: "Sweanor RAL, Redelmeier RJ, Simel DL, Albassam OT, Shadowitz S, Etchells EE. Multivariable risk scores for predicting short-term outcomes for emergency department patients with unexplained syncope: A systematic review. Acad Emerg Med. 2021;28(5):502-510.",
      autores: "Sweanor RAL, Redelmeier RJ, Simel DL, Albassam OT, Shadowitz S, Etchells EE",
      titulo: "Multivariable risk scores for predicting short-term outcomes for emergency department patients with unexplained syncope: A systematic review.",
      veiculo: "Acad Emerg Med",
      ano: 2021,
      pmid: "33382159",
      doi: "10.1111/acem.14203",
      url: "https://doi.org/10.1111/acem.14203",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-16",
        nota: "t\xEDtulo, autores, revista, ano, volume, p\xE1ginas e DOI conferidos; resumo lido; 17 estudos, 24.234 visitas, 7,5% e raz\xF5es de verossimilhan\xE7a tirados do resumo"
      }
    },
    "pmid-33388079": {
      tipo: "artigo",
      citacao: "Guest NS, VanDusseldorp TA, Nelson MT, Grgic J, Schoenfeld BJ, Jenkins NDM, et al. International society of sports nutrition position stand: caffeine and exercise performance. J Int Soc Sports Nutr. 2021;18(1):1.",
      autores: "Guest NS, VanDusseldorp TA, Nelson MT, et al.",
      titulo: "International society of sports nutrition position stand: caffeine and exercise performance.",
      veiculo: "J Int Soc Sports Nutr",
      ano: 2021,
      pmid: "33388079",
      doi: "10.1186/s12970-020-00383-4",
      url: "https://doi.org/10.1186/s12970-020-00383-4",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-16",
        nota: "t\xEDtulo, autores, ano, volume e DOI conferidos; doses (2, 3 a 6, 9 mg/kg) e 60 min tirados do resumo"
      }
    },
    "pmid-35443107": {
      tipo: "artigo",
      citacao: "Liu D, Huang Y, Huang C, Yang S, Wei X, Zhang P, et al. Calorie Restriction with or without Time-Restricted Eating in Weight Loss. N Engl J Med. 2022;386(16):1495-1504.",
      autores: "Liu D, Huang Y, Huang C, et al.",
      titulo: "Calorie Restriction with or without Time-Restricted Eating in Weight Loss.",
      veiculo: "N Engl J Med",
      ano: 2022,
      pmid: "35443107",
      doi: "10.1056/NEJMoa2114833",
      url: "https://doi.org/10.1056/NEJMoa2114833",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-16",
        nota: "t\xEDtulo, autores, ano, volume, p\xE1ginas e DOI conferidos; n\xFAmeros (139, 12 meses, -8,0 e -6,3 kg, -1,8 kg, P=0,11) do resumo"
      }
    },
    "pmid-36240826": {
      tipo: "artigo",
      citacao: "Stevens GA, Beal T, Mbuya MNN, Luo H, Neufeld LM; Global Micronutrient Deficiencies Research Group. Micronutrient deficiencies among preschool-aged children and women of reproductive age worldwide: a pooled analysis of individual-level data from population-representative surveys. Lancet Glob Health. 2022;10(11):e1590-e1599.",
      autores: "Stevens GA, Beal T, Mbuya MNN, Luo H, Neufeld LM",
      titulo: "Micronutrient deficiencies among preschool-aged children and women of reproductive age worldwide: a pooled analysis of individual-level data from population-representative surveys.",
      veiculo: "Lancet Glob Health",
      ano: 2022,
      pmid: "36240826",
      doi: "10.1016/S2214-109X(22)00367-9",
      url: "https://doi.org/10.1016/S2214-109X(22)00367-9",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-16",
        nota: "t\xEDtulo, autores, ano, volume, p\xE1ginas e DOI conferidos; n\xFAmeros (24 inqu\xE9ritos, 56%, 69%, 372 milh\xF5es, 1,2 bilh\xE3o) do resumo"
      }
    },
    "pmid-36602836": {
      tipo: "artigo",
      citacao: "Rubio-Tapia A, Hill ID, Semrad C, Kelly CP, Greer KB, Limketkai BN, et al. American College of Gastroenterology Guidelines Update: Diagnosis and Management of Celiac Disease. Am J Gastroenterol. 2023;118(1):59-76.",
      autores: "Rubio-Tapia A, Hill ID, Semrad C, et al.",
      titulo: "American College of Gastroenterology Guidelines Update: Diagnosis and Management of Celiac Disease.",
      veiculo: "Am J Gastroenterol",
      ano: 2023,
      pmid: "36602836",
      doi: "10.14309/ajg.0000000000002075",
      url: "https://doi.org/10.14309/ajg.0000000000002075",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-16",
        nota: "t\xEDtulo, autores, ano, volume, p\xE1ginas e DOI conferidos; defini\xE7\xE3o e manejo tirados do resumo; h\xE1 corre\xE7\xE3o publicada (PMID 36862380)"
      }
    },
    "pmid-38418082": {
      tipo: "artigo",
      citacao: "Lane MM, Gamage E, Du S, Ashtree DN, McGuinness AJ, Gauci S, et al. Ultra-processed food exposure and adverse health outcomes: umbrella review of epidemiological meta-analyses. BMJ. 2024;384:e077310.",
      autores: "Lane MM, Gamage E, Du S, et al.",
      titulo: "Ultra-processed food exposure and adverse health outcomes: umbrella review of epidemiological meta-analyses.",
      veiculo: "BMJ",
      ano: 2024,
      pmid: "38418082",
      doi: "10.1136/bmj-2023-077310",
      url: "https://doi.org/10.1136/bmj-2023-077310",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-16",
        nota: "t\xEDtulo, autores, ano, volume e DOI conferidos; n\xFAmeros (45 an\xE1lises, 32 desfechos, 71%, RR 1,50, RR 1,12, GRADE) tirados do resumo"
      }
    },
    "pmid-38705159": {
      tipo: "artigo",
      citacao: "Shattock AJ, Johnson HC, Sim SY, Carter A, Lambach P, Hutubessy RCW, et al. Contribution of vaccination to improved survival and health: modelling 50 years of the Expanded Programme on Immunization. Lancet. 2024;403(10441):2307-2316.",
      autores: "Shattock AJ, Johnson HC, Sim SY, Carter A, Lambach P, Hutubessy RCW, et al",
      titulo: "Contribution of vaccination to improved survival and health: modelling 50 years of the Expanded Programme on Immunization.",
      veiculo: "Lancet",
      ano: 2024,
      pmid: "38705159",
      doi: "10.1016/S0140-6736(24)00850-X",
      url: "https://doi.org/10.1016/S0140-6736(24)00850-X",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-16",
        nota: "t\xEDtulo, autores, revista, ano, volume, p\xE1ginas e DOI conferidos; resumo lido; 154, 146 e 101 milh\xF5es, 40% e 52% tirados do resumo"
      }
    },
    "pmid-7498104": {
      tipo: "artigo",
      citacao: "Holt SH, Miller JC, Petocz P, Farmakalidis E. A satiety index of common foods. Eur J Clin Nutr. 1995;49(9):675-90.",
      autores: "Holt SH, Miller JC, Petocz P, Farmakalidis E",
      titulo: "A satiety index of common foods.",
      veiculo: "Eur J Clin Nutr",
      ano: 1995,
      pmid: "7498104",
      url: "https://pubmed.ncbi.nlm.nih.gov/7498104/",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-16",
        nota: "t\xEDtulo, autores, ano, volume e p\xE1ginas conferidos; sem DOI no PubMed; n\xFAmeros (38 alimentos, 1000 kJ, 323%, 47%, 76%, correla\xE7\xF5es) do resumo"
      }
    },
    "pmid-8127329": {
      tipo: "artigo",
      citacao: "Alpha-Tocopherol, Beta Carotene Cancer Prevention Study Group. The effect of vitamin E and beta carotene on the incidence of lung cancer and other cancers in male smokers. N Engl J Med. 1994;330(15):1029-35.",
      autores: "Alpha-Tocopherol, Beta Carotene Cancer Prevention Study Group",
      titulo: "The effect of vitamin E and beta carotene on the incidence of lung cancer and other cancers in male smokers.",
      veiculo: "N Engl J Med",
      ano: 1994,
      pmid: "8127329",
      doi: "10.1056/NEJM199404143301501",
      url: "https://doi.org/10.1056/NEJM199404143301501",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-16",
        nota: "t\xEDtulo, autoria coletiva, ano, volume, p\xE1ginas e DOI conferidos; n\xFAmeros (29.133, 20 mg, 18%, 8%) do resumo"
      }
    },
    "pmid-847061": {
      tipo: "artigo",
      citacao: "Bandura A. Self-efficacy: toward a unifying theory of behavioral change. Psychol Rev. 1977;84(2):191-215.",
      autores: "Bandura A",
      titulo: "Self-efficacy: toward a unifying theory of behavioral change.",
      veiculo: "Psychol Rev",
      ano: 1977,
      pmid: "847061",
      doi: "10.1037//0033-295x.84.2.191",
      url: "https://doi.org/10.1037//0033-295x.84.2.191",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-16",
        nota: "t\xEDtulo, autores, revista, ano, volume, p\xE1ginas e DOI conferidos; metadados conferidos; artigo sem resumo no PubMed, afirma\xE7\xE3o limitada ao que o t\xEDtulo diz"
      }
    },
    "pmid-9742976": {
      tipo: "artigo",
      citacao: "UK Prospective Diabetes Study (UKPDS) Group. Intensive blood-glucose control with sulphonylureas or insulin compared with conventional treatment and risk of complications in patients with type 2 diabetes (UKPDS 33). Lancet. 1998;352(9131):837-53.",
      autores: "UK Prospective Diabetes Study (UKPDS) Group",
      titulo: "Intensive blood-glucose control with sulphonylureas or insulin compared with conventional treatment and risk of complications in patients with type 2 diabetes (UKPDS 33).",
      veiculo: "Lancet",
      ano: 1998,
      pmid: "9742976",
      url: "https://pubmed.ncbi.nlm.nih.gov/9742976/",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-16",
        nota: "t\xEDtulo, autores, revista, ano, volume e p\xE1ginas conferidos (registro sem DOI no PubMed); resumo lido; 3.867 pacientes, HbA1c, 12%, 25%, hipoglicemias e ganho de peso tirados do resumo; h\xE1 errata publicada"
      }
    },
    "pmid-9973070": {
      tipo: "artigo",
      citacao: "Kernan WN, Viscoli CM, Makuch RW, Brass LM, Horwitz RI. Stratified randomization for clinical trials. J Clin Epidemiol. 1999;52(1):19-26.",
      autores: "Kernan WN, Viscoli CM, Makuch RW, Brass LM, Horwitz RI",
      titulo: "Stratified randomization for clinical trials.",
      veiculo: "J Clin Epidemiol",
      ano: 1999,
      pmid: "9973070",
      doi: "10.1016/s0895-4356(98)00138-3",
      url: "https://doi.org/10.1016/s0895-4356(98)00138-3",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-16",
        nota: "t\xEDtulo, autores, revista, ano, volume, p\xE1ginas e DOI conferidos; resumo lido; n\xFAmeros (menos de 400 pacientes) tirados do resumo"
      }
    },
    "pmid-31842878": {
      tipo: "artigo",
      citacao: "Van Calster B, McLernon DJ, van Smeden M, Wynants L, Steyerberg EW; Topic Group Evaluating diagnostic tests and prediction models of the STRATOS initiative. Calibration: the Achilles heel of predictive analytics. BMC Med. 2019;17(1):230.",
      autores: "Van Calster B, McLernon DJ, van Smeden M, Wynants L, Steyerberg EW; Topic Group Evaluating diagnostic tests and prediction models of the STRATOS initiative",
      titulo: "Calibration: the Achilles heel of predictive analytics.",
      veiculo: "BMC Med",
      ano: 2019,
      pmid: "31842878",
      doi: "10.1186/s12916-019-1466-7",
      url: "https://doi.org/10.1186/s12916-019-1466-7",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-17",
        nota: "t\xEDtulo, autores, revista, ano, volume, p\xE1ginas e DOI conferidos; resumo lido; o texto do desafio usa s\xF3 o que o resumo diz"
      }
    },
    "pmid-24384867": {
      tipo: "artigo",
      citacao: "Singal AG, Higgins PDR, Waljee AK. A primer on effectiveness and efficacy trials. Clin Transl Gastroenterol. 2014;5(1):e45.",
      autores: "Singal AG, Higgins PDR, Waljee AK",
      titulo: "A primer on effectiveness and efficacy trials.",
      veiculo: "Clin Transl Gastroenterol",
      ano: 2014,
      pmid: "24384867",
      doi: "10.1038/ctg.2013.13",
      url: "https://doi.org/10.1038/ctg.2013.13",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-17",
        nota: "t\xEDtulo, autores, revista, ano, volume, p\xE1ginas e DOI conferidos; resumo lido; o texto do desafio usa s\xF3 o que o resumo diz"
      }
    },
    "pmid-23295957": {
      tipo: "diretriz",
      citacao: "Chan AW, Tetzlaff JM, Altman DG, Laupacis A, G\xF8tzsche PC, Krle\u017Ea-Jeri\u0107 K, et al.. SPIRIT 2013 statement: defining standard protocol items for clinical trials. Ann Intern Med. 2013;158(3):200-7.",
      autores: "Chan AW, Tetzlaff JM, Altman DG, Laupacis A, G\xF8tzsche PC, Krle\u017Ea-Jeri\u0107 K, et al.",
      titulo: "SPIRIT 2013 statement: defining standard protocol items for clinical trials.",
      veiculo: "Ann Intern Med",
      ano: 2013,
      pmid: "23295957",
      doi: "10.7326/0003-4819-158-3-201302050-00583",
      url: "https://doi.org/10.7326/0003-4819-158-3-201302050-00583",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-17",
        nota: "t\xEDtulo, autores, revista, ano, volume, p\xE1ginas e DOI conferidos; resumo lido; o texto do desafio usa s\xF3 o que o resumo diz"
      }
    },
    "pmid-26575348": {
      tipo: "artigo",
      citacao: "Davis DE, Choe E, Meyers J, Wade N, Varjas K, Gifford A, et al.. Thankful for the little things: A meta-analysis of gratitude interventions. J Couns Psychol. 2016;63(1):20-31.",
      autores: "Davis DE, Choe E, Meyers J, Wade N, Varjas K, Gifford A, et al.",
      titulo: "Thankful for the little things: A meta-analysis of gratitude interventions.",
      veiculo: "J Couns Psychol",
      ano: 2016,
      pmid: "26575348",
      doi: "10.1037/cou0000107",
      url: "https://doi.org/10.1037/cou0000107",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-17",
        nota: "t\xEDtulo, autores, revista, ano, volume, p\xE1ginas e DOI conferidos; resumo lido; o texto do desafio usa s\xF3 o que o resumo diz"
      }
    },
    "pmid-25078382": {
      tipo: "artigo",
      citacao: "Shim JS, Oh K, Kim HC. Dietary assessment methods in epidemiologic studies. Epidemiol Health. 2014;36:e2014009.",
      autores: "Shim JS, Oh K, Kim HC",
      titulo: "Dietary assessment methods in epidemiologic studies.",
      veiculo: "Epidemiol Health",
      ano: 2014,
      pmid: "25078382",
      doi: "10.4178/epih/e2014009",
      url: "https://doi.org/10.4178/epih/e2014009",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-17",
        nota: "t\xEDtulo, autores, revista, ano, volume, p\xE1ginas e DOI conferidos; resumo lido; o texto do desafio usa s\xF3 o que o resumo diz"
      }
    },
    "pmid-33125793": {
      tipo: "artigo",
      citacao: "Evans DC, Corkins MR, Malone A, Miller S, Mogensen KM, Guenter P, et al.; ASPEN Malnutrition Committee. The Use of Visceral Proteins as Nutrition Markers: An ASPEN Position Paper. Nutr Clin Pract. 2021;36(1):22-28.",
      autores: "Evans DC, Corkins MR, Malone A, Miller S, Mogensen KM, Guenter P, et al.; ASPEN Malnutrition Committee",
      titulo: "The Use of Visceral Proteins as Nutrition Markers: An ASPEN Position Paper.",
      veiculo: "Nutr Clin Pract",
      ano: 2021,
      pmid: "33125793",
      doi: "10.1002/ncp.10588",
      url: "https://doi.org/10.1002/ncp.10588",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-17",
        nota: "t\xEDtulo, autores, revista, ano, volume, p\xE1ginas e DOI conferidos; resumo lido; o texto do desafio usa s\xF3 o que o resumo diz"
      }
    },
    "pmid-26869575": {
      tipo: "artigo",
      citacao: "Victora CG, Bahl R, Barros AJD, Fran\xE7a GVA, Horton S, Krasevec J, et al.; Lancet Breastfeeding Series Group. Breastfeeding in the 21st century: epidemiology, mechanisms, and lifelong effect. Lancet. 2016;387(10017):475-90.",
      autores: "Victora CG, Bahl R, Barros AJD, Fran\xE7a GVA, Horton S, Krasevec J, et al.; Lancet Breastfeeding Series Group",
      titulo: "Breastfeeding in the 21st century: epidemiology, mechanisms, and lifelong effect.",
      veiculo: "Lancet",
      ano: 2016,
      pmid: "26869575",
      doi: "10.1016/S0140-6736(15)01024-7",
      url: "https://doi.org/10.1016/S0140-6736(15)01024-7",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-17",
        nota: "t\xEDtulo, autores, revista, ano, volume, p\xE1ginas e DOI conferidos; resumo lido; o texto do desafio usa s\xF3 o que o resumo diz"
      }
    },
    "pmid-26590418": {
      tipo: "artigo",
      citacao: "Zeevi D, Korem T, Zmora N, Israeli D, Rothschild D, Weinberger A, et al.. Personalized Nutrition by Prediction of Glycemic Responses. Cell. 2015;163(5):1079-94.",
      autores: "Zeevi D, Korem T, Zmora N, Israeli D, Rothschild D, Weinberger A, et al.",
      titulo: "Personalized Nutrition by Prediction of Glycemic Responses.",
      veiculo: "Cell",
      ano: 2015,
      pmid: "26590418",
      doi: "10.1016/j.cell.2015.11.001",
      url: "https://doi.org/10.1016/j.cell.2015.11.001",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-17",
        nota: "t\xEDtulo, autores, revista, ano, volume, p\xE1ginas e DOI conferidos; resumo lido; o texto do desafio usa s\xF3 o que o resumo diz"
      }
    },
    "pmid-33285139": {
      tipo: "artigo",
      citacao: "Pasricha SR, Tye-Din J, Muckenthaler MU, Swinkels DW. Iron deficiency. Lancet. 2021;397(10270):233-48.",
      autores: "Pasricha SR, Tye-Din J, Muckenthaler MU, Swinkels DW",
      titulo: "Iron deficiency.",
      veiculo: "Lancet",
      ano: 2021,
      pmid: "33285139",
      doi: "10.1016/S0140-6736(20)32594-0",
      url: "https://doi.org/10.1016/S0140-6736(20)32594-0",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-17",
        nota: "t\xEDtulo, autores, revista, ano, volume, p\xE1ginas e DOI conferidos; resumo lido; o texto do desafio usa s\xF3 o que o resumo diz"
      }
    },
    "pmid-23992774": {
      tipo: "artigo",
      citacao: "Inouye SK, Westendorp RGJ, Saczynski JS. Delirium in elderly people. Lancet. 2014;383(9920):911-22.",
      autores: "Inouye SK, Westendorp RGJ, Saczynski JS",
      titulo: "Delirium in elderly people.",
      veiculo: "Lancet",
      ano: 2014,
      pmid: "23992774",
      doi: "10.1016/S0140-6736(13)60688-1",
      url: "https://doi.org/10.1016/S0140-6736(13)60688-1",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-17",
        nota: "t\xEDtulo, autores, revista, ano, volume, p\xE1ginas e DOI conferidos; resumo lido; o texto do desafio usa s\xF3 o que o resumo diz"
      }
    },
    "pmid-30587518": {
      tipo: "artigo",
      citacao: "Do TP, Remmers A, Schytz HW, Schankin C, Nelson SE, Obermann M, et al.. Red and orange flags for secondary headaches in clinical practice: SNNOOP10 list. Neurology. 2019;92(3):134-44.",
      autores: "Do TP, Remmers A, Schytz HW, Schankin C, Nelson SE, Obermann M, et al.",
      titulo: "Red and orange flags for secondary headaches in clinical practice: SNNOOP10 list.",
      veiculo: "Neurology",
      ano: 2019,
      pmid: "30587518",
      doi: "10.1212/WNL.0000000000006697",
      url: "https://doi.org/10.1212/WNL.0000000000006697",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-17",
        nota: "t\xEDtulo, autores, revista, ano, volume, p\xE1ginas e DOI conferidos; resumo lido; o texto do desafio usa s\xF3 o que o resumo diz"
      }
    },
    "pmid-29573872": {
      tipo: "artigo",
      citacao: "Foster NE, Anema JR, Cherkin D, Chou R, Cohen SP, Gross DP, et al.; Lancet Low Back Pain Series Working Group. Prevention and treatment of low back pain: evidence, challenges, and promising directions. Lancet. 2018;391(10137):2368-83.",
      autores: "Foster NE, Anema JR, Cherkin D, Chou R, Cohen SP, Gross DP, et al.; Lancet Low Back Pain Series Working Group",
      titulo: "Prevention and treatment of low back pain: evidence, challenges, and promising directions.",
      veiculo: "Lancet",
      ano: 2018,
      pmid: "29573872",
      doi: "10.1016/S0140-6736(18)30489-6",
      url: "https://doi.org/10.1016/S0140-6736(18)30489-6",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-17",
        nota: "t\xEDtulo, autores, revista, ano, volume, p\xE1ginas e DOI conferidos; resumo lido; o texto do desafio usa s\xF3 o que o resumo diz"
      }
    },
    "pmid-12479763": {
      tipo: "artigo",
      citacao: "ALLHAT Officers and Coordinators for the ALLHAT Collaborative Research Group. Major outcomes in high-risk hypertensive patients randomized to angiotensin-converting enzyme inhibitor or calcium channel blocker vs diuretic: The Antihypertensive and Lipid-Lowering Treatment to Prevent Heart Attack Trial (ALLHAT). JAMA. 2002;288(23):2981-97.",
      autores: "ALLHAT Officers and Coordinators for the ALLHAT Collaborative Research Group",
      titulo: "Major outcomes in high-risk hypertensive patients randomized to angiotensin-converting enzyme inhibitor or calcium channel blocker vs diuretic: The Antihypertensive and Lipid-Lowering Treatment to Prevent Heart Attack Trial (ALLHAT).",
      veiculo: "JAMA",
      ano: 2002,
      pmid: "12479763",
      doi: "10.1001/jama.288.23.2981",
      url: "https://doi.org/10.1001/jama.288.23.2981",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-17",
        nota: "t\xEDtulo, autores, revista, ano, volume, p\xE1ginas e DOI conferidos; resumo lido; o texto do desafio usa s\xF3 o que o resumo diz"
      }
    },
    "pmid-31573350": {
      tipo: "diretriz",
      citacao: "Metlay JP, Waterer GW, Long AC, Anzueto A, Brozek J, Crothers K, et al.. Diagnosis and Treatment of Adults with Community-acquired Pneumonia. An Official Clinical Practice Guideline of the American Thoracic Society and Infectious Diseases Society of America. Am J Respir Crit Care Med. 2019;200(7):e45-e67.",
      autores: "Metlay JP, Waterer GW, Long AC, Anzueto A, Brozek J, Crothers K, et al.",
      titulo: "Diagnosis and Treatment of Adults with Community-acquired Pneumonia. An Official Clinical Practice Guideline of the American Thoracic Society and Infectious Diseases Society of America.",
      veiculo: "Am J Respir Crit Care Med",
      ano: 2019,
      pmid: "31573350",
      doi: "10.1164/rccm.201908-1581ST",
      url: "https://doi.org/10.1164/rccm.201908-1581ST",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-17",
        nota: "t\xEDtulo, autores, revista, ano, volume, p\xE1ginas e DOI conferidos; resumo lido; o texto do desafio usa s\xF3 o que o resumo diz"
      }
    },
    "pmid-26231273": {
      tipo: "artigo",
      citacao: "Newman-Toker DE, Edlow JA. TiTrATE: A Novel, Evidence-Based Approach to Diagnosing Acute Dizziness and Vertigo. Neurol Clin. 2015;33(3):577-99.",
      autores: "Newman-Toker DE, Edlow JA",
      titulo: "TiTrATE: A Novel, Evidence-Based Approach to Diagnosing Acute Dizziness and Vertigo.",
      veiculo: "Neurol Clin",
      ano: 2015,
      pmid: "26231273",
      doi: "10.1016/j.ncl.2015.04.011",
      url: "https://doi.org/10.1016/j.ncl.2015.04.011",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-17",
        nota: "t\xEDtulo, autores, revista, ano, volume, p\xE1ginas e DOI conferidos; resumo lido; o texto do desafio usa s\xF3 o que o resumo diz"
      }
    },
    "pmid-27265691": {
      tipo: "artigo",
      citacao: "Maslach C, Leiter MP. Understanding the burnout experience: recent research and its implications for psychiatry. World Psychiatry. 2016;15(2):103-11.",
      autores: "Maslach C, Leiter MP",
      titulo: "Understanding the burnout experience: recent research and its implications for psychiatry.",
      veiculo: "World Psychiatry",
      ano: 2016,
      pmid: "27265691",
      doi: "10.1002/wps.20311",
      url: "https://doi.org/10.1002/wps.20311",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-17",
        nota: "t\xEDtulo, autores, revista, ano, volume, p\xE1ginas e DOI conferidos; resumo lido; o texto do desafio usa s\xF3 o que o resumo diz"
      }
    },
    "pmid-11392867": {
      tipo: "artigo",
      citacao: "Ryan RM, Deci EL. Self-determination theory and the facilitation of intrinsic motivation, social development, and well-being. Am Psychol. 2000;55(1):68-78.",
      autores: "Ryan RM, Deci EL",
      titulo: "Self-determination theory and the facilitation of intrinsic motivation, social development, and well-being.",
      veiculo: "Am Psychol",
      ano: 2e3,
      pmid: "11392867",
      doi: "10.1037//0003-066x.55.1.68",
      url: "https://doi.org/10.1037//0003-066x.55.1.68",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-17",
        nota: "t\xEDtulo, autores, revista, ano, volume, p\xE1ginas e DOI conferidos; resumo lido; o texto do desafio usa s\xF3 o que o resumo diz"
      }
    },
    "pmid-19711142": {
      tipo: "artigo",
      citacao: "Rasmussen HN, Scheier MF, Greenhouse JB. Optimism and physical health: a meta-analytic review. Ann Behav Med. 2009;37(3):239-56.",
      autores: "Rasmussen HN, Scheier MF, Greenhouse JB",
      titulo: "Optimism and physical health: a meta-analytic review.",
      veiculo: "Ann Behav Med",
      ano: 2009,
      pmid: "19711142",
      doi: "10.1007/s12160-009-9111-x",
      url: "https://doi.org/10.1007/s12160-009-9111-x",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-17",
        nota: "t\xEDtulo, autores, revista, ano, volume, p\xE1ginas e DOI conferidos; resumo lido; o texto do desafio usa s\xF3 o que o resumo diz"
      }
    },
    "pmid-16953797": {
      tipo: "artigo",
      citacao: "Tangney JP, Stuewig J, Mashek DJ. Moral emotions and moral behavior. Annu Rev Psychol. 2007;58:345-72.",
      autores: "Tangney JP, Stuewig J, Mashek DJ",
      titulo: "Moral emotions and moral behavior.",
      veiculo: "Annu Rev Psychol",
      ano: 2007,
      pmid: "16953797",
      doi: "10.1146/annurev.psych.56.091103.070145",
      url: "https://doi.org/10.1146/annurev.psych.56.091103.070145",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-17",
        nota: "t\xEDtulo, autores, revista, ano, volume, p\xE1ginas e DOI conferidos; resumo lido; o texto do desafio usa s\xF3 o que o resumo diz"
      }
    },
    "pmid-27349358": {
      tipo: "artigo",
      citacao: "Craske MG, Stein MB. Anxiety. Lancet. 2016;388(10063):3048-59.",
      autores: "Craske MG, Stein MB",
      titulo: "Anxiety.",
      veiculo: "Lancet",
      ano: 2016,
      pmid: "27349358",
      doi: "10.1016/S0140-6736(16)30381-6",
      url: "https://doi.org/10.1016/S0140-6736(16)30381-6",
      verificacao: {
        status: "verificada",
        via: "PubMed get_article_metadata",
        em: "2026-12-17",
        nota: "t\xEDtulo, autores, revista, ano, volume, p\xE1ginas e DOI conferidos; resumo lido; o texto do desafio usa s\xF3 o que o resumo diz"
      }
    },
    "pmid-21487488": {
      tipo: "artigo",
      citacao: "Haidich AB. Meta-analysis in medical research. Hippokratia. 2010;14(Suppl 1):29-37.",
      autores: "Haidich AB",
      titulo: "Meta-analysis in medical research.",
      veiculo: "Hippokratia",
      ano: 2010,
      pmid: "21487488",
      url: "https://pubmed.ncbi.nlm.nih.gov/21487488/",
      verificacao: {
        status: "verificada",
        via: "PubMed efetch",
        em: "2026-12-17",
        nota: "t\xEDtulo, autores, revista, ano e DOI conferidos no PubMed; resumo lido; a explica\xE7\xE3o usa s\xF3 o que o resumo diz"
      }
    },
    "pmid-30298972": {
      tipo: "artigo",
      citacao: "McLean RM, Farmer VL, Nettleton A, Cameron CM, Cook NR, Woodward M, et al.. Twenty-Four-Hour Diet recall and Diet records compared with 24-hour urinary excretion to predict an individual's sodium consumption: A Systematic Review. J Clin Hypertens (Greenwich). 2018;20(10):1360-1376.",
      autores: "McLean RM, Farmer VL, Nettleton A, Cameron CM, Cook NR, Woodward M, et al.",
      titulo: "Twenty-Four-Hour Diet recall and Diet records compared with 24-hour urinary excretion to predict an individual's sodium consumption: A Systematic Review.",
      veiculo: "J Clin Hypertens (Greenwich)",
      ano: 2018,
      pmid: "30298972",
      doi: "10.1111/jch.13391",
      url: "https://doi.org/10.1111/jch.13391",
      verificacao: {
        status: "verificada",
        via: "PubMed efetch",
        em: "2026-12-17",
        nota: "t\xEDtulo, autores, revista, ano e DOI conferidos no PubMed; resumo lido; a explica\xE7\xE3o usa s\xF3 o que o resumo diz"
      }
    }
  },
  desafios: [
    {
      id: "pbe-011",
      jogo: "pbe",
      versao: 2,
      status: "revisado",
      termo: {
        exibicao: "Rastreamento",
        normalizado: "RASTREAMENTO",
        tamanho: 12,
        separadores: [],
        classe: "substantivo"
      },
      nivel: 1,
      subtema: "rastreamento",
      tags: [
        "preven\xE7\xE3o",
        "sobrediagn\xF3stico"
      ],
      dicas: [
        {
          ordem: 1,
          tipo: "categoria",
          texto: "\xC9 uma a\xE7\xE3o ou um programa de sa\xFAde p\xFAblica."
        },
        {
          ordem: 2,
          tipo: "funcao",
          texto: "Entra em pol\xEDticas para a popula\xE7\xE3o geral, sempre com debate sobre custo, benef\xEDcio e quem deve receber."
        },
        {
          ordem: 3,
          tipo: "exemplo",
          texto: "Um dos seus custos \xE9 achar doen\xE7a que nunca causaria sintomas nem morte."
        },
        {
          ordem: 4,
          tipo: "contraste",
          texto: "N\xE3o se trata de investigar um paciente com sintomas: aqui a pessoa se considera saud\xE1vel."
        },
        {
          ordem: 5,
          tipo: "detalhe",
          texto: "Consiste em aplicar exames em pessoas sem sintomas para achar doen\xE7a ou risco aumentado, como a mamografia e o PSA."
        },
        {
          ordem: 6,
          tipo: "quase_entrega",
          texto: "Em ingl\xEAs, o nome \xE9 screening."
        }
      ],
      explicacao: {
        resumo: "Fazer exames em pessoas que se sentem bem, sem sintomas, para achar mais cedo quem tem uma doen\xE7a ou risco aumentado dela.",
        texto: [
          "Achar a doen\xE7a cedo parece sempre bom, mas nem sempre \xE9. Pense na mamografia feita por uma mulher sem queixa nenhuma: ela pode salvar uma vida, mas tamb\xE9m pode gerar um susto, uma bi\xF3psia desnecess\xE1ria e custo. Al\xE9m disso, dois vieses enganam quem olha os n\xFAmeros de fora. No vi\xE9s de antecipa\xE7\xE3o, o diagn\xF3stico s\xF3 chega mais cedo e a pessoa parece viver mais com a doen\xE7a, sem viver mais de fato. No vi\xE9s de dura\xE7\xE3o, o exame pega mais os casos lentos, que j\xE1 teriam evolu\xE7\xE3o boa. S\xF3 ensaios cl\xEDnicos randomizados escapam desses dois vieses [ref:pmid-11897304].",
          "O custo mais trai\xE7oeiro \xE9 o sobrediagn\xF3stico: achar um c\xE2ncer que nunca daria sintoma nem mataria. Pelos ensaios cl\xEDnicos randomizados, isso foi estimado em cerca de 25% dos c\xE2nceres de mama achados por mamografia, 50% dos de pulm\xE3o achados por radiografia ou escarro e 60% dos de pr\xF3stata achados pelo PSA [ref:pmid-20413742]."
        ],
        na_pratica: "Antes de pedir um exame de rastreamento, pergunte: h\xE1 ensaio cl\xEDnico randomizado mostrando que ele reduz mortes? E quantos dos casos achados seriam sobrediagn\xF3stico?"
      },
      referencias: [
        "pmid-11897304",
        "pmid-20413742"
      ],
      motivo_inclusao: "Decis\xE3o di\xE1ria na aten\xE7\xE3o prim\xE1ria e tema de diretrizes; ensina vieses de antecipa\xE7\xE3o e dura\xE7\xE3o e o custo do sobrediagn\xF3stico.",
      revisao: {
        criado_em: "2026-12-16",
        revisado_em: "2026-12-17",
        ciclos: [
          3,
          5,
          9,
          12,
          13
        ],
        notas: [
          "ciclo3: escada reescrita; candidatos d1..d4 = 5/4/2/1; saiu a faixa et\xE1ria sem fonte; defini\xE7\xE3o foi para a dica 5",
          "ciclo5: d2 admite fortifica\xE7\xE3o; d1 admite: fortifica\xE7\xE3o, fiscaliza\xE7\xE3o, investiga\xE7\xE3o, higieniza\xE7\xE3o, planejamento",
          "ciclo9: s\xF3 reda\xE7\xE3o (ant\xEDteses, vocabul\xE1rio de IA, fechos de efeito); n\xFAmeros, refer\xEAncias e termo sem mudan\xE7a",
          "ciclo12: dicas reescritas como frases completas, com verbo e artigo; conte\xFAdo, termo e refer\xEAncias sem mudan\xE7a",
          "ciclo13: lista de chutes das dicas 1 e 2 e conta do mesmo tamanho; selo do pacote"
        ],
        selo: "39abc7bdeae7"
      },
      ordem_sugerida: 1,
      ambiguidade: {
        concorrentes: [
          "vacina\xE7\xE3o",
          "triagem",
          "preven\xE7\xE3o",
          "fortifica\xE7\xE3o",
          "vigil\xE2ncia",
          "imuniza\xE7\xE3o",
          "suplementa\xE7\xE3o",
          "fluoreta\xE7\xE3o",
          "testagem",
          "educa\xE7\xE3o",
          "saneamento",
          "quimioprofilaxia",
          "contracep\xE7\xE3o"
        ],
        mesmo_tamanho: 2
      }
    },
    {
      id: "pbe-005",
      jogo: "pbe",
      versao: 2,
      status: "revisado",
      termo: {
        exibicao: "Preval\xEAncia",
        normalizado: "PREVALENCIA",
        tamanho: 11,
        separadores: [],
        classe: "substantivo"
      },
      nivel: 1,
      subtema: "medidas de frequ\xEAncia",
      tags: [
        "epidemiologia descritiva",
        "estudo transversal"
      ],
      dicas: [
        {
          ordem: 1,
          tipo: "categoria",
          texto: "\xC9 um indicador usado em sa\xFAde p\xFAblica."
        },
        {
          ordem: 2,
          tipo: "funcao",
          texto: "Aparece na primeira frase de muitas introdu\xE7\xF5es, para mostrar o tamanho do problema."
        },
        {
          ordem: 3,
          tipo: "exemplo",
          texto: "Estudos transversais e inqu\xE9ritos de base populacional costumam estimar esse n\xFAmero."
        },
        {
          ordem: 4,
          tipo: "contraste",
          texto: "N\xE3o conta s\xF3 os casos novos. Esses entram em outra medida, que exige acompanhamento no tempo."
        },
        {
          ordem: 5,
          tipo: "detalhe",
          texto: "Mede a propor\xE7\xE3o de pessoas que t\xEAm a condi\xE7\xE3o num dado momento, somando casos novos e antigos."
        },
        {
          ordem: 6,
          tipo: "quase_entrega",
          texto: "Funciona como uma fotografia da carga de doen\xE7a: casos existentes divididos pela popula\xE7\xE3o no momento."
        }
      ],
      explicacao: {
        resumo: "Propor\xE7\xE3o de pessoas que t\xEAm uma condi\xE7\xE3o num momento ou per\xEDodo, somando casos novos e antigos. Mostra o tamanho do problema numa popula\xE7\xE3o.",
        texto: [
          "Imagine tirar uma foto de uma cidade num dia qualquer e contar quantas pessoas t\xEAm diabetes naquele dia. Essa conta \xE9 a preval\xEAncia: ela soma quem acabou de receber o diagn\xF3stico e quem convive com a doen\xE7a h\xE1 anos. A incid\xEAncia \xE9 outra coisa: conta s\xF3 os casos novos que aparecem num per\xEDodo, como um filme em vez de uma foto. As duas medidas respondem a perguntas diferentes [ref:pmid-20173345].",
          "A preval\xEAncia costuma vir de estudos transversais, que olham a popula\xE7\xE3o num \xFAnico momento. Eles servem para planejar servi\xE7os, acompanhar tend\xEAncias e levantar hip\xF3teses. Mas, sem grupo de compara\xE7\xE3o, n\xE3o mostram que uma coisa causa outra nem que as duas andam juntas [ref:pmid-11809274]."
        ],
        na_pratica: "Preval\xEAncia mede o tamanho do problema; o risco de adoecer se mede pelos casos novos. Uma doen\xE7a longa, ou um tratamento que prolonga a vida sem curar, aumenta a preval\xEAncia mesmo sem mais casos novos."
      },
      referencias: [
        "pmid-20173345",
        "pmid-11809274"
      ],
      motivo_inclusao: "Medida de frequ\xEAncia mais citada em artigos e boletins; ensina a diferen\xE7a entre carga de doen\xE7a e risco.",
      revisao: {
        criado_em: "2026-12-16",
        revisado_em: "2026-12-17",
        ciclos: [
          3,
          5,
          9,
          12,
          13
        ],
        notas: [
          "ciclo3: escada reescrita; candidatos d1..d4 = 5/3/2/1; defini\xE7\xE3o foi para a dica 5; saiu o percentual de exemplo sem fonte",
          "ciclo5: d2 gen\xE9rica (admite mortalidade); d1 admite: mortalidade, fecundidade, longevidade, expectativa, notifica\xE7\xE3o",
          "ciclo9: s\xF3 reda\xE7\xE3o (ant\xEDteses, vocabul\xE1rio de IA, fechos de efeito); n\xFAmeros, refer\xEAncias e termo sem mudan\xE7a",
          "ciclo12: dicas reescritas como frases completas, com verbo e artigo; conte\xFAdo, termo e refer\xEAncias sem mudan\xE7a",
          "ciclo13: lista de chutes das dicas 1 e 2 e conta do mesmo tamanho; selo do pacote"
        ],
        selo: "c4b1c9971fc9"
      },
      ordem_sugerida: 2,
      ambiguidade: {
        concorrentes: [
          "incid\xEAncia",
          "mortalidade",
          "morbidade",
          "letalidade",
          "frequ\xEAncia",
          "carga",
          "magnitude",
          "ocorr\xEAncia",
          "anos",
          "taxa",
          "casos",
          "\xF3bitos",
          "interna\xE7\xF5es"
        ],
        mesmo_tamanho: 2
      }
    },
    {
      id: "pbe-009",
      jogo: "pbe",
      versao: 3,
      status: "revisado",
      termo: {
        exibicao: "Mediana",
        normalizado: "MEDIANA",
        tamanho: 7,
        separadores: [],
        classe: "substantivo"
      },
      nivel: 1,
      subtema: "infer\xEAncia b\xE1sica",
      tags: [
        "estat\xEDstica descritiva",
        "tend\xEAncia central"
      ],
      dicas: [
        {
          ordem: 1,
          tipo: "categoria",
          texto: "\xC9 um termo usado em estat\xEDstica descritiva."
        },
        {
          ordem: 2,
          tipo: "funcao",
          texto: "Aparece na tabela que descreve os participantes, quase sempre com dois valores entre par\xEAnteses logo depois."
        },
        {
          ordem: 3,
          tipo: "exemplo",
          texto: "Serve para resumir tempo de interna\xE7\xE3o, custo e carga viral, dados com cauda longa \xE0 direita."
        },
        {
          ordem: 4,
          tipo: "contraste",
          texto: "Ao contr\xE1rio da soma dividida pelo n\xFAmero de observa\xE7\xF5es, quase n\xE3o se mexe com valores extremos."
        },
        {
          ordem: 5,
          tipo: "detalhe",
          texto: "\xC9 o valor que divide os dados ordenados em duas metades e costuma vir com o intervalo interquartil."
        },
        {
          ordem: 6,
          tipo: "quase_entrega",
          texto: "Corresponde ao percentil 50 da distribui\xE7\xE3o."
        }
      ],
      explicacao: {
        resumo: "Valor do meio quando os dados s\xE3o postos em ordem: metade fica abaixo e metade acima. N\xE3o se deixa puxar por valores extremos.",
        texto: [
          "Pense em cinco pacientes internados por 2, 3, 3, 4 e 60 dias. A m\xE9dia d\xE1 14 dias, n\xFAmero que n\xE3o descreve ningu\xE9m do grupo. A mediana \xE9 o valor do meio da fila, 3 dias, e conta melhor a hist\xF3ria. Por isso, quando os dados s\xE3o muito desiguais, com poucos valores enormes puxando a m\xE9dia, a mediana descreve melhor o centro. Ao comparar medianas entre grupos, ainda \xE9 preciso ajustar para outras diferen\xE7as entre eles, e h\xE1 m\xE9todos estat\xEDsticos pr\xF3prios para isso [ref:pmid-19028825].",
          "Um exemplo real de relato: numa revis\xE3o de ensaios cl\xEDnicos publicados em grandes revistas, a mediana da propor\xE7\xE3o de participantes perdidos no seguimento foi 6%, com intervalo interquartil de 2% a 14% [ref:pmid-22611167]. Ou seja, metade dos ensaios cl\xEDnicos perdeu menos de 6% dos participantes, e um quarto perdeu mais de 14%."
        ],
        na_pratica: "Tempo de interna\xE7\xE3o, custo e carga viral costumam ter poucos valores muito altos. Se o artigo mostra s\xF3 m\xE9dia e desvio-padr\xE3o para esse tipo de dado, procure a mediana antes de confiar no resumo."
      },
      referencias: [
        "pmid-19028825",
        "pmid-22611167"
      ],
      motivo_inclusao: "Medida de posi\xE7\xE3o presente em quase toda tabela 1 e em desfechos de tempo; ensina quando a m\xE9dia engana.",
      revisao: {
        criado_em: "2026-12-16",
        revisado_em: "2026-12-17",
        ciclos: [
          3,
          5,
          9,
          12,
          13
        ],
        notas: [
          "ciclo3: escada reescrita; candidatos d1..d4 = 6/3/1/1; exemplo corrigido (a mediana de 2, 3, 3, 4, 40 \xE9 3); defini\xE7\xE3o foi para a dica 5",
          "ciclo5: d2 gen\xE9rica; d3 sem o c\xE1lculo que fechava o termo; d1 admite: quartil, quintil, curtose, ordinal, nominal",
          "ciclo9: s\xF3 reda\xE7\xE3o (ant\xEDteses, vocabul\xE1rio de IA, fechos de efeito); n\xFAmeros, refer\xEAncias e termo sem mudan\xE7a",
          "ciclo11: dica de categoria reescrita para n\xE3o ler como o nome do termo (pedido do Gabriel, 16/12/2026)",
          "ciclo12: dicas reescritas como frases completas, com verbo e artigo; conte\xFAdo, termo e refer\xEAncias sem mudan\xE7a",
          "ciclo13: lista de chutes das dicas 1 e 2 e conta do mesmo tamanho; selo do pacote"
        ],
        selo: "c547b07516c8"
      },
      ordem_sugerida: 3,
      ambiguidade: {
        concorrentes: [
          "m\xE9dia",
          "moda",
          "desvio",
          "quartil",
          "percentil",
          "amplitude",
          "frequ\xEAncia",
          "propor\xE7\xE3o",
          "intervalo",
          "vari\xE2ncia",
          "porcentagem"
        ],
        mesmo_tamanho: 1
      }
    },
    {
      id: "pbe-036",
      jogo: "pbe",
      versao: 1,
      status: "revisado",
      termo: {
        exibicao: "Calibra\xE7\xE3o",
        normalizado: "CALIBRACAO",
        tamanho: 10,
        separadores: [],
        classe: "substantivo"
      },
      nivel: 3,
      subtema: "modelos de predi\xE7\xE3o",
      tags: [
        "predi\xE7\xE3o",
        "valida\xE7\xE3o"
      ],
      dicas: [
        {
          ordem: 1,
          tipo: "categoria",
          texto: "\xC9 uma propriedade avaliada em estudos de pesquisa cl\xEDnica."
        },
        {
          ordem: 2,
          tipo: "funcao",
          texto: "Aparece em artigos que desenvolvem ou testam ferramentas que estimam risco."
        },
        {
          ordem: 3,
          tipo: "exemplo",
          texto: "Um modelo pode separar bem quem adoece de quem n\xE3o adoece e, mesmo assim, errar o tamanho do risco que informa."
        },
        {
          ordem: 4,
          tipo: "contraste",
          texto: "N\xE3o se confunde com a capacidade de ordenar pacientes do maior ao menor risco, que \xE9 a discrimina\xE7\xE3o."
        },
        {
          ordem: 5,
          tipo: "detalhe",
          texto: "\xC9 a concord\xE2ncia entre o risco previsto por um modelo e a frequ\xEAncia observada do desfecho, vista numa curva pr\xF3pria."
        },
        {
          ordem: 6,
          tipo: "quase_entrega",
          texto: "Balan\xE7as e term\xF4metros tamb\xE9m passam por esse ajuste antes de entrar em uso."
        }
      ],
      explicacao: {
        resumo: "Quanto os riscos que um modelo de predi\xE7\xE3o informa batem com o que de fato acontece com os pacientes.",
        texto: [
          "Um escore diz que um grupo de pacientes tem 20% de risco de infarto em dez anos. Se ele for bem calibrado, cerca de 20 em cada 100 dessas pessoas v\xE3o de fato infartar. Se infartarem 40, o escore subestima o risco; se infartarem 5, superestima. \xC9 como uma balan\xE7a que pesa sempre 2 kg a mais: ela ainda ordena quem \xE9 mais pesado, mas erra o peso de cada um.",
          "Os autores chamam a calibra\xE7\xE3o de calcanhar de Aquiles dos modelos de predi\xE7\xE3o, porque recebe pouca aten\xE7\xE3o e um modelo mal calibrado pode enganar e prejudicar decis\xF5es cl\xEDnicas. Eles mostram como evitar o problema ao construir o modelo, sem complexidade demais para o tamanho da amostra, e como chec\xE1-lo na valida\xE7\xE3o, com curvas de calibra\xE7\xE3o em amostras grandes. \xC0s vezes o modelo precisa ser atualizado antes de ser usado num novo lugar [ref:pmid-31842878]."
        ],
        na_pratica: "Ao usar um escore de risco, procure a curva de calibra\xE7\xE3o na valida\xE7\xE3o externa. Separar bem quem tem mais e menos risco n\xE3o garante que o n\xFAmero dado a cada paciente esteja certo."
      },
      referencias: [
        "pmid-31842878"
      ],
      motivo_inclusao: "Escores de risco entram na rotina sem que o leitor confira se o risco previsto bate com o observado; ensina a diferen\xE7a entre calibra\xE7\xE3o e discrimina\xE7\xE3o.",
      revisao: {
        criado_em: "2026-12-17",
        revisado_em: "2026-12-17",
        ciclos: [
          13
        ],
        notas: [
          "ciclo13: desafio novo, escrito com a regra do tamanho; refer\xEAncia conferida no PubMed"
        ],
        selo: "eff6d48d6fb1"
      },
      ambiguidade: {
        concorrentes: [
          "acur\xE1cia",
          "discrimina\xE7\xE3o",
          "valida\xE7\xE3o",
          "sensibilidade",
          "precis\xE3o",
          "especificidade",
          "desempenho",
          "confiabilidade",
          "generaliza\xE7\xE3o",
          "concord\xE2ncia",
          "validade",
          "estabilidade",
          "efici\xEAncia",
          "exatid\xE3o"
        ],
        mesmo_tamanho: 2
      },
      ordem_sugerida: 4
    },
    {
      id: "pbe-034",
      jogo: "pbe",
      versao: 2,
      status: "revisado",
      termo: {
        exibicao: "Diretriz",
        normalizado: "DIRETRIZ",
        tamanho: 8,
        separadores: [],
        classe: "substantivo"
      },
      nivel: 2,
      subtema: "s\xEDntese de evid\xEAncia",
      tags: [
        "GRADE",
        "recomenda\xE7\xE3o",
        "certeza da evid\xEAncia"
      ],
      dicas: [
        {
          ordem: 1,
          tipo: "categoria",
          texto: "\xC9 um documento usado para orientar a pr\xE1tica em sa\xFAde."
        },
        {
          ordem: 2,
          tipo: "funcao",
          texto: "Sociedades m\xE9dicas e minist\xE9rios publicam esse tipo de documento, que costuma ser revisto a cada poucos anos."
        },
        {
          ordem: 3,
          tipo: "exemplo",
          texto: "Nos bons exemplos, cada recomenda\xE7\xE3o traz a for\xE7a e a certeza da evid\xEAncia que a sustenta."
        },
        {
          ordem: 4,
          tipo: "contraste",
          texto: "Ao contr\xE1rio de um consenso de especialistas, deveria partir de uma revis\xE3o sistem\xE1tica da evid\xEAncia."
        },
        {
          ordem: 5,
          tipo: "detalhe",
          texto: "Re\xFAne recomenda\xE7\xF5es para situa\xE7\xF5es cl\xEDnicas definidas. Nas do ACC/AHA vigentes em 2008, a mediana com n\xEDvel A foi de 11%."
        },
        {
          ordem: 6,
          tipo: "quase_entrega",
          texto: "Em ingl\xEAs, o nome \xE9 clinical practice guideline."
        }
      ],
      explicacao: {
        resumo: "Documento com recomenda\xE7\xF5es para a pr\xE1tica, feito a partir de revis\xE3o da evid\xEAncia. Cada recomenda\xE7\xE3o deveria dizer sua for\xE7a e o grau de certeza que a sustenta.",
        texto: [
          "Uma boa diretriz diz o que fazer e o quanto confiar em cada recomenda\xE7\xE3o. Pelo sistema GRADE, a certeza da evid\xEAncia \xE9 alta, moderada, baixa ou muito baixa, e vale para o conjunto dos estudos sobre a pergunta, n\xE3o para cada estudo. Ensaios cl\xEDnicos randomizados come\xE7am como certeza alta e estudos observacionais como baixa. A certeza cai com risco de vi\xE9s, imprecis\xE3o, resultados que discordam, evid\xEAncia indireta e vi\xE9s de publica\xE7\xE3o. A for\xE7a da recomenda\xE7\xE3o \xE9 uma decis\xE3o \xE0 parte, que depende de mais coisas al\xE9m da evid\xEAncia [ref:pmid-21208779].",
          "Isso importa porque muita recomenda\xE7\xE3o se apoia em pouca evid\xEAncia. Nas diretrizes de cardiologia americanas vigentes em 2008, a mediana de recomenda\xE7\xF5es com n\xEDvel de evid\xEAncia A, o mais alto, foi de 11%, e a de n\xEDvel C, baseado sobretudo em opini\xE3o de especialistas, foi de 48% [ref:pmid-19244190]."
        ],
        na_pratica: "Ao seguir uma diretriz, olhe a for\xE7a e a certeza de cada recomenda\xE7\xE3o, n\xE3o s\xF3 o nome da sociedade. Recomenda\xE7\xE3o forte com certeza baixa pede ler a justificativa antes de aplicar."
      },
      referencias: [
        "pmid-21208779",
        "pmid-19244190"
      ],
      motivo_inclusao: "Documento que mais orienta a pr\xE1tica; ensina a ler for\xE7a da recomenda\xE7\xE3o e certeza da evid\xEAncia em vez de confiar no selo.",
      revisao: {
        criado_em: "2026-12-16",
        revisado_em: "2026-12-17",
        ciclos: [
          3,
          5,
          9,
          12,
          13
        ],
        notas: [
          "ciclo3: escada reescrita; candidatos d1..d4 = 6/3/2/1; dica 4 separa do sin\xF4nimo consenso; dica 6 n\xE3o usa o sin\xF4nimo",
          "ciclo5: d5: 11% \xE9 mediana entre as diretrizes; d1 admite: consenso, cartilha, portaria, panfleto, estatuto",
          "ciclo9: s\xF3 reda\xE7\xE3o (ant\xEDteses, vocabul\xE1rio de IA, fechos de efeito); n\xFAmeros, refer\xEAncias e termo sem mudan\xE7a",
          "ciclo12: dicas reescritas como frases completas, com verbo e artigo; conte\xFAdo, termo e refer\xEAncias sem mudan\xE7a",
          "ciclo13: lista de chutes das dicas 1 e 2 e conta do mesmo tamanho; selo do pacote"
        ],
        selo: "9e19d686277b"
      },
      ordem_sugerida: 5,
      ambiguidade: {
        concorrentes: [
          "protocolo",
          "consenso",
          "manual",
          "parecer",
          "norma",
          "portaria",
          "cartilha",
          "recomenda\xE7\xE3o",
          "nota",
          "guia",
          "boletim"
        ],
        mesmo_tamanho: 3
      }
    },
    {
      id: "pbe-035",
      jogo: "pbe",
      versao: 4,
      status: "revisado",
      termo: {
        exibicao: "Contamina\xE7\xE3o",
        normalizado: "CONTAMINACAO",
        tamanho: 12,
        separadores: [],
        classe: "substantivo"
      },
      nivel: 3,
      subtema: "vieses e causalidade",
      tags: [
        "ensaio por conglomerado",
        "inten\xE7\xE3o de tratar",
        "interven\xE7\xE3o educativa"
      ],
      dicas: [
        {
          ordem: 1,
          tipo: "categoria",
          texto: "\xC9 um termo ligado \xE0 execu\xE7\xE3o de ensaios cl\xEDnicos."
        },
        {
          ordem: 2,
          tipo: "funcao",
          texto: "Aparece sobretudo em ensaios cl\xEDnicos de interven\xE7\xF5es educativas e de servi\xE7os de sa\xFAde."
        },
        {
          ordem: 3,
          tipo: "exemplo",
          texto: "M\xE9dicos da mesma cl\xEDnica atendem os dois bra\xE7os e levam as orienta\xE7\xF5es novas para todos os pacientes."
        },
        {
          ordem: 4,
          tipo: "contraste",
          texto: "N\xE3o \xE9 falha do sigilo da aloca\xE7\xE3o: o sorteio foi correto, e o problema surge depois, na entrega."
        },
        {
          ordem: 5,
          tipo: "detalhe",
          texto: "Acontece quando o grupo controle recebe parte da interven\xE7\xE3o do outro bra\xE7o, o que aproxima os grupos e puxa o efeito para zero."
        },
        {
          ordem: 6,
          tipo: "quase_entrega",
          texto: "\xC9 a mesma palavra usada quando um agente externo suja uma amostra de laborat\xF3rio ou um alimento."
        }
      ],
      explicacao: {
        resumo: "Quando quem est\xE1 no grupo controle recebe, no todo ou em parte, a interven\xE7\xE3o do outro grupo. Os grupos ficam parecidos e a diferen\xE7a entre eles encolhe.",
        texto: [
          "Imagine um ensaio cl\xEDnico que ensina alimenta\xE7\xE3o saud\xE1vel a metade dos alunos de uma escola. No recreio, quem teve a aula conta tudo para os colegas do grupo controle. No fim, os dois grupos comem parecido, e a aula parece n\xE3o funcionar, mesmo que funcione. Isso \xE9 contamina\xE7\xE3o, e ela preocupa sobretudo em ensaios cl\xEDnicos de interven\xE7\xF5es educativas [ref:pmid-17935683].",
          "A sa\xEDda cl\xE1ssica \xE9 sortear grupos inteiros, como escolas ou cl\xEDnicas, em vez de pessoas. Uma revis\xE3o com simula\xE7\xF5es mostrou que essa troca nem sempre resolve: dependendo do quanto e de quando a contamina\xE7\xE3o acontece, o sorteio por grupos pode ter vi\xE9s igual ou maior, e o sorteio por pessoa costuma ter mais poder estat\xEDstico. Quando d\xE1 para medir quem de fato recebeu a interven\xE7\xE3o, uma an\xE1lise chamada CACE gerou estimativas menos enviesadas [ref:pmid-17935683]."
        ],
        na_pratica: "Em ensaio cl\xEDnico de interven\xE7\xE3o educativa ou de servi\xE7o, pergunte se os grupos conviviam e se o artigo mediu a contamina\xE7\xE3o. Efeito nulo com muita contamina\xE7\xE3o n\xE3o prova que a interven\xE7\xE3o falha."
      },
      referencias: [
        "pmid-17935683"
      ],
      motivo_inclusao: "Explica resultados nulos em ensaios de interven\xE7\xF5es educativas e de servi\xE7o e o motivo de randomizar por conglomerado.",
      revisao: {
        criado_em: "2026-12-16",
        revisado_em: "2026-12-17",
        ciclos: [
          3,
          5,
          9,
          12,
          13
        ],
        notas: [
          "ciclo3: escada reescrita; candidatos d1..d4 = 5/3/1/1; defini\xE7\xE3o foi para a dica 5",
          "ciclo5: d6 sem a constru\xE7\xE3o \xE9 sujo por; d1 admite: randomiza\xE7\xE3o, mascaramento, recrutamento, padroniza\xE7\xE3o, fiscaliza\xE7\xE3o",
          "ciclo9: s\xF3 reda\xE7\xE3o (ant\xEDteses, vocabul\xE1rio de IA, fechos de efeito); n\xFAmeros, refer\xEAncias e termo sem mudan\xE7a",
          "ciclo11: dica de categoria reescrita para n\xE3o ler como o nome do termo (pedido do Gabriel, 16/12/2026)",
          "ciclo12: dicas reescritas como frases completas, com verbo e artigo; conte\xFAdo, termo e refer\xEAncias sem mudan\xE7a",
          "ciclo13: lista de chutes das dicas 1 e 2 e conta do mesmo tamanho; selo do pacote; dicas 1 reescritas para abrir mais chutes do mesmo tamanho"
        ],
        selo: "a429ba1577a2"
      },
      ordem_sugerida: 6,
      ambiguidade: {
        concorrentes: [
          "cruzamento",
          "dilui\xE7\xE3o",
          "perda",
          "abandono",
          "atrito",
          "desvio",
          "vi\xE9s",
          "interfer\xEAncia",
          "ades\xE3o",
          "crossover",
          "cointerven\xE7\xE3o",
          "recrutamento",
          "randomiza\xE7\xE3o"
        ],
        mesmo_tamanho: 2
      }
    },
    {
      id: "pbe-016",
      jogo: "pbe",
      versao: 2,
      status: "revisado",
      termo: {
        exibicao: "Progn\xF3stico",
        normalizado: "PROGNOSTICO",
        tamanho: 11,
        separadores: [],
        classe: "substantivo"
      },
      nivel: 2,
      subtema: "desfechos e aplicabilidade",
      tags: [
        "pesquisa progn\xF3stica",
        "risco"
      ],
      dicas: [
        {
          ordem: 1,
          tipo: "categoria",
          texto: "\xC9 uma palavra comum no vocabul\xE1rio de consult\xF3rio e de pesquisa cl\xEDnica."
        },
        {
          ordem: 2,
          tipo: "funcao",
          texto: "Aparece em t\xEDtulos de estudos cl\xEDnicos e \xE9 uma das primeiras coisas que o paciente quer saber."
        },
        {
          ordem: 3,
          tipo: "exemplo",
          texto: "Um exemplo \xE9 a chance de um paciente estar vivo cinco anos ap\xF3s o infarto, considerando idade, fun\xE7\xE3o card\xEDaca e comorbidades."
        },
        {
          ordem: 4,
          tipo: "contraste",
          texto: "Saber se a pessoa tem a doen\xE7a agora \xE9 outra pergunta. Esta trata do que tende a acontecer com ela."
        },
        {
          ordem: 5,
          tipo: "detalhe",
          texto: "\xC9 a estimativa do curso prov\xE1vel de uma condi\xE7\xE3o e do risco de desfechos futuros em quem j\xE1 a tem."
        },
        {
          ordem: 6,
          tipo: "quase_entrega",
          texto: "Vem do grego e quer dizer conhecimento antecipado. \xC9 o que o cl\xEDnico diz sobre o futuro do caso."
        }
      ],
      explicacao: {
        resumo: "Previs\xE3o do curso prov\xE1vel de uma doen\xE7a em quem j\xE1 a tem: o que tende a acontecer e com que risco.",
        texto: [
          "Quando algu\xE9m recebe um diagn\xF3stico, as primeiras perguntas costumam ser de progn\xF3stico: vou melhorar? Em quanto tempo? Qual a chance de piorar? Responder bem a isso \xE9 prioridade da pesquisa cl\xEDnica. O grupo PROGRESS organizou essa pesquisa em quatro temas ligados, e o primeiro \xE9 descrever o que acontece com os pacientes ao longo do tempo com os diagn\xF3sticos e tratamentos de hoje [ref:pmid-23386360].",
          "Outro tema \xE9 achar fatores progn\xF3sticos, ou seja, caracter\xEDsticas ligadas a uma evolu\xE7\xE3o melhor ou pior, como o tamanho de um tumor. Eles ajudam a orientar o paciente, a desenhar ensaios cl\xEDnicos e a criar novos tratamentos, e os autores defendem que essa pesquisa precisa de mais qualidade [ref:pmid-23393429]."
        ],
        na_pratica: "Saber que um marcador prev\xEA pior evolu\xE7\xE3o n\xE3o mostra que mudar o marcador melhora o paciente. Para isso \xE9 preciso um ensaio cl\xEDnico de interven\xE7\xE3o."
      },
      referencias: [
        "pmid-23386360",
        "pmid-23393429"
      ],
      motivo_inclusao: "Uma das quatro perguntas cl\xEDnicas b\xE1sicas; aparece em conversas com pacientes e em escores de risco.",
      revisao: {
        criado_em: "2026-12-16",
        revisado_em: "2026-12-17",
        ciclos: [
          3,
          5,
          9,
          12,
          13
        ],
        notas: [
          "ciclo3: escada reescrita; candidatos d1..d4 = 6/4/2/1; dica 1 n\xE3o lista mais as outras grandes perguntas cl\xEDnicas",
          "ciclo5: d2 mant\xE9m a ambiguidade honesta com o par de mesmo tamanho; d3 sem decalque de given; d1 admite: diagn\xF3stico, comorbidade, terap\xEAutica, atendimento, medicamento",
          "ciclo9: s\xF3 reda\xE7\xE3o (ant\xEDteses, vocabul\xE1rio de IA, fechos de efeito); n\xFAmeros, refer\xEAncias e termo sem mudan\xE7a",
          "ciclo12: dicas reescritas como frases completas, com verbo e artigo; conte\xFAdo, termo e refer\xEAncias sem mudan\xE7a",
          "ciclo13: lista de chutes das dicas 1 e 2 e conta do mesmo tamanho; selo do pacote"
        ],
        selo: "eedf171fd3a6"
      },
      ordem_sugerida: 7,
      ambiguidade: {
        concorrentes: [
          "diagn\xF3stico",
          "tratamento",
          "sobrevida",
          "risco",
          "evolu\xE7\xE3o",
          "desfecho",
          "efeito",
          "chance",
          "cura",
          "recidiva",
          "prognose",
          "mortalidade",
          "expectativa"
        ],
        mesmo_tamanho: 3
      }
    },
    {
      id: "pbe-022",
      jogo: "pbe",
      versao: 3,
      status: "revisado",
      termo: {
        exibicao: "Signific\xE2ncia",
        normalizado: "SIGNIFICANCIA",
        tamanho: 13,
        separadores: [],
        classe: "substantivo"
      },
      nivel: 2,
      subtema: "infer\xEAncia b\xE1sica",
      tags: [
        "valor de p",
        "teste de hip\xF3tese"
      ],
      dicas: [
        {
          ordem: 1,
          tipo: "categoria",
          texto: "\xC9 um conceito usado em infer\xEAncia estat\xEDstica."
        },
        {
          ordem: 2,
          tipo: "funcao",
          texto: "Aparece nos resultados ao lado de valores num\xE9ricos, e muita gente l\xEA isso com pressa."
        },
        {
          ordem: 3,
          tipo: "exemplo",
          texto: "O artigo comemora um p de 0,04 e conclui que o tratamento funciona."
        },
        {
          ordem: 4,
          tipo: "contraste",
          texto: "Pode existir sem relev\xE2ncia cl\xEDnica e n\xE3o prova que a hip\xF3tese nula \xE9 falsa."
        },
        {
          ordem: 5,
          tipo: "detalhe",
          texto: "\xC9 o r\xF3tulo dado quando o valor de p fica abaixo de um limiar escolhido antes, em geral 0,05."
        },
        {
          ordem: 6,
          tipo: "quase_entrega",
          texto: "Funciona como o veredito bin\xE1rio do teste de hip\xF3tese: passou ou n\xE3o passou do alfa."
        }
      ],
      explicacao: {
        resumo: "R\xF3tulo dado a um resultado quando o valor de p fica abaixo de um limite escolhido antes, como 0,05. N\xE3o diz o tamanho do efeito nem se ele importa para o paciente.",
        texto: [
          "Dizer que um resultado foi significativo quer dizer s\xF3 que o valor de p ficou abaixo do limite combinado. Um rem\xE9dio que baixa a press\xE3o em 1 mmHg pode dar p muito pequeno num estudo enorme, e mesmo assim n\xE3o fazer diferen\xE7a para ningu\xE9m. Erros de leitura de valor de p, intervalo de confian\xE7a e poder estat\xEDstico s\xE3o antigos e comuns, em parte porque n\xE3o existe defini\xE7\xE3o desses conceitos que seja ao mesmo tempo simples e correta. Um guia sobre o tema lista 25 desses erros. Ele tamb\xE9m mostra que escolher o que publicar olhando o p pode produzir p pequeno quando n\xE3o h\xE1 efeito nenhum [ref:pmid-27209009].",
          "Vieses de sele\xE7\xE3o, de informa\xE7\xE3o e confundimento tamb\xE9m podem gerar resultados muito significativos e falsos, por isso devem ser descartados antes de culpar o acaso [ref:pmid-11812579]."
        ],
        na_pratica: "Troque a pergunta deu significativo? por qual o tamanho do efeito e qual o intervalo de confian\xE7a? Um p de 0,04 e um de 0,06 trazem informa\xE7\xE3o muito parecida."
      },
      referencias: [
        "pmid-27209009",
        "pmid-11812579"
      ],
      motivo_inclusao: "R\xF3tulo mais citado e mais mal interpretado na leitura de artigos; ensina a separar p de tamanho de efeito.",
      revisao: {
        criado_em: "2026-12-16",
        revisado_em: "2026-12-17",
        ciclos: [
          3,
          5,
          9,
          12,
          13
        ],
        notas: [
          "ciclo3: escada reescrita; candidatos d1..d4 = 6/3/1/1; defini\xE7\xE3o foi para a dica 5",
          "ciclo5: d2 admite probabilidade; d1 admite: probabilidade, independ\xEAncia, sensibilidade, aleatoriza\xE7\xE3o, colinearidade",
          "ciclo9: s\xF3 reda\xE7\xE3o (ant\xEDteses, vocabul\xE1rio de IA, fechos de efeito); n\xFAmeros, refer\xEAncias e termo sem mudan\xE7a",
          "ciclo11: dica de categoria reescrita para n\xE3o ler como o nome do termo (pedido do Gabriel, 16/12/2026)",
          "ciclo12: dicas reescritas como frases completas, com verbo e artigo; conte\xFAdo, termo e refer\xEAncias sem mudan\xE7a",
          "ciclo13: lista de chutes das dicas 1 e 2 e conta do mesmo tamanho; selo do pacote"
        ],
        selo: "a4626a2c49b8"
      },
      ordem_sugerida: 8,
      ambiguidade: {
        concorrentes: [
          "probabilidade",
          "confian\xE7a",
          "vari\xE2ncia",
          "relev\xE2ncia",
          "hip\xF3tese",
          "precis\xE3o",
          "associa\xE7\xE3o",
          "correla\xE7\xE3o",
          "regress\xE3o",
          "infer\xEAncia",
          "poder",
          "variabilidade",
          "plausibilidade"
        ],
        mesmo_tamanho: 2
      }
    },
    {
      id: "pbe-037",
      jogo: "pbe",
      versao: 1,
      status: "revisado",
      termo: {
        exibicao: "Efic\xE1cia",
        normalizado: "EFICACIA",
        tamanho: 8,
        separadores: [],
        classe: "substantivo"
      },
      nivel: 2,
      subtema: "desenho de ensaios",
      tags: [
        "ensaio cl\xEDnico",
        "validade externa"
      ],
      dicas: [
        {
          ordem: 1,
          tipo: "categoria",
          texto: "\xC9 um conceito usado para descrever o que uma interven\xE7\xE3o alcan\xE7a."
        },
        {
          ordem: 2,
          tipo: "funcao",
          texto: "Aparece em t\xEDtulos de ensaios cl\xEDnicos e em pedidos de registro de medicamentos."
        },
        {
          ordem: 3,
          tipo: "exemplo",
          texto: "Costuma ser medida em ensaios cl\xEDnicos com pacientes escolhidos a dedo, em condi\xE7\xF5es ideais e com acompanhamento rigoroso."
        },
        {
          ordem: 4,
          tipo: "contraste",
          texto: "Responde se a interven\xE7\xE3o funciona no cen\xE1rio ideal, e n\xE3o se ela funciona na rotina dos servi\xE7os."
        },
        {
          ordem: 5,
          tipo: "detalhe",
          texto: "\xC9 o efeito de uma interven\xE7\xE3o observado em condi\xE7\xF5es controladas, t\xEDpico de ensaios cl\xEDnicos explicativos."
        },
        {
          ordem: 6,
          tipo: "quase_entrega",
          texto: "\xC9 a palavra que costuma aparecer ao lado de seguran\xE7a nos resultados da fase 3 de um medicamento."
        }
      ],
      explicacao: {
        resumo: "Efeito de uma interven\xE7\xE3o medido em condi\xE7\xF5es ideais: participantes escolhidos a dedo, aplica\xE7\xE3o caprichada e acompanhamento de perto.",
        texto: [
          "Efic\xE1cia responde \xE0 pergunta: isso funciona quando tudo d\xE1 certo? Pense num ensaio cl\xEDnico que testa um rem\xE9dio para press\xE3o s\xF3 em adultos sem outras doen\xE7as, com lembrete di\xE1rio para tomar e consulta todo m\xEAs. Se a press\xE3o cai, o rem\xE9dio tem efic\xE1cia. Esse desenho controla quase tudo para enxergar o efeito com clareza.",
          "Os ensaios cl\xEDnicos de efic\xE1cia e os de efetividade servem a prop\xF3sitos diferentes e se distinguem no desenho, nos pacientes inclu\xEDdos, no modo de aplicar a interven\xE7\xE3o, na an\xE1lise e no relato. Essa diferen\xE7a costuma ser mal compreendida [ref:pmid-24384867]. Na rotina, com pacientes mais variados e menos acompanhamento, o efeito pode ser menor do que o visto no ensaio cl\xEDnico de efic\xE1cia."
        ],
        na_pratica: "Antes de levar um resultado ao consult\xF3rio, compare os participantes do ensaio cl\xEDnico com o seu paciente e veja se a interven\xE7\xE3o foi aplicada como seria na sua rotina."
      },
      referencias: [
        "pmid-24384867"
      ],
      motivo_inclusao: "Base para ler ensaios e julgar se o resultado vale fora do cen\xE1rio ideal; par conceitual de efetividade.",
      revisao: {
        criado_em: "2026-12-17",
        revisado_em: "2026-12-17",
        ciclos: [
          13
        ],
        notas: [
          "ciclo13: desafio novo, escrito com a regra do tamanho; refer\xEAncia conferida no PubMed"
        ],
        selo: "aa616d7d7836"
      },
      ambiguidade: {
        concorrentes: [
          "seguran\xE7a",
          "efetividade",
          "benef\xEDcio",
          "toler\xE2ncia",
          "resposta",
          "desfecho",
          "efeito",
          "sucesso",
          "pot\xEAncia",
          "superioridade",
          "impacto",
          "efici\xEAncia",
          "toxicidade",
          "aprova\xE7\xE3o"
        ],
        mesmo_tamanho: 3
      },
      ordem_sugerida: 9
    },
    {
      id: "pbe-027",
      jogo: "pbe",
      versao: 3,
      status: "revisado",
      termo: {
        exibicao: "Pareamento",
        normalizado: "PAREAMENTO",
        tamanho: 10,
        separadores: [],
        classe: "substantivo"
      },
      nivel: 3,
      subtema: "desenho de estudos",
      tags: [
        "caso-controle",
        "confundimento"
      ],
      dicas: [
        {
          ordem: 1,
          tipo: "categoria",
          texto: "\xC9 um procedimento usado em pesquisa epidemiol\xF3gica."
        },
        {
          ordem: 2,
          tipo: "funcao",
          texto: "Aparece nos m\xE9todos de estudos observacionais, na parte que explica como os grupos foram montados."
        },
        {
          ordem: 3,
          tipo: "exemplo",
          texto: "Cada paciente com o desfecho recebe dois controles da mesma faixa et\xE1ria e do mesmo bairro."
        },
        {
          ordem: 4,
          tipo: "contraste",
          texto: "Num caso-controle, sozinho, n\xE3o remove o confundimento pelos fatores usados. A an\xE1lise precisa lev\xE1-los em conta."
        },
        {
          ordem: 5,
          tipo: "detalhe",
          texto: "Consiste em escolher, para cada caso, controles com a mesma idade, o mesmo sexo ou outra caracter\xEDstica definida antes."
        },
        {
          ordem: 6,
          tipo: "quase_entrega",
          texto: "Em ingl\xEAs, o nome \xE9 matching, que quer dizer formar pares semelhantes."
        }
      ],
      explicacao: {
        resumo: "Escolher, para cada caso, controles parecidos em fatores como idade e sexo, para que os grupos fiquem compar\xE1veis nesses fatores.",
        texto: [
          "Num estudo que compara pessoas com c\xE2ncer de pulm\xE3o (casos) e sem ele (controles), os pesquisadores podem escolher, para cada caso de 60 anos, um controle tamb\xE9m de 60 anos. Isso \xE9 parear por idade. O pareamento \xE9 uma das formas de lidar com o confundimento, ao lado de restringir quem entra, estratificar e usar modelos estat\xEDsticos [ref:pmid-11812579].",
          "No estudo de caso-controle h\xE1 dois equ\xEDvocos comuns: achar que parear j\xE1 elimina o confundimento pelos fatores pareados e achar que todo desenho pareado exige an\xE1lise pareada. Na verdade, parear n\xE3o basta e pode at\xE9 criar confundimento; por isso os fatores de pareamento precisam entrar na an\xE1lise. E, se n\xE3o faltarem dados, uma an\xE1lise comum que inclua esses fatores funciona bem e pode at\xE9 ser mais precisa [ref:pmid-26916049]."
        ],
        na_pratica: "Num caso-controle pareado, veja se os fatores de pareamento entraram na an\xE1lise. E lembre que, depois de parear por idade, o estudo n\xE3o consegue medir o efeito da idade."
      },
      referencias: [
        "pmid-11812579",
        "pmid-26916049"
      ],
      motivo_inclusao: "Comum em estudos de caso-controle; corrige a ideia de que parear resolve o confundimento sozinho.",
      revisao: {
        criado_em: "2026-12-16",
        revisado_em: "2026-12-17",
        ciclos: [
          3,
          5,
          9,
          12,
          13
        ],
        notas: [
          "ciclo3: escada reescrita; candidatos d1..d4 = 5/3/1/1; dica 1 ampliada; dica 2 inclui escore de propens\xE3o (pondera\xE7\xE3o tamb\xE9m cabe)",
          "ciclo5: d2 sem caso-controle e escore de propens\xE3o; d4 corrigida (vale para caso-controle); d5 sem repetir a d4; d1 admite: amostragem, seguimento, mensura\xE7\xE3o, pondera\xE7\xE3o, entrevista",
          "ciclo9: s\xF3 reda\xE7\xE3o (ant\xEDteses, vocabul\xE1rio de IA, fechos de efeito); n\xFAmeros, refer\xEAncias e termo sem mudan\xE7a",
          "ciclo11: dica de categoria reescrita para n\xE3o ler como o nome do termo (pedido do Gabriel, 16/12/2026)",
          "ciclo12: dicas reescritas como frases completas, com verbo e artigo; conte\xFAdo, termo e refer\xEAncias sem mudan\xE7a",
          "ciclo13: lista de chutes das dicas 1 e 2 e conta do mesmo tamanho; selo do pacote"
        ],
        selo: "a011c71b52f7"
      },
      ordem_sugerida: 10,
      ambiguidade: {
        concorrentes: [
          "randomiza\xE7\xE3o",
          "estratifica\xE7\xE3o",
          "sele\xE7\xE3o",
          "recrutamento",
          "aloca\xE7\xE3o",
          "amostragem",
          "ajuste",
          "emparelhamento",
          "sorteio",
          "blocagem",
          "minimiza\xE7\xE3o",
          "pondera\xE7\xE3o"
        ],
        mesmo_tamanho: 2
      }
    },
    {
      id: "pbe-023",
      jogo: "pbe",
      versao: 1,
      status: "revisado",
      termo: {
        exibicao: "Concord\xE2ncia",
        normalizado: "CONCORDANCIA",
        tamanho: 12,
        separadores: [],
        classe: "substantivo"
      },
      nivel: 2,
      subtema: "testes diagn\xF3sticos",
      tags: [
        "kappa",
        "confiabilidade"
      ],
      dicas: [
        {
          ordem: 1,
          tipo: "categoria",
          texto: "\xC9 uma propriedade de medidas e de avaliadores."
        },
        {
          ordem: 2,
          tipo: "funcao",
          texto: "Aparece em estudos que validam escalas, question\xE1rios e laudos de exames."
        },
        {
          ordem: 3,
          tipo: "exemplo",
          texto: "Dois radiologistas leem as mesmas 100 radiografias sem ver o laudo um do outro."
        },
        {
          ordem: 4,
          tipo: "contraste",
          texto: "N\xE3o \xE9 o mesmo que acur\xE1cia, porque dois avaliadores podem coincidir e errar juntos."
        },
        {
          ordem: 5,
          tipo: "detalhe",
          texto: "O kappa de Cohen costuma medir essa propriedade e desconta a coincid\xEAncia esperada s\xF3 pelo acaso."
        },
        {
          ordem: 6,
          tipo: "quase_entrega",
          texto: "Em ingl\xEAs, o nome \xE9 agreement. Entre observadores, fala-se em interobserver."
        }
      ],
      explicacao: {
        resumo: "Quanto avaliadores ou medi\xE7\xF5es diferentes chegam ao mesmo resultado para o mesmo caso. Em estudos de sa\xFAde, costuma ser medida pelo kappa.",
        texto: [
          "Dois radiologistas olham as mesmas 100 radiografias e precisam dizer se h\xE1 pneumonia. Se concordam em 90, a concord\xE2ncia bruta \xE9 de 90%. Parece \xF3timo, mas parte desses acertos aconteceria por puro acaso, como se cada um chutasse. Por isso, em 1960, Jacob Cohen criticou o percentual simples e prop\xF4s o kappa, que desconta a concord\xE2ncia esperada ao acaso. O kappa vai de -1 a +1, e quanto mais perto de 1, melhor [ref:pmid-23092060].",
          "Medir a concord\xE2ncia importa porque ela mostra se os dados representam de fato o que se quis medir. A r\xE9gua sugerida por Cohen pode ser branda demais para a sa\xFAde, j\xE1 que aceitaria um kappa de s\xF3 0,41; a autora prop\xF5e exigir n\xEDveis mais altos [ref:pmid-23092060]."
        ],
        na_pratica: "Quando o desfecho depende de julgamento, como imagem, escala ou exame f\xEDsico, procure o kappa entre avaliadores. Concord\xE2ncia baixa adiciona ru\xEDdo e dificulta enxergar um efeito real."
      },
      referencias: [
        "pmid-23092060"
      ],
      motivo_inclusao: "Aparece em estudos de imagem, escalas e exame f\xEDsico; ensina por que acordo bruto superestima a confiabilidade.",
      revisao: {
        criado_em: "2026-12-16",
        revisado_em: "2026-12-17",
        ciclos: [
          3,
          5,
          12,
          13
        ],
        notas: [
          "ciclo3: escada reescrita; candidatos d1..d4 = 6/3/2/1; dica 5 separa do sin\xF4nimo coincid\xEAncia; dica 6 n\xE3o usa o sin\xF4nimo",
          "ciclo5: d2 admite consist\xEAncia; d5 corrigida (desconta coincid\xEAncia esperada, n\xE3o acerto); d1 admite: consist\xEAncia, objetividade, estabilidade, equival\xEAncia, padroniza\xE7\xE3o",
          "ciclo12: dicas reescritas como frases completas, com verbo e artigo; conte\xFAdo, termo e refer\xEAncias sem mudan\xE7a",
          "ciclo13: lista de chutes das dicas 1 e 2 e conta do mesmo tamanho; selo do pacote"
        ],
        selo: "21c93a42fce8"
      },
      ordem_sugerida: 11,
      ambiguidade: {
        concorrentes: [
          "confiabilidade",
          "reprodutibilidade",
          "validade",
          "acur\xE1cia",
          "precis\xE3o",
          "consist\xEAncia",
          "sensibilidade",
          "especificidade",
          "fidedignidade",
          "responsividade",
          "calibra\xE7\xE3o",
          "estabilidade"
        ],
        mesmo_tamanho: 2
      }
    },
    {
      id: "pbe-032",
      jogo: "pbe",
      versao: 1,
      status: "revisado",
      termo: {
        exibicao: "Ades\xE3o",
        normalizado: "ADESAO",
        tamanho: 6,
        separadores: [],
        classe: "substantivo"
      },
      nivel: 1,
      subtema: "vieses e causalidade",
      tags: [
        "tratamento",
        "inten\xE7\xE3o de tratar",
        "aderente saud\xE1vel"
      ],
      dicas: [
        {
          ordem: 1,
          tipo: "categoria",
          texto: "\xC9 um termo usado tanto no acompanhamento de pacientes quanto em pesquisa."
        },
        {
          ordem: 2,
          tipo: "funcao",
          texto: "Aparece no prontu\xE1rio de doen\xE7a cr\xF4nica e nos resultados de ensaios cl\xEDnicos, em geral como porcentagem."
        },
        {
          ordem: 3,
          tipo: "exemplo",
          texto: "A contagem de comprimidos devolvidos e o registro de retirada na farm\xE1cia servem para medir isso."
        },
        {
          ordem: 4,
          tipo: "contraste",
          texto: "N\xE3o se confunde com abandono do estudo: a pessoa continua acompanhada, s\xF3 n\xE3o usa a interven\xE7\xE3o como previsto."
        },
        {
          ordem: 5,
          tipo: "detalhe",
          texto: "\xC9 o grau em que o paciente segue o combinado. Quem tem esse grau alto morre menos, at\xE9 quando toma placebo."
        },
        {
          ordem: 6,
          tipo: "quase_entrega",
          texto: "Antes se dizia compliance, palavra que soava como obedi\xEAncia do paciente."
        }
      ],
      explicacao: {
        resumo: "Quanto a pessoa segue o tratamento combinado: dose, hor\xE1rio e dura\xE7\xE3o. Na vida real, muita gente toma s\xF3 parte do que foi prescrito.",
        texto: [
          "Quem toma rem\xE9dio por conta pr\xF3pria costuma tomar s\xF3 cerca de metade das doses prescritas. Melhorar isso \xE9 dif\xEDcil. Uma revis\xE3o Cochrane reuniu 182 ensaios cl\xEDnicos de estrat\xE9gias para aumentar a ades\xE3o. Entre os 17 de menor risco de vi\xE9s, s\xF3 5 melhoraram ao mesmo tempo a ades\xE3o e o desfecho cl\xEDnico, e nem as melhores estrat\xE9gias trouxeram ganhos grandes [ref:pmid-25412402].",
          "A ades\xE3o tamb\xE9m engana quem compara pacientes. Numa metan\xE1lise de 21 estudos com 46.847 pessoas, quem tomava o tratamento direitinho morreu menos (raz\xE3o de chances 0,56). O curioso \xE9 que isso valeu at\xE9 para quem tomava placebo direitinho. A explica\xE7\xE3o prov\xE1vel \xE9 o efeito do aderente saud\xE1vel: quem segue o tratamento tende a cuidar melhor da sa\xFAde em geral [ref:pmid-16790458]."
        ],
        na_pratica: "Comparar quem tomou com quem n\xE3o tomou o tratamento, num ensaio cl\xEDnico ou numa coorte, mistura o efeito do rem\xE9dio com o perfil de quem toma. A an\xE1lise por inten\xE7\xE3o de tratar evita essa armadilha."
      },
      referencias: [
        "pmid-25412402",
        "pmid-16790458"
      ],
      motivo_inclusao: "Aparece em toda conversa sobre tratamento cr\xF4nico e na leitura de an\xE1lises por protocolo; ensina o efeito do aderente saud\xE1vel.",
      revisao: {
        criado_em: "2026-12-16",
        revisado_em: "2026-12-17",
        ciclos: [
          3,
          5,
          12,
          13
        ],
        notas: [
          "ciclo3: escada reescrita; candidatos d1..d4 = 6/3/1/1; defini\xE7\xE3o foi para a dica 5",
          "ciclo5: d1 ampliada (resolvido na d1); d2 reescrita; d6 sem adherence (mesma raiz); d1 admite: efeito, evento, escore, desvio, ensaio",
          "ciclo12: dicas reescritas como frases completas, com verbo e artigo; conte\xFAdo, termo e refer\xEAncias sem mudan\xE7a",
          "ciclo13: lista de chutes das dicas 1 e 2 e conta do mesmo tamanho; selo do pacote"
        ],
        selo: "4acc156e67e5"
      },
      ordem_sugerida: 12,
      ambiguidade: {
        concorrentes: [
          "ader\xEAncia",
          "reten\xE7\xE3o",
          "persist\xEAncia",
          "seguimento",
          "abandono",
          "toler\xE2ncia",
          "efic\xE1cia",
          "controle",
          "frequ\xEAncia",
          "ado\xE7\xE3o",
          "engajamento",
          "evento"
        ],
        mesmo_tamanho: 2
      }
    },
    {
      id: "pbe-012",
      jogo: "pbe",
      versao: 3,
      status: "revisado",
      termo: {
        exibicao: "Amostra",
        normalizado: "AMOSTRA",
        tamanho: 7,
        separadores: [],
        classe: "substantivo"
      },
      nivel: 1,
      subtema: "desenho de estudos",
      tags: [
        "sele\xE7\xE3o",
        "tamanho amostral"
      ],
      dicas: [
        {
          ordem: 1,
          tipo: "categoria",
          texto: "\xC9 um termo b\xE1sico usado em pesquisa e em estat\xEDstica."
        },
        {
          ordem: 2,
          tipo: "funcao",
          texto: "Aparece nos m\xE9todos e nos resultados, quase sempre junto de um n\xFAmero."
        },
        {
          ordem: 3,
          tipo: "exemplo",
          texto: "Os 1.200 eleitores entrevistados numa pesquisa de inten\xE7\xE3o de voto s\xE3o um exemplo."
        },
        {
          ordem: 4,
          tipo: "contraste",
          texto: "\xC9 o subconjunto estudado para tirar conclus\xF5es sobre a popula\xE7\xE3o-alvo inteira."
        },
        {
          ordem: 5,
          tipo: "detalhe",
          texto: "O c\xE1lculo do seu tamanho depende do efeito esperado, do alfa e do poder. O ideal \xE9 que represente bem a popula\xE7\xE3o."
        },
        {
          ordem: 6,
          tipo: "quase_entrega",
          texto: "Em ingl\xEAs, o nome \xE9 sample."
        }
      ],
      explicacao: {
        resumo: "Parte da popula\xE7\xE3o que participa do estudo. O tamanho e o jeito de escolher essa parte definem qu\xE3o precisa e qu\xE3o generaliz\xE1vel \xE9 a resposta.",
        texto: [
          "Ningu\xE9m estuda todos os brasileiros; estuda-se uma amostra e tenta-se generalizar. Por isso importa como ela foi escolhida. Num estudo de caso-controle, por exemplo, os controles servem para mostrar com que frequ\xEAncia a exposi\xE7\xE3o aparece na popula\xE7\xE3o de onde vieram os casos. Se existe uma lista dessa popula\xE7\xE3o, sorteia-se uma amostra dela; se n\xE3o existe, usam-se t\xE9cnicas como discar telefones ao acaso. Escolher mal os controles leva a resultados errados e pode causar dano [ref:pmid-15836892].",
          "O tamanho tamb\xE9m conta. Estudo com amostra pequena tem pouco poder estat\xEDstico: perde efeitos reais e, quando acha algo significativo, a chance de ser verdade \xE9 menor. O resultado s\xE3o efeitos exagerados e achados que n\xE3o se repetem [ref:pmid-23571845]."
        ],
        na_pratica: "Pergunte de onde veio a amostra e como foi escolhida. Amostra grande e mal escolhida continua enviesada; amostra pequena, mesmo bem escolhida, d\xE1 resposta imprecisa."
      },
      referencias: [
        "pmid-15836892",
        "pmid-23571845"
      ],
      motivo_inclusao: "Conceito que sustenta precis\xE3o e generaliza\xE7\xE3o; aparece na se\xE7\xE3o de m\xE9todos de todo artigo.",
      revisao: {
        criado_em: "2026-12-16",
        revisado_em: "2026-12-17",
        ciclos: [
          3,
          5,
          9,
          12,
          13
        ],
        notas: [
          "ciclo3: escada reescrita; candidatos d1..d4 = 7/3/2/2; dica 5 separa do sin\xF4nimo parcela (c\xE1lculo de tamanho); dica 6 n\xE3o usa o sin\xF4nimo",
          "ciclo5: d2 gen\xE9rica (admite mediana); d1 admite: mediana, quartil, sorteio, estrato, an\xE1lise",
          "ciclo9: s\xF3 reda\xE7\xE3o (ant\xEDteses, vocabul\xE1rio de IA, fechos de efeito); n\xFAmeros, refer\xEAncias e termo sem mudan\xE7a",
          "ciclo11: dica de categoria reescrita para n\xE3o ler como o nome do termo (pedido do Gabriel, 16/12/2026)",
          "ciclo12: dicas reescritas como frases completas, com verbo e artigo; conte\xFAdo, termo e refer\xEAncias sem mudan\xE7a",
          "ciclo13: lista de chutes das dicas 1 e 2 e conta do mesmo tamanho; selo do pacote"
        ],
        selo: "1049c5a14478"
      },
      ordem_sugerida: 13,
      ambiguidade: {
        concorrentes: [
          "popula\xE7\xE3o",
          "m\xE9dia",
          "coorte",
          "grupo",
          "participantes",
          "vari\xE1vel",
          "hip\xF3tese",
          "censo",
          "estimativa",
          "mediana",
          "universo",
          "tamanho"
        ],
        mesmo_tamanho: 2
      }
    },
    {
      id: "pbe-038",
      jogo: "pbe",
      versao: 1,
      status: "revisado",
      termo: {
        exibicao: "Efetividade",
        normalizado: "EFETIVIDADE",
        tamanho: 11,
        separadores: [],
        classe: "substantivo"
      },
      nivel: 2,
      subtema: "desenho de ensaios",
      tags: [
        "ensaio pragm\xE1tico",
        "validade externa"
      ],
      dicas: [
        {
          ordem: 1,
          tipo: "categoria",
          texto: "\xC9 um conceito usado para julgar o resultado de uma interven\xE7\xE3o em sa\xFAde."
        },
        {
          ordem: 2,
          tipo: "funcao",
          texto: "Aparece em estudos feitos nos pr\xF3prios servi\xE7os, com pacientes da rotina."
        },
        {
          ordem: 3,
          tipo: "exemplo",
          texto: "Costuma ser medida em ensaios cl\xEDnicos pragm\xE1ticos, com crit\xE9rios de inclus\xE3o amplos e cuidado parecido com o do dia a dia."
        },
        {
          ordem: 4,
          tipo: "contraste",
          texto: "N\xE3o responde se a interven\xE7\xE3o funciona no cen\xE1rio ideal: responde se funciona onde vai ser usada de fato."
        },
        {
          ordem: 5,
          tipo: "detalhe",
          texto: "\xC9 o efeito de uma interven\xE7\xE3o nas condi\xE7\xF5es reais de uso, com ades\xE3o imperfeita e pacientes variados."
        },
        {
          ordem: 6,
          tipo: "quase_entrega",
          texto: "Costuma ser comparada \xE0 efic\xE1cia, que \xE9 medida no cen\xE1rio ideal."
        }
      ],
      explicacao: {
        resumo: "Efeito de uma interven\xE7\xE3o no mundo real, com pacientes, profissionais e ades\xE3o como os da rotina.",
        texto: [
          "Efetividade responde \xE0 pergunta: isso funciona no dia a dia? Um rem\xE9dio que baixou bem a press\xE3o num ensaio cl\xEDnico com pacientes selecionados e consulta todo m\xEAs pode render menos num posto de sa\xFAde lotado, com pacientes que t\xEAm v\xE1rias doen\xE7as e esquecem doses. Ensaios cl\xEDnicos de efetividade testam a interven\xE7\xE3o nessas condi\xE7\xF5es reais.",
          "Eles diferem dos ensaios cl\xEDnicos de efic\xE1cia no desenho, nos pacientes inclu\xEDdos, no modo de aplicar a interven\xE7\xE3o, na an\xE1lise e no relato, e essa distin\xE7\xE3o costuma ser mal compreendida [ref:pmid-24384867]. Quem a ignora espera na rotina o mesmo efeito visto no cen\xE1rio ideal, e se frustra quando ades\xE3o parcial, outras doen\xE7as e equipes sobrecarregadas reduzem o benef\xEDcio."
        ],
        na_pratica: "Para decidir se vale implantar uma interven\xE7\xE3o no seu servi\xE7o, procure ensaios cl\xEDnicos pragm\xE1ticos feitos em cen\xE1rio parecido, n\xE3o s\xF3 o ensaio cl\xEDnico que a aprovou."
      },
      referencias: [
        "pmid-24384867"
      ],
      motivo_inclusao: "Ensina a separar o que funciona no ensaio do que funciona no servi\xE7o; conceito central para gest\xE3o e pol\xEDticas.",
      revisao: {
        criado_em: "2026-12-17",
        revisado_em: "2026-12-17",
        ciclos: [
          13
        ],
        notas: [
          "ciclo13: desafio novo, escrito com a regra do tamanho; refer\xEAncia conferida no PubMed"
        ],
        selo: "29db15c5ec54"
      },
      ambiguidade: {
        concorrentes: [
          "efic\xE1cia",
          "efici\xEAncia",
          "ades\xE3o",
          "qualidade",
          "desempenho",
          "impacto",
          "seguran\xE7a",
          "resolutividade",
          "satisfa\xE7\xE3o",
          "aplicabilidade",
          "utilidade",
          "viabilidade",
          "praticidade",
          "acessibilidade",
          "aceitabilidade"
        ],
        mesmo_tamanho: 2
      },
      ordem_sugerida: 14
    },
    {
      id: "pbe-019",
      jogo: "pbe",
      versao: 4,
      status: "revisado",
      termo: {
        exibicao: "Subgrupo",
        normalizado: "SUBGRUPO",
        tamanho: 8,
        separadores: [],
        classe: "substantivo"
      },
      nivel: 2,
      subtema: "ensaios cl\xEDnicos",
      tags: [
        "an\xE1lise explorat\xF3ria",
        "intera\xE7\xE3o"
      ],
      dicas: [
        {
          ordem: 1,
          tipo: "categoria",
          texto: "\xC9 um termo usado na an\xE1lise estat\xEDstica de ensaios cl\xEDnicos."
        },
        {
          ordem: 2,
          tipo: "funcao",
          texto: "Aparece nos resultados, \xE0s vezes numa tabela ou num gr\xE1fico \xE0 parte."
        },
        {
          ordem: 3,
          tipo: "exemplo",
          texto: "A an\xE1lise secund\xE1ria diz que o tratamento funcionou s\xF3 nas mulheres acima de 65 anos."
        },
        {
          ordem: 4,
          tipo: "contraste",
          texto: "\xC9 um recorte analisado \xE0 parte, diferente do estrato usado no sorteio, e continua explorat\xF3rio mesmo quando previsto no protocolo."
        },
        {
          ordem: 5,
          tipo: "detalhe",
          texto: "\xC9 a parte dos participantes definida por uma caracter\xEDstica e analisada \xE0 parte para ver se o efeito muda."
        },
        {
          ordem: 6,
          tipo: "quase_entrega",
          texto: "Pode recortar o ensaio cl\xEDnico por sexo, idade ou gravidade, mas s\xF3 convence com teste de intera\xE7\xE3o."
        }
      ],
      explicacao: {
        resumo: "Parte dos participantes de um estudo, definida por uma caracter\xEDstica como sexo ou gravidade, analisada \xE0 parte para ver se o efeito muda.",
        texto: [
          "Um ensaio cl\xEDnico mostra que um rem\xE9dio funciona. A\xED os autores perguntam: e nas mulheres? E nos mais velhos? E nos diab\xE9ticos? Cada pergunta \xE9 uma an\xE1lise de subgrupo. O problema \xE9 que, testando muitos subgrupos, algum vai dar positivo s\xF3 por acaso, como quem joga a moeda muitas vezes at\xE9 sair cara cinco vezes seguidas. Se a an\xE1lise for mesmo necess\xE1ria, o certo \xE9 usar um teste de intera\xE7\xE3o, que compara os subgrupos entre si, em vez de olhar cada um separadamente [ref:pmid-15885299].",
          "Numa revis\xE3o de 207 ensaios cl\xEDnicos com an\xE1lises de subgrupo, 64 alegaram efeito diferente num subgrupo. S\xF3 41% dessas alega\xE7\xF5es tinham hip\xF3tese claramente definida antes, e s\xF3 9% tinham teste de intera\xE7\xE3o significativo [ref:pmid-22422832]."
        ],
        na_pratica: "Trate achado de subgrupo como hip\xF3tese. Pergunte se foi planejado antes, se houve teste de intera\xE7\xE3o e se o efeito se repete em outros estudos."
      },
      referencias: [
        "pmid-15885299",
        "pmid-22422832"
      ],
      motivo_inclusao: "Fonte frequente de conclus\xF5es exageradas em ensaios; ensina a pedir teste de intera\xE7\xE3o e pr\xE9-especifica\xE7\xE3o.",
      revisao: {
        criado_em: "2026-12-16",
        revisado_em: "2026-12-17",
        ciclos: [
          3,
          5,
          9,
          12,
          13
        ],
        notas: [
          "ciclo3: escada reescrita; candidatos d1..d4 = 7/3/2/1; defini\xE7\xE3o foi para a dica 5; dica 4 separa de estrato",
          "ciclo5: d2 admite an\xE1lise interina e desfecho secund\xE1rio; d4 corrigida (pode ser pr\xE9-especificado); d1 admite: inten\xE7\xE3o, interina, vari\xE1vel, controle, aloca\xE7\xE3o",
          "ciclo9: s\xF3 reda\xE7\xE3o (ant\xEDteses, vocabul\xE1rio de IA, fechos de efeito); n\xFAmeros, refer\xEAncias e termo sem mudan\xE7a",
          "ciclo11: dica de categoria reescrita para n\xE3o ler como o nome do termo (pedido do Gabriel, 16/12/2026)",
          "ciclo12: dicas reescritas como frases completas, com verbo e artigo; conte\xFAdo, termo e refer\xEAncias sem mudan\xE7a",
          "ciclo13: lista de chutes das dicas 1 e 2 e conta do mesmo tamanho; selo do pacote; dicas 2 reescritas para abrir mais chutes do mesmo tamanho"
        ],
        selo: "f0bac18cb5f9"
      },
      ordem_sugerida: 15,
      ambiguidade: {
        concorrentes: [
          "intera\xE7\xE3o",
          "sensibilidade",
          "estrato",
          "secund\xE1ria",
          "explorat\xF3ria",
          "modera\xE7\xE3o",
          "heterogeneidade",
          "recorte",
          "covari\xE1vel",
          "regress\xE3o",
          "ajuste",
          "desfecho",
          "vari\xE1vel",
          "hip\xF3tese"
        ],
        mesmo_tamanho: 3
      }
    },
    {
      id: "pbe-029",
      jogo: "pbe",
      versao: 2,
      status: "revisado",
      termo: {
        exibicao: "Imprecis\xE3o",
        normalizado: "IMPRECISAO",
        tamanho: 10,
        separadores: [],
        classe: "substantivo"
      },
      nivel: 3,
      subtema: "s\xEDntese de evid\xEAncia",
      tags: [
        "GRADE",
        "intervalo de confian\xE7a"
      ],
      dicas: [
        {
          ordem: 1,
          tipo: "categoria",
          texto: "\xC9 um problema que pode aparecer nos n\xFAmeros de um estudo."
        },
        {
          ordem: 2,
          tipo: "funcao",
          texto: "Aparece nas limita\xE7\xF5es de artigos e em tabelas que resumem a evid\xEAncia."
        },
        {
          ordem: 3,
          tipo: "exemplo",
          texto: "Um risco relativo de 0,80 vem com intervalo de confian\xE7a de 0,40 a 1,60."
        },
        {
          ordem: 4,
          tipo: "contraste",
          texto: "Trata da largura do intervalo. Inconsist\xEAncia entre estudos e evid\xEAncia indireta s\xE3o outros dom\xEDnios."
        },
        {
          ordem: 5,
          tipo: "detalhe",
          texto: "\xC9 um dom\xEDnio do GRADE que rebaixa a certeza quando a conduta mudaria entre um limite e outro do intervalo."
        },
        {
          ordem: 6,
          tipo: "quase_entrega",
          texto: "No dicion\xE1rio, quer dizer falta de rigor ou de exatid\xE3o. Na evid\xEAncia, indica uma estimativa pouco definida."
        }
      ],
      explicacao: {
        resumo: "Incerteza de uma estimativa, vista num intervalo de confian\xE7a largo, em geral por haver poucos participantes ou poucos eventos. \xC9 um dos motivos para rebaixar a certeza no GRADE.",
        texto: [
          "Um estudo diz que um rem\xE9dio reduz o risco de AVC, com intervalo de confian\xE7a indo de 1% a 50% de redu\xE7\xE3o. Se a verdade for 50%, vale tratar todo mundo; se for 1%, talvez n\xE3o valha os efeitos colaterais. Quando a decis\xE3o muda conforme o extremo do intervalo que se imagina verdadeiro, a evid\xEAncia \xE9 imprecisa. \xC9 assim que o GRADE prop\xF5e julgar: olhar primeiro os dois limites do intervalo de confian\xE7a de 95% e rebaixar a certeza quando eles levariam a condutas diferentes [ref:pmid-21839614].",
          "H\xE1 uma armadilha: um efeito enorme vindo de poucos pacientes e poucos eventos. Mesmo com intervalo que parece bom, pode ser o caso de rebaixar. Para decidir, calcula-se quantos pacientes um ensaio cl\xEDnico bem dimensionado precisaria ter, o chamado tamanho \xF3timo de informa\xE7\xE3o [ref:pmid-21839614]."
        ],
        na_pratica: "Leia os dois extremos do intervalo de confian\xE7a e pergunte se voc\xEA trataria nos dois cen\xE1rios. Se a resposta muda, a evid\xEAncia \xE9 imprecisa, por menor que seja o p."
      },
      referencias: [
        "pmid-21839614"
      ],
      motivo_inclusao: "Dom\xEDnio do GRADE presente em toda tabela de sum\xE1rio de achados; ensina a ler os extremos do intervalo de confian\xE7a.",
      revisao: {
        criado_em: "2026-12-16",
        revisado_em: "2026-12-17",
        ciclos: [
          3,
          5,
          9,
          12,
          13
        ],
        notas: [
          "ciclo3: escada reescrita; candidatos d1..d4 = 5/3/2/2; GRADE s\xF3 aparece na dica 5, que tamb\xE9m separa do sin\xF4nimo inexatid\xE3o; dica 6 n\xE3o usa o sin\xF4nimo",
          "ciclo5: d1 ampliada; d2 reescrita; d6 sem o ant\xF4nimo contido no termo; d1 admite: amostragem, assimetria, flutua\xE7\xE3o, duplica\xE7\xE3o, correla\xE7\xE3o",
          "ciclo9: s\xF3 reda\xE7\xE3o (ant\xEDteses, vocabul\xE1rio de IA, fechos de efeito); n\xFAmeros, refer\xEAncias e termo sem mudan\xE7a",
          "ciclo12: dicas reescritas como frases completas, com verbo e artigo; conte\xFAdo, termo e refer\xEAncias sem mudan\xE7a",
          "ciclo13: lista de chutes das dicas 1 e 2 e conta do mesmo tamanho; selo do pacote"
        ],
        selo: "0545a056e4e6"
      },
      ordem_sugerida: 16,
      ambiguidade: {
        concorrentes: [
          "inconsist\xEAncia",
          "heterogeneidade",
          "vi\xE9s",
          "incerteza",
          "variabilidade",
          "erro",
          "confundimento",
          "dispers\xE3o",
          "limita\xE7\xE3o",
          "perda",
          "inexatid\xE3o",
          "duplica\xE7\xE3o"
        ],
        mesmo_tamanho: 2
      }
    },
    {
      id: "pbe-003",
      jogo: "pbe",
      versao: 2,
      status: "revisado",
      termo: {
        exibicao: "Vi\xE9s",
        normalizado: "VIES",
        tamanho: 4,
        separadores: [],
        classe: "substantivo"
      },
      nivel: 1,
      subtema: "vieses e causalidade",
      tags: [
        "validade interna",
        "risco de vi\xE9s"
      ],
      dicas: [
        {
          ordem: 1,
          tipo: "categoria",
          texto: "\xC9 um conceito b\xE1sico usado na leitura cr\xEDtica de estudos."
        },
        {
          ordem: 2,
          tipo: "funcao",
          texto: "Aparece na discuss\xE3o de quase todo artigo, quando os autores listam o que pode ter dado errado."
        },
        {
          ordem: 3,
          tipo: "exemplo",
          texto: "Acontece, por exemplo, ao comparar internados graves com volunt\xE1rios saud\xE1veis e atribuir toda a diferen\xE7a ao tratamento."
        },
        {
          ordem: 4,
          tipo: "contraste",
          texto: "Ao contr\xE1rio do erro aleat\xF3rio, n\xE3o diminui quando o n\xFAmero de participantes cresce."
        },
        {
          ordem: 5,
          tipo: "detalhe",
          texto: "\xC9 uma distor\xE7\xE3o sistem\xE1tica que puxa a estimativa sempre para o mesmo lado. Pode ser de sele\xE7\xE3o, de informa\xE7\xE3o ou de publica\xE7\xE3o."
        },
        {
          ordem: 6,
          tipo: "quase_entrega",
          texto: "Em ingl\xEAs, o nome \xE9 bias."
        }
      ],
      explicacao: {
        resumo: "Erro sistem\xE1tico que empurra o resultado de um estudo sempre para o mesmo lado, longe da verdade. Diferente do acaso, n\xE3o some quando a amostra cresce.",
        texto: [
          "Pense numa balan\xE7a que marca sempre 2 kg a mais. Pesar mil pessoas n\xE3o corrige o erro: s\xF3 deixa voc\xEA mais confiante num n\xFAmero errado. Isso \xE9 vi\xE9s. Em estudos observacionais, tr\xEAs tipos aparecem em algum grau: o de sele\xE7\xE3o, quando os grupos comparados n\xE3o s\xE3o parecidos; o de informa\xE7\xE3o, quando a exposi\xE7\xE3o ou o desfecho s\xE3o medidos errado; e o confundimento, quando um terceiro fator explica a associa\xE7\xE3o. Os autores sugerem pensar no acaso s\xF3 por \xFAltimo, porque vieses produzem resultados muito significativos e falsos [ref:pmid-11812579].",
          "Ensaios cl\xEDnicos tamb\xE9m sofrem. Numa an\xE1lise de 1.973 ensaios cl\xEDnicos, a falta de duplo-cego se associou a efeitos exagerados em 13%, em m\xE9dia, sobretudo quando o desfecho era subjetivo, como dor. Com morte e outros desfechos objetivos, quase n\xE3o houve sinal de vi\xE9s [ref:pmid-22945832]."
        ],
        na_pratica: "Antes de discutir o valor de p, pergunte se o resultado pode ser explicado por sele\xE7\xE3o, medida ou confundimento. Um p pequeno n\xE3o protege contra vi\xE9s."
      },
      referencias: [
        "pmid-11812579",
        "pmid-22945832"
      ],
      motivo_inclusao: "Conceito-base de toda leitura cr\xEDtica; aparece em qualquer ferramenta de avalia\xE7\xE3o de risco de vi\xE9s.",
      revisao: {
        criado_em: "2026-12-16",
        revisado_em: "2026-12-17",
        ciclos: [
          3,
          5,
          12,
          13
        ],
        notas: [
          "ciclo3: escada reescrita; candidatos d1..d4 = 6/3/2/1; dica 4 separa do sin\xF4nimo erro; dica 6 n\xE3o usa o sin\xF4nimo",
          "ciclo5: d2 gen\xE9rica (admite erro); d1 admite: erro, alfa, beta, moda, dado",
          "ciclo11: dica de categoria reescrita para n\xE3o ler como o nome do termo (pedido do Gabriel, 16/12/2026)",
          "ciclo12: dicas reescritas como frases completas, com verbo e artigo; conte\xFAdo, termo e refer\xEAncias sem mudan\xE7a",
          "ciclo13: lista de chutes das dicas 1 e 2 e conta do mesmo tamanho; selo do pacote"
        ],
        selo: "da209aaedb0c"
      },
      ordem_sugerida: 17,
      ambiguidade: {
        concorrentes: [
          "erro",
          "limita\xE7\xE3o",
          "confundimento",
          "acaso",
          "perda",
          "falha",
          "distor\xE7\xE3o",
          "desvio",
          "ru\xEDdo",
          "imprecis\xE3o",
          "confus\xE3o"
        ],
        mesmo_tamanho: 1
      }
    },
    {
      id: "pbe-017",
      jogo: "pbe",
      versao: 2,
      status: "revisado",
      termo: {
        exibicao: "Letalidade",
        normalizado: "LETALIDADE",
        tamanho: 10,
        separadores: [],
        classe: "substantivo"
      },
      nivel: 2,
      subtema: "medidas de frequ\xEAncia",
      tags: [
        "vigil\xE2ncia",
        "mortalidade"
      ],
      dicas: [
        {
          ordem: 1,
          tipo: "categoria",
          texto: "\xC9 um n\xFAmero acompanhado em boletins epidemiol\xF3gicos."
        },
        {
          ordem: 2,
          tipo: "funcao",
          texto: "Aparece em manchetes no in\xEDcio de epidemias e em compara\xE7\xF5es entre pa\xEDses."
        },
        {
          ordem: 3,
          tipo: "exemplo",
          texto: "O n\xFAmero fica superestimado quando muitos casos leves n\xE3o s\xE3o testados nem notificados."
        },
        {
          ordem: 4,
          tipo: "contraste",
          texto: "P\xF5e no denominador s\xF3 quem tem a doen\xE7a e deixa de fora o resto da popula\xE7\xE3o."
        },
        {
          ordem: 5,
          tipo: "detalhe",
          texto: "\xC9 a propor\xE7\xE3o de mortes entre as pessoas que t\xEAm a doen\xE7a e serve para medir gravidade."
        },
        {
          ordem: 6,
          tipo: "quase_entrega",
          texto: "Em ingl\xEAs, o nome \xE9 case fatality rate."
        }
      ],
      explicacao: {
        resumo: "Propor\xE7\xE3o de pessoas com uma doen\xE7a que morrem por ela num per\xEDodo. Mede o quanto a doen\xE7a \xE9 grave para quem a tem.",
        texto: [
          "A conta parece simples: mortes divididas por casos. Se 100 pessoas pegam uma doen\xE7a e 5 morrem, a letalidade \xE9 5%. O problema est\xE1 no denominador: quem conta como caso? No come\xE7o da COVID-19, testavam-se sobretudo os doentes graves. Com os casos confirmados at\xE9 abril de 2020, a letalidade bruta estimada no Canad\xE1 foi de 4,9% [ref:pmid-32444481].",
          "Quando os autores consideraram que menos da metade dos casos era notificada, a estimativa caiu para cerca de 1,6% no Canad\xE1 e 1,8% nos Estados Unidos. A mensagem deles \xE9 que medir a subnotifica\xE7\xE3o d\xE1 uma ideia mais fiel de qu\xE3o grave a doen\xE7a \xE9 [ref:pmid-32444481]. O atraso entre adoecer e morrer tamb\xE9m distorce a conta, para o lado oposto."
        ],
        na_pratica: "No come\xE7o de um surto, a letalidade engana para os dois lados: testar s\xF3 os graves a infla, e o atraso entre caso e morte a reduz. Confira o denominador antes de comparar n\xFAmeros entre pa\xEDses."
      },
      referencias: [
        "pmid-32444481"
      ],
      motivo_inclusao: "Medida de gravidade citada em todo surto; ensina a separar letalidade de mortalidade e a olhar o denominador.",
      revisao: {
        criado_em: "2026-12-16",
        revisado_em: "2026-12-17",
        ciclos: [
          3,
          5,
          9,
          12,
          13
        ],
        notas: [
          "ciclo3: escada reescrita; candidatos d1..d4 = 5/3/2/1; defini\xE7\xE3o foi para a dica 5",
          "ciclo5: d4 sem o nome da medida irm\xE3 (vazamento de trecho); na_pratica corrigida (atraso reduz, testar s\xF3 graves infla); d1 admite: incid\xEAncia, natalidade, ocorr\xEAncia, percentual, interna\xE7\xE3o",
          "ciclo9: s\xF3 reda\xE7\xE3o (ant\xEDteses, vocabul\xE1rio de IA, fechos de efeito); n\xFAmeros, refer\xEAncias e termo sem mudan\xE7a",
          "ciclo12: dicas reescritas como frases completas, com verbo e artigo; conte\xFAdo, termo e refer\xEAncias sem mudan\xE7a",
          "ciclo13: lista de chutes das dicas 1 e 2 e conta do mesmo tamanho; selo do pacote"
        ],
        selo: "535d39fcea35"
      },
      ordem_sugerida: 18,
      ambiguidade: {
        concorrentes: [
          "mortalidade",
          "incid\xEAncia",
          "preval\xEAncia",
          "transmissibilidade",
          "cont\xE1gio",
          "casos",
          "\xF3bitos",
          "interna\xE7\xF5es",
          "gravidade",
          "positividade",
          "morbidade",
          "fatalidade"
        ],
        mesmo_tamanho: 2
      }
    },
    {
      id: "pbe-039",
      jogo: "pbe",
      versao: 1,
      status: "revisado",
      termo: {
        exibicao: "Protocolo",
        normalizado: "PROTOCOLO",
        tamanho: 9,
        separadores: [],
        classe: "substantivo"
      },
      nivel: 1,
      subtema: "planejamento de pesquisa",
      tags: [
        "ensaio cl\xEDnico",
        "transpar\xEAncia"
      ],
      dicas: [
        {
          ordem: 1,
          tipo: "categoria",
          texto: "\xC9 um documento usado em pesquisa cl\xEDnica."
        },
        {
          ordem: 2,
          tipo: "funcao",
          texto: "\xC9 escrito antes de o estudo come\xE7ar e costuma passar por um comit\xEA de \xE9tica."
        },
        {
          ordem: 3,
          tipo: "exemplo",
          texto: "Um modelo internacional lista 33 itens que esse documento deve conter."
        },
        {
          ordem: 4,
          tipo: "contraste",
          texto: "N\xE3o \xE9 o artigo com os resultados: descreve o que se planeja fazer, antes de qualquer dado."
        },
        {
          ordem: 5,
          tipo: "detalhe",
          texto: "Serve de base para planejar, conduzir, relatar e avaliar um ensaio cl\xEDnico, e as vers\xF5es costumam ser numeradas e datadas."
        },
        {
          ordem: 6,
          tipo: "quase_entrega",
          texto: "A diretriz SPIRIT define o conte\xFAdo m\xEDnimo desse documento para ensaios cl\xEDnicos."
        }
      ],
      explicacao: {
        resumo: "Documento que descreve por inteiro o que se planeja fazer num estudo, escrito antes de coletar os dados. Serve de base para conduzir e avaliar o estudo.",
        texto: [
          "O protocolo funciona como a receita escrita antes de cozinhar: quem vai participar, o que cada grupo recebe, qual o desfecho principal e como os dados ser\xE3o analisados. Como foi registrado antes, ele permite checar depois se os autores fizeram o que prometeram ou mudaram o plano ao ver os resultados. Por isso o protocolo \xE9 a base para planejar, conduzir, relatar e avaliar um ensaio cl\xEDnico [ref:pmid-23295957].",
          "Como os protocolos variavam muito em qualidade, a declara\xE7\xE3o SPIRIT 2013 prop\xF4s uma lista de 33 itens que todo protocolo de ensaio cl\xEDnico deveria conter. Ela diz o que descrever, sem ditar como desenhar o estudo, e busca dar mais transpar\xEAncia para pesquisadores, participantes, comit\xEAs de \xE9tica, revistas e reguladores [ref:pmid-23295957]."
        ],
        na_pratica: "Ao ler um ensaio cl\xEDnico, procure o protocolo ou o registro e compare os desfechos planejados com os relatados. Mudan\xE7a sem explica\xE7\xE3o \xE9 sinal de alerta."
      },
      referencias: [
        "pmid-23295957"
      ],
      motivo_inclusao: "Leitura cr\xEDtica come\xE7a por comparar o planejado com o publicado; o termo abre o tema de registro e troca de desfechos.",
      revisao: {
        criado_em: "2026-12-17",
        revisado_em: "2026-12-17",
        ciclos: [
          13
        ],
        notas: [
          "ciclo13: desafio novo, escrito com a regra do tamanho; refer\xEAncia conferida no PubMed"
        ],
        selo: "a5161ff0999f"
      },
      ambiguidade: {
        concorrentes: [
          "projeto",
          "consentimento",
          "termo",
          "cronograma",
          "or\xE7amento",
          "formul\xE1rio",
          "registro",
          "parecer",
          "relat\xF3rio",
          "question\xE1rio",
          "edital",
          "proposta",
          "plano"
        ],
        mesmo_tamanho: 2
      },
      ordem_sugerida: 19
    },
    {
      id: "pbe-001",
      jogo: "pbe",
      versao: 3,
      status: "revisado",
      termo: {
        exibicao: "Cegamento",
        normalizado: "CEGAMENTO",
        tamanho: 9,
        separadores: [],
        classe: "substantivo"
      },
      nivel: 1,
      subtema: "ensaios cl\xEDnicos",
      tags: [
        "risco de vi\xE9s",
        "desenho de estudo"
      ],
      dicas: [
        {
          ordem: 1,
          tipo: "categoria",
          texto: "\xC9 um termo que aparece na se\xE7\xE3o de m\xE9todos de um ensaio cl\xEDnico."
        },
        {
          ordem: 2,
          tipo: "funcao",
          texto: "Quem avalia a qualidade de um ensaio cl\xEDnico confere se isso foi feito e com quem."
        },
        {
          ordem: 3,
          tipo: "exemplo",
          texto: "Com desfecho objetivo, como morte, a falta disso pesa pouco. Com dor ou fun\xE7\xE3o, pesa muito."
        },
        {
          ordem: 4,
          tipo: "contraste",
          texto: "Muita gente confunde isso com o sigilo da aloca\xE7\xE3o, que protege a sequ\xEAncia antes de a pessoa entrar no estudo."
        },
        {
          ordem: 5,
          tipo: "detalhe",
          texto: "Impede que participante, equipe ou avaliador saiba o que cada pessoa recebeu. Pode ser simples, duplo ou triplo."
        },
        {
          ordem: 6,
          tipo: "quase_entrega",
          texto: "Em ingl\xEAs, o nome \xE9 blinding. Tamb\xE9m se diz mascaramento."
        }
      ],
      explicacao: {
        resumo: "Manter participantes, equipe ou avaliadores sem saber quem recebeu qual tratamento, para que isso n\xE3o mude o cuidado nem a forma de medir os resultados.",
        texto: [
          "Se o fisioterapeuta sabe que o paciente recebeu o tratamento novo, pode, sem querer, achar que ele melhorou mais. O cegamento esconde essa informa\xE7\xE3o de quem n\xE3o deve saber: participantes, profissionais ou quem mede o desfecho. Ele reduz a avalia\xE7\xE3o diferente entre os grupos e tamb\xE9m evita cuidados extras para um lado s\xF3. R\xF3tulos como duplo-cego s\xE3o usados de jeitos diferentes, por isso o artigo deveria dizer quem foi cegado e como. Com desfecho objetivo, como morte, sobra pouco espa\xE7o para vi\xE9s [ref:pmid-11879884].",
          "O custo de n\xE3o cegar aparece nos n\xFAmeros. Numa revis\xE3o de 21 ensaios cl\xEDnicos que mediram o mesmo desfecho com avaliadores cegos e n\xE3o cegos, os n\xE3o cegos exageraram o efeito em 36%, em m\xE9dia. Bastou classificar diferente cerca de 3% dos pacientes [ref:pmid-22371859]."
        ],
        na_pratica: "Ao ler um ensaio cl\xEDnico, procure quem estava cego; o r\xF3tulo duplo-cego sozinho diz pouco. Desfecho subjetivo, como dor ou fun\xE7\xE3o, medido por quem sabia o grupo pede desconfian\xE7a do tamanho do efeito."
      },
      referencias: [
        "pmid-11879884",
        "pmid-22371859"
      ],
      motivo_inclusao: "Aparece em quase todo ensaio cl\xEDnico e \xE9 dom\xEDnio das ferramentas de risco de vi\xE9s; ensina a perguntar quem sabia o qu\xEA.",
      revisao: {
        criado_em: "2026-12-16",
        revisado_em: "2026-12-17",
        ciclos: [
          3,
          5,
          9,
          12,
          13
        ],
        notas: [
          "ciclo3: escada reescrita; candidatos d1..d4 = 7/4/2/1; defini\xE7\xE3o foi para a dica 5; dica 3 virou caracter\xEDstica (desfecho objetivo x subjetivo)",
          "ciclo5: d2 sem CONSORT nem risco de vi\xE9s (admite protocolo); d1 admite: protocolo, regress\xE3o, vari\xE2ncia, intervalo, par\xE2metro",
          "ciclo9: s\xF3 reda\xE7\xE3o (ant\xEDteses, vocabul\xE1rio de IA, fechos de efeito); n\xFAmeros, refer\xEAncias e termo sem mudan\xE7a",
          "ciclo11: dica de categoria reescrita para n\xE3o ler como o nome do termo (pedido do Gabriel, 16/12/2026)",
          "ciclo12: dicas reescritas como frases completas, com verbo e artigo; conte\xFAdo, termo e refer\xEAncias sem mudan\xE7a",
          "ciclo13: lista de chutes das dicas 1 e 2 e conta do mesmo tamanho; selo do pacote"
        ],
        selo: "bfb6db99c3b3"
      },
      ordem_sugerida: 20,
      ambiguidade: {
        concorrentes: [
          "randomiza\xE7\xE3o",
          "aloca\xE7\xE3o",
          "mascaramento",
          "sigilo",
          "blindagem",
          "estratifica\xE7\xE3o",
          "sele\xE7\xE3o",
          "recrutamento",
          "consentimento",
          "aleatoriza\xE7\xE3o",
          "pareamento",
          "oculta\xE7\xE3o"
        ],
        mesmo_tamanho: 2
      }
    },
    {
      id: "pbe-015",
      jogo: "pbe",
      versao: 2,
      status: "revisado",
      termo: {
        exibicao: "Heterogeneidade",
        normalizado: "HETEROGENEIDADE",
        tamanho: 15,
        separadores: [],
        classe: "substantivo"
      },
      nivel: 2,
      subtema: "s\xEDntese de evid\xEAncia",
      tags: [
        "revis\xE3o sistem\xE1tica",
        "GRADE"
      ],
      dicas: [
        {
          ordem: 1,
          tipo: "categoria",
          texto: "\xC9 um conceito usado ao julgar um conjunto de resultados de pesquisa."
        },
        {
          ordem: 2,
          tipo: "funcao",
          texto: "Aparece em revis\xF5es sistem\xE1ticas, nos resultados e na lista de limita\xE7\xF5es."
        },
        {
          ordem: 3,
          tipo: "exemplo",
          texto: "No gr\xE1fico de floresta, uns estudos mostram benef\xEDcio grande e outros n\xE3o mostram efeito nenhum."
        },
        {
          ordem: 4,
          tipo: "contraste",
          texto: "Trata da discord\xE2ncia entre os estudos. A imprecis\xE3o de cada um \xE9 um problema \xE0 parte."
        },
        {
          ordem: 5,
          tipo: "detalhe",
          texto: "\xC9 a varia\xE7\xE3o entre os resultados dos estudos al\xE9m do que o acaso explicaria. O I\xB2 estima a fra\xE7\xE3o da varia\xE7\xE3o total que ela explica."
        },
        {
          ordem: 6,
          tipo: "quase_entrega",
          texto: "\xC9 o contr\xE1rio de estudos que concordam entre si. No GRADE, entra no dom\xEDnio da inconsist\xEAncia."
        }
      ],
      explicacao: {
        resumo: "Quando os estudos de uma revis\xE3o discordam entre si mais do que o acaso explicaria. Sinal de que podem estar medindo coisas diferentes.",
        texto: [
          "Imagine cinco estudos sobre o mesmo rem\xE9dio: dois mostram grande benef\xEDcio, dois nenhum efeito e um mostra dano. Juntar tudo num n\xFAmero m\xE9dio esconde essa briga. Quanto mais os estudos discordam, mais dif\xEDcil \xE9 tirar uma conclus\xE3o geral. A estat\xEDstica I\xB2 mede isso: diz qual parte da varia\xE7\xE3o entre os resultados vem de diferen\xE7as reais entre os estudos, e n\xE3o do acaso. Ela vai de 0% a 100% e, ao contr\xE1rio do teste cl\xE1ssico, n\xE3o depende de quantos estudos entraram [ref:pmid-12111919].",
          "No GRADE, discord\xE2ncia grande e sem explica\xE7\xE3o \xE9 motivo para rebaixar a certeza, sobretudo quando uns estudos mostram benef\xEDcio e outros nenhum efeito ou dano. Para entender a discord\xE2ncia, os autores devem testar poucas hip\xF3teses definidas antes, sobre pacientes, doses, desfechos e m\xE9todos [ref:pmid-21803546]."
        ],
        na_pratica: "Com I\xB2 alto, pergunte por que os estudos discordam. Antes de confiar no losango do gr\xE1fico de floresta, veja se diferen\xE7as de popula\xE7\xE3o, dose ou m\xE9todo explicam a dispers\xE3o."
      },
      referencias: [
        "pmid-12111919",
        "pmid-21803546"
      ],
      motivo_inclusao: "Aparece em toda metan\xE1lise e no GRADE; ensina a desconfiar de estimativa agrupada de estudos que discordam.",
      revisao: {
        criado_em: "2026-12-16",
        revisado_em: "2026-12-17",
        ciclos: [
          3,
          5,
          9,
          12,
          13
        ],
        notas: [
          "ciclo3: escada reescrita; candidatos d1..d4 = 4/3/1/1; dica 1 ampliada; poucos termos de 15 casas na \xE1rea, ver relat\xF3rio",
          "ciclo5: d1 ampliada (resolvido na d1); d5 corrigida (I\xB2 estima a fra\xE7\xE3o da varia\xE7\xE3o); d6 sem o ant\xF4nimo homogeneidade; d1 admite: comparabilidade, verossimilhan\xE7a, superestimativa, permutabilidade, previsibilidade",
          "ciclo9: s\xF3 reda\xE7\xE3o (ant\xEDteses, vocabul\xE1rio de IA, fechos de efeito); n\xFAmeros, refer\xEAncias e termo sem mudan\xE7a",
          "ciclo12: dicas reescritas como frases completas, com verbo e artigo; conte\xFAdo, termo e refer\xEAncias sem mudan\xE7a",
          "ciclo13: lista de chutes das dicas 1 e 2 e conta do mesmo tamanho; selo do pacote"
        ],
        selo: "58ef02d03c20"
      },
      ordem_sugerida: 21,
      ambiguidade: {
        concorrentes: [
          "consist\xEAncia",
          "certeza",
          "imprecis\xE3o",
          "inconsist\xEAncia",
          "vi\xE9s",
          "qualidade",
          "robustez",
          "precis\xE3o",
          "evid\xEAncia",
          "confiabilidade",
          "validade",
          "comparabilidade"
        ],
        mesmo_tamanho: 1
      }
    },
    {
      id: "pbe-030",
      jogo: "pbe",
      versao: 3,
      status: "revisado",
      termo: {
        exibicao: "Regress\xE3o",
        normalizado: "REGRESSAO",
        tamanho: 9,
        separadores: [],
        classe: "substantivo"
      },
      nivel: 3,
      subtema: "vieses e causalidade",
      tags: [
        "regress\xE3o \xE0 m\xE9dia",
        "medidas repetidas"
      ],
      dicas: [
        {
          ordem: 1,
          tipo: "categoria",
          texto: "\xC9 um termo usado em estat\xEDstica quando se discute a varia\xE7\xE3o de medidas."
        },
        {
          ordem: 2,
          tipo: "funcao",
          texto: "Aparece na discuss\xE3o de estudos que medem as mesmas pessoas duas vezes, antes e depois."
        },
        {
          ordem: 3,
          tipo: "exemplo",
          texto: "Pacientes recrutados por press\xE3o muito alta melhoram na consulta seguinte, mesmo sem tratamento."
        },
        {
          ordem: 4,
          tipo: "contraste",
          texto: "Acontece pela varia\xE7\xE3o natural e pelo erro de medida, sem efeito do tratamento nem efeito placebo."
        },
        {
          ordem: 5,
          tipo: "detalhe",
          texto: "Descreve como valores extremos numa primeira medida tendem a ficar mais perto do centro na medida seguinte."
        },
        {
          ordem: 6,
          tipo: "quase_entrega",
          texto: "No nome completo do fen\xF4meno, a palavra vem seguida de \xE0 m\xE9dia."
        }
      ],
      explicacao: {
        resumo: "Tend\xEAncia de uma medida muito alta ou muito baixa ser seguida por outra mais perto da m\xE9dia, s\xF3 por varia\xE7\xE3o natural. Pode parecer efeito de tratamento.",
        texto: [
          "Um paciente chega com press\xE3o de 180 num dia ruim. Na semana seguinte, sem fazer nada, mede 150. Parte da queda \xE9 s\xF3 a press\xE3o voltando ao normal dela: valores extremos costumam ser seguidos por valores mais comuns. Isso \xE9 regress\xE3o \xE0 m\xE9dia, um fen\xF4meno estat\xEDstico que faz varia\xE7\xE3o natural em medidas repetidas parecer mudan\xE7a real [ref:pmid-15333621].",
          "O efeito aumenta quando a medida tem muito erro e quando s\xF3 se reavaliam pessoas escolhidas por terem um valor inicial alto. Os autores dizem que ele aparece sempre que h\xE1 medidas repetidas e deve ser lembrado como explica\xE7\xE3o poss\xEDvel para qualquer mudan\xE7a. Um grupo controle e uma an\xE1lise adequada ajudam a separar o efeito real do efeito da regress\xE3o [ref:pmid-15333621]."
        ],
        na_pratica: "Estudo sem grupo controle que recruta pessoas com valor alto de press\xE3o, glicemia ou dor quase sempre mostra melhora. Sem comparador, parte dessa melhora \xE9 regress\xE3o \xE0 m\xE9dia."
      },
      referencias: [
        "pmid-15333621"
      ],
      motivo_inclusao: "Explica melhoras aparentes em estudos antes e depois; ensina por que o grupo controle \xE9 indispens\xE1vel.",
      revisao: {
        criado_em: "2026-12-16",
        revisado_em: "2026-12-17",
        ciclos: [
          3,
          5,
          9,
          12,
          13
        ],
        notas: [
          "ciclo3: escada reescrita; candidatos d1..d4 = 6/4/2/2; dica 1 ampliada; defini\xE7\xE3o foi para a dica 5",
          "ciclo5: d2 reescrita (admite vari\xE2ncia); d1 admite: vari\xE2ncia, dispers\xE3o, amplitude, oscila\xE7\xE3o, tend\xEAncia",
          "ciclo9: s\xF3 reda\xE7\xE3o (ant\xEDteses, vocabul\xE1rio de IA, fechos de efeito); n\xFAmeros, refer\xEAncias e termo sem mudan\xE7a",
          "ciclo11: dica de categoria reescrita para n\xE3o ler como o nome do termo (pedido do Gabriel, 16/12/2026)",
          "ciclo12: dicas reescritas como frases completas, com verbo e artigo; conte\xFAdo, termo e refer\xEAncias sem mudan\xE7a",
          "ciclo13: lista de chutes das dicas 1 e 2 e conta do mesmo tamanho; selo do pacote"
        ],
        selo: "92890161b044"
      },
      ordem_sugerida: 22,
      ambiguidade: {
        concorrentes: [
          "variabilidade",
          "vari\xE2ncia",
          "concord\xE2ncia",
          "reprodutibilidade",
          "confiabilidade",
          "correla\xE7\xE3o",
          "dispers\xE3o",
          "erro",
          "desvio",
          "m\xE9dia",
          "flutua\xE7\xE3o"
        ],
        mesmo_tamanho: 3
      }
    },
    {
      id: "pbe-031",
      jogo: "pbe",
      versao: 2,
      status: "revisado",
      termo: {
        exibicao: "Mortalidade",
        normalizado: "MORTALIDADE",
        tamanho: 11,
        separadores: [],
        classe: "substantivo"
      },
      nivel: 1,
      subtema: "medidas de frequ\xEAncia",
      tags: [
        "\xF3bito",
        "desfecho",
        "rastreamento"
      ],
      dicas: [
        {
          ordem: 1,
          tipo: "categoria",
          texto: "\xC9 um n\xFAmero usado para comparar a sa\xFAde de pa\xEDses e de grupos."
        },
        {
          ordem: 2,
          tipo: "funcao",
          texto: "Aparece em boletins oficiais, em s\xE9ries hist\xF3ricas e em compara\xE7\xF5es entre estados."
        },
        {
          ordem: 3,
          tipo: "exemplo",
          texto: "Ensaios cl\xEDnicos de rastreamento de c\xE2ncer relatam esse n\xFAmero pela doen\xE7a rastreada e tamb\xE9m no total."
        },
        {
          ordem: 4,
          tipo: "contraste",
          texto: "O denominador \xE9 toda a popula\xE7\xE3o em risco no per\xEDodo, doente ou n\xE3o."
        },
        {
          ordem: 5,
          tipo: "detalhe",
          texto: "Mede a frequ\xEAncia de \xF3bitos numa popula\xE7\xE3o num per\xEDodo. Na vers\xE3o geral, basta saber se e quando a pessoa morreu."
        },
        {
          ordem: 6,
          tipo: "quase_entrega",
          texto: "\xC9 uma taxa de \xF3bitos. Na vers\xE3o infantil, \xE9 um term\xF4metro cl\xE1ssico da sa\xFAde de um pa\xEDs."
        }
      ],
      explicacao: {
        resumo: "Frequ\xEAncia de mortes numa popula\xE7\xE3o num per\xEDodo. Pode contar todas as causas ou uma causa espec\xEDfica, e o denominador \xE9 toda a popula\xE7\xE3o, doente ou n\xE3o.",
        texto: [
          "Um ensaio cl\xEDnico de rastreamento de c\xE2ncer de mama costuma medir quantas mulheres morreram de c\xE2ncer de mama em cada grupo. Parece a medida certa, mas ela depende de acertar a causa de cada morte, e isso nem sempre \xE9 f\xE1cil. J\xE1 a mortalidade por todas as causas s\xF3 exige saber quem morreu e quando [ref:pmid-11830606].",
          "Black e colaboradores compararam as duas medidas em 12 ensaios cl\xEDnicos de rastreamento, com mamografia, sangue oculto nas fezes e radiografia de t\xF3rax. Em 5 deles, as duas apontaram para lados opostos: em 4 desses, morreu-se menos da doen\xE7a rastreada, mas o total de mortes ficou igual ou maior. Ao todo, 7 dos 12 ensaios cl\xEDnicos mostraram essa incoer\xEAncia. Como a mortalidade geral n\xE3o depende de classificar a causa, os autores recomendam sempre olhar para ela [ref:pmid-11830606]."
        ],
        na_pratica: "Quando um ensaio cl\xEDnico comemora queda da mortalidade por uma causa, procure a mortalidade geral. Se ela n\xE3o se mexe, desconfie: a causa da morte pode ter sido classificada de forma enviesada."
      },
      referencias: [
        "pmid-11830606"
      ],
      motivo_inclusao: "Medida b\xE1sica de epidemiologia e desfecho duro de ensaios; ensina a separar mortalidade geral, espec\xEDfica e letalidade.",
      revisao: {
        criado_em: "2026-12-16",
        revisado_em: "2026-12-17",
        ciclos: [
          3,
          5,
          9,
          12,
          13
        ],
        notas: [
          "ciclo3: escada reescrita; candidatos d1..d4 = 5/3/1/1; saiu o por mil nascidos vivos sem fonte; defini\xE7\xE3o foi para a dica 5",
          "ciclo5: d2 admite preval\xEAncia e expectativa; d4 sem o nome da medida irm\xE3 (vazamento de trecho); d1 admite: preval\xEAncia, expectativa, longevidade, fecundidade, desnutri\xE7\xE3o",
          "ciclo9: s\xF3 reda\xE7\xE3o (ant\xEDteses, vocabul\xE1rio de IA, fechos de efeito); n\xFAmeros, refer\xEAncias e termo sem mudan\xE7a",
          "ciclo12: dicas reescritas como frases completas, com verbo e artigo; conte\xFAdo, termo e refer\xEAncias sem mudan\xE7a",
          "ciclo13: lista de chutes das dicas 1 e 2 e conta do mesmo tamanho; selo do pacote"
        ],
        selo: "6a80a6c4691e"
      },
      ordem_sugerida: 23,
      ambiguidade: {
        concorrentes: [
          "incid\xEAncia",
          "preval\xEAncia",
          "letalidade",
          "natalidade",
          "morbidade",
          "longevidade",
          "expectativa",
          "fecundidade",
          "taxa",
          "\xEDndice",
          "coeficiente"
        ],
        mesmo_tamanho: 5
      }
    },
    {
      id: "pbe-040",
      jogo: "pbe",
      versao: 1,
      status: "revisado",
      termo: {
        exibicao: "Valida\xE7\xE3o",
        normalizado: "VALIDACAO",
        tamanho: 9,
        separadores: [],
        classe: "substantivo"
      },
      nivel: 2,
      subtema: "instrumentos e modelos",
      tags: [
        "predi\xE7\xE3o",
        "escalas"
      ],
      dicas: [
        {
          ordem: 1,
          tipo: "categoria",
          texto: "\xC9 uma etapa de pesquisa com instrumentos e modelos."
        },
        {
          ordem: 2,
          tipo: "funcao",
          texto: "Aparece em estudos de escalas, question\xE1rios e escores de risco, depois da fase de cria\xE7\xE3o."
        },
        {
          ordem: 3,
          tipo: "exemplo",
          texto: "Quando \xE9 feita em outra popula\xE7\xE3o, com dados que n\xE3o serviram para construir o modelo, recebe o nome de externa."
        },
        {
          ordem: 4,
          tipo: "contraste",
          texto: "N\xE3o \xE9 a cria\xE7\xE3o do instrumento: \xE9 a etapa que confere se ele mede ou prev\xEA o que promete."
        },
        {
          ordem: 5,
          tipo: "detalhe",
          texto: "\xC9 o conjunto de an\xE1lises que testa o desempenho de um instrumento ou modelo, como a calibra\xE7\xE3o e a discrimina\xE7\xE3o."
        },
        {
          ordem: 6,
          tipo: "quase_entrega",
          texto: "\xC9 a etapa que d\xE1 a uma escala o selo de pronta para uso, com propriedades conhecidas."
        }
      ],
      explicacao: {
        resumo: "Etapa em que se testa, com dados novos, se um instrumento ou modelo mede ou prev\xEA o que promete, de prefer\xEAncia noutra popula\xE7\xE3o.",
        texto: [
          "Um escore de risco criado com pacientes de um hospital pode funcionar muito bem ali e falhar noutro lugar. \xC9 como uma roupa feita sob medida: veste perfeitamente quem serviu de modelo, mas pode n\xE3o servir em outra pessoa. A valida\xE7\xE3o testa o modelo em pacientes que n\xE3o serviram para constru\xED-lo. Quando esses pacientes v\xEAm de outro lugar ou de outra \xE9poca, chama-se valida\xE7\xE3o externa.",
          "Nessa etapa, um ponto costuma ser esquecido: a calibra\xE7\xE3o, que mostra se os riscos previstos batem com o que acontece. Um modelo mal calibrado pode enganar e prejudicar decis\xF5es cl\xEDnicas. As curvas de calibra\xE7\xE3o da valida\xE7\xE3o externa precisam de amostras grandes, e, se o desempenho cair, o modelo pode precisar de atualiza\xE7\xE3o antes do uso [ref:pmid-31842878]."
        ],
        na_pratica: "Desconfie de escore testado s\xF3 nos dados em que foi criado. Procure ao menos uma valida\xE7\xE3o externa numa popula\xE7\xE3o parecida com a sua."
      },
      referencias: [
        "pmid-31842878"
      ],
      motivo_inclusao: "Escalas e escores chegam \xE0 pr\xE1tica sem teste fora da amostra de origem; ensina a pedir valida\xE7\xE3o externa.",
      revisao: {
        criado_em: "2026-12-17",
        revisado_em: "2026-12-17",
        ciclos: [
          13
        ],
        notas: [
          "ciclo13: desafio novo, escrito com a regra do tamanho; refer\xEAncia conferida no PubMed"
        ],
        selo: "ec9c36116afb"
      },
      ambiguidade: {
        concorrentes: [
          "tradu\xE7\xE3o",
          "adapta\xE7\xE3o",
          "aplica\xE7\xE3o",
          "calibra\xE7\xE3o",
          "padroniza\xE7\xE3o",
          "testagem",
          "confiabilidade",
          "avalia\xE7\xE3o",
          "pilotagem",
          "revis\xE3o",
          "aprova\xE7\xE3o",
          "aferi\xE7\xE3o"
        ],
        mesmo_tamanho: 5
      },
      ordem_sugerida: 24
    },
    {
      id: "pbe-024",
      jogo: "pbe",
      versao: 2,
      status: "revisado",
      termo: {
        exibicao: "Transversal",
        normalizado: "TRANSVERSAL",
        tamanho: 11,
        separadores: [],
        classe: "adjetivo"
      },
      nivel: 2,
      subtema: "desenho de estudos",
      tags: [
        "estudo observacional",
        "preval\xEAncia"
      ],
      dicas: [
        {
          ordem: 1,
          tipo: "categoria",
          texto: "\xC9 um adjetivo usado para classificar desenhos de pesquisa."
        },
        {
          ordem: 2,
          tipo: "funcao",
          texto: "Aparece no t\xEDtulo e nos m\xE9todos de muitos artigos observacionais publicados no Brasil."
        },
        {
          ordem: 3,
          tipo: "exemplo",
          texto: "Um inqu\xE9rito nacional entrevista e examina adultos num \xFAnico m\xEAs do ano."
        },
        {
          ordem: 4,
          tipo: "contraste",
          texto: "Ao contr\xE1rio da coorte, n\xE3o acompanha ningu\xE9m no tempo. Ao contr\xE1rio do caso-controle, n\xE3o seleciona pelo desfecho."
        },
        {
          ordem: 5,
          tipo: "detalhe",
          texto: "Descreve o estudo que mede exposi\xE7\xE3o e desfecho de cada participante no mesmo momento, uma \xFAnica vez, e estima preval\xEAncia."
        },
        {
          ordem: 6,
          tipo: "quase_entrega",
          texto: "Tamb\xE9m se diz seccional. Em ingl\xEAs, o termo \xE9 cross-sectional."
        }
      ],
      explicacao: {
        resumo: "Estudo que mede exposi\xE7\xE3o e desfecho ao mesmo tempo, numa \xFAnica ocasi\xE3o, como uma foto. Estima preval\xEAncia, mas n\xE3o mostra o que veio primeiro.",
        texto: [
          "Imagine uma pesquisa que, num s\xF3 dia, pergunta a mil adultos quanto exerc\xEDcio fazem e mede se t\xEAm depress\xE3o. Isso \xE9 um estudo transversal: exposi\xE7\xE3o e desfecho medidos ao mesmo tempo. Os participantes entram por crit\xE9rios gerais, n\xE3o por estarem doentes, como no caso-controle, nem por estarem expostos, como na coorte. \xC9 r\xE1pido e barato e serve para estimar a preval\xEAncia e calcular raz\xF5es de chances [ref:pmid-27293245].",
          "O limite est\xE1 no tempo. Se quem tem depress\xE3o faz menos exerc\xEDcio, foi a falta de exerc\xEDcio que trouxe a depress\xE3o, ou a depress\xE3o que tirou a vontade de se exercitar? Com uma \xFAnica medida, \xE9 dif\xEDcil tirar conclus\xF5es causais [ref:pmid-27293245]. Sem grupo de compara\xE7\xE3o, um estudo descritivo nem sequer permite falar em associa\xE7\xE3o [ref:pmid-11809274]."
        ],
        na_pratica: "Associa\xE7\xE3o em estudo transversal n\xE3o diz o que veio primeiro. Uma exposi\xE7\xE3o medida hoje pode ser consequ\xEAncia do desfecho, como quem muda a dieta depois do diagn\xF3stico."
      },
      referencias: [
        "pmid-27293245",
        "pmid-11809274"
      ],
      motivo_inclusao: "Desenho mais comum em inqu\xE9ritos e trabalhos de conclus\xE3o; ensina o limite da temporalidade.",
      revisao: {
        criado_em: "2026-12-16",
        revisado_em: "2026-12-17",
        ciclos: [
          3,
          5,
          9,
          12,
          13
        ],
        notas: [
          "ciclo3: escada reescrita; candidatos d1..d4 = 6/3/1/1; defini\xE7\xE3o foi para a dica 5; mantido como adjetivo substantivado (D-14)",
          "ciclo5: sem mudan\xE7a nas dicas; d1 admite: prospectivo, qualitativo, randomizado, comparativo, unic\xEAntrico",
          "ciclo9: s\xF3 reda\xE7\xE3o (ant\xEDteses, vocabul\xE1rio de IA, fechos de efeito); n\xFAmeros, refer\xEAncias e termo sem mudan\xE7a",
          "ciclo12: dicas reescritas como frases completas, com verbo e artigo; conte\xFAdo, termo e refer\xEAncias sem mudan\xE7a",
          "ciclo13: lista de chutes das dicas 1 e 2 e conta do mesmo tamanho; selo do pacote"
        ],
        selo: "333d304bcf3b"
      },
      ordem_sugerida: 25,
      ambiguidade: {
        concorrentes: [
          "longitudinal",
          "prospectivo",
          "retrospectivo",
          "descritivo",
          "anal\xEDtico",
          "ecol\xF3gico",
          "observacional",
          "seccional",
          "comparativo",
          "multic\xEAntrico",
          "populacional"
        ],
        mesmo_tamanho: 2
      }
    },
    {
      id: "pbe-002",
      jogo: "pbe",
      versao: 3,
      status: "revisado",
      termo: {
        exibicao: "Placebo",
        normalizado: "PLACEBO",
        tamanho: 7,
        separadores: [],
        classe: "substantivo"
      },
      nivel: 1,
      subtema: "ensaios cl\xEDnicos",
      tags: [
        "grupo controle",
        "desenho de estudo"
      ],
      dicas: [
        {
          ordem: 1,
          tipo: "categoria",
          texto: "\xC9 um conceito presente no desenho de muitos ensaios cl\xEDnicos."
        },
        {
          ordem: 2,
          tipo: "funcao",
          texto: "O leitor confere nos m\xE9todos como isso foi feito antes de confiar no resultado."
        },
        {
          ordem: 3,
          tipo: "exemplo",
          texto: "Na vers\xE3o f\xEDsica, pode ser uma acupuntura simulada ou uma cirurgia de mentira."
        },
        {
          ordem: 4,
          tipo: "contraste",
          texto: "N\xE3o equivale a deixar sem tratamento. Comparado a grupos sem interven\xE7\xE3o, seu efeito costuma ser pequeno."
        },
        {
          ordem: 5,
          tipo: "detalhe",
          texto: "\xC9 uma interven\xE7\xE3o sem o componente ativo, com apar\xEAncia de tratamento, dada ao grupo de compara\xE7\xE3o."
        },
        {
          ordem: 6,
          tipo: "quase_entrega",
          texto: "A palavra vem do latim e quer dizer agradarei."
        }
      ],
      explicacao: {
        resumo: "Tratamento sem a\xE7\xE3o pr\xF3pria, com apar\xEAncia de tratamento, usado como compara\xE7\xE3o em ensaios cl\xEDnicos para separar o efeito do rem\xE9dio do efeito de ser tratado.",
        texto: [
          "Num ensaio cl\xEDnico de um analg\xE9sico, um grupo recebe o comprimido verdadeiro e outro, um comprimido igual, sem princ\xEDpio ativo. Se os dois grupos melhoram, a diferen\xE7a entre eles \xE9 o efeito do rem\xE9dio. Mas quanto do que se v\xEA no grupo placebo \xE9 efeito placebo de verdade? Para saber, \xE9 preciso comparar placebo com nenhum tratamento.",
          "Uma revis\xE3o Cochrane fez isso em 234 ensaios cl\xEDnicos, de 60 condi\xE7\xF5es. Nos desfechos do tipo sim ou n\xE3o, o placebo reduziu o risco em s\xF3 7% (risco relativo 0,93). Os efeitos foram maiores em desfechos relatados pelo pr\xF3prio paciente, sobretudo dor e n\xE1usea, em ensaios cl\xEDnicos pequenos e com placebos f\xEDsicos, como acupuntura simulada. Os autores n\xE3o viram efeito cl\xEDnico importante em geral e lembram que \xE9 dif\xEDcil separar esse efeito do relato enviesado do paciente [ref:pmid-20091554]."
        ],
        na_pratica: "Parte da melhora no grupo placebo \xE9 evolu\xE7\xE3o natural da doen\xE7a e vi\xE9s de relato. S\xF3 a compara\xE7\xE3o com um grupo sem tratamento mostra o efeito placebo de fato."
      },
      referencias: [
        "pmid-20091554"
      ],
      motivo_inclusao: "Comparador mais citado em ensaios cl\xEDnicos; ensina a separar efeito espec\xEDfico, evolu\xE7\xE3o natural e vi\xE9s de relato.",
      revisao: {
        criado_em: "2026-12-16",
        revisado_em: "2026-12-17",
        ciclos: [
          3,
          5,
          9,
          12,
          13
        ],
        notas: [
          "ciclo3: escada reescrita; candidatos d1..d4 = 6/4/2/1; dica 1 deixou de citar o grupo de compara\xE7\xE3o; explica\xE7\xE3o corrigida (234 ensaios, 202 com dados em 60 condi\xE7\xF5es)",
          "ciclo5: d2 gen\xE9rica (admite sorteio e amostra); d1 admite: amostra, sorteio, estrato, cen\xE1rio, dura\xE7\xE3o",
          "ciclo9: s\xF3 reda\xE7\xE3o (ant\xEDteses, vocabul\xE1rio de IA, fechos de efeito); n\xFAmeros, refer\xEAncias e termo sem mudan\xE7a",
          "ciclo11: dica de categoria reescrita para n\xE3o ler como o nome do termo (pedido do Gabriel, 16/12/2026)",
          "ciclo12: dicas reescritas como frases completas, com verbo e artigo; conte\xFAdo, termo e refer\xEAncias sem mudan\xE7a",
          "ciclo13: lista de chutes das dicas 1 e 2 e conta do mesmo tamanho; selo do pacote"
        ],
        selo: "23cc94eee1e6"
      },
      ordem_sugerida: 26,
      ambiguidade: {
        concorrentes: [
          "randomiza\xE7\xE3o",
          "cegamento",
          "aloca\xE7\xE3o",
          "mascaramento",
          "sigilo",
          "estratifica\xE7\xE3o",
          "aleatoriza\xE7\xE3o",
          "controle",
          "pareamento",
          "blocagem",
          "sele\xE7\xE3o",
          "sorteio"
        ],
        mesmo_tamanho: 2
      }
    },
    {
      id: "pbe-018",
      jogo: "pbe",
      versao: 3,
      status: "revisado",
      termo: {
        exibicao: "Causalidade",
        normalizado: "CAUSALIDADE",
        tamanho: 11,
        separadores: [],
        classe: "substantivo"
      },
      nivel: 2,
      subtema: "vieses e causalidade",
      tags: [
        "infer\xEAncia causal",
        "Bradford Hill"
      ],
      dicas: [
        {
          ordem: 1,
          tipo: "categoria",
          texto: "\xC9 um conceito central em epidemiologia."
        },
        {
          ordem: 2,
          tipo: "funcao",
          texto: "Aparece nas conclus\xF5es de artigos e em pareceres de revisores, que cobram cuidado com afirma\xE7\xF5es desse tipo."
        },
        {
          ordem: 3,
          tipo: "exemplo",
          texto: "Dezenas de estudos observacionais levaram a concluir que o cigarro provoca c\xE2ncer de pulm\xE3o."
        },
        {
          ordem: 4,
          tipo: "contraste",
          texto: "Para chegar a essa conclus\xE3o, al\xE9m da correla\xE7\xE3o, \xE9 preciso descartar acaso, vi\xE9s e confundimento."
        },
        {
          ordem: 5,
          tipo: "detalhe",
          texto: "\xC9 a rela\xE7\xE3o em que mudar a exposi\xE7\xE3o muda o desfecho. For\xE7a, consist\xEAncia, preced\xEAncia no tempo e dose-resposta ajudam a julgar."
        },
        {
          ordem: 6,
          tipo: "quase_entrega",
          texto: "Austin Bradford Hill listou nove pontos de vista para julgar isso em 1965."
        }
      ],
      explicacao: {
        resumo: "Rela\xE7\xE3o em que a exposi\xE7\xE3o produz o desfecho: mudar uma muda o outro. Associa\xE7\xE3o estat\xEDstica \xE9 necess\xE1ria, mas n\xE3o basta para afirm\xE1-la.",
        texto: [
          "Cidades com mais sorveterias t\xEAm mais afogamentos. Sorvete afoga? N\xE3o: o calor aumenta as duas coisas. Duas vari\xE1veis andarem juntas n\xE3o prova que uma causa a outra. Antes de pensar em causa, \xE9 preciso descartar vi\xE9s de sele\xE7\xE3o, de informa\xE7\xE3o e confundimento, e s\xF3 por \xFAltimo o acaso. Depois disso, alguns sinais apoiam uma liga\xE7\xE3o causal: a exposi\xE7\xE3o vir antes do desfecho, a associa\xE7\xE3o ser forte, se repetir em v\xE1rios estudos e crescer com a dose [ref:pmid-11812579].",
          "Esses sinais v\xEAm, em boa parte, dos nove pontos publicados por Austin Bradford Hill em 1965, at\xE9 hoje o roteiro mais citado para julgar se uma associa\xE7\xE3o \xE9 causal. Eles v\xEAm sendo relidos \xE0 luz de dados de gen\xE9tica, toxicologia e biomarcadores [ref:pmid-26425136]."
        ],
        na_pratica: "Diante de um estudo observacional, leia associa\xE7\xE3o onde o texto diz causa. S\xF3 mude de ideia se a ordem no tempo estiver clara, o vi\xE9s for improv\xE1vel e o achado se repetir em outros estudos."
      },
      referencias: [
        "pmid-11812579",
        "pmid-26425136"
      ],
      motivo_inclusao: "Pergunta de fundo de toda leitura de estudo observacional; os crit\xE9rios de Hill aparecem em diretrizes e debates p\xFAblicos.",
      revisao: {
        criado_em: "2026-12-16",
        revisado_em: "2026-12-17",
        ciclos: [
          3,
          5,
          9,
          12,
          13
        ],
        notas: [
          "ciclo3: escada reescrita; candidatos d1..d4 = 6/4/1/1; defini\xE7\xE3o foi para a dica 5; dica 1 mais ampla",
          "ciclo5: d2 reescrita; d5 sem trecho do termo (temporalidade virou preced\xEAncia no tempo); d1 admite: preval\xEAncia, mortalidade, confundidor, coeficiente, expectativa",
          "ciclo9: s\xF3 reda\xE7\xE3o (ant\xEDteses, vocabul\xE1rio de IA, fechos de efeito); n\xFAmeros, refer\xEAncias e termo sem mudan\xE7a",
          "ciclo11: dica de categoria reescrita para n\xE3o ler como o nome do termo (pedido do Gabriel, 16/12/2026)",
          "ciclo12: dicas reescritas como frases completas, com verbo e artigo; conte\xFAdo, termo e refer\xEAncias sem mudan\xE7a",
          "ciclo13: lista de chutes das dicas 1 e 2 e conta do mesmo tamanho; selo do pacote"
        ],
        selo: "ce96e5075a74"
      },
      ordem_sugerida: 27,
      ambiguidade: {
        concorrentes: [
          "associa\xE7\xE3o",
          "confus\xE3o",
          "vi\xE9s",
          "generaliza\xE7\xE3o",
          "infer\xEAncia",
          "validade",
          "correla\xE7\xE3o",
          "causa",
          "extrapola\xE7\xE3o",
          "risco",
          "nexo",
          "efetividade"
        ],
        mesmo_tamanho: 1
      }
    },
    {
      id: "pbe-025",
      jogo: "pbe",
      versao: 3,
      status: "revisado",
      termo: {
        exibicao: "Poder",
        normalizado: "PODER",
        tamanho: 5,
        separadores: [],
        classe: "substantivo"
      },
      nivel: 3,
      subtema: "infer\xEAncia b\xE1sica",
      tags: [
        "tamanho amostral",
        "erro tipo II"
      ],
      dicas: [
        {
          ordem: 1,
          tipo: "categoria",
          texto: "\xC9 um termo usado em estat\xEDstica inferencial."
        },
        {
          ordem: 2,
          tipo: "funcao",
          texto: "Aparece nos m\xE9todos, no par\xE1grafo que descreve a an\xE1lise estat\xEDstica planejada."
        },
        {
          ordem: 3,
          tipo: "exemplo",
          texto: "Cai com amostra pequena, efeito pequeno ou desfecho raro."
        },
        {
          ordem: 4,
          tipo: "contraste",
          texto: "\xC9 o complemento do erro tipo II, o beta. O n\xEDvel alfa entra em outra conta."
        },
        {
          ordem: 5,
          tipo: "detalhe",
          texto: "\xC9 a probabilidade de detectar um efeito que existe. Quando \xE9 baixa, os achados significativos tendem a exagerar o efeito."
        },
        {
          ordem: 6,
          tipo: "quase_entrega",
          texto: "Em ingl\xEAs, o nome \xE9 statistical power."
        }
      ],
      explicacao: {
        resumo: "Chance de um estudo detectar um efeito de certo tamanho, se ele existir. Cresce com o tamanho da amostra.",
        texto: [
          "Procurar um efeito com um estudo pequeno \xE9 como procurar uma chave no escuro com uma lanterna fraca: se voc\xEA n\xE3o acha, n\xE3o quer dizer que a chave n\xE3o est\xE1 l\xE1. Estudo com pouco poder perde efeitos verdadeiros. E h\xE1 um problema menos lembrado: quando ele acha algo significativo, a chance de ser verdade \xE9 menor, e o efeito tende a vir exagerado. Na neuroci\xEAncia, o poder m\xE9dio dos estudos foi descrito como muito baixo, com efeitos superestimados e achados que n\xE3o se repetem [ref:pmid-23571845].",
          "O c\xE1lculo do tamanho da amostra depende de qual efeito se quer detectar, uma escolha cl\xEDnica subjetiva que muda muito a conta. Mesmo ensaios cl\xEDnicos pequenos t\xEAm valor se forem bem feitos, bem relatados e sempre publicados, porque um resultado imprevisto mas sem vi\xE9s vale mais que nenhum resultado [ref:pmid-15823387]."
        ],
        na_pratica: "Resultado negativo de estudo pequeno n\xE3o prova aus\xEAncia de efeito. Olhe o intervalo de confian\xE7a: se ele inclui benef\xEDcio relevante, o estudo s\xF3 n\xE3o teve tamanho para responder."
      },
      referencias: [
        "pmid-23571845",
        "pmid-15823387"
      ],
      motivo_inclusao: "Base do c\xE1lculo amostral e da leitura de resultados negativos; ensina por que estudos pequenos exageram efeitos.",
      revisao: {
        criado_em: "2026-12-16",
        revisado_em: "2026-12-17",
        ciclos: [
          3,
          5,
          9,
          12,
          13
        ],
        notas: [
          "ciclo3: escada reescrita; candidatos d1..d4 = 6/3/2/1; saiu o 80% sem fonte; defini\xE7\xE3o foi para a dica 5",
          "ciclo5: d1 ampliada (resolvido na d1); d2 sem tamanho amostral; d5 corrigida (exagero nos achados significativos); d1 admite: teste, acaso, valor, raz\xE3o, m\xE9dia",
          "ciclo9: s\xF3 reda\xE7\xE3o (ant\xEDteses, vocabul\xE1rio de IA, fechos de efeito); n\xFAmeros, refer\xEAncias e termo sem mudan\xE7a",
          "ciclo11: dica de categoria reescrita para n\xE3o ler como o nome do termo (pedido do Gabriel, 16/12/2026)",
          "ciclo12: dicas reescritas como frases completas, com verbo e artigo; conte\xFAdo, termo e refer\xEAncias sem mudan\xE7a",
          "ciclo13: lista de chutes das dicas 1 e 2 e conta do mesmo tamanho; selo do pacote"
        ],
        selo: "20a525e6fa19"
      },
      ordem_sugerida: 28,
      ambiguidade: {
        concorrentes: [
          "signific\xE2ncia",
          "hip\xF3tese",
          "intervalo",
          "regress\xE3o",
          "vari\xE2ncia",
          "confian\xE7a",
          "amostra",
          "amostragem",
          "teste",
          "correla\xE7\xE3o",
          "probabilidade",
          "valor"
        ],
        mesmo_tamanho: 2
      }
    },
    {
      id: "pbe-041",
      jogo: "pbe",
      versao: 1,
      status: "revisado",
      termo: {
        exibicao: "Metan\xE1lise",
        normalizado: "METANALISE",
        tamanho: 10,
        separadores: [],
        classe: "substantivo"
      },
      nivel: 2,
      subtema: "s\xEDntese de evid\xEAncias",
      tags: [
        "revis\xE3o sistem\xE1tica",
        "comparador"
      ],
      dicas: [
        {
          ordem: 1,
          tipo: "categoria",
          texto: "\xC9 um m\xE9todo usado em pesquisa cl\xEDnica."
        },
        {
          ordem: 2,
          tipo: "funcao",
          texto: "Costuma vir depois de uma busca sistem\xE1tica de estudos sobre a mesma pergunta."
        },
        {
          ordem: 3,
          tipo: "exemplo",
          texto: "Um exemplo reuniu ensaios cl\xEDnicos de interven\xE7\xF5es de gratid\xE3o e separou os resultados pelo tipo de grupo de compara\xE7\xE3o."
        },
        {
          ordem: 4,
          tipo: "contraste",
          texto: "N\xE3o se confunde com a revis\xE3o em si: \xE9 a etapa estat\xEDstica que combina os n\xFAmeros, quando os estudos permitem."
        },
        {
          ordem: 5,
          tipo: "detalhe",
          texto: "Calcula um efeito m\xE9dio ponderado, com intervalo de confian\xE7a, e costuma ser mostrada num gr\xE1fico de floresta."
        },
        {
          ordem: 6,
          tipo: "quase_entrega",
          texto: "O nome junta um prefixo grego que significa al\xE9m a uma palavra que significa exame."
        }
      ],
      explicacao: {
        resumo: "Combina\xE7\xE3o estat\xEDstica dos resultados de v\xE1rios estudos sobre a mesma pergunta, que gera uma estimativa \xFAnica do efeito, com sua incerteza.",
        texto: [
          "Cinco estudos pequenos sobre o mesmo tratamento, cada um com resultado incerto. A metan\xE1lise junta os n\xFAmeros de todos e calcula uma estimativa mais precisa do que qualquer um deles daria sozinho. Ela tamb\xE9m mostra o quanto os estudos discordam entre si. Para dar certo, precisa de pergunta bem definida e de busca ampla, porque deixar estudos de fora pode levar a conclus\xF5es erradas [ref:pmid-21487488].",
          "O comparador muda tudo. Numa s\xE9rie de metan\xE1lises sobre exerc\xEDcios de gratid\xE3o, o efeito no bem-estar foi d = 0,31 contra quem s\xF3 respondia question\xE1rios (5 estudos), d = 0,17 contra quem fazia outra atividade (20 estudos) e praticamente zero contra outra interven\xE7\xE3o psicol\xF3gica (9 estudos) [ref:pmid-26575348]."
        ],
        na_pratica: "Ao ler uma metan\xE1lise, veja contra o que a interven\xE7\xE3o foi comparada e quantos estudos entram em cada estimativa antes de confiar no n\xFAmero final."
      },
      referencias: [
        "pmid-21487488",
        "pmid-26575348"
      ],
      motivo_inclusao: "Topo da leitura de evid\xEAncias na pr\xE1tica; mostra que o comparador muda o tamanho do efeito.",
      revisao: {
        criado_em: "2026-12-17",
        revisado_em: "2026-12-17",
        ciclos: [
          13
        ],
        notas: [
          "ciclo13: desafio novo, escrito com a regra do tamanho; refer\xEAncia conferida no PubMed"
        ],
        selo: "9788daadadf7"
      },
      ambiguidade: {
        concorrentes: [
          "sele\xE7\xE3o",
          "triagem",
          "extra\xE7\xE3o",
          "s\xEDntese",
          "an\xE1lise",
          "revis\xE3o",
          "avalia\xE7\xE3o",
          "metass\xEDntese",
          "compila\xE7\xE3o",
          "combina\xE7\xE3o",
          "compara\xE7\xE3o",
          "integra\xE7\xE3o"
        ],
        mesmo_tamanho: 4
      },
      ordem_sugerida: 29
    },
    {
      id: "pbe-013",
      jogo: "pbe",
      versao: 2,
      status: "revisado",
      termo: {
        exibicao: "Nocebo",
        normalizado: "NOCEBO",
        tamanho: 6,
        separadores: [],
        classe: "substantivo"
      },
      nivel: 2,
      subtema: "ensaios cl\xEDnicos",
      tags: [
        "eventos adversos",
        "expectativa"
      ],
      dicas: [
        {
          ordem: 1,
          tipo: "categoria",
          texto: "\xC9 um termo usado ao interpretar o que acontece com os participantes de um ensaio cl\xEDnico."
        },
        {
          ordem: 2,
          tipo: "funcao",
          texto: "Aparece na discuss\xE3o de eventos adversos e de abandonos durante o ensaio cl\xEDnico."
        },
        {
          ordem: 3,
          tipo: "exemplo",
          texto: "Ganha for\xE7a quando o participante l\xEA a lista de efeitos colaterais antes de come\xE7ar."
        },
        {
          ordem: 4,
          tipo: "contraste",
          texto: "N\xE3o \xE9 efeito farmacol\xF3gico da droga nem hist\xF3ria natural da doen\xE7a."
        },
        {
          ordem: 5,
          tipo: "detalhe",
          texto: "\xC9 a piora ou o evento adverso que surge pela expectativa negativa, sem a\xE7\xE3o farmacol\xF3gica."
        },
        {
          ordem: 6,
          tipo: "quase_entrega",
          texto: "Vem do latim e quer dizer prejudicarei. \xC9 a expectativa de dano que produz o pr\xF3prio dano."
        }
      ],
      explicacao: {
        resumo: "Efeito ruim ou piora que vem da expectativa negativa do paciente, e n\xE3o da a\xE7\xE3o do tratamento. \xC9 o lado avesso do efeito placebo.",
        texto: [
          "Uma pessoa l\xEA na bula que o rem\xE9dio pode dar dor de cabe\xE7a e, dias depois, sente dor de cabe\xE7a. \xC0s vezes foi o rem\xE9dio; \xE0s vezes foi a expectativa. Esse segundo caso \xE9 o nocebo. Ele aparece com clareza nos ensaios cl\xEDnicos, porque quem recebe placebo, um comprimido sem princ\xEDpio ativo, tamb\xE9m relata efeitos adversos.",
          "Uma s\xEDntese de 20 revis\xF5es sistem\xE1ticas, com 1.271 ensaios cl\xEDnicos e mais de 250 mil pessoas no grupo placebo, achou que cerca de metade delas (49%) relatou algum evento adverso, e 5% abandonaram o estudo por isso. Nos ensaios cl\xEDnicos que tamb\xE9m tinham um grupo sem tratamento nenhum, os eventos foram mais frequentes no placebo (6,5%) do que nesse grupo (4,3%). Para os autores, isso mostra que esses eventos n\xE3o v\xEAm s\xF3 da evolu\xE7\xE3o natural da doen\xE7a [ref:pmid-30526685]."
        ],
        na_pratica: "Ao comparar efeitos adversos, olhe a taxa no grupo placebo. Se ela \xE9 alta, boa parte do que aparece no grupo tratado pode vir de expectativa, e n\xE3o do rem\xE9dio."
      },
      referencias: [
        "pmid-30526685"
      ],
      motivo_inclusao: "Explica eventos adversos em grupos placebo e ajuda a ler tabelas de seguran\xE7a de ensaios.",
      revisao: {
        criado_em: "2026-12-16",
        revisado_em: "2026-12-17",
        ciclos: [
          3,
          5,
          9,
          12,
          13
        ],
        notas: [
          "ciclo3: escada reescrita; candidatos d1..d4 = 6/4/2/1; contraparte do placebo saiu da dica 4 e foi para a 6",
          "ciclo5: d1 ampliada (resolvido na d1 no ciclo 4); d6 sem o par placebo; d1 admite: ades\xE3o, evento, efeito, perdas, desvio",
          "ciclo9: s\xF3 reda\xE7\xE3o (ant\xEDteses, vocabul\xE1rio de IA, fechos de efeito); n\xFAmeros, refer\xEAncias e termo sem mudan\xE7a",
          "ciclo12: dicas reescritas como frases completas, com verbo e artigo; conte\xFAdo, termo e refer\xEAncias sem mudan\xE7a",
          "ciclo13: lista de chutes das dicas 1 e 2 e conta do mesmo tamanho; selo do pacote"
        ],
        selo: "4f4de4ad5b67"
      },
      ordem_sugerida: 30,
      ambiguidade: {
        concorrentes: [
          "abandono",
          "perda",
          "ades\xE3o",
          "desist\xEAncia",
          "evas\xE3o",
          "contamina\xE7\xE3o",
          "descontinua\xE7\xE3o",
          "retirada",
          "cruzamento",
          "interrup\xE7\xE3o",
          "toler\xE2ncia",
          "desfecho"
        ],
        mesmo_tamanho: 2
      }
    },
    {
      id: "pbe-033",
      jogo: "pbe",
      versao: 2,
      status: "revisado",
      termo: {
        exibicao: "Exposi\xE7\xE3o",
        normalizado: "EXPOSICAO",
        tamanho: 9,
        separadores: [],
        classe: "substantivo"
      },
      nivel: 1,
      subtema: "desenho de estudos",
      tags: [
        "estudo observacional",
        "vi\xE9s de informa\xE7\xE3o",
        "coorte"
      ],
      dicas: [
        {
          ordem: 1,
          tipo: "categoria",
          texto: "\xC9 um termo b\xE1sico usado em epidemiologia."
        },
        {
          ordem: 2,
          tipo: "funcao",
          texto: "Aparece nos m\xE9todos de estudos observacionais, com defini\xE7\xE3o e forma de medida."
        },
        {
          ordem: 3,
          tipo: "exemplo",
          texto: "Fumar, comer muito ultraprocessado ou usar um rem\xE9dio s\xE3o exemplos, quando n\xE3o \xE9 o pesquisador quem escolhe."
        },
        {
          ordem: 4,
          tipo: "contraste",
          texto: "Num ensaio cl\xEDnico, o equivalente \xE9 a interven\xE7\xE3o. Aqui ningu\xE9m sorteia, e cada pessoa chega com a sua."
        },
        {
          ordem: 5,
          tipo: "detalhe",
          texto: "\xC9 o fator cujo efeito se quer estudar, candidato a causa do desfecho. Erro de medida igual entre grupos tende a esconder diferen\xE7as."
        },
        {
          ordem: 6,
          tipo: "quase_entrega",
          texto: "Na fotografia, \xE9 a quantidade de luz que chega ao sensor. Na epidemiologia, \xE9 o que a pessoa recebeu."
        }
      ],
      explicacao: {
        resumo: "Aquilo cujo efeito se quer medir num estudo observacional: um h\xE1bito, uma caracter\xEDstica ou um agente. Faz o papel que a interven\xE7\xE3o tem num ensaio cl\xEDnico, sem sorteio.",
        texto: [
          "Num estudo que acompanha fumantes e n\xE3o fumantes por 20 anos para ver quem tem c\xE2ncer de pulm\xE3o, fumar \xE9 a exposi\xE7\xE3o e o c\xE2ncer \xE9 o desfecho. Num estudo assim, chamado coorte, os grupos s\xE3o seguidos da exposi\xE7\xE3o at\xE9 o desfecho. Exposi\xE7\xE3o e desfecho precisam de defini\xE7\xE3o clara e medida o mais objetiva poss\xEDvel. O ideal seria que os n\xE3o expostos fossem iguais aos expostos em tudo, menos na exposi\xE7\xE3o. Como isso quase nunca acontece, outros fatores que confundem precisam ser medidos e controlados [ref:pmid-11830217].",
          "Medir mal a exposi\xE7\xE3o gera vi\xE9s de informa\xE7\xE3o. Se os grupos s\xE3o medidos de jeitos diferentes, o resultado distorce. Se o erro \xE9 igual nos dois grupos, a tend\xEAncia \xE9 apagar diferen\xE7as reais [ref:pmid-11812579]."
        ],
        na_pratica: "Antes do resultado, veja como a exposi\xE7\xE3o foi medida: question\xE1rio de mem\xF3ria, prontu\xE1rio ou exame. Exposi\xE7\xE3o mal definida ou medida uma vez s\xF3 pode apagar uma associa\xE7\xE3o real ou criar uma falsa."
      },
      referencias: [
        "pmid-11830217",
        "pmid-11812579"
      ],
      motivo_inclusao: "Palavra que estrutura todo estudo observacional (expostos e n\xE3o expostos); ensina que a medida da exposi\xE7\xE3o \xE9 fonte de vi\xE9s.",
      revisao: {
        criado_em: "2026-12-16",
        revisado_em: "2026-12-17",
        ciclos: [
          3,
          5,
          12,
          13
        ],
        notas: [
          "ciclo3: escada reescrita; candidatos d1..d4 = 5/3/2/1; defini\xE7\xE3o foi para a dica 5",
          "ciclo5: d1 ampliada (resolvido na d1); d2 sem coortes e caso-controles; d1 admite: popula\xE7\xE3o, morbidade, propor\xE7\xE3o, tend\xEAncia, vari\xE2ncia",
          "ciclo11: dica de categoria reescrita para n\xE3o ler como o nome do termo (pedido do Gabriel, 16/12/2026)",
          "ciclo12: dicas reescritas como frases completas, com verbo e artigo; conte\xFAdo, termo e refer\xEAncias sem mudan\xE7a",
          "ciclo13: lista de chutes das dicas 1 e 2 e conta do mesmo tamanho; selo do pacote"
        ],
        selo: "a654a0003bc6"
      },
      ordem_sugerida: 31,
      ambiguidade: {
        concorrentes: [
          "desfecho",
          "risco",
          "incid\xEAncia",
          "preval\xEAncia",
          "caso",
          "coorte",
          "fator",
          "vari\xE1vel",
          "popula\xE7\xE3o",
          "amostra",
          "efeito"
        ],
        mesmo_tamanho: 1
      }
    },
    {
      id: "pbe-010",
      jogo: "pbe",
      versao: 2,
      status: "revisado",
      termo: {
        exibicao: "Desfecho",
        normalizado: "DESFECHO",
        tamanho: 8,
        separadores: [],
        classe: "substantivo"
      },
      nivel: 1,
      subtema: "desfechos e aplicabilidade",
      tags: [
        "desfecho substituto",
        "pergunta cl\xEDnica"
      ],
      dicas: [
        {
          ordem: 1,
          tipo: "categoria",
          texto: "\xC9 um componente que todo protocolo de pesquisa precisa definir."
        },
        {
          ordem: 2,
          tipo: "funcao",
          texto: "Aparece no registro do ensaio cl\xEDnico e na introdu\xE7\xE3o, e precisa estar definido antes da coleta."
        },
        {
          ordem: 3,
          tipo: "exemplo",
          texto: "Pode ser um evento, como morte ou interna\xE7\xE3o, ou uma medida, como a press\xE3o arterial."
        },
        {
          ordem: 4,
          tipo: "contraste",
          texto: "Os substitutos, como exames de laborat\xF3rio, \xE0s vezes se descolam dos que importam ao paciente."
        },
        {
          ordem: 5,
          tipo: "detalhe",
          texto: "\xC9 o evento ou a medida usada para julgar se a interven\xE7\xE3o funcionou. H\xE1 um prim\xE1rio e v\xE1rios secund\xE1rios."
        },
        {
          ordem: 6,
          tipo: "quase_entrega",
          texto: "Em ingl\xEAs, o nome \xE9 outcome ou endpoint."
        }
      ],
      explicacao: {
        resumo: "O que um estudo mede para saber se a interven\xE7\xE3o funcionou, como morte, interna\xE7\xE3o, dor ou um exame de laborat\xF3rio.",
        texto: [
          "Um rem\xE9dio para diabetes baixa a glicose no exame. \xD3timo, mas o paciente quer saber outra coisa: vou ter menos infarto, menos cegueira, vou viver mais? A glicose \xE9 um desfecho substituto, uma medida intermedi\xE1ria usada no lugar do que importa de fato. Infarto e morte s\xE3o desfechos que importam ao paciente. Os substitutos s\xE3o tentadores porque mudam r\xE1pido e exigem estudos menores.",
          "O problema \xE9 que eles tendem a prometer mais. Num estudo com 185 ensaios cl\xEDnicos publicados em seis grandes revistas, os que usaram desfecho substituto mostraram efeitos maiores (raz\xE3o de chances 0,51) do que os que mediram desfechos importantes para o paciente (0,76). Essa diferen\xE7a n\xE3o foi explicada por risco de vi\xE9s nem por outras caracter\xEDsticas dos ensaios cl\xEDnicos [ref:pmid-23360719]."
        ],
        na_pratica: "Veja primeiro qual foi o desfecho principal e se ele importa ao paciente. Efeito grande em exame de laborat\xF3rio pode n\xE3o se repetir em morte, interna\xE7\xE3o ou qualidade de vida."
      },
      referencias: [
        "pmid-23360719"
      ],
      motivo_inclusao: "Componente da pergunta PICO e primeira coisa a checar num ensaio; ensina a desconfiar de desfecho substituto.",
      revisao: {
        criado_em: "2026-12-16",
        revisado_em: "2026-12-17",
        ciclos: [
          3,
          5,
          9,
          12,
          13
        ],
        notas: [
          "ciclo3: escada reescrita; candidatos d1..d4 = 7/3/2/1; dica 1 ampliada (n\xE3o \xE9 mais elemento do PICO)",
          "ciclo5: d2 admite objetivo e hip\xF3tese; d1 admite: objetivo, hip\xF3tese, crit\xE9rio, controle, vari\xE1vel",
          "ciclo9: s\xF3 reda\xE7\xE3o (ant\xEDteses, vocabul\xE1rio de IA, fechos de efeito); n\xFAmeros, refer\xEAncias e termo sem mudan\xE7a",
          "ciclo12: dicas reescritas como frases completas, com verbo e artigo; conte\xFAdo, termo e refer\xEAncias sem mudan\xE7a",
          "ciclo13: lista de chutes das dicas 1 e 2 e conta do mesmo tamanho; selo do pacote"
        ],
        selo: "bce06dd64ac4"
      },
      ordem_sugerida: 32,
      ambiguidade: {
        concorrentes: [
          "hip\xF3tese",
          "objetivo",
          "amostra",
          "popula\xE7\xE3o",
          "interven\xE7\xE3o",
          "crit\xE9rio",
          "pergunta",
          "comparador",
          "an\xE1lise",
          "tamanho",
          "seguimento"
        ],
        mesmo_tamanho: 4
      }
    },
    {
      id: "pbe-021",
      jogo: "pbe",
      versao: 3,
      status: "revisado",
      termo: {
        exibicao: "Seguimento",
        normalizado: "SEGUIMENTO",
        tamanho: 10,
        separadores: [],
        classe: "substantivo"
      },
      nivel: 2,
      subtema: "ensaios cl\xEDnicos",
      tags: [
        "perdas",
        "validade interna"
      ],
      dicas: [
        {
          ordem: 1,
          tipo: "categoria",
          texto: "\xC9 um termo usado ao descrever como um estudo cl\xEDnico foi conduzido."
        },
        {
          ordem: 2,
          tipo: "funcao",
          texto: "Aparece nos m\xE9todos de coortes e ensaios cl\xEDnicos, logo depois de como os participantes foram escolhidos."
        },
        {
          ordem: 3,
          tipo: "exemplo",
          texto: "Se as perdas nessa fase superam a diferen\xE7a de eventos entre os grupos, podem virar o resultado."
        },
        {
          ordem: 4,
          tipo: "contraste",
          texto: "Vem depois da linha de base, que \xE9 a medida de partida."
        },
        {
          ordem: 5,
          tipo: "detalhe",
          texto: "\xC9 o per\xEDodo e o processo de acompanhamento dos participantes depois da entrada no estudo."
        },
        {
          ordem: 6,
          tipo: "quase_entrega",
          texto: "Em ingl\xEAs, o nome \xE9 follow-up."
        }
      ],
      explicacao: {
        resumo: "Per\xEDodo em que os participantes s\xE3o acompanhados depois de entrar no estudo, at\xE9 a medida dos desfechos. Perder gente nessa fase amea\xE7a o resultado.",
        texto: [
          "Um ensaio cl\xEDnico sorteia 1.000 pessoas, mas no fim s\xF3 consegue saber o que aconteceu com 900. E as outras 100? Se quem sumiu foi justamente quem piorou, o resultado engana. Numa revis\xE3o de 235 ensaios cl\xEDnicos de cinco grandes revistas, 13% nem informaram se houve perdas. Entre os que informaram, a mediana de perdidos foi de 6% [ref:pmid-22611167].",
          "Os autores testaram o que aconteceria com diferentes suposi\xE7\xF5es sobre os perdidos. No pior cen\xE1rio, 58% dos ensaios cl\xEDnicos deixariam de ter resultado significativo; com suposi\xE7\xF5es plaus\xEDveis, de 0% a 33% [ref:pmid-22611167]. Em estudos de coorte vale o mesmo: perdas diferentes entre os grupos introduzem vi\xE9s [ref:pmid-11830217]."
        ],
        na_pratica: "Compare o n\xFAmero de perdidos com o n\xFAmero de eventos. Se as perdas superam a diferen\xE7a de eventos entre os grupos, o resultado pode virar com suposi\xE7\xF5es razo\xE1veis."
      },
      referencias: [
        "pmid-22611167",
        "pmid-11830217"
      ],
      motivo_inclusao: "Aparece no fluxograma de todo ensaio e coorte; ensina a pesar perdas contra o n\xFAmero de eventos.",
      revisao: {
        criado_em: "2026-12-16",
        revisado_em: "2026-12-17",
        ciclos: [
          3,
          5,
          9,
          12,
          13
        ],
        notas: [
          "ciclo3: escada reescrita; candidatos d1..d4 = 6/3/2/1; defini\xE7\xE3o foi para a dica 5; dica 1 ampliada",
          "ciclo5: d2 admite amostragem e pareamento; d1 admite: amostragem, pareamento, comparador, covari\xE1vel, mensura\xE7\xE3o",
          "ciclo9: s\xF3 reda\xE7\xE3o (ant\xEDteses, vocabul\xE1rio de IA, fechos de efeito); n\xFAmeros, refer\xEAncias e termo sem mudan\xE7a",
          "ciclo11: dica de categoria reescrita para n\xE3o ler como o nome do termo (pedido do Gabriel, 16/12/2026)",
          "ciclo12: dicas reescritas como frases completas, com verbo e artigo; conte\xFAdo, termo e refer\xEAncias sem mudan\xE7a",
          "ciclo13: lista de chutes das dicas 1 e 2 e conta do mesmo tamanho; selo do pacote"
        ],
        selo: "730d49269203"
      },
      ordem_sugerida: 33,
      ambiguidade: {
        concorrentes: [
          "acompanhamento",
          "aloca\xE7\xE3o",
          "randomiza\xE7\xE3o",
          "cegamento",
          "recrutamento",
          "interven\xE7\xE3o",
          "coleta",
          "exposi\xE7\xE3o",
          "medi\xE7\xE3o",
          "dura\xE7\xE3o",
          "ades\xE3o",
          "tratamento",
          "compara\xE7\xE3o"
        ],
        mesmo_tamanho: 2
      }
    },
    {
      id: "pbe-007",
      jogo: "pbe",
      versao: 3,
      status: "revisado",
      termo: {
        exibicao: "Sensibilidade",
        normalizado: "SENSIBILIDADE",
        tamanho: 13,
        separadores: [],
        classe: "substantivo"
      },
      nivel: 1,
      subtema: "testes diagn\xF3sticos",
      tags: [
        "acur\xE1cia diagn\xF3stica",
        "rastreamento"
      ],
      dicas: [
        {
          ordem: 1,
          tipo: "categoria",
          texto: "\xC9 um conceito quantitativo usado na leitura cr\xEDtica em sa\xFAde."
        },
        {
          ordem: 2,
          tipo: "funcao",
          texto: "Aparece em bulas de testes r\xE1pidos e em artigos que comparam um exame novo com o de refer\xEAncia."
        },
        {
          ordem: 3,
          tipo: "exemplo",
          texto: "Quando esse valor \xE9 alto, um resultado negativo ajuda a descartar a doen\xE7a."
        },
        {
          ordem: 4,
          tipo: "contraste",
          texto: "A capacidade de acertar quem est\xE1 saud\xE1vel cabe ao seu par na tabela dois por dois."
        },
        {
          ordem: 5,
          tipo: "detalhe",
          texto: "\xC9 a propor\xE7\xE3o de doentes em quem o exame d\xE1 positivo: de 100 doentes confirmados, positivo em 90."
        },
        {
          ordem: 6,
          tipo: "quase_entrega",
          texto: "\xC9 a taxa de verdadeiros positivos, o complemento da taxa de falsos negativos."
        }
      ],
      explicacao: {
        resumo: "Propor\xE7\xE3o de pessoas doentes que t\xEAm teste positivo. Um teste muito sens\xEDvel deixa escapar poucos doentes, por isso um resultado negativo ajuda a descartar a doen\xE7a.",
        texto: [
          "Se 100 pessoas t\xEAm a doen\xE7a e o teste d\xE1 positivo em 95, a sensibilidade \xE9 de 95%. As 5 que passaram batido s\xE3o os falsos negativos. A sensibilidade \xE9 uma das quatro medidas que descrevem um teste, ao lado da especificidade e dos valores preditivos positivo e negativo. Em testes com valor cont\xEDnuo, como a glicemia, baixar o ponto de corte aumenta a sensibilidade, mas reduz a especificidade. A escolha do corte deve pesar o custo cl\xEDnico de cada tipo de erro [ref:pmid-11897304].",
          "Sensibilidade e especificidade descrevem o teste em compara\xE7\xE3o com um padr\xE3o de refer\xEAncia. No dia a dia, os valores preditivos dizem mais sobre o paciente \xE0 sua frente, embora uma sensibilidade muito alta j\xE1 ajude a decidir. Um bom estudo relata as quatro medidas e como as obteve [ref:pmid-29209603]."
        ],
        na_pratica: "Teste muito sens\xEDvel com resultado negativo ajuda a descartar a doen\xE7a. A chance de um paciente com teste positivo estar doente \xE9 outra conta, que depende de qu\xE3o comum \xE9 a doen\xE7a."
      },
      referencias: [
        "pmid-11897304",
        "pmid-29209603"
      ],
      motivo_inclusao: "Medida b\xE1sica de desempenho de testes; aparece em todo estudo diagn\xF3stico e na decis\xE3o de pedir ou n\xE3o um exame.",
      revisao: {
        criado_em: "2026-12-16",
        revisado_em: "2026-12-17",
        ciclos: [
          3,
          5,
          9,
          12,
          13
        ],
        notas: [
          "ciclo3: escada reescrita; candidatos d1..d4 = 5/3/1/1; dica 1 n\xE3o fala mais em exame diagn\xF3stico; dica 2 usa o duplo sentido (an\xE1lise de)",
          "ciclo5: d2 sem evocar an\xE1lise de sensibilidade; d1 admite: probabilidade, signific\xE2ncia, confundimento, colinearidade, aleatoriza\xE7\xE3o",
          "ciclo9: s\xF3 reda\xE7\xE3o (ant\xEDteses, vocabul\xE1rio de IA, fechos de efeito); n\xFAmeros, refer\xEAncias e termo sem mudan\xE7a",
          "ciclo11: dica de categoria reescrita para n\xE3o ler como o nome do termo (pedido do Gabriel, 16/12/2026)",
          "ciclo12: dicas reescritas como frases completas, com verbo e artigo; conte\xFAdo, termo e refer\xEAncias sem mudan\xE7a",
          "ciclo13: lista de chutes das dicas 1 e 2 e conta do mesmo tamanho; selo do pacote"
        ],
        selo: "d550046f691e"
      },
      ordem_sugerida: 34,
      ambiguidade: {
        concorrentes: [
          "especificidade",
          "acur\xE1cia",
          "precis\xE3o",
          "valor",
          "raz\xE3o",
          "concord\xE2ncia",
          "validade",
          "desempenho",
          "confiabilidade",
          "exatid\xE3o",
          "reprodutibilidade",
          "probabilidade"
        ],
        mesmo_tamanho: 1
      }
    },
    {
      id: "pbe-006",
      jogo: "pbe",
      versao: 2,
      status: "revisado",
      termo: {
        exibicao: "Incid\xEAncia",
        normalizado: "INCIDENCIA",
        tamanho: 10,
        separadores: [],
        classe: "substantivo"
      },
      nivel: 1,
      subtema: "medidas de frequ\xEAncia",
      tags: [
        "risco",
        "coorte"
      ],
      dicas: [
        {
          ordem: 1,
          tipo: "categoria",
          texto: "\xC9 uma medida de frequ\xEAncia em epidemiologia."
        },
        {
          ordem: 2,
          tipo: "funcao",
          texto: "Aparece em boletins de vigil\xE2ncia, em tabelas por faixa et\xE1ria, sexo e regi\xE3o."
        },
        {
          ordem: 3,
          tipo: "exemplo",
          texto: "Exige acompanhar no tempo quem estava livre da condi\xE7\xE3o no in\xEDcio."
        },
        {
          ordem: 4,
          tipo: "contraste",
          texto: "N\xE3o inclui quem j\xE1 estava doente no in\xEDcio. Esses entram na fotografia do momento."
        },
        {
          ordem: 5,
          tipo: "detalhe",
          texto: "Conta os casos novos num grupo inicialmente livre da condi\xE7\xE3o, num per\xEDodo, e vira risco ou taxa por pessoas-ano."
        },
        {
          ordem: 6,
          tipo: "quase_entrega",
          texto: "\xC9 a velocidade com que surgem casos novos. Se a preval\xEAncia \xE9 a fotografia, essa medida \xE9 o filme."
        }
      ],
      explicacao: {
        resumo: "N\xFAmero de casos novos de uma condi\xE7\xE3o que surgem num per\xEDodo, entre pessoas que ainda n\xE3o a tinham. Pode ser expressa como risco ou como taxa.",
        texto: [
          "Se a preval\xEAncia \xE9 uma foto, a incid\xEAncia \xE9 um filme: ela conta quantas pessoas que estavam sem a doen\xE7a passaram a t\xEA-la num per\xEDodo. Se 1.000 pessoas sem diabetes s\xE3o acompanhadas por um ano e 20 recebem o diagn\xF3stico, a incid\xEAncia \xE9 de 2% ao ano. Ela pode ser relatada como risco ou como taxa, e responde a perguntas diferentes das da preval\xEAncia [ref:pmid-20173345].",
          "Para medir casos novos, \xE9 preciso acompanhar pessoas ao longo do tempo. Por isso a coorte \xE9 o melhor desenho para estimar incid\xEAncia e a hist\xF3ria natural de uma doen\xE7a, e \xE9 dela que saem taxas de incid\xEAncia e riscos relativos. Se um grupo perde mais participantes que o outro durante o acompanhamento, a conta fica enviesada [ref:pmid-11830217]."
        ],
        na_pratica: "Para estudar risco e causa, use incid\xEAncia. Confira o denominador: pessoas em risco no in\xEDcio (risco) ou tempo total de acompanhamento (taxa). Misturar os dois muda o n\xFAmero."
      },
      referencias: [
        "pmid-20173345",
        "pmid-11830217"
      ],
      motivo_inclusao: "Medida de casos novos que sustenta risco relativo e estudos de causa; aparece em toda coorte e todo boletim de vigil\xE2ncia.",
      revisao: {
        criado_em: "2026-12-16",
        revisado_em: "2026-12-17",
        ciclos: [
          3,
          5,
          9,
          12,
          13
        ],
        notas: [
          "ciclo3: escada reescrita; candidatos d1..d4 = 5/3/2/1; defini\xE7\xE3o foi para a dica 5",
          "ciclo5: d2 gen\xE9rica (admite letalidade); d1 admite: letalidade, natalidade, ocorr\xEAncia, percentual, interna\xE7\xE3o",
          "ciclo9: s\xF3 reda\xE7\xE3o (ant\xEDteses, vocabul\xE1rio de IA, fechos de efeito); n\xFAmeros, refer\xEAncias e termo sem mudan\xE7a",
          "ciclo12: dicas reescritas como frases completas, com verbo e artigo; conte\xFAdo, termo e refer\xEAncias sem mudan\xE7a",
          "ciclo13: lista de chutes das dicas 1 e 2 e conta do mesmo tamanho; selo do pacote"
        ],
        selo: "fe68819eee3b"
      },
      ordem_sugerida: 35,
      ambiguidade: {
        concorrentes: [
          "preval\xEAncia",
          "mortalidade",
          "letalidade",
          "morbidade",
          "taxa",
          "frequ\xEAncia",
          "coeficiente",
          "propor\xE7\xE3o",
          "raz\xE3o",
          "ocorr\xEAncia",
          "notifica\xE7\xE3o"
        ],
        mesmo_tamanho: 3
      }
    },
    {
      id: "pbe-004",
      jogo: "pbe",
      versao: 2,
      status: "revisado",
      termo: {
        exibicao: "Coorte",
        normalizado: "COORTE",
        tamanho: 6,
        separadores: [],
        classe: "substantivo"
      },
      nivel: 1,
      subtema: "desenho de estudos",
      tags: [
        "estudo observacional",
        "incid\xEAncia"
      ],
      dicas: [
        {
          ordem: 1,
          tipo: "categoria",
          texto: "\xC9 uma palavra do vocabul\xE1rio de desenho de estudos."
        },
        {
          ordem: 2,
          tipo: "funcao",
          texto: "Aparece no t\xEDtulo de grandes projetos de pesquisa, com o lugar ou o ano de in\xEDcio logo depois."
        },
        {
          ordem: 3,
          tipo: "exemplo",
          texto: "Milhares de adultos sem a doen\xE7a respondem question\xE1rios peri\xF3dicos e s\xE3o acompanhados por d\xE9cadas."
        },
        {
          ordem: 4,
          tipo: "contraste",
          texto: "Ao contr\xE1rio do caso-controle, que parte de quem j\xE1 tem o desfecho, come\xE7a pela exposi\xE7\xE3o."
        },
        {
          ordem: 5,
          tipo: "detalhe",
          texto: "Acompanha no tempo pessoas livres do desfecho, comparando expostos e n\xE3o expostos, e mede incid\xEAncia e risco relativo."
        },
        {
          ordem: 6,
          tipo: "quase_entrega",
          texto: "Na Roma antiga, era o nome de uma divis\xE3o da legi\xE3o com algumas centenas de soldados."
        }
      ],
      explicacao: {
        resumo: "Estudo que acompanha ao longo do tempo grupos definidos pela exposi\xE7\xE3o, para ver quem desenvolve o desfecho. Mede casos novos e risco relativo.",
        texto: [
          "Pegue 10 mil adultos saud\xE1veis, anote quem fuma e quem n\xE3o fuma, e acompanhe todos por 20 anos contando quem tem infarto. Isso \xE9 uma coorte: grupos seguidos da exposi\xE7\xE3o at\xE9 o desfecho. Ela pode come\xE7ar hoje e seguir para a frente (prospectiva) ou montar os grupos com registros do passado e segui-los at\xE9 hoje (retrospectiva). \xC9 o melhor desenho para medir casos novos e a hist\xF3ria natural de uma doen\xE7a, e uma mesma exposi\xE7\xE3o pode ser estudada contra v\xE1rios desfechos [ref:pmid-11830217].",
          "As fraquezas: funciona mal para doen\xE7as raras ou que demoram muito a aparecer. Os grupos quase nunca s\xE3o compar\xE1veis em tudo, ent\xE3o fatores de confus\xE3o precisam ser medidos e ajustados. E perder mais gente num grupo do que no outro distorce o resultado [ref:pmid-11830217]."
        ],
        na_pratica: "Numa coorte, confira como a exposi\xE7\xE3o foi definida, quantos se perderam no caminho e se as perdas foram parecidas entre expostos e n\xE3o expostos."
      },
      referencias: [
        "pmid-11830217"
      ],
      motivo_inclusao: "Desenho observacional mais usado para risco e progn\xF3stico; base de grandes estudos que sustentam recomenda\xE7\xF5es.",
      revisao: {
        criado_em: "2026-12-16",
        revisado_em: "2026-12-17",
        ciclos: [
          3,
          5,
          9,
          12,
          13
        ],
        notas: [
          "ciclo3: escada reescrita; candidatos d1..d4 = 7/3/2/1; dica 1 ampliada (n\xE3o diz mais observacional); exemplo sem n\xFAmero n\xE3o sustentado",
          "ciclo5: d2 gen\xE9rica (admite ensaio, estudo, painel); d5 corrigida (pessoas livres do desfecho, n\xE3o grupos definidos pela exposi\xE7\xE3o); d1 admite: ensaio, estudo, painel, relato, piloto",
          "ciclo9: s\xF3 reda\xE7\xE3o (ant\xEDteses, vocabul\xE1rio de IA, fechos de efeito); n\xFAmeros, refer\xEAncias e termo sem mudan\xE7a",
          "ciclo12: dicas reescritas como frases completas, com verbo e artigo; conte\xFAdo, termo e refer\xEAncias sem mudan\xE7a",
          "ciclo13: lista de chutes das dicas 1 e 2 e conta do mesmo tamanho; selo do pacote"
        ],
        selo: "115f2d9f3437"
      },
      ordem_sugerida: 36,
      ambiguidade: {
        concorrentes: [
          "estudo",
          "ensaio",
          "inqu\xE9rito",
          "projeto",
          "censo",
          "levantamento",
          "pesquisa",
          "programa",
          "registro",
          "cons\xF3rcio",
          "painel"
        ],
        mesmo_tamanho: 3
      }
    },
    {
      id: "pbe-014",
      jogo: "pbe",
      versao: 2,
      status: "revisado",
      termo: {
        exibicao: "Confundimento",
        normalizado: "CONFUNDIMENTO",
        tamanho: 13,
        separadores: [],
        classe: "substantivo"
      },
      nivel: 2,
      subtema: "vieses e causalidade",
      tags: [
        "validade interna",
        "estudo observacional"
      ],
      dicas: [
        {
          ordem: 1,
          tipo: "categoria",
          texto: "\xC9 um problema metodol\xF3gico que pode distorcer a conclus\xE3o de um estudo."
        },
        {
          ordem: 2,
          tipo: "funcao",
          texto: "Aparece nas limita\xE7\xF5es e na se\xE7\xE3o de an\xE1lise, ao lado de palavras como ajuste e covari\xE1vel."
        },
        {
          ordem: 3,
          tipo: "exemplo",
          texto: "Idade, sexo e tabagismo costumam entrar no modelo ajustado por causa desse problema."
        },
        {
          ordem: 4,
          tipo: "contraste",
          texto: "Ocorre mesmo com dados medidos sem erro e sem falha de sele\xE7\xE3o."
        },
        {
          ordem: 5,
          tipo: "detalhe",
          texto: "Um terceiro fator ligado \xE0 exposi\xE7\xE3o e ao desfecho distorce a associa\xE7\xE3o, e o fumo faz o caf\xE9 parecer dar c\xE2ncer de pulm\xE3o."
        },
        {
          ordem: 6,
          tipo: "quase_entrega",
          texto: "\xC9 uma mistura de efeitos: o da exposi\xE7\xE3o aparece somado ao de um terceiro fator que anda junto com ela."
        }
      ],
      explicacao: {
        resumo: "Distor\xE7\xE3o causada por um terceiro fator ligado tanto \xE0 exposi\xE7\xE3o quanto ao desfecho. O estudo acaba medindo, sem querer, o efeito desse fator.",
        texto: [
          "Um estudo acha que quem toma caf\xE9 tem mais c\xE2ncer de pulm\xE3o. Mas quem toma muito caf\xE9 tamb\xE9m fuma mais, e o cigarro causa c\xE2ncer de pulm\xE3o. O fumo \xE9 o fator de confus\xE3o: ele anda junto com a exposi\xE7\xE3o e com o desfecho e cria uma associa\xE7\xE3o falsa. Confundimento \xE9 essa mistura de efeitos, e aparece em algum grau em toda pesquisa observacional. D\xE1 para control\xE1-lo restringindo quem entra no estudo, pareando, estratificando ou usando modelos estat\xEDsticos [ref:pmid-11812579].",
          "Parear, sozinho, n\xE3o resolve. Em estudos de caso-controle, escolher controles parecidos com os casos n\xE3o elimina o confundimento pelos fatores pareados e pode at\xE9 cri\xE1-lo; por isso esses fatores precisam entrar na an\xE1lise [ref:pmid-26916049]."
        ],
        na_pratica: "Diante de uma associa\xE7\xE3o observacional, liste os fatores que andam junto com a exposi\xE7\xE3o e com o desfecho e veja se foram medidos e ajustados. Fator que n\xE3o foi medido n\xE3o entra no ajuste."
      },
      referencias: [
        "pmid-11812579",
        "pmid-26916049"
      ],
      motivo_inclusao: "Principal amea\xE7a \xE0 leitura de estudos observacionais; aparece em toda discuss\xE3o sobre ajuste e causalidade.",
      revisao: {
        criado_em: "2026-12-16",
        revisado_em: "2026-12-17",
        ciclos: [
          3,
          5,
          7,
          9,
          12,
          13
        ],
        notas: [
          "ciclo3: escada reescrita; candidatos d1..d4 = 5/3/2/1; dica 1 ampliada; exemplo do caf\xE9 foi para a dica 5",
          "ciclo5: d1 ampliada (resolvido na d1); d2 admite colinearidade; d3 sem enchimento; d6 sem confounding; d1 admite: colinearidade, generaliza\xE7\xE3o, classifica\xE7\xE3o, interpreta\xE7\xE3o, signific\xE2ncia",
          "ciclo7: dica 1 reescrita depois do teste cego do ciclo 6 (leitura final)",
          "ciclo9: s\xF3 reda\xE7\xE3o (ant\xEDteses, vocabul\xE1rio de IA, fechos de efeito); n\xFAmeros, refer\xEAncias e termo sem mudan\xE7a",
          "ciclo12: dicas reescritas como frases completas, com verbo e artigo; conte\xFAdo, termo e refer\xEAncias sem mudan\xE7a",
          "ciclo13: lista de chutes das dicas 1 e 2 e conta do mesmo tamanho; selo do pacote"
        ],
        selo: "3d3e56c67de9"
      },
      ordem_sugerida: 37,
      ambiguidade: {
        concorrentes: [
          "vi\xE9s",
          "sele\xE7\xE3o",
          "erro",
          "colinearidade",
          "aferi\xE7\xE3o",
          "intera\xE7\xE3o",
          "causalidade",
          "perda",
          "imprecis\xE3o",
          "confus\xE3o",
          "modifica\xE7\xE3o"
        ],
        mesmo_tamanho: 1
      }
    },
    {
      id: "pbe-028",
      jogo: "pbe",
      versao: 2,
      status: "revisado",
      termo: {
        exibicao: "Multiplicidade",
        normalizado: "MULTIPLICIDADE",
        tamanho: 14,
        separadores: [],
        classe: "substantivo"
      },
      nivel: 3,
      subtema: "infer\xEAncia b\xE1sica",
      tags: [
        "falso positivo",
        "relato seletivo"
      ],
      dicas: [
        {
          ordem: 1,
          tipo: "categoria",
          texto: "\xC9 uma quest\xE3o discutida na interpreta\xE7\xE3o de resultados de pesquisa."
        },
        {
          ordem: 2,
          tipo: "funcao",
          texto: "Aparece nas se\xE7\xF5es de an\xE1lise estat\xEDstica e nas limita\xE7\xF5es de ensaios cl\xEDnicos."
        },
        {
          ordem: 3,
          tipo: "exemplo",
          texto: "Um ensaio cl\xEDnico com 20 desfechos secund\xE1rios relata s\xF3 os dois com p abaixo de 0,05."
        },
        {
          ordem: 4,
          tipo: "contraste",
          texto: "Nasce do n\xFAmero de testes feitos com os mesmos dados. O vi\xE9s de sele\xE7\xE3o de pacientes \xE9 outro problema."
        },
        {
          ordem: 5,
          tipo: "detalhe",
          texto: "Infla os falsos positivos quando h\xE1 muitas compara\xE7\xF5es: com 20 testes e alfa de 5%, espera-se um por acaso."
        },
        {
          ordem: 6,
          tipo: "quase_entrega",
          texto: "Corre\xE7\xF5es como a de Bonferroni existem para lidar com esse problema."
        }
      ],
      explicacao: {
        resumo: "Aumento da chance de um resultado falso-positivo quando se fazem muitas compara\xE7\xF5es no mesmo estudo: v\xE1rios desfechos, grupos, subgrupos ou an\xE1lises parciais.",
        texto: [
          "Com o limite de p em 0,05, cada compara\xE7\xE3o tem cerca de 1 chance em 20 de dar positivo por puro acaso. Fa\xE7a 20 compara\xE7\xF5es e \xE9 quase certo que alguma vai dar positiva sem efeito real. Um s\xF3 ensaio cl\xEDnico pode gerar milhares de compara\xE7\xF5es poss\xEDveis entre desfechos e grupos. Publicar s\xF3 as que deram certo \xE9 anticient\xEDfico se for sem querer e fraude se for de prop\xF3sito; por isso todas as an\xE1lises feitas devem ser relatadas. Ajustes estat\xEDsticos fazem sentido quando a decis\xE3o depende de um desfecho principal ser significativo [ref:pmid-15866314].",
          "Olhar os dados v\xE1rias vezes durante o ensaio cl\xEDnico tamb\xE9m multiplica o risco e exige regras de parada definidas antes. Ensaios cl\xEDnicos interrompidos cedo por benef\xEDcio tendem a exagerar o efeito [ref:pmid-15885299]."
        ],
        na_pratica: "Compare o registro do protocolo com o artigo. Desfecho principal trocado, muitos desfechos secund\xE1rios e s\xF3 os positivos no resumo s\xE3o sinal de multiplicidade mal tratada."
      },
      referencias: [
        "pmid-15866314",
        "pmid-15885299"
      ],
      motivo_inclusao: "Explica achados positivos pontuais em ensaios com muitos desfechos; ensina a conferir o protocolo registrado.",
      revisao: {
        criado_em: "2026-12-16",
        revisado_em: "2026-12-17",
        ciclos: [
          3,
          5,
          9,
          12,
          13
        ],
        notas: [
          "ciclo3: escada reescrita; candidatos d1..d4 = 6/4/1/1; dica 1 ampliada; defini\xE7\xE3o foi para a dica 5",
          "ciclo5: sem mudan\xE7a nas dicas; d1 admite: aplicabilidade, confiabilidade, especificidade, inconsist\xEAncia, plausibilidade",
          "ciclo9: s\xF3 reda\xE7\xE3o (ant\xEDteses, vocabul\xE1rio de IA, fechos de efeito); n\xFAmeros, refer\xEAncias e termo sem mudan\xE7a",
          "ciclo12: dicas reescritas como frases completas, com verbo e artigo; conte\xFAdo, termo e refer\xEAncias sem mudan\xE7a",
          "ciclo13: lista de chutes das dicas 1 e 2 e conta do mesmo tamanho; selo do pacote"
        ],
        selo: "1c9acc6a88e7"
      },
      ordem_sugerida: 38,
      ambiguidade: {
        concorrentes: [
          "signific\xE2ncia",
          "imprecis\xE3o",
          "heterogeneidade",
          "generaliza\xE7\xE3o",
          "causalidade",
          "seletividade",
          "relev\xE2ncia",
          "variabilidade",
          "intera\xE7\xE3o",
          "confundimento",
          "interpreta\xE7\xE3o",
          "confiabilidade",
          "plausibilidade",
          "aplicabilidade"
        ],
        mesmo_tamanho: 3
      }
    },
    {
      id: "pbe-020",
      jogo: "pbe",
      versao: 2,
      status: "revisado",
      termo: {
        exibicao: "Aplicabilidade",
        normalizado: "APLICABILIDADE",
        tamanho: 14,
        separadores: [],
        classe: "substantivo"
      },
      nivel: 2,
      subtema: "desfechos e aplicabilidade",
      tags: [
        "validade externa",
        "decis\xE3o cl\xEDnica"
      ],
      dicas: [
        {
          ordem: 1,
          tipo: "categoria",
          texto: "\xC9 um atributo julgado ao ler um estudo."
        },
        {
          ordem: 2,
          tipo: "funcao",
          texto: "Aparece em listas de checagem de leitura cr\xEDtica, numa das \xFAltimas perguntas do roteiro."
        },
        {
          ordem: 3,
          tipo: "exemplo",
          texto: "O resultado de um ensaio cl\xEDnico feito em centro de refer\xEAncia, sem pacientes com comorbidades, \xE9 levado ao ambulat\xF3rio do SUS."
        },
        {
          ordem: 4,
          tipo: "contraste",
          texto: "N\xE3o \xE9 a validade interna, que pergunta se o estudo mediu certo o que se prop\xF4s."
        },
        {
          ordem: 5,
          tipo: "detalhe",
          texto: "\xC9 o julgamento de se o resultado vale para o seu paciente. Exclus\xF5es, cen\xE1rio e ades\xE3o pesam nesse julgamento."
        },
        {
          ordem: 6,
          tipo: "quase_entrega",
          texto: "No dicion\xE1rio, \xE9 a qualidade do que pode ser posto em uso. Na leitura cr\xEDtica, diz se o achado serve ao seu caso."
        }
      ],
      explicacao: {
        resumo: "Julgamento de se o resultado de um estudo vale para os seus pacientes, no seu cen\xE1rio de atendimento.",
        texto: [
          "Um ensaio cl\xEDnico mostrou que um rem\xE9dio funciona em adultos de 40 a 65 anos, sem doen\xE7a renal, atendidos em hospitais universit\xE1rios. Seu paciente tem 82 anos, insufici\xEAncia renal e \xE9 atendido numa unidade b\xE1sica. O resultado vale para ele? Essa \xE9 a pergunta da aplicabilidade. Ela depende da validade externa: o quanto os resultados podem ser aplicados a um grupo de pacientes na pr\xE1tica de rotina [ref:pmid-15639683].",
          "M\xE9dicos desconfiam da validade externa de muitos ensaios cl\xEDnicos, sobretudo alguns da ind\xFAstria farmac\xEAutica, e essa desconfian\xE7a j\xE1 levou a deixar de usar tratamentos eficazes. Mesmo assim, pesquisadores, revistas e reguladores d\xE3o pouca aten\xE7\xE3o ao tema, e os artigos costumam relatar mal as informa\xE7\xF5es necess\xE1rias. O autor prop\xF5e uma lista de checagem para o cl\xEDnico [ref:pmid-15639683]."
        ],
        na_pratica: "Compare seu paciente com os crit\xE9rios de inclus\xE3o e o cen\xE1rio do ensaio cl\xEDnico. Ele n\xE3o precisa ser id\xEAntico; pergunte se h\xE1 raz\xE3o forte para o efeito ser diferente nele."
      },
      referencias: [
        "pmid-15639683"
      ],
      motivo_inclusao: "Passo que liga a evid\xEAncia ao paciente concreto; ensina a julgar validade externa sem descartar ensaios por diferen\xE7as irrelevantes.",
      revisao: {
        criado_em: "2026-12-16",
        revisado_em: "2026-12-17",
        ciclos: [
          3,
          5,
          9,
          12,
          13
        ],
        notas: [
          "ciclo3: escada reescrita; candidatos d1..d4 = 6/3/1/1; saiu etapa final da PBE; dica 6 e resumo distinguem de validade externa",
          "ciclo5: d2 gen\xE9rica; d3 sem pergunta; d6 reescrita sem confundir com validade externa; d1 admite: confiabilidade, especificidade, plausibilidade, inconsist\xEAncia, imparcialidade",
          "ciclo9: s\xF3 reda\xE7\xE3o (ant\xEDteses, vocabul\xE1rio de IA, fechos de efeito); n\xFAmeros, refer\xEAncias e termo sem mudan\xE7a",
          "ciclo12: dicas reescritas como frases completas, com verbo e artigo; conte\xFAdo, termo e refer\xEAncias sem mudan\xE7a",
          "ciclo13: lista de chutes das dicas 1 e 2 e conta do mesmo tamanho; selo do pacote"
        ],
        selo: "de407c366308"
      },
      ordem_sugerida: 39,
      ambiguidade: {
        concorrentes: [
          "validade",
          "relev\xE2ncia",
          "generaliza\xE7\xE3o",
          "import\xE2ncia",
          "precis\xE3o",
          "transferibilidade",
          "pertin\xEAncia",
          "confiabilidade",
          "utilidade",
          "viabilidade",
          "custo",
          "plausibilidade"
        ],
        mesmo_tamanho: 2
      }
    },
    {
      id: "pbe-026",
      jogo: "pbe",
      versao: 4,
      status: "revisado",
      termo: {
        exibicao: "Estratifica\xE7\xE3o",
        normalizado: "ESTRATIFICACAO",
        tamanho: 14,
        separadores: [],
        classe: "substantivo"
      },
      nivel: 3,
      subtema: "ensaios cl\xEDnicos",
      tags: [
        "randomiza\xE7\xE3o",
        "fatores progn\xF3sticos"
      ],
      dicas: [
        {
          ordem: 1,
          tipo: "categoria",
          texto: "\xC9 um procedimento usado no planejamento e na an\xE1lise de pesquisas cl\xEDnicas."
        },
        {
          ordem: 2,
          tipo: "funcao",
          texto: "Aparece nos m\xE9todos de ensaios cl\xEDnicos e de estudos observacionais, no plano de an\xE1lise."
        },
        {
          ordem: 3,
          tipo: "exemplo",
          texto: "Ajuda mais em ensaios cl\xEDnicos pequenos, com menos de 400 pacientes, e com poucos fatores."
        },
        {
          ordem: 4,
          tipo: "contraste",
          texto: "Agrupa os participantes por fatores progn\xF3sticos conhecidos. Sorteio e pareamento s\xE3o passos \xE0 parte."
        },
        {
          ordem: 5,
          tipo: "detalhe",
          texto: "Consiste em dividir os participantes em camadas por fatores progn\xF3sticos antes de sortear ou de analisar."
        },
        {
          ordem: 6,
          tipo: "quase_entrega",
          texto: "Na geologia, a mesma palavra descreve a disposi\xE7\xE3o das rochas em camadas sobrepostas."
        }
      ],
      explicacao: {
        resumo: "Dividir os participantes em subgrupos parecidos por fatores que pesam no progn\xF3stico, antes do sorteio ou na an\xE1lise, para equilibrar esses fatores entre os grupos.",
        texto: [
          "Num ensaio cl\xEDnico pequeno de um rem\xE9dio para AVC, o sorteio pode, por azar, colocar mais pacientes graves num dos grupos. Para evitar isso, separam-se os pacientes por gravidade e sorteia-se dentro de cada faixa. Isso \xE9 randomiza\xE7\xE3o estratificada: ela evita desequil\xEDbrio em fatores conhecidos que afetam o progn\xF3stico ou a resposta ao tratamento [ref:pmid-9973070].",
          "O ganho aparece sobretudo em ensaios cl\xEDnicos pequenos, com menos de 400 pacientes, e s\xF3 quando o fator tem grande peso no progn\xF3stico. Nesses casos, pode evitar falsos positivos e aumentar o poder. Os especialistas recomendam usar poucos estratos. E, uma vez que se estratifica, os fatores escolhidos precisam entrar tamb\xE9m na an\xE1lise [ref:pmid-9973070]."
        ],
        na_pratica: "Em ensaio cl\xEDnico pequeno, veja se o sorteio foi estratificado pelos fatores progn\xF3sticos fortes e se a an\xE1lise levou esses fatores em conta. Estratificar no desenho e ignorar na an\xE1lise desperdi\xE7a o ganho."
      },
      referencias: [
        "pmid-9973070"
      ],
      motivo_inclusao: "Aparece na se\xE7\xE3o de randomiza\xE7\xE3o de muitos ensaios; ensina quando o equil\xEDbrio de fatores progn\xF3sticos importa.",
      revisao: {
        criado_em: "2026-12-16",
        revisado_em: "2026-12-17",
        ciclos: [
          3,
          5,
          9,
          10,
          12,
          13
        ],
        notas: [
          "ciclo3: escada reescrita; candidatos d1..d4 = 5/3/2/1; defini\xE7\xE3o foi para a dica 5; dica 4 separa de emparelhamento",
          "ciclo5: d2 gen\xE9rica; d4 sem blocos (randomiza\xE7\xE3o em blocos \xE9 outro conceito); d6 sem a raiz latina; d1 admite: multiplicidade, categoriza\xE7\xE3o, discretiza\xE7\xE3o, especificidade, hierarquiza\xE7\xE3o",
          "ciclo9: s\xF3 reda\xE7\xE3o (ant\xEDteses, vocabul\xE1rio de IA, fechos de efeito); n\xFAmeros, refer\xEAncias e termo sem mudan\xE7a",
          "ciclo10: dica encurtada para at\xE9 110 caracteres (D-09-24, tela de 320 px); sentido e dados sem mudan\xE7a",
          "ciclo11: dica de categoria reescrita para n\xE3o ler como o nome do termo (pedido do Gabriel, 16/12/2026)",
          "ciclo12: dicas reescritas como frases completas, com verbo e artigo; conte\xFAdo, termo e refer\xEAncias sem mudan\xE7a",
          "ciclo13: lista de chutes das dicas 1 e 2 e conta do mesmo tamanho; selo do pacote"
        ],
        selo: "57857f070142"
      },
      ordem_sugerida: 40,
      ambiguidade: {
        concorrentes: [
          "randomiza\xE7\xE3o",
          "pareamento",
          "ajuste",
          "aloca\xE7\xE3o",
          "blocagem",
          "minimiza\xE7\xE3o",
          "pondera\xE7\xE3o",
          "imputa\xE7\xE3o",
          "agrupamento",
          "padroniza\xE7\xE3o",
          "amostragem"
        ],
        mesmo_tamanho: 0
      }
    },
    {
      id: "pbe-008",
      jogo: "pbe",
      versao: 2,
      status: "revisado",
      termo: {
        exibicao: "Especificidade",
        normalizado: "ESPECIFICIDADE",
        tamanho: 14,
        separadores: [],
        classe: "substantivo"
      },
      nivel: 1,
      subtema: "testes diagn\xF3sticos",
      tags: [
        "acur\xE1cia diagn\xF3stica",
        "falso positivo"
      ],
      dicas: [
        {
          ordem: 1,
          tipo: "categoria",
          texto: "\xC9 uma qualidade metodol\xF3gica ou estat\xEDstica discutida em artigos de sa\xFAde."
        },
        {
          ordem: 2,
          tipo: "funcao",
          texto: "Aparece em relat\xF3rios de valida\xE7\xE3o, de exames ou de question\xE1rios, ao lado de outras propriedades medidas."
        },
        {
          ordem: 3,
          tipo: "exemplo",
          texto: "Quando esse valor \xE9 alto, um resultado positivo ajuda a confirmar o diagn\xF3stico."
        },
        {
          ordem: 4,
          tipo: "contraste",
          texto: "Detectar os doentes cabe \xE0 outra metade do par."
        },
        {
          ordem: 5,
          tipo: "detalhe",
          texto: "\xC9 a propor\xE7\xE3o de pessoas sem a doen\xE7a em que o exame d\xE1 negativo: de 200 saud\xE1veis, negativo em 190."
        },
        {
          ordem: 6,
          tipo: "quase_entrega",
          texto: "\xC9 a taxa de verdadeiros negativos, o complemento da taxa de falsos positivos."
        }
      ],
      explicacao: {
        resumo: "Propor\xE7\xE3o de pessoas sem a doen\xE7a que t\xEAm teste negativo. Um teste muito espec\xEDfico d\xE1 poucos falsos positivos, por isso um resultado positivo ajuda a confirmar a doen\xE7a.",
        texto: [
          "Se 100 pessoas saud\xE1veis fazem o teste e 90 d\xE3o negativo, a especificidade \xE9 de 90%. As outras 10 s\xE3o falsos positivos: pessoas sem a doen\xE7a que levam um susto. Junto com a sensibilidade, a especificidade descreve a validade de um teste, e mexer no ponto de corte troca uma pela outra. Aten\xE7\xE3o: quando a doen\xE7a \xE9 rara, at\xE9 um teste muito bom gera mais falsos positivos que verdadeiros [ref:pmid-11897304].",
          "A especificidade tamb\xE9m n\xE3o \xE9 um n\xFAmero fixo do teste. Numa an\xE1lise de 23 metan\xE1lises, com 416 estudos, ela tendeu a ser menor onde a doen\xE7a era mais comum. Os autores atribuem isso a diferen\xE7as no tipo de paciente avaliado em cada lugar [ref:pmid-23798453]."
        ],
        na_pratica: "Ao usar a especificidade de um artigo, veja se a popula\xE7\xE3o do estudo se parece com a sua. Tipo de paciente e frequ\xEAncia da doen\xE7a diferentes mudam o n\xFAmero."
      },
      referencias: [
        "pmid-11897304",
        "pmid-23798453"
      ],
      motivo_inclusao: "Par da sensibilidade em todo estudo diagn\xF3stico; ensina por que falsos positivos pesam em popula\xE7\xF5es de baixa preval\xEAncia.",
      revisao: {
        criado_em: "2026-12-16",
        revisado_em: "2026-12-17",
        ciclos: [
          3,
          5,
          9,
          12,
          13
        ],
        notas: [
          "ciclo3: escada reescrita; candidatos d1..d4 = 6/3/1/1; dica 1 ampliada para al\xE9m de teste diagn\xF3stico",
          "ciclo5: d2 admite confiabilidade (valida\xE7\xE3o de question\xE1rios); d1 admite: confiabilidade, aplicabilidade, plausibilidade, inconsist\xEAncia, imparcialidade",
          "ciclo9: s\xF3 reda\xE7\xE3o (ant\xEDteses, vocabul\xE1rio de IA, fechos de efeito); n\xFAmeros, refer\xEAncias e termo sem mudan\xE7a",
          "ciclo12: dicas reescritas como frases completas, com verbo e artigo; conte\xFAdo, termo e refer\xEAncias sem mudan\xE7a",
          "ciclo13: lista de chutes das dicas 1 e 2 e conta do mesmo tamanho; selo do pacote"
        ],
        selo: "07005009131d"
      },
      ordem_sugerida: 41,
      ambiguidade: {
        concorrentes: [
          "sensibilidade",
          "confiabilidade",
          "validade",
          "acur\xE1cia",
          "reprodutibilidade",
          "precis\xE3o",
          "consist\xEAncia",
          "concord\xE2ncia",
          "responsividade",
          "calibra\xE7\xE3o",
          "fidedignidade"
        ],
        mesmo_tamanho: 2
      }
    },
    {
      id: "nutricao-010",
      jogo: "nutricao",
      versao: 1,
      status: "revisado",
      termo: {
        exibicao: "Lactose",
        normalizado: "LACTOSE",
        tamanho: 7,
        separadores: [],
        classe: "substantivo"
      },
      nivel: 1,
      subtema: "alimentos e intoler\xE2ncias",
      tags: [
        "latic\xEDnios",
        "intoler\xE2ncia",
        "carboidratos"
      ],
      dicas: [
        {
          ordem: 1,
          tipo: "categoria",
          texto: "\xC9 um carboidrato estudado em bioqu\xEDmica e em tecnologia de alimentos."
        },
        {
          ordem: 2,
          tipo: "funcao",
          texto: "Aparece em testes respirat\xF3rios de hidrog\xEAnio pedidos por gastroenterologistas."
        },
        {
          ordem: 3,
          tipo: "exemplo",
          texto: "O paciente tem gases e diarreia depois de um copo grande de leite, mas tolera bem queijo curado."
        },
        {
          ordem: 4,
          tipo: "contraste",
          texto: "A intoler\xE2ncia a esse a\xE7\xFAcar n\xE3o \xE9 alergia \xE0 prote\xEDna do leite: n\xE3o h\xE1 rea\xE7\xE3o imune, s\xF3 m\xE1 digest\xE3o."
        },
        {
          ordem: 5,
          tipo: "detalhe",
          texto: "\xC9 um dissacar\xEDdeo quebrado por uma enzima da borda em escova que, em muitos adultos, perde atividade ap\xF3s o desmame."
        },
        {
          ordem: 6,
          tipo: "quase_entrega",
          texto: "\xC9 o a\xE7\xFAcar do leite, presente tamb\xE9m no soro e no leite humano."
        }
      ],
      explicacao: {
        resumo: "A\xE7\xFAcar do leite, formado por glicose e galactose. Quando falta a enzima que o quebra no intestino, ele fermenta no c\xF3lon e pode causar gases, incha\xE7o e diarreia.",
        texto: [
          "Para ser absorvida, a lactose precisa ser cortada em duas partes pela lactase, uma enzima do intestino. Muita gente produz menos lactase na vida adulta. A lactose que sobra chega ao c\xF3lon, as bact\xE9rias a fermentam e aparecem gases, incha\xE7o e diarreia. Mas pouca lactase n\xE3o quer dizer que a pessoa precise cortar todo latic\xEDnio.",
          "Uma revis\xE3o de 36 ensaios cl\xEDnicos randomizados mostrou, com evid\xEAncia de qualidade moderada, que a maioria dos adultos com intoler\xE2ncia ou m\xE1 absor\xE7\xE3o tolera 12 a 15 g de lactose, mais ou menos um copo de leite. N\xE3o houve evid\xEAncia suficiente de que leite quase sem lactose reduza os sintomas em compara\xE7\xE3o com mais de 12 g, nem de que probi\xF3ticos ou adapta\xE7\xE3o gradual ajudem. A maioria dos estudos avaliou pessoas com m\xE1 absor\xE7\xE3o, e n\xE3o com sintomas, o que limita a conclus\xE3o [ref:pmid-20404262]."
        ],
        na_pratica: "Antes de cortar todo latic\xEDnio, teste por\xE7\xF5es menores. A maioria tolera um copo de leite por vez, e a evid\xEAncia a favor de produtos sem lactose e probi\xF3ticos para os sintomas ainda \xE9 fraca."
      },
      referencias: [
        "pmid-20404262"
      ],
      motivo_inclusao: "Queixa di\xE1ria no consult\xF3rio; ensina que m\xE1 absor\xE7\xE3o n\xE3o obriga exclus\xE3o total e que a dose tolerada \xE9 maior do que se imagina.",
      revisao: {
        criado_em: "2026-12-16",
        revisado_em: "2026-12-17",
        ciclos: [
          3,
          5,
          12,
          13
        ],
        notas: [
          "ciclo3: escada reescrita; candidatos d1..d4 = 7/3/1/1; dificuldade mantida; dicas 5 e 6 excluem a maltose de forma expl\xEDcita",
          "ciclo5: d1 sem queixa gastrointestinal (a d2 traz o teste respirat\xF3rio); d5 corrigida (persist\xEAncia da lactase) e sem a maltose; d1 admite: lactose, frutose, glicose, maltose, pectina",
          "ciclo12: dicas reescritas como frases completas, com verbo e artigo; conte\xFAdo, termo e refer\xEAncias sem mudan\xE7a",
          "ciclo13: lista de chutes das dicas 1 e 2 e conta do mesmo tamanho; selo do pacote"
        ],
        selo: "86292ba0c9b4"
      },
      ordem_sugerida: 1,
      ambiguidade: {
        concorrentes: [
          "frutose",
          "glicose",
          "sacarose",
          "maltose",
          "galactose",
          "sorbitol",
          "rafinose",
          "amido",
          "inulina",
          "xilose",
          "manitol"
        ],
        mesmo_tamanho: 5
      }
    },
    {
      id: "nutricao-017",
      jogo: "nutricao",
      versao: 2,
      status: "revisado",
      termo: {
        exibicao: "Microbiota",
        normalizado: "MICROBIOTA",
        tamanho: 10,
        separadores: [],
        classe: "substantivo"
      },
      nivel: 1,
      subtema: "microbiota intestinal",
      tags: [
        "intestino",
        "dieta",
        "fibras"
      ],
      dicas: [
        {
          ordem: 1,
          tipo: "categoria",
          texto: "\xC9 um assunto da gastroenterologia que chegou ao consult\xF3rio de nutri\xE7\xE3o e aos r\xF3tulos."
        },
        {
          ordem: 2,
          tipo: "funcao",
          texto: "Aparece em pesquisas com amostras de fezes e em promessas de produtos para o intestino."
        },
        {
          ordem: 3,
          tipo: "exemplo",
          texto: "Em poucos dias de dieta s\xF3 com produtos animais, mudam os g\xEAneros de bact\xE9rias que dominam o intestino."
        },
        {
          ordem: 4,
          tipo: "contraste",
          texto: "Fala s\xF3 dos organismos. O termo vizinho abrange tamb\xE9m genes, metab\xF3litos e ambiente."
        },
        {
          ordem: 5,
          tipo: "detalhe",
          texto: "\xC9 a comunidade de bact\xE9rias, fungos e v\xEDrus que vive no intestino e em outras superf\xEDcies do corpo."
        },
        {
          ordem: 6,
          tipo: "quase_entrega",
          texto: "O antigo nome popular era flora intestinal, a popula\xE7\xE3o de organismos em si."
        }
      ],
      explicacao: {
        resumo: "Conjunto de microrganismos, como bact\xE9rias, fungos e v\xEDrus, que vive no intestino e em outras partes do corpo.",
        texto: [
          "No intestino vivem trilh\xF5es de microrganismos. Eles se alimentam do que comemos, sobretudo do que n\xE3o digerimos, e produzem subst\xE2ncias que o corpo absorve. A dieta de longo prazo molda essa comunidade, mas um estudo mostrou que ela tamb\xE9m muda em poucos dias. Volunt\xE1rios comeram por um curto per\xEDodo s\xF3 produtos animais ou s\xF3 vegetais, e a microbiota mudou de forma clara e parecida em todos [ref:pmid-24336217].",
          "Com a dieta animal, cresceram bact\xE9rias que toleram bile, como Bilophila, e ca\xEDram as que digerem fibras vegetais. Os autores sugerem uma liga\xE7\xE3o entre gordura da dieta, \xE1cidos biliares e bact\xE9rias capazes de desencadear inflama\xE7\xE3o intestinal, mas isso \xE9 hip\xF3tese: o estudo n\xE3o mediu doen\xE7a [ref:pmid-24336217]."
        ],
        na_pratica: "Mudar a dieta muda a microbiota em dias, e isso \xE9 mensur\xE1vel. Antes de prometer efeito na sa\xFAde, pe\xE7a o ensaio cl\xEDnico que mediu doen\xE7a ou sintoma."
      },
      referencias: [
        "pmid-24336217"
      ],
      motivo_inclusao: "Tema onipresente em consultas e propagandas; ensina que a dieta muda a comunidade r\xE1pido e que composi\xE7\xE3o n\xE3o \xE9 desfecho cl\xEDnico.",
      revisao: {
        criado_em: "2026-12-16",
        revisado_em: "2026-12-17",
        ciclos: [
          3,
          5,
          9,
          12,
          13
        ],
        notas: [
          "ciclo3: escada reescrita; candidatos d1..d4 = 5/4/2/1; dificuldade mantida; dicas 4, 5 e 6 apontam para os organismos, n\xE3o para os genes",
          "ciclo5: d4 e resumo corrigidos (microbioma inclui genes, metab\xF3litos e ambiente; n\xE3o \xE9 cat\xE1logo de genes); d1 admite: microbiota, microbioma, probi\xF3tico, prebi\xF3tico, simbi\xF3tico",
          "ciclo9: s\xF3 reda\xE7\xE3o (ant\xEDteses, vocabul\xE1rio de IA, fechos de efeito); n\xFAmeros, refer\xEAncias e termo sem mudan\xE7a",
          "ciclo12: dicas reescritas como frases completas, com verbo e artigo; conte\xFAdo, termo e refer\xEAncias sem mudan\xE7a",
          "ciclo13: lista de chutes das dicas 1 e 2 e conta do mesmo tamanho; selo do pacote"
        ],
        selo: "40d922e4de9f"
      },
      ordem_sugerida: 2,
      ambiguidade: {
        concorrentes: [
          "disbiose",
          "probi\xF3ticos",
          "fibras",
          "flora",
          "prebi\xF3ticos",
          "gl\xFAten",
          "intestino",
          "permeabilidade",
          "fermenta\xE7\xE3o",
          "microbioma",
          "bact\xE9rias",
          "probi\xF3tico"
        ],
        mesmo_tamanho: 2
      }
    },
    {
      id: "nutricao-022",
      jogo: "nutricao",
      versao: 2,
      status: "revisado",
      termo: {
        exibicao: "Fibra",
        normalizado: "FIBRA",
        tamanho: 5,
        separadores: [],
        classe: "substantivo"
      },
      nivel: 1,
      subtema: "nutrientes",
      tags: [
        "carboidratos",
        "gr\xE3os integrais",
        "doen\xE7as cr\xF4nicas"
      ],
      dicas: [
        {
          ordem: 1,
          tipo: "categoria",
          texto: "\xC9 um item que entra no c\xE1lculo de quase toda avalia\xE7\xE3o de consumo alimentar."
        },
        {
          ordem: 2,
          tipo: "funcao",
          texto: "Aparece em metas di\xE1rias de ingest\xE3o e em c\xE1lculos de recordat\xF3rio alimentar."
        },
        {
          ordem: 3,
          tipo: "exemplo",
          texto: "Feij\xE3o, aveia e gr\xE3os integrais s\xE3o boas fontes."
        },
        {
          ordem: 4,
          tipo: "contraste",
          texto: "N\xE3o \xE9 mineral, prote\xEDna nem gordura. Rende menos energia que o amido, e essa energia vem da fermenta\xE7\xE3o no c\xF3lon."
        },
        {
          ordem: 5,
          tipo: "detalhe",
          texto: "\xC9 a parte dos vegetais que resiste \xE0 digest\xE3o no intestino delgado e chega ao c\xF3lon. De 25 a 29 g por dia trouxe o maior benef\xEDcio."
        },
        {
          ordem: 6,
          tipo: "quase_entrega",
          texto: "Pode ser sol\xFAvel ou insol\xFAvel, e a palavra que mais acompanha o nome \xE9 alimentar."
        }
      ],
      explicacao: {
        resumo: "Parte dos alimentos vegetais que n\xE3o \xE9 digerida no intestino delgado. Comer mais fibra se associa a menor risco de v\xE1rias doen\xE7as cr\xF4nicas.",
        texto: [
          "Gr\xE3os integrais, feij\xE3o, frutas e verduras t\xEAm partes que o intestino delgado n\xE3o consegue digerir. Essa fibra segue at\xE9 o c\xF3lon, d\xE1 volume \xE0s fezes e serve de alimento \xE0s bact\xE9rias. Uma s\xE9rie de revis\xF5es sistem\xE1ticas de 2019 juntou 185 estudos prospectivos e 58 ensaios cl\xEDnicos para medir o quanto ela importa [ref:pmid-30638909].",
          "Comparando quem comia mais fibra com quem comia menos, os estudos observacionais mostraram 15% a 30% menos mortes, doen\xE7a coronariana, AVC, diabetes tipo 2 e c\xE2ncer colorretal. Nos ensaios cl\xEDnicos, mais fibra reduziu peso, press\xE3o e colesterol. O maior benef\xEDcio apareceu com 25 a 29 g por dia. A certeza foi moderada para a fibra e baixa para o \xEDndice glic\xEAmico [ref:pmid-30638909]."
        ],
        na_pratica: "Mire 25 g de fibra por dia ou mais, vindos de alimentos, trocando refinados por integrais. A quantidade de fibra tem evid\xEAncia mais firme que o \xEDndice glic\xEAmico."
      },
      referencias: [
        "pmid-30638909"
      ],
      motivo_inclusao: "Nutriente presente em toda avalia\xE7\xE3o diet\xE9tica; ensina a meta di\xE1ria e a diferen\xE7a de certeza entre fibra e \xEDndice glic\xEAmico.",
      revisao: {
        criado_em: "2026-12-16",
        revisado_em: "2026-12-17",
        ciclos: [
          3,
          5,
          9,
          12,
          13
        ],
        notas: [
          "ciclo3: escada reescrita; candidatos d1..d4 = 6/4/3/1; exemplo deixa ferro e zinco em jogo; contraste exclui minerais",
          "ciclo5: d4 corrigida (fibra ferment\xE1vel rende energia, menor que o amido), sem n\xFAmero fora das fontes; d1 admite: fibra, s\xF3dio, ferro, zinco, amido",
          "ciclo9: s\xF3 reda\xE7\xE3o (ant\xEDteses, vocabul\xE1rio de IA, fechos de efeito); n\xFAmeros, refer\xEAncias e termo sem mudan\xE7a",
          "ciclo12: dicas reescritas como frases completas, com verbo e artigo; conte\xFAdo, termo e refer\xEAncias sem mudan\xE7a",
          "ciclo13: lista de chutes das dicas 1 e 2 e conta do mesmo tamanho; selo do pacote"
        ],
        selo: "efe6f4fc343d"
      },
      ordem_sugerida: 3,
      ambiguidade: {
        concorrentes: [
          "s\xF3dio",
          "a\xE7\xFAcar",
          "gordura",
          "prote\xEDna",
          "energia",
          "caloria",
          "c\xE1lcio",
          "ferro",
          "carboidrato",
          "colesterol",
          "pot\xE1ssio"
        ],
        mesmo_tamanho: 2
      }
    },
    {
      id: "nutricao-033",
      jogo: "nutricao",
      versao: 1,
      status: "revisado",
      termo: {
        exibicao: "Recordat\xF3rio",
        normalizado: "RECORDATORIO",
        tamanho: 12,
        separadores: [],
        classe: "substantivo"
      },
      nivel: 2,
      subtema: "avalia\xE7\xE3o do consumo",
      tags: [
        "inqu\xE9rito alimentar",
        "epidemiologia nutricional"
      ],
      dicas: [
        {
          ordem: 1,
          tipo: "categoria",
          texto: "\xC9 um instrumento usado em nutri\xE7\xE3o cl\xEDnica e em pesquisa."
        },
        {
          ordem: 2,
          tipo: "funcao",
          texto: "Depende da mem\xF3ria e da sinceridade de quem responde."
        },
        {
          ordem: 3,
          tipo: "exemplo",
          texto: "Na vers\xE3o mais usada, cobre as \xFAltimas 24 horas e pode ser repetido em dias diferentes."
        },
        {
          ordem: 4,
          tipo: "contraste",
          texto: "Diferente do di\xE1rio alimentar, \xE9 feito depois que a pessoa comeu, numa entrevista."
        },
        {
          ordem: 5,
          tipo: "detalhe",
          texto: "\xC9 um m\xE9todo aberto de avaliar a ingest\xE3o, em que a pessoa relata tudo o que comeu e bebeu num per\xEDodo recente."
        },
        {
          ordem: 6,
          tipo: "quase_entrega",
          texto: "O nome vem do verbo que significa trazer de volta \xE0 mem\xF3ria."
        }
      ],
      explicacao: {
        resumo: "Entrevista em que a pessoa conta tudo o que comeu e bebeu num per\xEDodo recente, em geral as \xFAltimas 24 horas.",
        texto: [
          "O nutricionista pergunta: o que voc\xEA comeu desde que acordou ontem? Caf\xE9 com qu\xEA? Quanto de arroz? E \xE0 tarde? Isso \xE9 o recordat\xF3rio de 24 horas, um dos m\xE9todos de relato aberto, ao lado do registro alimentar. H\xE1 tamb\xE9m m\xE9todos fechados, como o question\xE1rio de frequ\xEAncia alimentar. Cada um tem vantagens e limites, e todos dependem do que a pessoa conta [ref:pmid-25078382].",
          "O recordat\xF3rio depende da mem\xF3ria e de um \xFAnico dia, que pode n\xE3o representar a semana. Numa revis\xE3o que comparou recordat\xF3rios com a dosagem de s\xF3dio na urina de 24 horas, padr\xE3o de refer\xEAncia para esse nutriente, a correla\xE7\xE3o variou de 0,16 a 0,72, e a concord\xE2ncia individual foi ruim. Os autores recomendam avaliar v\xE1rios dias [ref:pmid-30298972]."
        ],
        na_pratica: "Para estimar o consumo habitual, repita o recordat\xF3rio em dias diferentes, incluindo o fim de semana, e use medidas caseiras para ajudar a pessoa a lembrar."
      },
      referencias: [
        "pmid-25078382",
        "pmid-30298972"
      ],
      motivo_inclusao: "Instrumento mais usado no consult\xF3rio e em inqu\xE9ritos; ensina o limite da mem\xF3ria e da varia\xE7\xE3o entre dias.",
      revisao: {
        criado_em: "2026-12-17",
        revisado_em: "2026-12-17",
        ciclos: [
          13
        ],
        notas: [
          "ciclo13: desafio novo, escrito com a regra do tamanho; refer\xEAncia conferida no PubMed"
        ],
        selo: "528a32405dcb"
      },
      ambiguidade: {
        concorrentes: [
          "question\xE1rio",
          "entrevista",
          "anamnese",
          "di\xE1rio",
          "autorrelato",
          "inqu\xE9rito",
          "formul\xE1rio",
          "registro",
          "depoimento",
          "autoavalia\xE7\xE3o",
          "escala",
          "levantamento"
        ],
        mesmo_tamanho: 2
      },
      ordem_sugerida: 4
    },
    {
      id: "nutricao-014",
      jogo: "nutricao",
      versao: 2,
      status: "revisado",
      termo: {
        exibicao: "Bioimped\xE2ncia",
        normalizado: "BIOIMPEDANCIA",
        tamanho: 13,
        separadores: [],
        classe: "substantivo"
      },
      nivel: 2,
      subtema: "avalia\xE7\xE3o nutricional",
      tags: [
        "composi\xE7\xE3o corporal",
        "\xE1gua corporal",
        "massa livre de gordura"
      ],
      dicas: [
        {
          ordem: 1,
          tipo: "categoria",
          texto: "\xC9 um exame complementar de uso ambulatorial e hospitalar."
        },
        {
          ordem: 2,
          tipo: "funcao",
          texto: "Aparece em estudos de composi\xE7\xE3o corporal que comparam o resultado com um m\xE9todo de refer\xEAncia."
        },
        {
          ordem: 3,
          tipo: "exemplo",
          texto: "Pede jejum, bexiga vazia e nada de exerc\xEDcio antes da medida."
        },
        {
          ordem: 4,
          tipo: "contraste",
          texto: "Depende de equa\xE7\xF5es, n\xE3o mede gordura diretamente nem usa raio X, e erra mais com edema ou desidrata\xE7\xE3o."
        },
        {
          ordem: 5,
          tipo: "detalhe",
          texto: "Estima a \xE1gua corporal e a massa livre de gordura pela oposi\xE7\xE3o do corpo a uma corrente el\xE9trica fraca."
        },
        {
          ordem: 6,
          tipo: "quase_entrega",
          texto: "O \xE2ngulo de fase \xE9 um dos seus derivados, e balan\xE7as dom\xE9sticas com placas met\xE1licas usam o mesmo princ\xEDpio."
        }
      ],
      explicacao: {
        resumo: "M\xE9todo que estima a \xE1gua do corpo e a massa livre de gordura medindo a resist\xEAncia do corpo a uma corrente el\xE9trica fraca, com equa\xE7\xF5es validadas.",
        texto: [
          "A corrente el\xE9trica passa f\xE1cil pela \xE1gua e pelos tecidos ricos em \xE1gua, como o m\xFAsculo, e passa mal pela gordura. O aparelho mede essa resist\xEAncia e, com uma equa\xE7\xE3o, estima a \xE1gua corporal e a massa livre de gordura. A gordura sai por diferen\xE7a. O m\xE9todo \xE9 muito usado, mas falta padroniza\xE7\xE3o [ref:pmid-15380917].",
          "Ele funciona em pessoas sem grandes altera\xE7\xF5es de l\xEDquidos, desde que se use uma equa\xE7\xE3o feita para aquela popula\xE7\xE3o, idade ou doen\xE7a e um preparo padronizado. O grupo de trabalho da ESPEN listou as equa\xE7\xF5es validadas e ordenou-as pelo erro. Para estimar mudan\xE7as da \xE1gua dentro e fora das c\xE9lulas, e para usar o m\xE9todo em pessoas com hidrata\xE7\xE3o alterada, ainda faltava pesquisa [ref:pmid-15380917]."
        ],
        na_pratica: "Use equa\xE7\xE3o validada para a popula\xE7\xE3o do paciente e padronize o preparo. Em edema, ascite ou desidrata\xE7\xE3o, a premissa do m\xE9todo cai e o n\xFAmero perde valor."
      },
      referencias: [
        "pmid-15380917"
      ],
      motivo_inclusao: "M\xE9todo de composi\xE7\xE3o corporal mais acess\xEDvel no consult\xF3rio; ensina os pressupostos que tornam o resultado confi\xE1vel ou n\xE3o.",
      revisao: {
        criado_em: "2026-12-16",
        revisado_em: "2026-12-17",
        ciclos: [
          3,
          5,
          9,
          12,
          13
        ],
        notas: [
          "ciclo3: escada reescrita; candidatos d1..d4 = 3/3/2/1; campo de 13 letras \xE9 estreito (antropometria, densitometria); defini\xE7\xE3o foi para a dica 5",
          "ciclo5: d1 nova, distinta da 13; d6 sem impedance; d1 admite: bioimped\xE2ncia, densitometria, cintilografia, glicosimetria, oftalmoscopia",
          "ciclo9: s\xF3 reda\xE7\xE3o (ant\xEDteses, vocabul\xE1rio de IA, fechos de efeito); n\xFAmeros, refer\xEAncias e termo sem mudan\xE7a",
          "ciclo12: dicas reescritas como frases completas, com verbo e artigo; conte\xFAdo, termo e refer\xEAncias sem mudan\xE7a",
          "ciclo13: lista de chutes das dicas 1 e 2 e conta do mesmo tamanho; selo do pacote"
        ],
        selo: "b68e49ca6e33"
      },
      ordem_sugerida: 5,
      ambiguidade: {
        concorrentes: [
          "densitometria",
          "antropometria",
          "adipometria",
          "ultrassom",
          "tomografia",
          "calorimetria",
          "pletismografia",
          "resson\xE2ncia",
          "dinamometria",
          "dexa",
          "absorciometria"
        ],
        mesmo_tamanho: 2
      }
    },
    {
      id: "nutricao-006",
      jogo: "nutricao",
      versao: 2,
      status: "revisado",
      termo: {
        exibicao: "Prebi\xF3tico",
        normalizado: "PREBIOTICO",
        tamanho: 10,
        separadores: [],
        classe: "substantivo"
      },
      nivel: 2,
      subtema: "microbiota intestinal",
      tags: [
        "fibras",
        "intestino",
        "alimentos funcionais"
      ],
      dicas: [
        {
          ordem: 1,
          tipo: "categoria",
          texto: "\xC9 um componente da dieta estudado por seus efeitos no intestino grosso."
        },
        {
          ordem: 2,
          tipo: "funcao",
          texto: "Aparece em f\xF3rmulas infantis e em consensos de defini\xE7\xE3o da ISAPP."
        },
        {
          ordem: 3,
          tipo: "exemplo",
          texto: "Vem junto com bact\xE9rias vivas no mesmo sach\xEA, mas tamb\xE9m \xE9 vendido sozinho, em p\xF3, para misturar \xE0 \xE1gua."
        },
        {
          ordem: 4,
          tipo: "contraste",
          texto: "Serve de alimento seletivo \xE0s bact\xE9rias e n\xE3o cont\xE9m organismos vivos."
        },
        {
          ordem: 5,
          tipo: "detalhe",
          texto: "\xC9 um substrato usado de forma seletiva por microrganismos do hospedeiro, com benef\xEDcio \xE0 sa\xFAde. A inulina \xE9 o exemplo cl\xE1ssico."
        },
        {
          ordem: 6,
          tipo: "quase_entrega",
          texto: "Na linguagem de r\xF3tulo, \xE9 o alimento das bact\xE9rias boas do intestino. A defini\xE7\xE3o foi revista num consenso de 2017."
        }
      ],
      explicacao: {
        resumo: "Subst\xE2ncia usada de forma seletiva por microrganismos do corpo e que traz benef\xEDcio \xE0 sa\xFAde. Precisa de efeito mediado pela microbiota e de benef\xEDcio comprovado.",
        texto: [
          "Pense no prebi\xF3tico como o adubo e no probi\xF3tico como a semente. O prebi\xF3tico alimenta, de forma seletiva, certas bact\xE9rias que j\xE1 vivem no corpo, e isso traz um benef\xEDcio. Em 2017, um painel de especialistas da ISAPP atualizou a defini\xE7\xE3o: substrato utilizado de forma seletiva por microrganismos do hospedeiro, com benef\xEDcio \xE0 sa\xFAde [ref:pmid-28611480].",
          "A defini\xE7\xE3o nova \xE9 mais ampla: pode incluir subst\xE2ncias que n\xE3o s\xE3o carboidratos, uso fora do intestino e produtos que n\xE3o s\xE3o alimento. Mas mant\xE9m duas exig\xEAncias: o efeito precisa passar pela microbiota de forma seletiva, e o benef\xEDcio precisa estar documentado. O objetivo \xE9 que o termo seja usado do mesmo jeito em pesquisa, propaganda e regula\xE7\xE3o [ref:pmid-28611480]."
        ],
        na_pratica: "Fibra ferment\xE1vel n\xE3o \xE9 prebi\xF3tico automaticamente. O nome exige uso seletivo pela microbiota e benef\xEDcio documentado; pe\xE7a os dois ao avaliar um produto ou um estudo."
      },
      referencias: [
        "pmid-28611480"
      ],
      motivo_inclusao: "Par conceitual do probi\xF3tico, comum em r\xF3tulos e prescri\xE7\xF5es; ensina os dois requisitos da defini\xE7\xE3o atual.",
      revisao: {
        criado_em: "2026-12-16",
        revisado_em: "2026-12-17",
        ciclos: [
          3,
          5,
          9,
          12,
          13
        ],
        notas: [
          "ciclo3: escada reescrita; candidatos d1..d4 = 6/3/2/1; inulina e FOS desceram para a dica 5; datas unificadas em 2017 (dica 6 e explica\xE7\xE3o)",
          "ciclo5: d2 sem suplemento de fibra (ISAPP vale para os dois termos do par); d6 sem a instru\xE7\xE3o do prefixo; d1 admite: prebi\xF3tico, probi\xF3tico, simbi\xF3tico, polifen\xF3is, fermentado",
          "ciclo9: s\xF3 reda\xE7\xE3o (ant\xEDteses, vocabul\xE1rio de IA, fechos de efeito); n\xFAmeros, refer\xEAncias e termo sem mudan\xE7a",
          "ciclo12: dicas reescritas como frases completas, com verbo e artigo; conte\xFAdo, termo e refer\xEAncias sem mudan\xE7a",
          "ciclo13: lista de chutes das dicas 1 e 2 e conta do mesmo tamanho; selo do pacote"
        ],
        selo: "e9c7ff1adc7a"
      },
      ordem_sugerida: 6,
      ambiguidade: {
        concorrentes: [
          "probi\xF3tico",
          "simbi\xF3tico",
          "fibra",
          "inulina",
          "oligossacar\xEDdeo",
          "amido",
          "pectina",
          "lactulose",
          "posbi\xF3tico",
          "fruto",
          "polidextrose"
        ],
        mesmo_tamanho: 3
      }
    },
    {
      id: "nutricao-027",
      jogo: "nutricao",
      versao: 2,
      status: "revisado",
      termo: {
        exibicao: "Caquexia",
        normalizado: "CAQUEXIA",
        tamanho: 8,
        separadores: [],
        classe: "substantivo"
      },
      nivel: 3,
      subtema: "nutri\xE7\xE3o cl\xEDnica",
      tags: [
        "oncologia",
        "perda de peso",
        "massa muscular"
      ],
      dicas: [
        {
          ordem: 1,
          tipo: "categoria",
          texto: "\xC9 um quadro cl\xEDnico acompanhado pela equipe de terapia nutricional."
        },
        {
          ordem: 2,
          tipo: "funcao",
          texto: "Aparece em consensos de cuidados paliativos e em ensaios cl\xEDnicos com pacientes com c\xE2ncer avan\xE7ado."
        },
        {
          ordem: 3,
          tipo: "exemplo",
          texto: "Um paciente com c\xE2ncer de p\xE2ncreas perdeu mais de 5% do peso em seis meses e tem inflama\xE7\xE3o sist\xEAmica."
        },
        {
          ordem: 4,
          tipo: "contraste",
          texto: "Vai al\xE9m de comer pouco: h\xE1 inflama\xE7\xE3o e metabolismo anormal, e o suporte nutricional comum n\xE3o reverte tudo."
        },
        {
          ordem: 5,
          tipo: "detalhe",
          texto: "\xC9 a perda cont\xEDnua de massa muscular, com ou sem gordura. Pelo crit\xE9rio de 2011, perda acima de 5%, ou de 2% com IMC abaixo de 20."
        },
        {
          ordem: 6,
          tipo: "quase_entrega",
          texto: "O nome vem do grego e quer dizer estado ruim. O quadro evolui em est\xE1gios, da fase precoce \xE0 refrat\xE1ria."
        }
      ],
      explicacao: {
        resumo: "S\xEDndrome de perda cont\xEDnua de massa muscular, com ou sem perda de gordura, que comer mais n\xE3o reverte por completo e que vai tirando a capacidade funcional.",
        texto: [
          "Na caquexia, a pessoa perde m\xFAsculo mesmo comendo, porque a doen\xE7a muda o metabolismo. No c\xE2ncer, um consenso internacional de 2011 a definiu como perda cont\xEDnua de m\xFAsculo esquel\xE9tico que o suporte nutricional comum n\xE3o reverte por completo e que leva \xE0 perda progressiva de fun\xE7\xE3o. Por tr\xE1s est\xE1 um balan\xE7o negativo de prote\xEDna e energia, causado por comer menos e por um metabolismo alterado, em propor\xE7\xF5es que variam de pessoa para pessoa [ref:pmid-21296615].",
          "O crit\xE9rio diagn\xF3stico \xE9 perder mais de 5% do peso, ou mais de 2% em quem j\xE1 tem IMC abaixo de 20 kg/m\xB2 ou pouco m\xFAsculo. A s\xEDndrome avan\xE7a em fases: pr\xE9-caquexia, caquexia e caquexia refrat\xE1ria. A avalia\xE7\xE3o deve olhar ingest\xE3o, catabolismo, massa e for\xE7a muscular e impacto funcional e psicossocial [ref:pmid-21296615]."
        ],
        na_pratica: "Procure a caquexia cedo, na fase de pr\xE9-caquexia, e avalie ingest\xE3o, inflama\xE7\xE3o, for\xE7a e fun\xE7\xE3o, al\xE9m do peso. O crit\xE9rio de 2% vale para quem j\xE1 tem IMC baixo ou pouco m\xFAsculo."
      },
      referencias: [
        "pmid-21296615"
      ],
      motivo_inclusao: "S\xEDndrome comum em oncologia que muda a meta da terapia nutricional; ensina os crit\xE9rios e por que comida a mais n\xE3o basta.",
      revisao: {
        criado_em: "2026-12-16",
        revisado_em: "2026-12-17",
        ciclos: [
          3,
          5,
          7,
          9,
          12,
          13
        ],
        notas: [
          "ciclo3: escada reescrita; candidatos d1..d4 = 6/3/2/1; anorexia segue at\xE9 a dica 3; 8% do exemplo trocado por mais de 5%, que est\xE1 na explica\xE7\xE3o",
          "ciclo5: d1 sem oncologia e cardiologia; d4 corrigida (suporte comum n\xE3o reverte tudo); d1 admite: caquexia, anorexia, disfagia, diarreia, mucosite",
          "ciclo7: tom ajustado na leitura final (f\xF3rmula repetida ou paralelismo negativo)",
          "ciclo9: s\xF3 reda\xE7\xE3o (ant\xEDteses, vocabul\xE1rio de IA, fechos de efeito); n\xFAmeros, refer\xEAncias e termo sem mudan\xE7a",
          "ciclo12: dicas reescritas como frases completas, com verbo e artigo; conte\xFAdo, termo e refer\xEAncias sem mudan\xE7a",
          "ciclo13: lista de chutes das dicas 1 e 2 e conta do mesmo tamanho; selo do pacote"
        ],
        selo: "12e41cde9d30"
      },
      ordem_sugerida: 7,
      ambiguidade: {
        concorrentes: [
          "desnutri\xE7\xE3o",
          "sarcopenia",
          "anorexia",
          "emagrecimento",
          "disfagia",
          "mucosite",
          "fadiga",
          "inapet\xEAncia",
          "consump\xE7\xE3o",
          "n\xE1usea",
          "xerostomia"
        ],
        mesmo_tamanho: 3
      }
    },
    {
      id: "nutricao-032",
      jogo: "nutricao",
      versao: 2,
      status: "revisado",
      termo: {
        exibicao: "Lip\xF3lise",
        normalizado: "LIPOLISE",
        tamanho: 8,
        separadores: [],
        classe: "substantivo"
      },
      nivel: 2,
      subtema: "metabolismo energ\xE9tico",
      tags: [
        "tecido adiposo",
        "\xE1cidos graxos",
        "jejum"
      ],
      dicas: [
        {
          ordem: 1,
          tipo: "categoria",
          texto: "\xC9 um processo do metabolismo energ\xE9tico."
        },
        {
          ordem: 2,
          tipo: "funcao",
          texto: "Aparece em aulas de fisiologia do exerc\xEDcio e em estudos sobre jejum."
        },
        {
          ordem: 3,
          tipo: "exemplo",
          texto: "Acelera no jejum e no exerc\xEDcio, quando outros tecidos precisam de combust\xEDvel."
        },
        {
          ordem: 4,
          tipo: "contraste",
          texto: "N\xE3o \xE9 o mesmo que queimar gordura, porque os \xE1cidos graxos liberados ainda precisam ser oxidados em outro tecido."
        },
        {
          ordem: 5,
          tipo: "detalhe",
          texto: "\xC9 a quebra dos triglicer\xEDdeos do tecido adiposo. As catecolaminas estimulam esse processo, e a insulina freia."
        },
        {
          ordem: 6,
          tipo: "quase_entrega",
          texto: "O nome junta as palavras gregas para gordura e dissolu\xE7\xE3o. A ATGL e a enzima horm\xF4nio-sens\xEDvel fazem o trabalho."
        }
      ],
      explicacao: {
        resumo: "Quebra da gordura guardada no tecido adiposo, que libera \xE1cidos graxos para outros tecidos usarem como energia.",
        texto: [
          "A gordura do corpo fica guardada como triglicer\xEDdeos dentro dos adip\xF3citos, como uma reserva. Quando falta energia, por exemplo no jejum ou no exerc\xEDcio, enzimas chamadas lipases quebram esses triglicer\xEDdeos e liberam \xE1cidos graxos no sangue, que outros tecidos usam como combust\xEDvel. Isso \xE9 a lip\xF3lise. Tr\xEAs lipases principais fazem o trabalho, entre elas a ATGL e a lipase horm\xF4nio-sens\xEDvel. Os horm\xF4nios mais conhecidos nessa regula\xE7\xE3o s\xE3o a insulina, que freia a lip\xF3lise, e as catecolaminas, como a adrenalina, que a aceleram. Idade, sexo e local da gordura tamb\xE9m mudam a resposta [ref:pmid-19464318].",
          "Na obesidade, a lip\xF3lise estimulada por catecolaminas \xE9 menor no tecido adiposo, e o defeito mais bem descrito \xE9 a menor quantidade de lipase horm\xF4nio-sens\xEDvel [ref:pmid-18262211]."
        ],
        na_pratica: "Os \xE1cidos graxos liberados ainda precisam ser queimados em outro tecido. Suplemento que promete aumentar a lip\xF3lise ainda precisa mostrar perda de gordura."
      },
      referencias: [
        "pmid-19464318",
        "pmid-18262211"
      ],
      motivo_inclusao: "Processo citado em todo marketing de emagrecimento; ensina a diferen\xE7a entre mobilizar e oxidar gordura.",
      revisao: {
        criado_em: "2026-12-16",
        revisado_em: "2026-12-17",
        ciclos: [
          3,
          5,
          9,
          12,
          13
        ],
        notas: [
          "ciclo3: escada reescrita; candidatos d1..d4 = 5/3/2/1; sem dado do teste cego; contraste separa oxida\xE7\xE3o",
          "ciclo5: d2 sem queimadores; d6 sem lipase; d1 admite: lip\xF3lise, oxida\xE7\xE3o, digest\xE3o, absor\xE7\xE3o, glica\xE7\xE3o",
          "ciclo9: s\xF3 reda\xE7\xE3o (ant\xEDteses, vocabul\xE1rio de IA, fechos de efeito); n\xFAmeros, refer\xEAncias e termo sem mudan\xE7a",
          "ciclo12: dicas reescritas como frases completas, com verbo e artigo; conte\xFAdo, termo e refer\xEAncias sem mudan\xE7a",
          "ciclo13: lista de chutes das dicas 1 e 2 e conta do mesmo tamanho; selo do pacote"
        ],
        selo: "43ff6f82754d"
      },
      ordem_sugerida: 8,
      ambiguidade: {
        concorrentes: [
          "glic\xF3lise",
          "cetog\xEAnese",
          "gliconeog\xEAnese",
          "oxida\xE7\xE3o",
          "termog\xEAnese",
          "lipog\xEAnese",
          "glicogen\xF3lise",
          "prote\xF3lise",
          "beta",
          "catabolismo",
          "respira\xE7\xE3o"
        ],
        mesmo_tamanho: 1
      }
    },
    {
      id: "nutricao-034",
      jogo: "nutricao",
      versao: 1,
      status: "revisado",
      termo: {
        exibicao: "Albumina",
        normalizado: "ALBUMINA",
        tamanho: 8,
        separadores: [],
        classe: "substantivo"
      },
      nivel: 2,
      subtema: "avalia\xE7\xE3o bioqu\xEDmica",
      tags: [
        "inflama\xE7\xE3o",
        "desnutri\xE7\xE3o"
      ],
      dicas: [
        {
          ordem: 1,
          tipo: "categoria",
          texto: "\xC9 um exame de laborat\xF3rio pedido com frequ\xEAncia em pacientes internados."
        },
        {
          ordem: 2,
          tipo: "funcao",
          texto: "Por muito tempo foi lido como sinal do estado nutricional."
        },
        {
          ordem: 3,
          tipo: "exemplo",
          texto: "Cai em pacientes graves por causa da inflama\xE7\xE3o, mesmo quando a dieta est\xE1 adequada."
        },
        {
          ordem: 4,
          tipo: "contraste",
          texto: "N\xE3o mede a massa muscular nem a prote\xEDna total do corpo, apesar da fama."
        },
        {
          ordem: 5,
          tipo: "detalhe",
          texto: "\xC9 a prote\xEDna mais abundante do plasma, produzida pelo f\xEDgado, e serve melhor como marcador de risco do que de desnutri\xE7\xE3o."
        },
        {
          ordem: 6,
          tipo: "quase_entrega",
          texto: "Faz parte das chamadas prote\xEDnas viscerais, e o valor baixo no soro se associa a pior progn\xF3stico."
        }
      ],
      explicacao: {
        resumo: "Prote\xEDna do sangue produzida pelo f\xEDgado. Foi usada por d\xE9cadas como marcador de nutri\xE7\xE3o, mas reflete sobretudo inflama\xE7\xE3o e gravidade.",
        texto: [
          "Por muito tempo, albumina baixa no exame foi lida como sinal de desnutri\xE7\xE3o. Hoje se sabe que isso engana. Quando h\xE1 inflama\xE7\xE3o, como numa infec\xE7\xE3o grave ou numa doen\xE7a cr\xF4nica, o f\xEDgado passa a fabricar outras prote\xEDnas e reduz a albumina. Al\xE9m disso, os vasos ficam mais perme\xE1veis e a albumina escapa para os tecidos. O resultado \xE9 albumina baixa mesmo em quem come bem [ref:pmid-33125793].",
          "A posi\xE7\xE3o da ASPEN, sociedade americana de nutri\xE7\xE3o cl\xEDnica, \xE9 clara: albumina e pr\xE9-albumina refletem inflama\xE7\xE3o, e n\xE3o estado nutricional. Elas se associam ao risco de complica\xE7\xF5es, mas n\xE3o \xE0 desnutri\xE7\xE3o, e n\xE3o devem ser usadas para estimar a prote\xEDna do corpo nem a massa muscular [ref:pmid-33125793]."
        ],
        na_pratica: "Para diagnosticar desnutri\xE7\xE3o, use hist\xF3ria de perda de peso, ingest\xE3o, exame f\xEDsico e massa muscular. Albumina baixa indica gravidade e inflama\xE7\xE3o."
      },
      referencias: [
        "pmid-33125793"
      ],
      motivo_inclusao: "Exame ainda pedido como marcador nutricional em hospital; corrige uma leitura comum e errada.",
      revisao: {
        criado_em: "2026-12-17",
        revisado_em: "2026-12-17",
        ciclos: [
          13
        ],
        notas: [
          "ciclo13: desafio novo, escrito com a regra do tamanho; refer\xEAncia conferida no PubMed"
        ],
        selo: "5b250413a557"
      },
      ambiguidade: {
        concorrentes: [
          "hemoglobina",
          "ferritina",
          "pr\xE9-albumina",
          "transferrina",
          "prote\xEDna",
          "linf\xF3citos",
          "creatinina",
          "colesterol",
          "glicemia",
          "vitamina",
          "zinco"
        ],
        mesmo_tamanho: 3
      },
      ordem_sugerida: 9
    },
    {
      id: "nutricao-029",
      jogo: "nutricao",
      versao: 1,
      status: "revisado",
      termo: {
        exibicao: "Folato",
        normalizado: "FOLATO",
        tamanho: 6,
        separadores: [],
        classe: "substantivo"
      },
      nivel: 3,
      subtema: "nutrientes",
      tags: [
        "gesta\xE7\xE3o",
        "vitaminas do complexo B",
        "defeitos do tubo neural"
      ],
      dicas: [
        {
          ordem: 1,
          tipo: "categoria",
          texto: "\xC9 um componente da dieta estudado em sa\xFAde p\xFAblica e na sa\xFAde da mulher."
        },
        {
          ordem: 2,
          tipo: "funcao",
          texto: "Aparece em consultas de pr\xE9-natal e em tabelas de recomenda\xE7\xE3o de ingest\xE3o por fase da vida."
        },
        {
          ordem: 3,
          tipo: "exemplo",
          texto: "Leguminosas e hortali\xE7as verde-escuras s\xE3o boas fontes."
        },
        {
          ordem: 4,
          tipo: "contraste",
          texto: "N\xE3o \xE9 o ferro. Na car\xEAncia, a anemia tem hem\xE1cias grandes, como na falta de B12."
        },
        {
          ordem: 5,
          tipo: "detalhe",
          texto: "\xC9 uma vitamina B ligada \xE0 s\xEDntese de DNA. A forma sint\xE9tica, tomada antes e no in\xEDcio da gesta\xE7\xE3o, previne defeitos do tubo neural."
        },
        {
          ordem: 6,
          tipo: "quase_entrega",
          texto: "\xC9 a vitamina B9, e a forma usada em suplemento e na fortifica\xE7\xE3o \xE9 sint\xE9tica."
        }
      ],
      explicacao: {
        resumo: "Vitamina B9, presente em folhas verde-escuras e no feij\xE3o; o \xE1cido f\xF3lico \xE9 sua forma sint\xE9tica. Tomada antes e no come\xE7o da gesta\xE7\xE3o, previne defeitos do tubo neural.",
        texto: [
          "Nas primeiras semanas de gravidez, muitas vezes antes de a mulher saber que est\xE1 gr\xE1vida, forma-se o tubo neural, que d\xE1 origem ao c\xE9rebro e \xE0 medula. Se ele n\xE3o fecha direito, o beb\xEA pode nascer com defeitos graves, como a espinha b\xEDfida. O folato participa dessa forma\xE7\xE3o. Por isso a suplementa\xE7\xE3o precisa come\xE7ar antes da concep\xE7\xE3o.",
          "Uma revis\xE3o Cochrane com 5 ensaios cl\xEDnicos e 7.391 mulheres mostrou que o \xE1cido f\xF3lico di\xE1rio reduziu os defeitos do tubo neural em cerca de 69% (risco relativo 0,31), com evid\xEAncia de alta qualidade, e tamb\xE9m a repeti\xE7\xE3o do defeito em quem j\xE1 tinha tido um beb\xEA afetado. A dose de 400 \xB5g por dia protegeu tanto quanto doses maiores. N\xE3o houve efeito claro sobre outras malforma\xE7\xF5es, como fenda palatina ou defeitos card\xEDacos [ref:pmid-26662928]."
        ],
        na_pratica: "Para quem planeja engravidar, \xE1cido f\xF3lico desde antes da concep\xE7\xE3o; 400 \xB5g por dia protegeram tanto quanto doses maiores. N\xE3o prometa efeito sobre outras malforma\xE7\xF5es."
      },
      referencias: [
        "pmid-26662928"
      ],
      motivo_inclusao: "Vitamina obrigat\xF3ria na conversa pr\xE9-concepcional; ensina o efeito bem estabelecido e o que a evid\xEAncia n\xE3o sustenta.",
      revisao: {
        criado_em: "2026-12-16",
        revisado_em: "2026-12-17",
        ciclos: [
          3,
          5,
          12,
          13
        ],
        notas: [
          "ciclo3: escada reescrita; candidatos d1..d4 = 4/3/2/1; complexo B saiu da dica 1; exemplo deixa c\xE1lcio em jogo",
          "ciclo5: d1 alargada para componente da dieta; d3 sem folhas; d4 contraste com o ferro; d5 corrigida (antes e no in\xEDcio da gesta\xE7\xE3o); d6 sem folium; d1 admite: folato, c\xE1lcio, colina, fibras, \xE1lcool",
          "ciclo12: dicas reescritas como frases completas, com verbo e artigo; conte\xFAdo, termo e refer\xEAncias sem mudan\xE7a",
          "ciclo13: lista de chutes das dicas 1 e 2 e conta do mesmo tamanho; selo do pacote"
        ],
        selo: "df4ea1222c78"
      },
      ordem_sugerida: 10,
      ambiguidade: {
        concorrentes: [
          "ferro",
          "c\xE1lcio",
          "iodo",
          "vitamina",
          "zinco",
          "\xF4mega",
          "colina",
          "prote\xEDna",
          "magn\xE9sio",
          "retinol",
          "cobalamina"
        ],
        mesmo_tamanho: 2
      }
    },
    {
      id: "nutricao-030",
      jogo: "nutricao",
      versao: 2,
      status: "revisado",
      termo: {
        exibicao: "Colostro",
        normalizado: "COLOSTRO",
        tamanho: 8,
        separadores: [],
        classe: "substantivo"
      },
      nivel: 2,
      subtema: "nutri\xE7\xE3o materno-infantil",
      tags: [
        "amamenta\xE7\xE3o",
        "rec\xE9m-nascido",
        "primeira hora"
      ],
      dicas: [
        {
          ordem: 1,
          tipo: "categoria",
          texto: "\xC9 um termo usado em nutri\xE7\xE3o materno-infantil."
        },
        {
          ordem: 2,
          tipo: "funcao",
          texto: "Aparece em orienta\xE7\xF5es da OMS sobre amamenta\xE7\xE3o e em cursos para gestantes."
        },
        {
          ordem: 3,
          tipo: "exemplo",
          texto: "O rec\xE9m-nascido mama na primeira hora de vida, como recomenda a OMS."
        },
        {
          ordem: 4,
          tipo: "contraste",
          texto: "N\xE3o \xE9 o leite maduro, que chega dias depois, em maior volume e com composi\xE7\xE3o diferente."
        },
        {
          ordem: 5,
          tipo: "detalhe",
          texto: "\xC9 a primeira secre\xE7\xE3o das mamas, amarelada, viscosa e rica em anticorpos. A OMS chama essa secre\xE7\xE3o de alimento perfeito."
        },
        {
          ordem: 6,
          tipo: "quase_entrega",
          texto: "Na fala popular, \xE9 o primeiro leite da m\xE3e."
        }
      ],
      explicacao: {
        resumo: "Primeiro leite, amarelado e espesso, produzido no fim da gesta\xE7\xE3o e nos primeiros dias depois do parto.",
        texto: [
          "Nos primeiros dias, antes de o leite descer em volume, a mama produz o colostro: pouco, amarelado e espesso. Muitas fam\xEDlias acham que ele \xE9 fraco ou sujo e o descartam. A OMS diz o contr\xE1rio: recomenda o colostro como o alimento perfeito para o rec\xE9m-nascido, a amamenta\xE7\xE3o j\xE1 na primeira hora de vida e o leite materno exclusivo at\xE9 os 6 meses [ref:oms-aleitamento-wpro].",
          "O momento de come\xE7ar parece importar. Numa metan\xE1lise de 5 estudos com 136.047 beb\xEAs, come\xE7ar a mamar entre 2 e 23 horas depois do parto se associou a risco 33% maior de morte no primeiro m\xEAs, comparado a come\xE7ar na primeira hora; come\xE7ar com 24 horas ou mais, a risco duas vezes maior. Os estudos s\xE3o observacionais, o que limita a leitura de causa [ref:pmid-28746353]."
        ],
        na_pratica: "Proteja a mamada na primeira hora e n\xE3o descarte o colostro esperando o leite descer."
      },
      referencias: [
        "oms-aleitamento-wpro",
        "pmid-28746353"
      ],
      motivo_inclusao: "Termo b\xE1sico da nutri\xE7\xE3o materno-infantil; ensina a recomenda\xE7\xE3o da primeira hora e o peso da evid\xEAncia por tr\xE1s dela.",
      revisao: {
        criado_em: "2026-12-16",
        revisado_em: "2026-12-17",
        ciclos: [
          3,
          5,
          12,
          13
        ],
        notas: [
          "ciclo3: escada reescrita; candidatos d1..d4 = 6/3/2/1; defini\xE7\xE3o foi para a dica 5; explica\xE7\xE3o corrigida na compara\xE7\xE3o dos 85%",
          "ciclo5: d2 sem conversa logo ap\xF3s o parto; d5, resumo e explica\xE7\xE3o: espesso trocado por viscoso, como na p\xE1gina da OMS; d1 admite: colostro, lacta\xE7\xE3o, lactente, lact\xE1rio, gestante",
          "ciclo11: dica de categoria reescrita para n\xE3o ler como o nome do termo (pedido do Gabriel, 16/12/2026)",
          "ciclo12: dicas reescritas como frases completas, com verbo e artigo; conte\xFAdo, termo e refer\xEAncias sem mudan\xE7a",
          "ciclo13: lista de chutes das dicas 1 e 2 e conta do mesmo tamanho; selo do pacote"
        ],
        selo: "63ff8a1b7ac0"
      },
      ordem_sugerida: 11,
      ambiguidade: {
        concorrentes: [
          "aleitamento",
          "amamenta\xE7\xE3o",
          "desmame",
          "leite",
          "pega",
          "mamada",
          "f\xF3rmula",
          "ordenha",
          "lacta\xE7\xE3o",
          "prolactina",
          "ocitocina",
          "gesta\xE7\xE3o"
        ],
        mesmo_tamanho: 2
      }
    },
    {
      id: "nutricao-008",
      jogo: "nutricao",
      versao: 1,
      status: "revisado",
      termo: {
        exibicao: "S\xF3dio",
        normalizado: "SODIO",
        tamanho: 5,
        separadores: [],
        classe: "substantivo"
      },
      nivel: 1,
      subtema: "alimenta\xE7\xE3o e sa\xFAde p\xFAblica",
      tags: [
        "sal",
        "press\xE3o arterial",
        "rotulagem"
      ],
      dicas: [
        {
          ordem: 1,
          tipo: "categoria",
          texto: "\xC9 um mineral acompanhado por pol\xEDticas de sa\xFAde p\xFAblica."
        },
        {
          ordem: 2,
          tipo: "funcao",
          texto: "Aparece em fichas t\xE9cnicas da OMS, em inqu\xE9ritos de consumo e no exame de sangue de rotina."
        },
        {
          ordem: 3,
          tipo: "exemplo",
          texto: "P\xE3o franc\xEAs e embutidos est\xE3o entre as fontes que mais pesam na ingest\xE3o di\xE1ria."
        },
        {
          ordem: 4,
          tipo: "contraste",
          texto: "N\xE3o \xE9 o sal de cozinha: 5 g de sal cont\xEAm cerca de 2000 mg desse mineral, e o resto \xE9 cloreto."
        },
        {
          ordem: 5,
          tipo: "detalhe",
          texto: "\xC9 o principal c\xE1tion do l\xEDquido extracelular e regula o volume plasm\xE1tico. A OMS recomenda menos de 2000 mg por dia."
        },
        {
          ordem: 6,
          tipo: "quase_entrega",
          texto: "\xC9 um metal alcalino, o mesmo do bicarbonato usado na cozinha. O s\xEDmbolo qu\xEDmico \xE9 Na."
        }
      ],
      explicacao: {
        resumo: "Mineral presente sobretudo no sal de cozinha. A OMS recomenda menos de 2.000 mg por dia para adultos, o que equivale a menos de 5 g de sal.",
        texto: [
          "O sal de cozinha \xE9 cloreto de s\xF3dio, e cerca de 40% do peso dele \xE9 s\xF3dio. Por isso 5 g de sal, uma colher de ch\xE1, t\xEAm cerca de 2.000 mg de s\xF3dio, o limite di\xE1rio que a OMS recomenda para adultos. Em 2021, a m\xE9dia mundial foi de 4.278 mg por dia, mais que o dobro. Boa parte vem de alimentos processados, como p\xE3es, embutidos, salgadinhos e molhos [ref:oms-sodio-2026].",
          "Reduzir funciona. Numa revis\xE3o de 34 ensaios cl\xEDnicos randomizados, comer em m\xE9dia 4,4 g de sal a menos por dia, por quatro semanas ou mais, baixou a press\xE3o sist\xF3lica em cerca de 4 mmHg. A queda foi maior em hipertensos (5,4 mmHg) do que em quem tinha press\xE3o normal (2,4 mmHg), e quanto mais se reduziu o sal, mais a press\xE3o caiu [ref:pmid-23558162]."
        ],
        na_pratica: "Converta sal em s\xF3dio ao orientar (5 g de sal equivalem a cerca de 2.000 mg de s\xF3dio) e leia o r\xF3tulo dos industrializados. Hipertensos ganham mais, mas quem tem press\xE3o normal tamb\xE9m responde."
      },
      referencias: [
        "oms-sodio-2026",
        "pmid-23558162"
      ],
      motivo_inclusao: "Nutriente-alvo das pol\xEDticas de sa\xFAde p\xFAblica e da rotulagem; ensina a convers\xE3o sal e s\xF3dio e o tamanho real do efeito na press\xE3o.",
      revisao: {
        criado_em: "2026-12-16",
        revisado_em: "2026-12-17",
        ciclos: [
          3,
          5,
          12,
          13
        ],
        notas: [
          "ciclo3: escada reescrita; candidatos d1..d4 = 6/3/2/1; exemplo deixa ferro em jogo (p\xE3o fortificado, embutidos); n\xFAmero at\xF4mico saiu por n\xE3o estar na explica\xE7\xE3o",
          "ciclo5: sem mudan\xE7a; d1 admite: s\xF3dio, ferro, zinco, fl\xFAor, cobre",
          "ciclo12: dicas reescritas como frases completas, com verbo e artigo; conte\xFAdo, termo e refer\xEAncias sem mudan\xE7a",
          "ciclo13: lista de chutes das dicas 1 e 2 e conta do mesmo tamanho; selo do pacote"
        ],
        selo: "fa82d175527b"
      },
      ordem_sugerida: 12,
      ambiguidade: {
        concorrentes: [
          "pot\xE1ssio",
          "c\xE1lcio",
          "ferro",
          "iodo",
          "magn\xE9sio",
          "zinco",
          "f\xF3sforo",
          "fl\xFAor",
          "sel\xEAnio",
          "cloro",
          "cobre"
        ],
        mesmo_tamanho: 5
      }
    },
    {
      id: "nutricao-025",
      jogo: "nutricao",
      versao: 2,
      status: "revisado",
      termo: {
        exibicao: "Glicog\xEAnio",
        normalizado: "GLICOGENIO",
        tamanho: 10,
        separadores: [],
        classe: "substantivo"
      },
      nivel: 2,
      subtema: "nutri\xE7\xE3o esportiva",
      tags: [
        "carboidratos",
        "resist\xEAncia",
        "desempenho"
      ],
      dicas: [
        {
          ordem: 1,
          tipo: "categoria",
          texto: "\xC9 uma mol\xE9cula produzida pelo pr\xF3prio corpo e estudada em bioqu\xEDmica da nutri\xE7\xE3o."
        },
        {
          ordem: 2,
          tipo: "funcao",
          texto: "Aparece em estudos com bi\xF3psia muscular e em aulas de metabolismo do f\xEDgado."
        },
        {
          ordem: 3,
          tipo: "exemplo",
          texto: "O estoque cai durante uma maratona e se rep\xF5e nas horas seguintes com a dieta."
        },
        {
          ordem: 4,
          tipo: "contraste",
          texto: "N\xE3o \xE9 gordura de reserva nem prote\xEDna. O estoque \xE9 pequeno e se rep\xF5e com carboidrato."
        },
        {
          ordem: 5,
          tipo: "detalhe",
          texto: "\xC9 um pol\xEDmero ramificado de unidades de a\xE7\xFAcar guardado no f\xEDgado e no m\xFAsculo."
        },
        {
          ordem: 6,
          tipo: "quase_entrega",
          texto: "O apelido antigo \xE9 amido animal. Claude Bernard descreveu essa mol\xE9cula no f\xEDgado no s\xE9culo XIX."
        }
      ],
      explicacao: {
        resumo: "Forma em que o corpo guarda glicose, no f\xEDgado e nos m\xFAsculos. \xC9 o principal estoque de carboidrato para exerc\xEDcio intenso.",
        texto: [
          "O glicog\xEAnio \xE9 como uma bateria de glicose guardada dentro do m\xFAsculo e do f\xEDgado. No exerc\xEDcio intenso, o m\xFAsculo gasta essa bateria r\xE1pido, e quanto ela \xE9 usada depende da intensidade, da dura\xE7\xE3o, do treino da pessoa e de quanto carboidrato h\xE1 dispon\xEDvel. Por isso atletas de resist\xEAncia costumam ser orientados a ter bastante carboidrato antes, durante e depois de treinos fortes e provas. Ele tamb\xE9m funciona como sinal: quando est\xE1 baixo, ativa vias que adaptam o m\xFAsculo ao esfor\xE7o, o que popularizou a ideia de treinar com estoque baixo [ref:pmid-29498691].",
          "Na prova, 30 a 60 g de carboidrato por hora \xE9 uma meta adequada, e em provas de mais de 2,5 horas podem caber at\xE9 90 g por hora. Se treinar com estoque baixo melhora o desempenho de atletas bem treinados ainda n\xE3o est\xE1 claro [ref:pmid-21660838]."
        ],
        na_pratica: "Carboidrato alto para treinos intensos e provas. Treinar com estoque baixo \xE9 estrat\xE9gia de adapta\xE7\xE3o ainda sem ganho de desempenho demonstrado em atletas treinados."
      },
      referencias: [
        "pmid-29498691",
        "pmid-21660838"
      ],
      motivo_inclusao: "Reserva energ\xE9tica que organiza a prescri\xE7\xE3o de carboidrato no esporte; ensina a diferen\xE7a entre abastecer para render e restringir para adaptar.",
      revisao: {
        criado_em: "2026-12-16",
        revisado_em: "2026-12-17",
        ciclos: [
          3,
          5,
          9,
          12,
          13
        ],
        notas: [
          "ciclo3: escada reescrita; candidatos d1..d4 = 5/3/2/1; dica 1 deixou de ser reserva energ\xE9tica (mioglobina, adrenalina, amino\xE1cido cabem)",
          "ciclo5: d1 sem fisiologia do exerc\xEDcio; d2 sem atletas; d6 sem glycogen; d1 admite: glicog\xEAnio, mioglobina, adrenalina, colesterol, creatinina",
          "ciclo9: s\xF3 reda\xE7\xE3o (ant\xEDteses, vocabul\xE1rio de IA, fechos de efeito); n\xFAmeros, refer\xEAncias e termo sem mudan\xE7a",
          "ciclo12: dicas reescritas como frases completas, com verbo e artigo; conte\xFAdo, termo e refer\xEAncias sem mudan\xE7a",
          "ciclo13: lista de chutes das dicas 1 e 2 e conta do mesmo tamanho; selo do pacote"
        ],
        selo: "bc0ab501d650"
      },
      ordem_sugerida: 13,
      ambiguidade: {
        concorrentes: [
          "glicose",
          "lactato",
          "creatina",
          "triglicer\xEDdeo",
          "albumina",
          "colesterol",
          "ureia",
          "am\xF4nia",
          "insulina",
          "mioglobina",
          "cetona"
        ],
        mesmo_tamanho: 2
      }
    },
    {
      id: "nutricao-035",
      jogo: "nutricao",
      versao: 1,
      status: "revisado",
      termo: {
        exibicao: "Amamenta\xE7\xE3o",
        normalizado: "AMAMENTACAO",
        tamanho: 11,
        separadores: [],
        classe: "substantivo"
      },
      nivel: 1,
      subtema: "nutri\xE7\xE3o materno-infantil",
      tags: [
        "aleitamento",
        "sa\xFAde p\xFAblica"
      ],
      dicas: [
        {
          ordem: 1,
          tipo: "categoria",
          texto: "\xC9 um tema central da nutri\xE7\xE3o materno-infantil."
        },
        {
          ordem: 2,
          tipo: "funcao",
          texto: "\xC9 alvo de campanhas de sa\xFAde p\xFAblica e de pol\xEDticas no trabalho."
        },
        {
          ordem: 3,
          tipo: "exemplo",
          texto: "Protege a crian\xE7a contra infec\xE7\xF5es e a mulher contra c\xE2ncer de mama."
        },
        {
          ordem: 4,
          tipo: "contraste",
          texto: "Nos pa\xEDses ricos costuma durar menos do que nos pa\xEDses pobres."
        },
        {
          ordem: 5,
          tipo: "detalhe",
          texto: "S\xF3 37% das crian\xE7as menores de seis meses em pa\xEDses de renda baixa e m\xE9dia recebem esse cuidado de forma exclusiva."
        },
        {
          ordem: 6,
          tipo: "quase_entrega",
          texto: "Tamb\xE9m \xE9 chamada de aleitamento materno."
        }
      ],
      explicacao: {
        resumo: "Alimentar a crian\xE7a com leite do peito, com efeitos documentados na sa\xFAde da crian\xE7a e da mulher.",
        texto: [
          "Nos pa\xEDses de renda baixa e m\xE9dia, s\xF3 37% dos beb\xEAs com menos de seis meses mamam exclusivamente no peito, e nos pa\xEDses ricos a amamenta\xE7\xE3o costuma durar ainda menos. A s\xE9rie do Lancet de 2016 reuniu os dados. Para a crian\xE7a, a amamenta\xE7\xE3o protege contra infec\xE7\xF5es e problemas na mordida, aumenta a intelig\xEAncia e provavelmente reduz excesso de peso e diabetes. N\xE3o houve rela\xE7\xE3o com asma, press\xE3o ou colesterol, e amamentar por muito tempo se associou a mais c\xE1ries [ref:pmid-26869575].",
          "Para a mulher, protege contra c\xE2ncer de mama, ajuda a espa\xE7ar as gesta\xE7\xF5es e pode proteger contra c\xE2ncer de ov\xE1rio e diabetes tipo 2. Se quase todas as crian\xE7as fossem amamentadas, estima-se que 823 mil mortes de crian\xE7as com menos de cinco anos e 20 mil mortes por c\xE2ncer de mama seriam evitadas por ano [ref:pmid-26869575]."
        ],
        na_pratica: "Apoie a amamenta\xE7\xE3o exclusiva nos primeiros seis meses com orienta\xE7\xE3o pr\xE1tica de pega e rotina, e ajude a mulher a planejar a volta ao trabalho."
      },
      referencias: [
        "pmid-26869575"
      ],
      motivo_inclusao: "Tema de toda consulta materno-infantil e de pol\xEDtica p\xFAblica, com n\xFAmeros grandes e bem documentados.",
      revisao: {
        criado_em: "2026-12-17",
        revisado_em: "2026-12-17",
        ciclos: [
          13
        ],
        notas: [
          "ciclo13: desafio novo, escrito com a regra do tamanho; refer\xEAncia conferida no PubMed"
        ],
        selo: "9b2dc7e81dde"
      },
      ambiguidade: {
        concorrentes: [
          "aleitamento",
          "vacina\xE7\xE3o",
          "gesta\xE7\xE3o",
          "desmame",
          "puericultura",
          "licen\xE7a",
          "pr\xE9-natal",
          "maternidade",
          "alimenta\xE7\xE3o",
          "introdu\xE7\xE3o",
          "obesidade"
        ],
        mesmo_tamanho: 3
      },
      ordem_sugerida: 14
    },
    {
      id: "nutricao-020",
      jogo: "nutricao",
      versao: 2,
      status: "revisado",
      termo: {
        exibicao: "Jejum",
        normalizado: "JEJUM",
        tamanho: 5,
        separadores: [],
        classe: "substantivo"
      },
      nivel: 1,
      subtema: "metabolismo energ\xE9tico",
      tags: [
        "emagrecimento",
        "restri\xE7\xE3o cal\xF3rica",
        "alimenta\xE7\xE3o com restri\xE7\xE3o de tempo"
      ],
      dicas: [
        {
          ordem: 1,
          tipo: "categoria",
          texto: "\xC9 uma pr\xE1tica alimentar que virou tend\xEAncia nas redes sociais."
        },
        {
          ordem: 2,
          tipo: "funcao",
          texto: "Aparece em livros de dieta mais vendidos e em perfis de influenciadores de sa\xFAde."
        },
        {
          ordem: 3,
          tipo: "exemplo",
          texto: "Num ensaio cl\xEDnico de 12 meses, a vers\xE3o com hor\xE1rio restrito n\xE3o somou perda relevante \xE0 restri\xE7\xE3o cal\xF3rica."
        },
        {
          ordem: 4,
          tipo: "contraste",
          texto: "Controla o tempo sem comer, diferente da restri\xE7\xE3o cal\xF3rica di\xE1ria."
        },
        {
          ordem: 5,
          tipo: "detalhe",
          texto: "\xC9 um per\xEDodo sem ingest\xE3o de energia, de horas a dias, e costuma ser pedido antes de exames de sangue e cirurgias."
        },
        {
          ordem: 6,
          tipo: "quase_entrega",
          texto: "Em ingl\xEAs, o nome \xE9 fasting. \xC9 praticado no Ramad\xE3 e na Quaresma."
        }
      ],
      explicacao: {
        resumo: "Per\xEDodo sem ingerir calorias. No jejum intermitente, alternam-se janelas em que se come e janelas em que n\xE3o se come.",
        texto: [
          "Uma das formas mais estudadas \xE9 limitar o hor\xE1rio das refei\xE7\xF5es, por exemplo comer s\xF3 entre 8h e 16h. A pergunta \xE9 se o hor\xE1rio traz algo al\xE9m de simplesmente comer menos. Um ensaio cl\xEDnico randomizado de 2022 testou isso em 139 pessoas com obesidade por 12 meses. Todos seguiram a mesma dieta com menos calorias; metade comia s\xF3 entre 8h e 16h, e a outra metade, em qualquer hor\xE1rio [ref:pmid-35443107].",
          "Quem tinha a janela de hor\xE1rio perdeu 8,0 kg, e o outro grupo, 6,3 kg. A diferen\xE7a de 1,8 kg pode ter sido acaso (p = 0,11). Cintura, gordura corporal, press\xE3o e exames metab\xF3licos seguiram o mesmo padr\xE3o, e os efeitos adversos foram parecidos. Ou seja, o que fez o peso cair foi comer menos [ref:pmid-35443107]."
        ],
        na_pratica: "Limitar o hor\xE1rio pode ajudar quem se adapta bem a isso. Neste ensaio cl\xEDnico, o que mexeu no peso foi a redu\xE7\xE3o de calorias, presente nos dois grupos; o hor\xE1rio n\xE3o acrescentou efeito relevante."
      },
      referencias: [
        "pmid-35443107"
      ],
      motivo_inclusao: "Pergunta frequente no consult\xF3rio por causa do jejum intermitente; ensina a separar o efeito da janela de hor\xE1rio do efeito da restri\xE7\xE3o cal\xF3rica.",
      revisao: {
        criado_em: "2026-12-16",
        revisado_em: "2026-12-17",
        ciclos: [
          3,
          5,
          9,
          12,
          13
        ],
        notas: [
          "ciclo3: escada reescrita; candidatos d1..d4 = 5/4/1/1; religi\xE3o saiu da dica 1 (paleo, detox, dukan, halal cabem); com 5 letras o exemplo fecha",
          "ciclo5: d2 sem ensaio de perda de peso; d1 admite: jejum, detox, paleo, dukan, halal",
          "ciclo9: s\xF3 reda\xE7\xE3o (ant\xEDteses, vocabul\xE1rio de IA, fechos de efeito); n\xFAmeros, refer\xEAncias e termo sem mudan\xE7a",
          "ciclo12: dicas reescritas como frases completas, com verbo e artigo; conte\xFAdo, termo e refer\xEAncias sem mudan\xE7a",
          "ciclo13: lista de chutes das dicas 1 e 2 e conta do mesmo tamanho; selo do pacote"
        ],
        selo: "0f098e37103d"
      },
      ordem_sugerida: 15,
      ambiguidade: {
        concorrentes: [
          "cetog\xEAnica",
          "detox",
          "lowcarb",
          "paleo",
          "vegana",
          "carn\xEDvora",
          "restri\xE7\xE3o",
          "sopa",
          "shake",
          "dieta",
          "crud\xEDvora"
        ],
        mesmo_tamanho: 4
      }
    },
    {
      id: "nutricao-009",
      jogo: "nutricao",
      versao: 1,
      status: "revisado",
      termo: {
        exibicao: "Gl\xFAten",
        normalizado: "GLUTEN",
        tamanho: 6,
        separadores: [],
        classe: "substantivo"
      },
      nivel: 1,
      subtema: "alimentos e intoler\xE2ncias",
      tags: [
        "doen\xE7a cel\xEDaca",
        "rotulagem",
        "dieta de exclus\xE3o"
      ],
      dicas: [
        {
          ordem: 1,
          tipo: "categoria",
          texto: "\xC9 um componente de alimentos citado em r\xF3tulos de produtos industrializados."
        },
        {
          ordem: 2,
          tipo: "funcao",
          texto: "Aparece em avisos de embalagem e em pedidos de exclus\xE3o feitos na consulta."
        },
        {
          ordem: 3,
          tipo: "exemplo",
          texto: "Quando o sintoma volta apesar da dieta, a primeira suspeita \xE9 contamina\xE7\xE3o n\xE3o intencional."
        },
        {
          ordem: 4,
          tipo: "contraste",
          texto: "N\xE3o \xE9 carboidrato. Na doen\xE7a cel\xEDaca, a rea\xE7\xE3o \xE9 contra fra\xE7\xF5es proteicas, como a gliadina."
        },
        {
          ordem: 5,
          tipo: "detalhe",
          texto: "Re\xFAne prote\xEDnas do trigo, do centeio e da cevada. No trigo, formam a rede que d\xE1 elasticidade \xE0 massa e ret\xE9m o g\xE1s."
        },
        {
          ordem: 6,
          tipo: "quase_entrega",
          texto: "O nome vem do latim e quer dizer cola. O r\xF3tulo informa se o produto cont\xE9m ou n\xE3o."
        }
      ],
      explicacao: {
        resumo: "Conjunto de prote\xEDnas do trigo, da cevada e do centeio. Na doen\xE7a cel\xEDaca, provoca uma rea\xE7\xE3o imune que n\xE3o passa, e o tratamento \xE9 tir\xE1-lo da dieta por completo.",
        texto: [
          "Na doen\xE7a cel\xEDaca, o sistema imune reage ao gl\xFAten e agride o intestino delgado, para o resto da vida. Pela diretriz de 2023 do American College of Gastroenterology, o caminho do diagn\xF3stico \xE9 dosar anticorpos espec\xEDficos no sangue e confirmar com bi\xF3psia do intestino na maioria dos pacientes. O tratamento \xE9 dieta sem gl\xFAten estrita, com acompanhamento m\xE9dico por toda a vida. Se os sintomas voltam mesmo com a dieta, a primeira coisa a investigar \xE9 gl\xFAten escondido, ingerido sem querer [ref:pmid-36602836].",
          "N\xE3o \xE9 t\xE3o rara. Numa metan\xE1lise de 96 estudos, cerca de 1,4% das pessoas tinham anticorpos positivos, e 0,7% tinham a doen\xE7a confirmada por bi\xF3psia. Foi mais comum em mulheres e em crian\xE7as [ref:pmid-29551598]."
        ],
        na_pratica: "Dieta sem gl\xFAten \xE9 tratamento de doen\xE7a diagnosticada com exame de sangue e bi\xF3psia. Sintoma que volta em cel\xEDaco que segue a dieta pede busca cuidadosa por gl\xFAten escondido."
      },
      referencias: [
        "pmid-36602836",
        "pmid-29551598"
      ],
      motivo_inclusao: "Termo de rotina no consult\xF3rio e nos r\xF3tulos; ensina a diferen\xE7a entre doen\xE7a cel\xEDaca diagnosticada e retirada por moda.",
      revisao: {
        criado_em: "2026-12-16",
        revisado_em: "2026-12-17",
        ciclos: [
          3,
          5,
          12,
          13
        ],
        notas: [
          "ciclo3: escada reescrita; candidatos d1..d4 = 5/3/2/1; dica 1 sem a obriga\xE7\xE3o legal (pend\xEAncia sem fonte); a\xE7\xFAcar e FODMAP seguem at\xE9 a dica 3",
          "ciclo5: d2 sem dieta de exclus\xE3o e emagrecimento (a\xE7\xFAcar segue em jogo); d5 corrigida (rede viscoel\xE1stica \xE9 do trigo); d1 admite: gl\xFAten, a\xE7\xFAcar, fibras, c\xE1lcio, l\xE1cteo",
          "ciclo12: dicas reescritas como frases completas, com verbo e artigo; conte\xFAdo, termo e refer\xEAncias sem mudan\xE7a",
          "ciclo13: lista de chutes das dicas 1 e 2 e conta do mesmo tamanho; selo do pacote"
        ],
        selo: "17ad2c8f7f3f"
      },
      ordem_sugerida: 16,
      ambiguidade: {
        concorrentes: [
          "lactose",
          "s\xF3dio",
          "a\xE7\xFAcar",
          "gordura",
          "corante",
          "amendoim",
          "soja",
          "ovo",
          "trigo",
          "conservante",
          "leite"
        ],
        mesmo_tamanho: 1
      }
    },
    {
      id: "nutricao-002",
      jogo: "nutricao",
      versao: 4,
      status: "revisado",
      termo: {
        exibicao: "Realimenta\xE7\xE3o",
        normalizado: "REALIMENTACAO",
        tamanho: 13,
        separadores: [],
        classe: "substantivo"
      },
      nivel: 3,
      subtema: "nutri\xE7\xE3o cl\xEDnica",
      tags: [
        "terapia nutricional",
        "eletr\xF3litos",
        "hospital"
      ],
      dicas: [
        {
          ordem: 1,
          tipo: "categoria",
          texto: "\xC9 um termo usado pela equipe de terapia nutricional do hospital."
        },
        {
          ordem: 2,
          tipo: "funcao",
          texto: "Aparece em protocolos de UTI e em diretrizes de terapia nutricional da ASPEN e da ESPEN."
        },
        {
          ordem: 3,
          tipo: "exemplo",
          texto: "Uma paciente com anorexia nervosa grave \xE9 internada, e a equipe dosa f\xF3sforo todo dia na primeira semana."
        },
        {
          ordem: 4,
          tipo: "contraste",
          texto: "O risco vem de eletr\xF3litos entrando na c\xE9lula. Intoler\xE2ncia gastrointestinal e excesso de a\xE7\xFAcar no sangue s\xE3o outros problemas."
        },
        {
          ordem: 5,
          tipo: "detalhe",
          texto: "\xC9 a volta da comida ap\xF3s dias comendo quase nada, e d\xE1 nome a uma s\xEDndrome com queda de f\xF3sforo, pot\xE1ssio e magn\xE9sio."
        },
        {
          ordem: 6,
          tipo: "quase_entrega",
          texto: "Em ingl\xEAs, o nome \xE9 refeeding: o recome\xE7o da oferta de comida depois de priva\xE7\xE3o."
        }
      ],
      explicacao: {
        resumo: "Volta da alimenta\xE7\xE3o depois de jejum ou de muitos dias comendo pouco. D\xE1 nome \xE0 s\xEDndrome de realimenta\xE7\xE3o, em que f\xF3sforo, pot\xE1ssio e magn\xE9sio caem no sangue.",
        texto: [
          "Depois de dias comendo pouco, o corpo entra em modo de economia, e os estoques de f\xF3sforo, pot\xE1ssio e magn\xE9sio ficam baixos. Quando a comida volta, sobretudo o carboidrato, a insulina sobe e puxa esses minerais do sangue para dentro das c\xE9lulas. O n\xEDvel no sangue despenca, e isso pode afetar o cora\xE7\xE3o, os m\xFAsculos e a respira\xE7\xE3o. Essa \xE9 a s\xEDndrome de realimenta\xE7\xE3o.",
          "Como os estudos usavam defini\xE7\xF5es muito diferentes, uma for\xE7a-tarefa da ASPEN prop\xF4s em 2020 crit\xE9rios de consenso para adultos e crian\xE7as internados: queda de f\xF3sforo, pot\xE1ssio ou magn\xE9sio nos 5 dias seguintes \xE0 volta das calorias. \xC9 leve com queda de 10% a 20%, moderada de 20% a 30% e grave acima de 30% ou se houver dano a \xF3rg\xE3os, inclusive por falta de tiamina [ref:pmid-32115791]."
        ],
        na_pratica: "Em quem comeu pouco por dias, dose f\xF3sforo, pot\xE1ssio e magn\xE9sio antes de come\xE7ar a dieta e repita nos 5 primeiros dias. Queda acima de 30% ou dano a \xF3rg\xE3o j\xE1 \xE9 quadro grave."
      },
      referencias: [
        "pmid-32115791"
      ],
      motivo_inclusao: "Complica\xE7\xE3o previs\xEDvel e evit\xE1vel da terapia nutricional; ensina a dosar eletr\xF3litos antes e depois de reintroduzir a dieta.",
      revisao: {
        criado_em: "2026-12-16",
        revisado_em: "2026-12-17",
        ciclos: [
          3,
          5,
          9,
          10,
          12,
          13
        ],
        notas: [
          "ciclo3: escada reescrita; candidatos d1..d4 = 6/3/2/1; defini\xE7\xE3o foi para a dica 5; contraste separa hiperglicemia e suplementa\xE7\xE3o",
          "ciclo5: d2 sem exames seriados (fechava com o f\xF3sforo da d3); d1 admite: realimenta\xE7\xE3o, suplementa\xE7\xE3o, hiperglicemia, gastroparesia, imunonutri\xE7\xE3o",
          "ciclo9: s\xF3 reda\xE7\xE3o (ant\xEDteses, vocabul\xE1rio de IA, fechos de efeito); n\xFAmeros, refer\xEAncias e termo sem mudan\xE7a",
          "ciclo10: dica encurtada para at\xE9 110 caracteres (D-09-24, tela de 320 px); sentido e dados sem mudan\xE7a",
          "ciclo11: dica de categoria reescrita para n\xE3o ler como o nome do termo (pedido do Gabriel, 16/12/2026)",
          "ciclo12: dicas reescritas como frases completas, com verbo e artigo; conte\xFAdo, termo e refer\xEAncias sem mudan\xE7a",
          "ciclo13: lista de chutes das dicas 1 e 2 e conta do mesmo tamanho; selo do pacote"
        ],
        selo: "885a37baaab2"
      },
      ordem_sugerida: 17,
      ambiguidade: {
        concorrentes: [
          "desnutri\xE7\xE3o",
          "hiperglicemia",
          "hipofosfatemia",
          "sonda",
          "dieta",
          "gastrostomia",
          "parenteral",
          "enteral",
          "jejum",
          "disfagia",
          "aspira\xE7\xE3o",
          "suplementa\xE7\xE3o"
        ],
        mesmo_tamanho: 2
      }
    },
    {
      id: "nutricao-018",
      jogo: "nutricao",
      versao: 2,
      status: "revisado",
      termo: {
        exibicao: "Fortifica\xE7\xE3o",
        normalizado: "FORTIFICACAO",
        tamanho: 12,
        separadores: [],
        classe: "substantivo"
      },
      nivel: 2,
      subtema: "alimenta\xE7\xE3o e sa\xFAde p\xFAblica",
      tags: [
        "\xE1cido f\xF3lico",
        "pol\xEDticas p\xFAblicas",
        "defeitos do tubo neural"
      ],
      dicas: [
        {
          ordem: 1,
          tipo: "categoria",
          texto: "\xC9 uma a\xE7\xE3o coletiva de sa\xFAde p\xFAblica, decidida fora do consult\xF3rio."
        },
        {
          ordem: 2,
          tipo: "funcao",
          texto: "Aparece em leis federais, em normas sanit\xE1rias e em compara\xE7\xF5es de preval\xEAncia entre pa\xEDses."
        },
        {
          ordem: 3,
          tipo: "exemplo",
          texto: "O alvo \xE9 a popula\xE7\xE3o inteira, inclusive quem nunca passa por consulta."
        },
        {
          ordem: 4,
          tipo: "contraste",
          texto: "O nutriente chega pela comida do dia a dia, sem a c\xE1psula da suplementa\xE7\xE3o individual."
        },
        {
          ordem: 5,
          tipo: "detalhe",
          texto: "\xC9 a adi\xE7\xE3o obrigat\xF3ria ou volunt\xE1ria de vitaminas e minerais a alimentos de consumo amplo."
        },
        {
          ordem: 6,
          tipo: "quase_entrega",
          texto: "Um sin\xF4nimo pr\xF3ximo \xE9 enriquecimento de alimentos. Com \xE1cido f\xF3lico nas farinhas, a espinha b\xEDfida cai."
        }
      ],
      explicacao: {
        resumo: "Adicionar vitaminas ou minerais a alimentos muito consumidos, como farinha, para prevenir car\xEAncias na popula\xE7\xE3o. Pode ser obrigat\xF3ria, por lei, ou volunt\xE1ria.",
        texto: [
          "A ideia \xE9 alcan\xE7ar todo mundo sem depender de consulta ou receita. O exemplo mais estudado \xE9 colocar \xE1cido f\xF3lico nas farinhas. Assim, a mulher que engravida sem planejar j\xE1 chega \xE0s primeiras semanas de gesta\xE7\xE3o com algum folato, que ajuda a prevenir defeitos do tubo neural, como a espinha b\xEDfida. Muitos pa\xEDses ainda n\xE3o tornaram essa medida obrigat\xF3ria.",
          "Uma revis\xE3o de 179 estudos populacionais comparou regi\xF5es com fortifica\xE7\xE3o obrigat\xF3ria e volunt\xE1ria. Entre nascidos vivos, a espinha b\xEDfida apareceu em 34 a cada 100 mil onde a fortifica\xE7\xE3o era obrigat\xF3ria e em 48 a cada 100 mil onde era volunt\xE1ria. Os autores concluem que as leis est\xE3o atrasadas em rela\xE7\xE3o \xE0 evid\xEAncia, sobretudo na \xC1sia e na Europa. A compara\xE7\xE3o \xE9 entre regi\xF5es, e a forma de contar os casos variou entre os estudos [ref:pmid-26562127]."
        ],
        na_pratica: "A fortifica\xE7\xE3o obrigat\xF3ria chega a quem nunca faria consulta antes de engravidar. Lembre que esses dados v\xEAm de compara\xE7\xF5es entre regi\xF5es com vigil\xE2ncia desigual."
      },
      referencias: [
        "pmid-26562127"
      ],
      motivo_inclusao: "Pol\xEDtica de sa\xFAde p\xFAblica que todo nutricionista encontra em r\xF3tulos e legisla\xE7\xE3o; ensina o efeito populacional e o limite das compara\xE7\xF5es entre regi\xF5es.",
      revisao: {
        criado_em: "2026-12-16",
        revisado_em: "2026-12-17",
        ciclos: [
          3,
          5,
          7,
          9,
          12,
          13
        ],
        notas: [
          "ciclo3: escada reescrita; candidatos d1..d4 = 5/3/2/1; exemplo das farinhas por lei saiu (pend\xEAncia sem fonte); defini\xE7\xE3o foi para a dica 5",
          "ciclo5: d1 subiu para a\xE7\xE3o coletiva de sa\xFAde p\xFAblica, sem citar alimento; d1 admite: fortifica\xE7\xE3o, fiscaliza\xE7\xE3o, desratiza\xE7\xE3o, distribui\xE7\xE3o, padroniza\xE7\xE3o",
          "ciclo7: tom ajustado na leitura final (f\xF3rmula repetida ou paralelismo negativo)",
          "ciclo9: s\xF3 reda\xE7\xE3o (ant\xEDteses, vocabul\xE1rio de IA, fechos de efeito); n\xFAmeros, refer\xEAncias e termo sem mudan\xE7a",
          "ciclo12: dicas reescritas como frases completas, com verbo e artigo; conte\xFAdo, termo e refer\xEAncias sem mudan\xE7a",
          "ciclo13: lista de chutes das dicas 1 e 2 e conta do mesmo tamanho; selo do pacote"
        ],
        selo: "05ccef5c732e"
      },
      ordem_sugerida: 18,
      ambiguidade: {
        concorrentes: [
          "suplementa\xE7\xE3o",
          "rotulagem",
          "ioda\xE7\xE3o",
          "fluoreta\xE7\xE3o",
          "tributa\xE7\xE3o",
          "enriquecimento",
          "regula\xE7\xE3o",
          "fiscaliza\xE7\xE3o",
          "merenda",
          "campanha",
          "vigil\xE2ncia",
          "distribui\xE7\xE3o"
        ],
        mesmo_tamanho: 2
      }
    },
    {
      id: "nutricao-036",
      jogo: "nutricao",
      versao: 1,
      status: "revisado",
      termo: {
        exibicao: "Glicemia",
        normalizado: "GLICEMIA",
        tamanho: 8,
        separadores: [],
        classe: "substantivo"
      },
      nivel: 1,
      subtema: "metabolismo da glicose",
      tags: [
        "diabetes",
        "nutri\xE7\xE3o personalizada"
      ],
      dicas: [
        {
          ordem: 1,
          tipo: "categoria",
          texto: "\xC9 um par\xE2metro medido no sangue."
        },
        {
          ordem: 2,
          tipo: "funcao",
          texto: "Muda depois de cada refei\xE7\xE3o e \xE9 acompanhado de perto por quem tem diabetes."
        },
        {
          ordem: 3,
          tipo: "exemplo",
          texto: "Um estudo com 800 pessoas viu respostas bem diferentes \xE0 mesma refei\xE7\xE3o."
        },
        {
          ordem: 4,
          tipo: "contraste",
          texto: "N\xE3o \xE9 a m\xE9dia dos \xFAltimos tr\xEAs meses: muda ao longo do dia."
        },
        {
          ordem: 5,
          tipo: "detalhe",
          texto: "\xC9 a concentra\xE7\xE3o de glicose no sangue; o valor depois das refei\xE7\xF5es \xE9 fator de risco para pr\xE9-diabetes e diabetes tipo 2."
        },
        {
          ordem: 6,
          tipo: "quase_entrega",
          texto: "\xC9 o n\xFAmero que aparece no glicos\xEDmetro depois da picada no dedo."
        }
      ],
      explicacao: {
        resumo: "Quantidade de glicose no sangue, que sobe e desce ao longo do dia, sobretudo depois das refei\xE7\xF5es.",
        texto: [
          "Depois de comer, a glicose do sangue sobe e, em seguida, a insulina a traz de volta. Picos altos e frequentes depois das refei\xE7\xF5es s\xE3o um fator de risco importante para pr\xE9-diabetes e diabetes tipo 2. A surpresa veio quando se mediu isso de perto: um estudo monitorou a glicose de 800 pessoas por uma semana, em 46.898 refei\xE7\xF5es, e viu que a mesma refei\xE7\xE3o provocava respostas muito diferentes de uma pessoa para outra. Isso sugere que regras iguais para todos t\xEAm utilidade limitada [ref:pmid-26590418].",
          "Os pesquisadores criaram um algoritmo que juntava exames de sangue, h\xE1bitos, medidas do corpo, atividade f\xEDsica e bact\xE9rias do intestino para prever a resposta de cada um. Ele funcionou tamb\xE9m em outro grupo de 100 pessoas, e, num ensaio cl\xEDnico randomizado, dietas montadas com ele reduziram os picos depois das refei\xE7\xF5es [ref:pmid-26590418]."
        ],
        na_pratica: "Duas pessoas podem responder de forma diferente ao mesmo prato. Quando houver monitoriza\xE7\xE3o, ajuste a orienta\xE7\xE3o ao que os dados da pr\xF3pria pessoa mostram."
      },
      referencias: [
        "pmid-26590418"
      ],
      motivo_inclusao: "Medida di\xE1ria de quem tem diabetes; o estudo mostra a varia\xE7\xE3o individual da resposta \xE0 mesma comida.",
      revisao: {
        criado_em: "2026-12-17",
        revisado_em: "2026-12-17",
        ciclos: [
          13
        ],
        notas: [
          "ciclo13: desafio novo, escrito com a regra do tamanho; refer\xEAncia conferida no PubMed"
        ],
        selo: "5cb26853edb9"
      },
      ambiguidade: {
        concorrentes: [
          "glicose",
          "insulina",
          "hemoglobina",
          "cetona",
          "press\xE3o",
          "glicada",
          "a\xE7\xFAcar",
          "frutosamina",
          "colesterol",
          "cetonemia",
          "lactato"
        ],
        mesmo_tamanho: 1
      },
      ordem_sugerida: 19
    },
    {
      id: "nutricao-016",
      jogo: "nutricao",
      versao: 2,
      status: "revisado",
      termo: {
        exibicao: "Carotenoide",
        normalizado: "CAROTENOIDE",
        tamanho: 11,
        separadores: [],
        classe: "substantivo"
      },
      nivel: 2,
      subtema: "nutrientes",
      tags: [
        "pigmentos",
        "vitamina A",
        "suplementos"
      ],
      dicas: [
        {
          ordem: 1,
          tipo: "categoria",
          texto: "\xC9 o nome de um grupo de compostos bioativos estudado em alimentos de origem vegetal."
        },
        {
          ordem: 2,
          tipo: "funcao",
          texto: "Aparece em tabelas de composi\xE7\xE3o de alimentos e em estudos de coorte sobre c\xE2ncer."
        },
        {
          ordem: 3,
          tipo: "exemplo",
          texto: "Por ser lipossol\xFAvel, \xE9 mais bem absorvido quando a salada vem com um fio de azeite."
        },
        {
          ordem: 4,
          tipo: "contraste",
          texto: "O grupo \xE9 formado por tetraterpenos, diferente dos polifen\xF3is, como a antocianina."
        },
        {
          ordem: 5,
          tipo: "detalhe",
          texto: "\xC9 um pigmento amarelo a vermelho de vegetais. Alguns viram vitamina A, e um deles, em c\xE1psula, aumentou c\xE2ncer de pulm\xE3o em fumantes."
        },
        {
          ordem: 6,
          tipo: "quase_entrega",
          texto: "O nome vem do latim da cenoura, a hortali\xE7a de onde o primeiro foi isolado."
        }
      ],
      explicacao: {
        resumo: "Pigmento de frutas e hortali\xE7as amarelas, laranjas e vermelhas, como a cenoura; parte deles vira vitamina A no corpo. Em c\xE1psula, tem efeito diferente do alimento.",
        texto: [
          "Estudos observacionais mostravam que quem comia mais frutas e hortali\xE7as ricas nesses pigmentos, ou tinha mais betacaroteno no sangue, tinha menos c\xE2ncer de pulm\xE3o. Parecia l\xF3gico dar betacaroteno em c\xE1psula. Um ensaio cl\xEDnico randomizado testou isso em 29.133 fumantes finlandeses de 50 a 69 anos, com 20 mg por dia por cinco a oito anos. O resultado foi o contr\xE1rio do esperado: quem tomou betacaroteno teve 18% mais c\xE2ncer de pulm\xE3o e 8% mais mortes [ref:pmid-8127329].",
          "Uma revis\xE3o Cochrane de ensaios cl\xEDnicos com baixo risco de vi\xE9s confirmou o alerta: o betacaroteno em suplemento aumentou a mortalidade em cerca de 5% (risco relativo 1,05) [ref:pmid-22419320]. O alimento inteiro e a subst\xE2ncia extra\xEDda em c\xE1psula n\xE3o s\xE3o a mesma coisa."
        ],
        na_pratica: "Oriente o consumo de frutas e hortali\xE7as coloridas. Em fumantes, suplemento de betacaroteno n\xE3o tem respaldo e pode fazer mal."
      },
      referencias: [
        "pmid-8127329",
        "pmid-22419320"
      ],
      motivo_inclusao: "Classe de nutrientes muito promovida em r\xF3tulos; ensina o caso cl\xE1ssico em que a associa\xE7\xE3o observacional n\xE3o se confirmou no ensaio.",
      revisao: {
        criado_em: "2026-12-16",
        revisado_em: "2026-12-17",
        ciclos: [
          3,
          5,
          7,
          9,
          12,
          13
        ],
        notas: [
          "ciclo3: escada reescrita; candidatos d1..d4 = 5/3/2/1; licopeno e lute\xEDna sa\xEDram; antocianina e fitoqu\xEDmico seguem at\xE9 a dica 3",
          "ciclo5: d2 sem cor e sem ensaio de preven\xE7\xE3o (fechava na d2); d1 admite: carotenoide, antocianina, flavonoides, resveratrol, fitoqu\xEDmico",
          "ciclo7: dica 1 reescrita depois do teste cego do ciclo 6 (leitura final)",
          "ciclo9: s\xF3 reda\xE7\xE3o (ant\xEDteses, vocabul\xE1rio de IA, fechos de efeito); n\xFAmeros, refer\xEAncias e termo sem mudan\xE7a",
          "ciclo12: dicas reescritas como frases completas, com verbo e artigo; conte\xFAdo, termo e refer\xEAncias sem mudan\xE7a",
          "ciclo13: lista de chutes das dicas 1 e 2 e conta do mesmo tamanho; selo do pacote"
        ],
        selo: "5af567875c17"
      },
      ordem_sugerida: 20,
      ambiguidade: {
        concorrentes: [
          "polifen\xF3is",
          "flavonoides",
          "carotenoides",
          "fitoqu\xEDmicos",
          "antioxidantes",
          "fitoster\xF3is",
          "taninos",
          "isoflavonas",
          "lignanas",
          "glicosinolatos",
          "antocianinas",
          "catequinas"
        ],
        mesmo_tamanho: 3
      }
    },
    {
      id: "nutricao-003",
      jogo: "nutricao",
      versao: 2,
      status: "revisado",
      termo: {
        exibicao: "Creatina",
        normalizado: "CREATINA",
        tamanho: 8,
        separadores: [],
        classe: "substantivo"
      },
      nivel: 1,
      subtema: "nutri\xE7\xE3o esportiva",
      tags: [
        "suplementos",
        "desempenho",
        "for\xE7a"
      ],
      dicas: [
        {
          ordem: 1,
          tipo: "categoria",
          texto: "\xC9 um composto nitrogenado estudado em bioqu\xEDmica e fisiologia."
        },
        {
          ordem: 2,
          tipo: "funcao",
          texto: "Aparece em revis\xF5es que listam usos em reabilita\xE7\xE3o, envelhecimento e doen\xE7as neurol\xF3gicas."
        },
        {
          ordem: 3,
          tipo: "exemplo",
          texto: "Um atleta de for\xE7a toma uma dose di\xE1ria por semanas e passa a render mais em s\xE9ries curtas e pesadas."
        },
        {
          ordem: 4,
          tipo: "contraste",
          texto: "O efeito vem de encher um estoque dentro do m\xFAsculo, sem papel de macronutriente nem de estimulante."
        },
        {
          ordem: 5,
          tipo: "detalhe",
          texto: "Ligado ao fosfato, esse composto regenera ATP r\xE1pido em esfor\xE7os curtos e intensos."
        },
        {
          ordem: 6,
          tipo: "quase_entrega",
          texto: "O nome vem do grego e quer dizer carne. A forma mais estudada \xE9 o mono-hidrato."
        }
      ],
      explicacao: {
        resumo: "Subst\xE2ncia que o m\xFAsculo usa para recarregar energia r\xE1pido em esfor\xE7os intensos. O suplemento aumenta o estoque no m\xFAsculo e melhora o desempenho em exerc\xEDcio de alta intensidade.",
        texto: [
          "Num tiro de 100 metros ou numa s\xE9rie pesada de muscula\xE7\xE3o, o m\xFAsculo gasta ATP, sua moeda de energia, mais r\xE1pido do que consegue fabricar. A fosfocreatina funciona como uma reserva de recarga imediata. Segundo a posi\xE7\xE3o da International Society of Sports Nutrition, suplementar creatina aumenta essa reserva no m\xFAsculo, o que ajuda a explicar a melhora em esfor\xE7os intensos e as maiores adapta\xE7\xF5es ao treino [ref:pmid-28615996].",
          "A revis\xE3o tamb\xE9m cita poss\xEDveis efeitos na recupera\xE7\xE3o e na reabilita\xE7\xE3o, e usos estudados em doen\xE7as neurodegenerativas, diabetes e envelhecimento, ainda como possibilidade. Sobre seguran\xE7a, relata uso curto e longo, de at\xE9 30 g por dia por 5 anos, seguro e bem tolerado em pessoas saud\xE1veis e em pacientes de v\xE1rias idades [ref:pmid-28615996]."
        ],
        na_pratica: "Para desempenho em esfor\xE7o intenso e repetido, a evid\xEAncia \xE9 consistente. Para usos cl\xEDnicos, trate como hip\xF3tese e procure o ensaio cl\xEDnico da condi\xE7\xE3o espec\xEDfica antes de indicar."
      },
      referencias: [
        "pmid-28615996"
      ],
      motivo_inclusao: "Suplemento mais estudado da nutri\xE7\xE3o esportiva e pergunta frequente no consult\xF3rio; ensina a separar desempenho (bem sustentado) de uso cl\xEDnico (hip\xF3tese).",
      revisao: {
        criado_em: "2026-12-16",
        revisado_em: "2026-12-17",
        ciclos: [
          3,
          5,
          9,
          12,
          13
        ],
        notas: [
          "ciclo3: escada reescrita; candidatos d1..d4 = 6/3/2/1; defini\xE7\xE3o foi para a dica 5; contraste exclui prote\xEDna; frase sem suporte sobre v\xEDnculo dos autores removida da explica\xE7\xE3o",
          "ciclo5: d1 subiu de suplemento esportivo para composto nitrogenado; d2 sem treino de for\xE7a; d6 sem a palavra grega da raiz; d1 admite: creatina, albumina, arginina, ornitina, melanina",
          "ciclo9: s\xF3 reda\xE7\xE3o (ant\xEDteses, vocabul\xE1rio de IA, fechos de efeito); n\xFAmeros, refer\xEAncias e termo sem mudan\xE7a",
          "ciclo12: dicas reescritas como frases completas, com verbo e artigo; conte\xFAdo, termo e refer\xEAncias sem mudan\xE7a",
          "ciclo13: lista de chutes das dicas 1 e 2 e conta do mesmo tamanho; selo do pacote"
        ],
        selo: "17318fd3eb86"
      },
      ordem_sugerida: 21,
      ambiguidade: {
        concorrentes: [
          "carnitina",
          "ureia",
          "am\xF4nia",
          "colina",
          "glutamina",
          "arginina",
          "taurina",
          "creatinina",
          "citrulina",
          "beta\xEDna",
          "carnosina",
          "tirosina"
        ],
        mesmo_tamanho: 2
      }
    },
    {
      id: "nutricao-023",
      jogo: "nutricao",
      versao: 1,
      status: "revisado",
      termo: {
        exibicao: "Cetose",
        normalizado: "CETOSE",
        tamanho: 6,
        separadores: [],
        classe: "substantivo"
      },
      nivel: 3,
      subtema: "metabolismo energ\xE9tico",
      tags: [
        "dieta com pouco carboidrato",
        "epilepsia",
        "jejum prolongado"
      ],
      dicas: [
        {
          ordem: 1,
          tipo: "categoria",
          texto: "\xC9 um estado do organismo discutido em nutri\xE7\xE3o cl\xEDnica e esportiva."
        },
        {
          ordem: 2,
          tipo: "funcao",
          texto: "Aparece em laudos de exames de sangue e de urina."
        },
        {
          ordem: 3,
          tipo: "exemplo",
          texto: "Surge ap\xF3s alguns dias de jejum ou com ingest\xE3o muito baixa de carboidrato."
        },
        {
          ordem: 4,
          tipo: "contraste",
          texto: "N\xE3o \xE9 a acidose grave do diabetes descompensado, porque os n\xEDveis sobem sem baixar o pH do sangue."
        },
        {
          ordem: 5,
          tipo: "detalhe",
          texto: "\xC9 o estado com beta-hidroxibutirato e corpos afins elevados no sangue, quando falta carboidrato e o f\xEDgado usa gordura."
        },
        {
          ordem: 6,
          tipo: "quase_entrega",
          texto: "A fita reagente de urina muda de cor nesse estado, que \xE9 o alvo da dieta usada na epilepsia resistente."
        }
      ],
      explicacao: {
        resumo: "Estado em que o sangue tem muitos corpos cet\xF4nicos, produzidos pelo f\xEDgado no jejum ou com dieta com pouqu\xEDssimo carboidrato e muita gordura.",
        texto: [
          "Sem carboidrato, o corpo passa a queimar mais gordura, e o f\xEDgado transforma parte dela em corpos cet\xF4nicos, um combust\xEDvel alternativo que o c\xE9rebro tamb\xE9m usa. Esse estado \xE9 a cetose. As dietas cetog\xEAnicas, com muita gordura e pouqu\xEDssimo carboidrato, surgiram como tratamento para epilepsia. Uma revis\xE3o Cochrane de 2020 reuniu 13 estudos com 932 pessoas com epilepsia que n\xE3o respondia a rem\xE9dios, 711 delas crian\xE7as [ref:pmid-32588435].",
          "Nas crian\xE7as, a dieta aumentou a chance de ficar sem crises e de reduzir as crises pela metade, comparada ao cuidado usual. Mas todos os estudos tinham alto risco de vi\xE9s, por falta de cegamento, e a certeza foi baixa a muito baixa. Em adultos, a evid\xEAncia segue incerta. V\xF4mitos, pris\xE3o de ventre e diarreia foram os efeitos adversos mais comuns [ref:pmid-32588435]."
        ],
        na_pratica: "A indica\xE7\xE3o com ensaios cl\xEDnicos \xE9 a epilepsia que n\xE3o responde a rem\xE9dios, sobretudo em crian\xE7as, com equipe acompanhando. Entrar em cetose para emagrecer \xE9 outra pergunta, sem o respaldo desses ensaios cl\xEDnicos."
      },
      referencias: [
        "pmid-32588435"
      ],
      motivo_inclusao: "Estado metab\xF3lico citado em dietas da moda e em protocolos cl\xEDnicos; ensina onde h\xE1 ensaio e onde h\xE1 s\xF3 extrapola\xE7\xE3o.",
      revisao: {
        criado_em: "2026-12-16",
        revisado_em: "2026-12-17",
        ciclos: [
          3,
          5,
          12,
          13
        ],
        notas: [
          "ciclo3: escada reescrita; candidatos d1..d4 = 5/3/2/1; dica 5 descreve o estado (n\xEDveis elevados no sangue), n\xE3o a produ\xE7\xE3o hep\xE1tica; corte de 50 g saiu por falta de fonte",
          "ciclo5: d1 alargada; d2 s\xF3 laudos (deixa anemia e uremia); d6 sem ketosis; d1 admite: cetose, anemia, uremia, ascite, fadiga",
          "ciclo12: dicas reescritas como frases completas, com verbo e artigo; conte\xFAdo, termo e refer\xEAncias sem mudan\xE7a",
          "ciclo13: lista de chutes das dicas 1 e 2 e conta do mesmo tamanho; selo do pacote"
        ],
        selo: "31c266836da0"
      },
      ordem_sugerida: 22,
      ambiguidade: {
        concorrentes: [
          "desidrata\xE7\xE3o",
          "hidrata\xE7\xE3o",
          "jejum",
          "acidose",
          "catabolismo",
          "anemia",
          "inflama\xE7\xE3o",
          "hipoglicemia",
          "defici\xEAncia",
          "hiperidrata\xE7\xE3o",
          "anabolismo",
          "uremia"
        ],
        mesmo_tamanho: 2
      }
    },
    {
      id: "nutricao-001",
      jogo: "nutricao",
      versao: 2,
      status: "revisado",
      termo: {
        exibicao: "Sarcopenia",
        normalizado: "SARCOPENIA",
        tamanho: 10,
        separadores: [],
        classe: "substantivo"
      },
      nivel: 2,
      subtema: "avalia\xE7\xE3o nutricional",
      tags: [
        "envelhecimento",
        "composi\xE7\xE3o corporal",
        "for\xE7a muscular"
      ],
      dicas: [
        {
          ordem: 1,
          tipo: "categoria",
          texto: "\xC9 uma condi\xE7\xE3o cl\xEDnica em que a avalia\xE7\xE3o nutricional pesa no diagn\xF3stico e no manejo."
        },
        {
          ordem: 2,
          tipo: "funcao",
          texto: "Aparece em ambulat\xF3rios de geriatria e em estudos de coorte sobre envelhecimento."
        },
        {
          ordem: 3,
          tipo: "exemplo",
          texto: "Uma idosa com quedas repetidas e dificuldade para subir escadas entra na investiga\xE7\xE3o."
        },
        {
          ordem: 4,
          tipo: "contraste",
          texto: "N\xE3o \xE9 perda de massa \xF3ssea nem simples emagrecimento, e pode coexistir com obesidade."
        },
        {
          ordem: 5,
          tipo: "detalhe",
          texto: "\xC9 uma doen\xE7a do m\xFAsculo esquel\xE9tico: for\xE7a baixa, confirmada por massa ou qualidade muscular reduzida."
        },
        {
          ordem: 6,
          tipo: "quase_entrega",
          texto: "O nome junta as palavras gregas para carne e car\xEAncia e designa a perda muscular do envelhecimento."
        }
      ],
      explicacao: {
        resumo: "Doen\xE7a do m\xFAsculo marcada por for\xE7a baixa, confirmada por pouca massa ou baixa qualidade muscular. Quando o desempenho f\xEDsico tamb\xE9m \xE9 ruim, \xE9 grave.",
        texto: [
          "Com a idade, muita gente perde m\xFAsculo e for\xE7a, mas isso n\xE3o \xE9 s\xF3 envelhecer normalmente: pode ser sarcopenia, uma doen\xE7a do m\xFAsculo. O consenso europeu revisado, chamado EWGSOP2, a descreve como uma insufici\xEAncia muscular que se acumula ao longo da vida. \xC9 comum em idosos, mas pode aparecer antes [ref:pmid-30312372].",
          "A grande mudan\xE7a em rela\xE7\xE3o \xE0 defini\xE7\xE3o de 2010 foi colocar a for\xE7a no centro. Primeiro se mede a for\xE7a, por exemplo com o aperto de m\xE3o num dinam\xF4metro ou o tempo para levantar da cadeira. Pouca massa ou baixa qualidade muscular confirma o diagn\xF3stico, e desempenho f\xEDsico ruim, como andar devagar, indica a forma grave. O documento traz um passo a passo e pontos de corte para cada medida [ref:pmid-30312372]."
        ],
        na_pratica: "Medir a for\xE7a vem antes de estimar a massa. Ao ler uma preval\xEAncia de sarcopenia, confira qual consenso e quais pontos de corte o estudo usou."
      },
      referencias: [
        "pmid-30312372"
      ],
      motivo_inclusao: "Diagn\xF3stico frequente em idosos e em nutri\xE7\xE3o cl\xEDnica; ensina que for\xE7a vem antes de massa e que o crit\xE9rio usado muda a preval\xEAncia.",
      revisao: {
        criado_em: "2026-12-16",
        revisado_em: "2026-12-17",
        ciclos: [
          3,
          5,
          9,
          12,
          13
        ],
        notas: [
          "ciclo3: escada reescrita; candidatos d1..d4 = 5/3/3/1; dica 1 mais ampla (osteopenia, hipotens\xE3o, presbiopia cabem); exemplo do teste da cadeira saiu",
          "ciclo5: d1 subiu para condi\xE7\xE3o cl\xEDnica com avalia\xE7\xE3o nutricional; d2 sem consenso que s\xF3 cabe a ela; d1 admite: sarcopenia, osteopenia, raquitismo, cretinismo, nefropatia",
          "ciclo9: s\xF3 reda\xE7\xE3o (ant\xEDteses, vocabul\xE1rio de IA, fechos de efeito); n\xFAmeros, refer\xEAncias e termo sem mudan\xE7a",
          "ciclo12: dicas reescritas como frases completas, com verbo e artigo; conte\xFAdo, termo e refer\xEAncias sem mudan\xE7a",
          "ciclo13: lista de chutes das dicas 1 e 2 e conta do mesmo tamanho; selo do pacote"
        ],
        selo: "7dd88528633f"
      },
      ordem_sugerida: 23,
      ambiguidade: {
        concorrentes: [
          "desnutri\xE7\xE3o",
          "fragilidade",
          "caquexia",
          "obesidade",
          "osteoporose",
          "dem\xEAncia",
          "disfagia",
          "emagrecimento",
          "anorexia",
          "depend\xEAncia",
          "depress\xE3o",
          "osteopenia"
        ],
        mesmo_tamanho: 1
      }
    },
    {
      id: "nutricao-037",
      jogo: "nutricao",
      versao: 1,
      status: "revisado",
      termo: {
        exibicao: "Ferro",
        normalizado: "FERRO",
        tamanho: 5,
        separadores: [],
        classe: "substantivo"
      },
      nivel: 1,
      subtema: "micronutrientes",
      tags: [
        "anemia",
        "defici\xEAncia"
      ],
      dicas: [
        {
          ordem: 1,
          tipo: "categoria",
          texto: "\xC9 um nutriente estudado em nutri\xE7\xE3o e em sa\xFAde p\xFAblica."
        },
        {
          ordem: 2,
          tipo: "funcao",
          texto: "Falta com frequ\xEAncia em crian\xE7as e em mulheres antes da menopausa."
        },
        {
          ordem: 3,
          tipo: "exemplo",
          texto: "A defici\xEAncia pode prejudicar o corpo mesmo antes de aparecer anemia."
        },
        {
          ordem: 4,
          tipo: "contraste",
          texto: "N\xE3o \xE9 uma vitamina: \xE9 um mineral."
        },
        {
          ordem: 5,
          tipo: "detalhe",
          texto: "\xC9 o mineral da hemoglobina; a reposi\xE7\xE3o oral \xE9 a primeira linha, e h\xE1 formula\xE7\xF5es venosas para casos selecionados."
        },
        {
          ordem: 6,
          tipo: "quase_entrega",
          texto: "\xC9 o mineral que o feij\xE3o e a carne vermelha fornecem e que d\xE1 nome a um tipo de anemia."
        }
      ],
      explicacao: {
        resumo: "Mineral necess\xE1rio para formar a hemoglobina, que leva oxig\xEAnio no sangue. A falta de ferro \xE9 uma das maiores causas de doen\xE7a no mundo.",
        texto: [
          "O ferro \xE9 a pe\xE7a central da hemoglobina. Quando falta, o corpo fabrica menos gl\xF3bulos vermelhos e aparece a anemia, com cansa\xE7o e falta de ar. A defici\xEAncia de ferro est\xE1 entre as maiores causas de doen\xE7a no mundo e atinge mais crian\xE7as, mulheres que ainda menstruam e pessoas em pa\xEDses de renda baixa e m\xE9dia. E ela faz mal mesmo antes de virar anemia [ref:pmid-33285139].",
          "O tratamento de primeira linha, na maioria dos casos, \xE9 o ferro por via oral; o ferro na veia, nas formula\xE7\xF5es modernas, rep\xF5e a dose total de forma r\xE1pida e segura. T\xE3o importante quanto repor \xE9 achar a causa: os autores recomendam considerar exames para doen\xE7a cel\xEDaca e, em homens e em mulheres ap\xF3s a menopausa, investigar sangramento no tubo digestivo com endoscopia [ref:pmid-33285139]."
        ],
        na_pratica: "Achou ferro baixo? Trate e procure a causa. Em homem adulto ou mulher ap\xF3s a menopausa, sangramento no intestino precisa ser descartado."
      },
      referencias: [
        "pmid-33285139"
      ],
      motivo_inclusao: "Defici\xEAncia nutricional mais comum do mundo; ensina que repor sem investigar a causa \xE9 erro.",
      revisao: {
        criado_em: "2026-12-17",
        revisado_em: "2026-12-17",
        ciclos: [
          13
        ],
        notas: [
          "ciclo13: desafio novo, escrito com a regra do tamanho; refer\xEAncia conferida no PubMed"
        ],
        selo: "7571782f9096"
      },
      ambiguidade: {
        concorrentes: [
          "c\xE1lcio",
          "zinco",
          "iodo",
          "folato",
          "vitamina",
          "prote\xEDna",
          "\xF4mega",
          "fibra",
          "s\xF3dio",
          "magn\xE9sio"
        ],
        mesmo_tamanho: 4
      },
      ordem_sugerida: 24
    },
    {
      id: "nutricao-005",
      jogo: "nutricao",
      versao: 2,
      status: "revisado",
      termo: {
        exibicao: "Probi\xF3tico",
        normalizado: "PROBIOTICO",
        tamanho: 10,
        separadores: [],
        classe: "substantivo"
      },
      nivel: 1,
      subtema: "microbiota intestinal",
      tags: [
        "suplementos",
        "intestino",
        "diarreia"
      ],
      dicas: [
        {
          ordem: 1,
          tipo: "categoria",
          texto: "\xC9 uma categoria de produto vendida em farm\xE1cia e supermercado com promessa para o intestino."
        },
        {
          ordem: 2,
          tipo: "funcao",
          texto: "Aparece em r\xF3tulos de iogurte, de c\xE1psula e de f\xF3rmula infantil."
        },
        {
          ordem: 3,
          tipo: "exemplo",
          texto: "Numa revis\xE3o Cochrane em crian\xE7as em uso de antimicrobiano, a diarreia caiu de 19% para 8%."
        },
        {
          ordem: 4,
          tipo: "contraste",
          texto: "A fibra que alimenta as bact\xE9rias e a mistura das duas t\xEAm outros nomes. Aqui o produto s\xE3o os pr\xF3prios organismos vivos."
        },
        {
          ordem: 5,
          tipo: "detalhe",
          texto: "S\xE3o microrganismos vivos que, na quantidade adequada, trazem benef\xEDcio \xE0 sa\xFAde de quem os recebe."
        },
        {
          ordem: 6,
          tipo: "quase_entrega",
          texto: "O nome vem do grego e quer dizer a favor da vida. Lactobacilos e bifidobact\xE9rias s\xE3o os g\xEAneros mais usados."
        }
      ],
      explicacao: {
        resumo: "Microrganismos vivos que, dados na quantidade certa, trazem benef\xEDcio \xE0 sa\xFAde. O efeito depende da cepa, da dose e da situa\xE7\xE3o.",
        texto: [
          "Iogurte com lactobacilos, c\xE1psulas com bifidobact\xE9rias: tudo isso \xE9 vendido como probi\xF3tico, mas o nome tem regra. A defini\xE7\xE3o da FAO e da OMS \xE9 microrganismos vivos que, administrados em quantidade adequada, conferem benef\xEDcio \xE0 sa\xFAde. Em 2014, um painel da ISAPP manteve essa defini\xE7\xE3o e pediu uso mais preciso do termo, para que profissionais e consumidores consigam distinguir os produtos \xE0 venda [ref:pmid-24912386].",
          "Um uso com boa evid\xEAncia \xE9 prevenir a diarreia causada por antibi\xF3tico em crian\xE7as. Numa revis\xE3o Cochrane de 33 ensaios cl\xEDnicos, ela aconteceu em 8% das crian\xE7as com probi\xF3tico e em 19% sem ele: a cada 9 crian\xE7as tratadas, uma diarreia a menos. Doses altas funcionaram melhor. N\xE3o houve efeito adverso grave nos ensaios cl\xEDnicos, mas h\xE1 relatos de casos graves em crian\xE7as muito debilitadas ou com imunidade baixa [ref:pmid-31039287]."
        ],
        na_pratica: "Pergunte qual cepa, qual dose e para qual problema. O benef\xEDcio na diarreia por antibi\xF3tico n\xE3o vale automaticamente para qualquer produto ou queixa."
      },
      referencias: [
        "pmid-24912386",
        "pmid-31039287"
      ],
      motivo_inclusao: "Termo onipresente no consult\xF3rio e no marketing; ensina a defini\xE7\xE3o oficial e a exigir cepa, dose e desfecho.",
      revisao: {
        criado_em: "2026-12-16",
        revisado_em: "2026-12-17",
        ciclos: [
          3,
          5,
          9,
          12,
          13
        ],
        notas: [
          "ciclo3: escada reescrita; candidatos d1..d4 = 4/4/3/1; defini\xE7\xE3o FAO/OMS desceu para a dica 5; contraste separa prebi\xF3tico e simbi\xF3tico",
          "ciclo5: antibi\xF3tico saiu das dicas 2, 3 e 6 (trecho do termo); d4 corrigida (defini\xE7\xE3o exige mais que organismo vivo); d2 deixa prebi\xF3tico e simbi\xF3tico; d1 admite: probi\xF3tico, prebi\xF3tico, simbi\xF3tico, fermentado, suplemento",
          "ciclo9: s\xF3 reda\xE7\xE3o (ant\xEDteses, vocabul\xE1rio de IA, fechos de efeito); n\xFAmeros, refer\xEAncias e termo sem mudan\xE7a",
          "ciclo12: dicas reescritas como frases completas, com verbo e artigo; conte\xFAdo, termo e refer\xEAncias sem mudan\xE7a",
          "ciclo13: lista de chutes das dicas 1 e 2 e conta do mesmo tamanho; selo do pacote"
        ],
        selo: "7321b67f9992"
      },
      ordem_sugerida: 25,
      ambiguidade: {
        concorrentes: [
          "probi\xF3ticos",
          "prebi\xF3ticos",
          "fibras",
          "simbi\xF3ticos",
          "fermentados",
          "laxantes",
          "iogurtes",
          "lactobacilos",
          "col\xE1geno",
          "enzimas",
          "digestivos",
          "suplementos",
          "prebi\xF3tico"
        ],
        mesmo_tamanho: 2
      }
    },
    {
      id: "nutricao-021",
      jogo: "nutricao",
      versao: 1,
      status: "revisado",
      termo: {
        exibicao: "Hidrata\xE7\xE3o",
        normalizado: "HIDRATACAO",
        tamanho: 10,
        separadores: [],
        classe: "substantivo"
      },
      nivel: 2,
      subtema: "nutri\xE7\xE3o esportiva",
      tags: [
        "l\xEDquidos",
        "eletr\xF3litos",
        "suor"
      ],
      dicas: [
        {
          ordem: 1,
          tipo: "categoria",
          texto: "\xC9 um assunto frequente em nutri\xE7\xE3o esportiva e medicina do esporte."
        },
        {
          ordem: 2,
          tipo: "funcao",
          texto: "Aparece em posicionamentos de sociedades de medicina do esporte e em planos de prova."
        },
        {
          ordem: 3,
          tipo: "exemplo",
          texto: "O atleta se pesa antes e depois do treino para estimar quanto suor perdeu."
        },
        {
          ordem: 4,
          tipo: "contraste",
          texto: "N\xE3o \xE9 beber o m\xE1ximo poss\xEDvel, porque excesso de \xE1gua sem s\xF3dio tamb\xE9m traz risco."
        },
        {
          ordem: 5,
          tipo: "detalhe",
          texto: "\xC9 o equil\xEDbrio de \xE1gua e eletr\xF3litos antes, durante e depois do exerc\xEDcio. A meta \xE9 n\xE3o perder mais de 2% do peso."
        },
        {
          ordem: 6,
          tipo: "quase_entrega",
          texto: "Na linguagem comum, \xE9 beber \xE1gua e repor o que se perde no suor."
        }
      ],
      explicacao: {
        resumo: "Manter o equil\xEDbrio de \xE1gua e sais minerais do corpo. No exerc\xEDcio, a meta \xE9 come\xE7ar hidratado, n\xE3o perder mais de 2% do peso e repor depois.",
        texto: [
          "No exerc\xEDcio, o suor tira \xE1gua e s\xF3dio do corpo. Perder \xE1gua demais prejudica o desempenho; beber demais tamb\xE9m pode fazer mal. O posicionamento do American College of Sports Medicine divide o cuidado em tr\xEAs momentos. Antes, come\xE7ar hidratado, bebendo algumas horas antes se preciso. Durante, evitar perder mais de 2% do peso por falta de \xE1gua, o que numa pessoa de 70 kg \xE9 1,4 kg. Depois, repor o que faltou [ref:pmid-17277604].",
          "Como cada pessoa sua de um jeito, a recomenda\xE7\xE3o \xE9 um plano individual. O jeito simples de medir \xE9 se pesar antes e depois do treino: a diferen\xE7a mostra quanto se perdeu. Em certas situa\xE7\xF5es, bebidas com sais e carboidrato funcionam melhor que \xE1gua pura [ref:pmid-17277604]."
        ],
        na_pratica: "Troque a regra fixa de litros por um plano individual: pese antes e depois do treino e ajuste. Perda acima de 2% do peso indica que a reposi\xE7\xE3o foi pouca."
      },
      referencias: [
        "pmid-17277604"
      ],
      motivo_inclusao: "Orienta\xE7\xE3o b\xE1sica de qualquer atendimento esportivo; ensina a individualizar a reposi\xE7\xE3o pelo peso perdido.",
      revisao: {
        criado_em: "2026-12-16",
        revisado_em: "2026-12-17",
        ciclos: [
          3,
          5,
          12,
          13
        ],
        notas: [
          "ciclo3: escada reescrita; candidatos d1..d4 = 6/4/2/1; dica 1 deixa glicog\xEAnio, eletr\xF3lito, desempenho, suplemento; defini\xE7\xE3o foi para a dica 5",
          "ciclo5: d2 sem ACSM e endurance; d6 sem hydration, agora defini\xE7\xE3o de uso comum; d1 admite: hidrata\xE7\xE3o, suplemento, desempenho, eletr\xF3lito, glicog\xEAnio",
          "ciclo12: dicas reescritas como frases completas, com verbo e artigo; conte\xFAdo, termo e refer\xEAncias sem mudan\xE7a",
          "ciclo13: lista de chutes das dicas 1 e 2 e conta do mesmo tamanho; selo do pacote"
        ],
        selo: "ab865b4a2ef0"
      },
      ordem_sugerida: 26,
      ambiguidade: {
        concorrentes: [
          "suplementa\xE7\xE3o",
          "cafe\xEDna",
          "carboidratos",
          "creatina",
          "recupera\xE7\xE3o",
          "periodiza\xE7\xE3o",
          "desidrata\xE7\xE3o",
          "prote\xEDna",
          "reidrata\xE7\xE3o",
          "glicog\xEAnio",
          "bicarbonato",
          "suplemento"
        ],
        mesmo_tamanho: 2
      }
    },
    {
      id: "nutricao-011",
      jogo: "nutricao",
      versao: 2,
      status: "revisado",
      termo: {
        exibicao: "Saciedade",
        normalizado: "SACIEDADE",
        tamanho: 9,
        separadores: [],
        classe: "substantivo"
      },
      nivel: 1,
      subtema: "comportamento alimentar",
      tags: [
        "apetite",
        "controle de peso",
        "composi\xE7\xE3o dos alimentos"
      ],
      dicas: [
        {
          ordem: 1,
          tipo: "categoria",
          texto: "\xC9 um conceito do comportamento alimentar."
        },
        {
          ordem: 2,
          tipo: "funcao",
          texto: "Aparece em question\xE1rios de consulta e em estudos de laborat\xF3rio com refei\xE7\xE3o padronizada."
        },
        {
          ordem: 3,
          tipo: "exemplo",
          texto: "Com a mesma energia, a batata cozida pontuou sete vezes mais que o croissant nessa medida."
        },
        {
          ordem: 4,
          tipo: "contraste",
          texto: "Dura depois da refei\xE7\xE3o, at\xE9 a pr\xF3xima. O sinal que faz parar de comer durante a refei\xE7\xE3o tem outro nome."
        },
        {
          ordem: 5,
          tipo: "detalhe",
          texto: "\xC9 o estado de inibi\xE7\xE3o da fome que persiste entre uma refei\xE7\xE3o e a seguinte. Mais prote\xEDna, fibra e \xE1gua tendem a prolongar esse estado."
        },
        {
          ordem: 6,
          tipo: "quase_entrega",
          texto: "\xC9 o estado de quem est\xE1 farto depois de comer, quando a fome demora a voltar."
        }
      ],
      explicacao: {
        resumo: "Sensa\xE7\xE3o de estar satisfeito que dura depois de uma refei\xE7\xE3o e adia a pr\xF3xima. Alimentos com as mesmas calorias saciam de formas muito diferentes.",
        texto: [
          "Sacia\xE7\xE3o \xE9 parar de comer durante a refei\xE7\xE3o; saciedade \xE9 ficar sem fome depois dela. Num estudo cl\xE1ssico, 38 alimentos foram servidos em por\xE7\xF5es com as mesmas 240 kcal, e os participantes deram notas de fome a cada 15 minutos, por 2 horas. O p\xE3o branco valeu 100. A batata cozida ficou com 323, sete vezes o croissant, que teve 47. E quem relatou mais saciedade comeu menos logo depois [ref:pmid-7498104].",
          "Alimentos com mais prote\xEDna, fibra e \xE1gua saciaram mais; os mais gordurosos e os mais gostosos, menos. S\xE3o resultados de grupos pequenos, de uma refei\xE7\xE3o s\xF3, medidos por notas subjetivas por poucas horas, sem acompanhar o peso [ref:pmid-7498104]."
        ],
        na_pratica: "Para as mesmas calorias, alimentos com mais \xE1gua, fibra e prote\xEDna e menos gordura tendem a segurar a fome por mais tempo. O \xEDndice mede horas, n\xE3o emagrecimento."
      },
      referencias: [
        "pmid-7498104"
      ],
      motivo_inclusao: "Conceito central do aconselhamento para controle de peso; ensina que calorias iguais n\xE3o produzem a mesma resposta de fome.",
      revisao: {
        criado_em: "2026-12-16",
        revisado_em: "2026-12-17",
        ciclos: [
          3,
          5,
          7,
          9,
          12,
          13
        ],
        notas: [
          "ciclo3: escada reescrita; candidatos d1..d4 = 5/3/2/1; contraste separa sacia\xE7\xE3o e plenitude; explica\xE7\xE3o corrigida para notas de saciedade",
          "ciclo5: d2 sem escala visual; d5 corrigida (correla\xE7\xE3o, n\xE3o causa); d6 sem satiety; d1 admite: saciedade, restri\xE7\xE3o, compuls\xE3o, plenitude, ortorexia",
          "ciclo7: tom ajustado na leitura final (f\xF3rmula repetida ou paralelismo negativo)",
          "ciclo9: s\xF3 reda\xE7\xE3o (ant\xEDteses, vocabul\xE1rio de IA, fechos de efeito); n\xFAmeros, refer\xEAncias e termo sem mudan\xE7a",
          "ciclo12: dicas reescritas como frases completas, com verbo e artigo; conte\xFAdo, termo e refer\xEAncias sem mudan\xE7a",
          "ciclo13: lista de chutes das dicas 1 e 2 e conta do mesmo tamanho; selo do pacote"
        ],
        selo: "d2ee70bc2a3b"
      },
      ordem_sugerida: 27,
      ambiguidade: {
        concorrentes: [
          "fome",
          "apetite",
          "compuls\xE3o",
          "palatabilidade",
          "satisfa\xE7\xE3o",
          "desejo",
          "restri\xE7\xE3o",
          "prazer",
          "vontade",
          "plenitude",
          "impulsividade"
        ],
        mesmo_tamanho: 3
      }
    },
    {
      id: "nutricao-028",
      jogo: "nutricao",
      versao: 2,
      status: "revisado",
      termo: {
        exibicao: "Lipog\xEAnese",
        normalizado: "LIPOGENESE",
        tamanho: 10,
        separadores: [],
        classe: "substantivo"
      },
      nivel: 3,
      subtema: "metabolismo energ\xE9tico",
      tags: [
        "carboidratos",
        "gordura corporal",
        "f\xEDgado"
      ],
      dicas: [
        {
          ordem: 1,
          tipo: "categoria",
          texto: "\xC9 uma via do metabolismo intermedi\xE1rio cobrada em provas de bioqu\xEDmica."
        },
        {
          ordem: 2,
          tipo: "funcao",
          texto: "Aparece em estudos com is\xF3topos est\xE1veis e em aulas sobre o estado alimentado e o jejum."
        },
        {
          ordem: 3,
          tipo: "exemplo",
          texto: "A insulina estimula essa via depois de refei\xE7\xF5es ricas em carboidrato."
        },
        {
          ordem: 4,
          tipo: "contraste",
          texto: "N\xE3o \xE9 a quebra da gordura estocada, que \xE9 o processo oposto e tem outro nome."
        },
        {
          ordem: 5,
          tipo: "detalhe",
          texto: "\xC9 a s\xEDntese de \xE1cidos graxos a partir de outros substratos, sobretudo carboidratos, no f\xEDgado e no tecido adiposo."
        },
        {
          ordem: 6,
          tipo: "quase_entrega",
          texto: "O nome junta as palavras gregas para gordura e origem. A acetil-CoA carboxilase controla o primeiro passo da via."
        }
      ],
      explicacao: {
        resumo: "Produ\xE7\xE3o de gordura pelo corpo a partir do que n\xE3o \xE9 gordura, sobretudo carboidratos. Em humanos, s\xF3 pesa de verdade quando se come carboidrato al\xE9m do que se gasta.",
        texto: [
          "Muita gente acha que todo carboidrato extra vira gordura no f\xEDgado. O corpo humano at\xE9 tem essa via, mas a usa pouco. Trocar gordura por carboidrato sem mudar as calorias n\xE3o aumenta essa produ\xE7\xE3o de forma relevante. Somar carboidrato \xE0 dieta tamb\xE9m n\xE3o, enquanto as calorias dele ficam abaixo do gasto total do dia [ref:pmid-10365981].",
          "O que acontece \xE9 outra coisa: o corpo passa a queimar mais carboidrato e menos gordura. A gordura que vem da comida deixa de ser queimada e fica guardada. A pessoa engorda, mas sem que o carboidrato vire gordura. S\xF3 quando as calorias de carboidrato passam do gasto total a produ\xE7\xE3o de gordura pesa no balan\xE7o do corpo. O inverso, transformar gordura em carboidrato, o corpo humano n\xE3o faz [ref:pmid-10365981]."
        ],
        na_pratica: "Excesso de carboidrato engorda sobretudo porque o corpo deixa de queimar gordura; a convers\xE3o em gordura pesa pouco. Para o paciente, o balan\xE7o de calorias explica mais que a via metab\xF3lica."
      },
      referencias: [
        "pmid-10365981"
      ],
      motivo_inclusao: "Via citada em toda discuss\xE3o sobre carboidrato e gordura corporal; ensina por que balan\xE7o energ\xE9tico explica mais que a convers\xE3o direta.",
      revisao: {
        criado_em: "2026-12-16",
        revisado_em: "2026-12-17",
        ciclos: [
          3,
          5,
          9,
          12,
          13
        ],
        notas: [
          "ciclo3: escada reescrita; candidatos d1..d4 = 5/3/2/2; defini\xE7\xE3o foi para a dica 5; anabolismo segue at\xE9 a dica 4",
          "ciclo5: d2 sem gordura no f\xEDgado; d6 sem a charada do latim; d1 admite: lipog\xEAnese, cetog\xEAnese, prote\xF3lise, ureag\xEAnese, respira\xE7\xE3o",
          "ciclo9: s\xF3 reda\xE7\xE3o (ant\xEDteses, vocabul\xE1rio de IA, fechos de efeito); n\xFAmeros, refer\xEAncias e termo sem mudan\xE7a",
          "ciclo12: dicas reescritas como frases completas, com verbo e artigo; conte\xFAdo, termo e refer\xEAncias sem mudan\xE7a",
          "ciclo13: lista de chutes das dicas 1 e 2 e conta do mesmo tamanho; selo do pacote"
        ],
        selo: "d308abcf0281"
      },
      ordem_sugerida: 28,
      ambiguidade: {
        concorrentes: [
          "gliconeog\xEAnese",
          "glic\xF3lise",
          "cetog\xEAnese",
          "lip\xF3lise",
          "glicogen\xF3lise",
          "glicog\xEAnese",
          "prote\xF3lise",
          "oxida\xE7\xE3o",
          "beta",
          "krebs",
          "ciclo"
        ],
        mesmo_tamanho: 2
      }
    },
    {
      id: "nutricao-038",
      jogo: "nutricao",
      versao: 1,
      status: "revisado",
      termo: {
        exibicao: "Prote\xEDna",
        normalizado: "PROTEINA",
        tamanho: 8,
        separadores: [],
        classe: "substantivo"
      },
      nivel: 1,
      subtema: "nutri\xE7\xE3o esportiva",
      tags: [
        "treino de for\xE7a",
        "suplementos"
      ],
      dicas: [
        {
          ordem: 1,
          tipo: "categoria",
          texto: "\xC9 um nutriente estudado em nutri\xE7\xE3o esportiva e cl\xEDnica."
        },
        {
          ordem: 2,
          tipo: "funcao",
          texto: "Aparece em r\xF3tulos de suplementos e em planos de quem treina."
        },
        {
          ordem: 3,
          tipo: "exemplo",
          texto: "Somada ao treino de for\xE7a, aumentou um pouco a for\xE7a e a massa magra em ensaios cl\xEDnicos com adultos saud\xE1veis."
        },
        {
          ordem: 4,
          tipo: "contraste",
          texto: "Acima de certo consumo di\xE1rio, comer mais n\xE3o trouxe ganho extra de massa magra."
        },
        {
          ordem: 5,
          tipo: "detalhe",
          texto: "\xC9 o macronutriente formado por amino\xE1cidos; o ganho extra parou perto de 1,6 g por quilo de peso por dia."
        },
        {
          ordem: 6,
          tipo: "quase_entrega",
          texto: "\xC9 o nutriente que d\xE1 fama ao ovo, ao frango e ao whey."
        }
      ],
      explicacao: {
        resumo: "Nutriente formado por amino\xE1cidos, mat\xE9ria-prima do m\xFAsculo. Suplementar aumenta um pouco o ganho do treino de for\xE7a, at\xE9 certo consumo di\xE1rio.",
        texto: [
          "O treino de for\xE7a \xE9 o est\xEDmulo; a prote\xEDna \xE9 a mat\xE9ria-prima para o m\xFAsculo crescer. Quanto o suplemento acrescenta? Uma revis\xE3o com 49 ensaios cl\xEDnicos randomizados e 1.863 pessoas que treinaram for\xE7a por pelo menos seis semanas respondeu. Com suplemento de prote\xEDna, a for\xE7a m\xE1xima subiu 2,5 kg a mais e a massa livre de gordura, 0,3 kg a mais, em m\xE9dia. S\xE3o ganhos modestos [ref:pmid-28698222].",
          "O efeito foi menor quanto mais velha a pessoa e maior em quem j\xE1 treinava. E houve um teto: acima de cerca de 1,6 g de prote\xEDna por quilo de peso por dia, somando comida e suplemento, n\xE3o houve ganho extra de massa [ref:pmid-28698222]."
        ],
        na_pratica: "Para quem treina for\xE7a, mire cerca de 1,6 g de prote\xEDna por quilo por dia, da comida ou do suplemento. Acima disso, o ganho extra de massa magra n\xE3o apareceu."
      },
      referencias: [
        "pmid-28698222"
      ],
      motivo_inclusao: "Pergunta mais comum em nutri\xE7\xE3o esportiva; ensina a ler efeito m\xE9dio e ponto de satura\xE7\xE3o.",
      revisao: {
        criado_em: "2026-12-17",
        revisado_em: "2026-12-17",
        ciclos: [
          13
        ],
        notas: [
          "ciclo13: desafio novo, escrito com a regra do tamanho; refer\xEAncia conferida no PubMed"
        ],
        selo: "05684c263882"
      },
      ambiguidade: {
        concorrentes: [
          "creatina",
          "carboidrato",
          "cafe\xEDna",
          "leucina",
          "whey",
          "glutamina",
          "case\xEDna",
          "col\xE1geno",
          "vitamina",
          "\xF4mega",
          "gordura"
        ],
        mesmo_tamanho: 3
      },
      ordem_sugerida: 29
    },
    {
      id: "nutricao-031",
      jogo: "nutricao",
      versao: 2,
      status: "revisado",
      termo: {
        exibicao: "Leucina",
        normalizado: "LEUCINA",
        tamanho: 7,
        separadores: [],
        classe: "substantivo"
      },
      nivel: 2,
      subtema: "nutri\xE7\xE3o esportiva",
      tags: [
        "amino\xE1cido",
        "sarcopenia",
        "s\xEDntese proteica"
      ],
      dicas: [
        {
          ordem: 1,
          tipo: "categoria",
          texto: "\xC9 um componente proteico da dieta estudado em nutri\xE7\xE3o."
        },
        {
          ordem: 2,
          tipo: "funcao",
          texto: "Aparece em tabelas de composi\xE7\xE3o de amino\xE1cidos e em r\xF3tulos de suplementos proteicos."
        },
        {
          ordem: 3,
          tipo: "exemplo",
          texto: "Em metan\xE1lise com idosos, a suplementa\xE7\xE3o aumentou a massa magra, sem ganho claro de for\xE7a."
        },
        {
          ordem: 4,
          tipo: "contraste",
          texto: "Precisa vir da dieta, ao contr\xE1rio da glutamina, que o corpo produz."
        },
        {
          ordem: 5,
          tipo: "detalhe",
          texto: "\xC9 um amino\xE1cido essencial de cadeia ramificada que ativa a s\xEDntese de prote\xEDna muscular pela via mTOR."
        },
        {
          ordem: 6,
          tipo: "quase_entrega",
          texto: "O seu metab\xF3lito \xE9 o HMB, vendido como suplemento. O soro do leite \xE9 rico nesse amino\xE1cido."
        }
      ],
      explicacao: {
        resumo: "Amino\xE1cido essencial que funciona como sinal para o m\xFAsculo fabricar prote\xEDna. \xC9 estudada como suplemento para preservar m\xFAsculo em idosos.",
        texto: [
          "Entre os amino\xE1cidos, a leucina tem um papel especial: ela age como um interruptor que avisa ao m\xFAsculo para fabricar prote\xEDna. Por isso virou candidata a ajudar idosos a n\xE3o perder m\xFAsculo. Numa metan\xE1lise de 16 estudos com 999 idosos, suplementos ricos em leucina aumentaram a massa magra em cerca de 1 kg em rela\xE7\xE3o aos controles, mais em quem j\xE1 tinha sarcopenia. A for\xE7a, por\xE9m, n\xE3o mudou, e os ensaios cl\xEDnicos variaram muito entre si [ref:pmid-25809808].",
          "Uma revis\xE3o de revis\xF5es, feita para a diretriz belga de sarcopenia, concluiu que a leucina tinha a melhor evid\xEAncia entre os suplementos para aumentar massa muscular em idosos com sarcopenia. Mas a qualidade das revis\xF5es era baixa a moderada [ref:pmid-32483625]."
        ],
        na_pratica: "Ganhar massa sem ganhar for\xE7a \xE9 desfecho intermedi\xE1rio. Para o idoso, a pergunta \xFAtil \xE9 se ele levanta da cadeira e anda melhor, e isso a leucina ainda n\xE3o mostrou."
      },
      referencias: [
        "pmid-25809808",
        "pmid-32483625"
      ],
      motivo_inclusao: "Suplemento muito vendido e muito perguntado no consult\xF3rio; ensina a separar ganho de massa magra de ganho de for\xE7a e fun\xE7\xE3o.",
      revisao: {
        criado_em: "2026-12-16",
        revisado_em: "2026-12-17",
        ciclos: [
          3,
          5,
          9,
          12,
          13
        ],
        notas: [
          "ciclo3: escada reescrita; candidatos d1..d4 = 6/3/2/1; sem dado do teste cego; defini\xE7\xE3o foi para a dica 5",
          "ciclo5: d1 subiu de nutriente para atletas e idosos para componente proteico; d2 sem perda muscular no idoso; d5 com ativa no lugar de liga; na pr\xE1tica corrigida (desempenho f\xEDsico n\xE3o foi desfecho); d1 admite: leucina, glicina, alanina, prolina, case\xEDna",
          "ciclo9: s\xF3 reda\xE7\xE3o (ant\xEDteses, vocabul\xE1rio de IA, fechos de efeito); n\xFAmeros, refer\xEAncias e termo sem mudan\xE7a",
          "ciclo12: dicas reescritas como frases completas, com verbo e artigo; conte\xFAdo, termo e refer\xEAncias sem mudan\xE7a",
          "ciclo13: lista de chutes das dicas 1 e 2 e conta do mesmo tamanho; selo do pacote"
        ],
        selo: "b7511d15efcc"
      },
      ordem_sugerida: 30,
      ambiguidade: {
        concorrentes: [
          "prote\xEDna",
          "amino\xE1cido",
          "case\xEDna",
          "albumina",
          "col\xE1geno",
          "glutamina",
          "soro",
          "pept\xEDdeo",
          "arginina",
          "lisina",
          "whey",
          "glicina"
        ],
        mesmo_tamanho: 2
      }
    },
    {
      id: "nutricao-013",
      jogo: "nutricao",
      versao: 2,
      status: "revisado",
      termo: {
        exibicao: "Antropometria",
        normalizado: "ANTROPOMETRIA",
        tamanho: 13,
        separadores: [],
        classe: "substantivo"
      },
      nivel: 1,
      subtema: "avalia\xE7\xE3o nutricional",
      tags: [
        "medidas corporais",
        "circunfer\xEAncia da cintura",
        "IMC"
      ],
      dicas: [
        {
          ordem: 1,
          tipo: "categoria",
          texto: "\xC9 um recurso de avalia\xE7\xE3o usado tanto no atendimento individual quanto em pesquisa populacional."
        },
        {
          ordem: 2,
          tipo: "funcao",
          texto: "Aparece em fichas de avalia\xE7\xE3o nutricional e em protocolos de pesquisa sobre composi\xE7\xE3o corporal."
        },
        {
          ordem: 3,
          tipo: "exemplo",
          texto: "O erro principal vem de quem mede, e por isso os consensos pedem treino e padroniza\xE7\xE3o da t\xE9cnica."
        },
        {
          ordem: 4,
          tipo: "contraste",
          texto: "Bastam fita, balan\xE7a e o compasso que pin\xE7a as dobras cut\xE2neas, sem corrente el\xE9trica nem raio X."
        },
        {
          ordem: 5,
          tipo: "detalhe",
          texto: "\xC9 a medida das dimens\xF5es do corpo, como peso, altura, circunfer\xEAncias e dobras cut\xE2neas."
        },
        {
          ordem: 6,
          tipo: "quase_entrega",
          texto: "O nome vem do grego e quer dizer medida do ser humano."
        }
      ],
      explicacao: {
        resumo: "Medidas do tamanho e das propor\xE7\xF5es do corpo, como peso, altura, circunfer\xEAncias e dobras, usadas para avaliar o estado nutricional e o risco \xE0 sa\xFAde.",
        texto: [
          "Duas pessoas com o mesmo peso e a mesma altura t\xEAm o mesmo IMC, mas uma pode guardar a gordura na barriga e a outra, nos quadris. A gordura da barriga \xE9 a que mais pesa no risco de doen\xE7a do cora\xE7\xE3o e diabetes. Por isso uma fita m\xE9trica na cintura diz o que o IMC n\xE3o diz. Um consenso de 2020 afirma que a circunfer\xEAncia da cintura acrescenta informa\xE7\xE3o ao IMC para prever doen\xE7a e morte, mas quase nunca \xE9 medida na pr\xE1tica [ref:pmid-32020062].",
          "Os autores defendem medir a cintura em toda consulta, como se faz com a press\xE3o, e tratar a redu\xE7\xE3o dela como meta de tratamento, poss\xEDvel com exerc\xEDcio moderado, dieta ou os dois. Pedem que os profissionais sejam treinados para medir do jeito certo e lembram que os pontos de corte ainda precisam de ajuste por idade, sexo e etnia [ref:pmid-32020062]."
        ],
        na_pratica: "Inclua a circunfer\xEAncia da cintura na rotina, ao lado de peso e IMC, me\xE7a sempre no mesmo ponto e acompanhe a redu\xE7\xE3o dela como meta de tratamento."
      },
      referencias: [
        "pmid-32020062"
      ],
      motivo_inclusao: "Base da avalia\xE7\xE3o nutricional em qualquer cen\xE1rio; ensina que medida simples e padronizada acrescenta informa\xE7\xE3o ao IMC.",
      revisao: {
        criado_em: "2026-12-16",
        revisado_em: "2026-12-17",
        ciclos: [
          3,
          5,
          9,
          12,
          13
        ],
        notas: [
          "ciclo3: escada reescrita; candidatos d1..d4 = 4/3/2/1; defini\xE7\xE3o foi para a dica 5; bioimped\xE2ncia e densitometria seguem at\xE9 a dica 3",
          "ciclo5: d1 alargada (bioimped\xE2ncia, densitometria, question\xE1rios e glicosimetria cabem); d4 sem estadi\xF4metro e adip\xF4metro (trecho do termo); d1 admite: antropometria, bioimped\xE2ncia, densitometria, question\xE1rios, glicosimetria",
          "ciclo9: s\xF3 reda\xE7\xE3o (ant\xEDteses, vocabul\xE1rio de IA, fechos de efeito); n\xFAmeros, refer\xEAncias e termo sem mudan\xE7a",
          "ciclo12: dicas reescritas como frases completas, com verbo e artigo; conte\xFAdo, termo e refer\xEAncias sem mudan\xE7a",
          "ciclo13: lista de chutes das dicas 1 e 2 e conta do mesmo tamanho; selo do pacote"
        ],
        selo: "49b9b3d8c645"
      },
      ordem_sugerida: 31,
      ambiguidade: {
        concorrentes: [
          "bioimped\xE2ncia",
          "anamnese",
          "recordat\xF3rio",
          "question\xE1rio",
          "dobras",
          "circunfer\xEAncia",
          "pesagem",
          "densitometria",
          "inqu\xE9rito",
          "triagem",
          "exame"
        ],
        mesmo_tamanho: 2
      }
    },
    {
      id: "nutricao-019",
      jogo: "nutricao",
      versao: 2,
      status: "revisado",
      termo: {
        exibicao: "Disfagia",
        normalizado: "DISFAGIA",
        tamanho: 8,
        separadores: [],
        classe: "substantivo"
      },
      nivel: 2,
      subtema: "nutri\xE7\xE3o cl\xEDnica",
      tags: [
        "degluti\xE7\xE3o",
        "consist\xEAncia da dieta",
        "hospital"
      ],
      dicas: [
        {
          ordem: 1,
          tipo: "categoria",
          texto: "\xC9 uma condi\xE7\xE3o cl\xEDnica que obriga a ajustar a dieta hospitalar."
        },
        {
          ordem: 2,
          tipo: "funcao",
          texto: "Aparece em pareceres de equipe multiprofissional e em triagens feitas na interna\xE7\xE3o."
        },
        {
          ordem: 3,
          tipo: "exemplo",
          texto: "O paciente passa a receber pur\xEA e l\xEDquidos engrossados no lugar da dieta comum."
        },
        {
          ordem: 4,
          tipo: "contraste",
          texto: "O problema est\xE1 na passagem do alimento da boca ao est\xF4mago. Dor ou les\xE3o na boca \xE9 outro quadro."
        },
        {
          ordem: 5,
          tipo: "detalhe",
          texto: "\xC9 a dificuldade de deglutir alimentos, l\xEDquidos ou saliva. A IDDSI organiza as dietas em 8 n\xEDveis, de 0 a 7."
        },
        {
          ordem: 6,
          tipo: "quase_entrega",
          texto: "O nome junta as palavras gregas para dificuldade e comer. A avalia\xE7\xE3o \xE9 feita \xE0 beira do leito e por videofluoroscopia."
        }
      ],
      explicacao: {
        resumo: "Dificuldade para engolir. Pede ajuste da consist\xEAncia da comida e da espessura dos l\xEDquidos para evitar engasgo e que o alimento v\xE1 para o pulm\xE3o.",
        texto: [
          "Quem tem dificuldade para engolir pode engasgar ou aspirar, isto \xE9, deixar o alimento ou o l\xEDquido ir para a via respirat\xF3ria, o que pode causar pneumonia. Estima-se que isso afete cerca de 8% da popula\xE7\xE3o mundial. Para reduzir o risco, a comida \xE9 amolecida ou batida e os l\xEDquidos s\xE3o engrossados. O problema era que cada lugar dava um nome diferente para cada consist\xEAncia: um levantamento em 33 pa\xEDses achou 54 nomes para texturas de comida e 27 para espessuras de l\xEDquido [ref:pmid-27913916].",
          "Para acabar com a confus\xE3o, a iniciativa IDDSI criou em 2015, depois de revis\xE3o e consulta internacional, uma escala \xFAnica de 8 n\xEDveis, do 0 ao 7, com n\xFAmero, nome, cor e um teste simples para cada n\xEDvel [ref:pmid-27913916]."
        ],
        na_pratica: "Prescreva textura e espessura pelo n\xEDvel numerado da IDDSI. Termos como pastoso ou n\xE9ctar mudam de servi\xE7o para servi\xE7o. Quem avalia a degluti\xE7\xE3o define o n\xEDvel."
      },
      referencias: [
        "pmid-27913916"
      ],
      motivo_inclusao: "Condi\xE7\xE3o frequente em hospital e em idosos; ensina que a falta de padroniza\xE7\xE3o de nomes \xE9 um risco e que existe linguagem comum.",
      revisao: {
        criado_em: "2026-12-16",
        revisado_em: "2026-12-17",
        ciclos: [
          3,
          5,
          9,
          12,
          13
        ],
        notas: [
          "ciclo3: escada reescrita; candidatos d1..d4 = 6/3/2/1; contraste separa mucosite; defini\xE7\xE3o foi para a dica 5",
          "ciclo5: d2 sem consist\xEAncia da dieta (entregava); d6 sem dysphagia; d1 admite: disfagia, diabetes, diarreia, mucosite, anorexia",
          "ciclo9: s\xF3 reda\xE7\xE3o (ant\xEDteses, vocabul\xE1rio de IA, fechos de efeito); n\xFAmeros, refer\xEAncias e termo sem mudan\xE7a",
          "ciclo12: dicas reescritas como frases completas, com verbo e artigo; conte\xFAdo, termo e refer\xEAncias sem mudan\xE7a",
          "ciclo13: lista de chutes das dicas 1 e 2 e conta do mesmo tamanho; selo do pacote"
        ],
        selo: "74212932f385"
      },
      ordem_sugerida: 32,
      ambiguidade: {
        concorrentes: [
          "desnutri\xE7\xE3o",
          "diabetes",
          "jejum",
          "insufici\xEAncia",
          "alergia",
          "obesidade",
          "sarcopenia",
          "mucosite",
          "diarreia",
          "intoler\xE2ncia",
          "caquexia"
        ],
        mesmo_tamanho: 4
      }
    },
    {
      id: "nutricao-024",
      jogo: "nutricao",
      versao: 2,
      status: "revisado",
      termo: {
        exibicao: "Anabolismo",
        normalizado: "ANABOLISMO",
        tamanho: 10,
        separadores: [],
        classe: "substantivo"
      },
      nivel: 3,
      subtema: "metabolismo energ\xE9tico",
      tags: [
        "prote\xEDna",
        "hipertrofia",
        "treino de for\xE7a"
      ],
      dicas: [
        {
          ordem: 1,
          tipo: "categoria",
          texto: "\xC9 um conceito de bioqu\xEDmica cobrado na gradua\xE7\xE3o em nutri\xE7\xE3o."
        },
        {
          ordem: 2,
          tipo: "funcao",
          texto: "Aparece em cap\xEDtulos de endocrinologia e em textos sobre envelhecimento."
        },
        {
          ordem: 3,
          tipo: "exemplo",
          texto: "Insulina e refei\xE7\xE3o com prote\xEDna favorecem esse processo, e jejum prolongado e cortisol alto freiam."
        },
        {
          ordem: 4,
          tipo: "contraste",
          texto: "N\xE3o \xE9 uma via isolada, porque abrange toda constru\xE7\xE3o de mol\xE9culas, de prote\xEDnas a glicog\xEAnio."
        },
        {
          ordem: 5,
          tipo: "detalhe",
          texto: "\xC9 o conjunto de rea\xE7\xF5es que constroem mol\xE9culas complexas a partir de simples, com gasto de energia."
        },
        {
          ordem: 6,
          tipo: "quase_entrega",
          texto: "O nome vem do grego e quer dizer lan\xE7ar para cima. O oposto \xE9 a degrada\xE7\xE3o de mol\xE9culas que libera energia."
        }
      ],
      explicacao: {
        resumo: "Parte do metabolismo que constr\xF3i mol\xE9culas grandes, como prote\xEDnas e glicog\xEAnio, gastando energia. Em nutri\xE7\xE3o esportiva, aparece quando se fala em ganho de m\xFAsculo.",
        texto: [
          "O metabolismo tem dois lados. No catabolismo, o corpo quebra mol\xE9culas para tirar energia, como quando queima gordura. No anabolismo, faz o contr\xE1rio: usa energia e mat\xE9ria-prima para construir, como quando junta amino\xE1cidos para formar prote\xEDna muscular. Treino de for\xE7a mais comida suficiente empurram o m\xFAsculo para o lado anab\xF3lico.",
          "Quanto a prote\xEDna extra ajuda nessa constru\xE7\xE3o? Uma metan\xE1lise de 49 ensaios cl\xEDnicos com 1.863 adultos que treinaram for\xE7a por pelo menos seis semanas mostrou que suplementar prote\xEDna aumentou a for\xE7a m\xE1xima em 2,5 kg e a massa livre de gordura em 0,3 kg a mais, em m\xE9dia. O efeito foi menor nos mais velhos e maior em quem j\xE1 treinava. Acima de cerca de 1,6 g de prote\xEDna por quilo por dia, n\xE3o houve ganho extra [ref:pmid-28698222]."
        ],
        na_pratica: "Para ganhar massa com treino de for\xE7a, cerca de 1,6 g de prote\xEDna por quilo por dia cobre o efeito m\xE9dio. O ganho que o suplemento acrescenta \xE9 modesto: 0,3 kg."
      },
      referencias: [
        "pmid-28698222"
      ],
      motivo_inclusao: "Conceito de base do metabolismo que reaparece em toda conversa sobre hipertrofia; ensina o tamanho real do efeito da prote\xEDna.",
      revisao: {
        criado_em: "2026-12-16",
        revisado_em: "2026-12-17",
        ciclos: [
          3,
          5,
          8,
          12,
          13
        ],
        notas: [
          "ciclo3: escada reescrita; candidatos d1..d4 = 6/3/2/1; defini\xE7\xE3o foi para a dica 5; lipog\xEAnese segue em jogo at\xE9 a dica 3",
          "ciclo5: d1 sem treino e ganho de massa; d3 e d6 sem o trecho comum com catabolismo; d6 corrigida (anabol\xE9, lan\xE7ar para cima); d1 admite: anabolismo, prote\xF3lise, lipog\xEAnese, cetog\xEAnese, homeostase",
          "ciclo8: errata de Morton (conflito de interesses, PMID 32943392) inclu\xEDda na explica\xE7\xE3o; vers\xE3o 2",
          "ciclo12: dicas reescritas como frases completas, com verbo e artigo; conte\xFAdo, termo e refer\xEAncias sem mudan\xE7a",
          "ciclo13: lista de chutes das dicas 1 e 2 e conta do mesmo tamanho; selo do pacote"
        ],
        selo: "4009dc34673c"
      },
      ordem_sugerida: 33,
      ambiguidade: {
        concorrentes: [
          "metabolismo",
          "catabolismo",
          "homeostase",
          "resist\xEAncia",
          "oxida\xE7\xE3o",
          "glica\xE7\xE3o",
          "inflama\xE7\xE3o",
          "horm\xF4nio",
          "insulina",
          "estresse",
          "senesc\xEAncia"
        ],
        mesmo_tamanho: 2
      }
    },
    {
      id: "nutricao-004",
      jogo: "nutricao",
      versao: 2,
      status: "revisado",
      termo: {
        exibicao: "Cafe\xEDna",
        normalizado: "CAFEINA",
        tamanho: 7,
        separadores: [],
        classe: "substantivo"
      },
      nivel: 2,
      subtema: "nutri\xE7\xE3o esportiva",
      tags: [
        "suplementos",
        "desempenho",
        "ergog\xEAnico"
      ],
      dicas: [
        {
          ordem: 1,
          tipo: "categoria",
          texto: "\xC9 um composto de origem vegetal estudado em ensaios cl\xEDnicos de nutri\xE7\xE3o."
        },
        {
          ordem: 2,
          tipo: "funcao",
          texto: "Aparece em ensaios cl\xEDnicos com ciclistas e corredores e em tabelas de composi\xE7\xE3o de bebidas."
        },
        {
          ordem: 3,
          tipo: "exemplo",
          texto: "O ciclista ingere uma c\xE1psula 60 minutos antes do contrarrel\xF3gio e melhora o tempo."
        },
        {
          ordem: 4,
          tipo: "contraste",
          texto: "Age no sistema nervoso central, sem ser carboidrato nem eletr\xF3lito e sem passar pelo \xF3xido n\xEDtrico."
        },
        {
          ordem: 5,
          tipo: "detalhe",
          texto: "Bloqueia os receptores de adenosina e reduz a percep\xE7\xE3o de esfor\xE7o. Doses de 3 a 6 mg/kg s\xE3o as mais estudadas."
        },
        {
          ordem: 6,
          tipo: "quase_entrega",
          texto: "\xC9 um alcaloide do grupo das metilxantinas, presente no ch\xE1, no mate, no guaran\xE1 e nos energ\xE9ticos."
        }
      ],
      explicacao: {
        resumo: "Subst\xE2ncia do caf\xE9, do ch\xE1 e de suplementos que bloqueia a adenosina, sinal de cansa\xE7o no c\xE9rebro. Em doses de 3 a 6 mg por quilo, melhora o desempenho, sobretudo em provas longas.",
        texto: [
          "Ao longo do dia, a adenosina se acumula no c\xE9rebro e d\xE1 sensa\xE7\xE3o de cansa\xE7o. A cafe\xEDna ocupa o lugar dela e reduz essa sensa\xE7\xE3o. No esporte, segundo a posi\xE7\xE3o de 2021 da International Society of Sports Nutrition, ela melhora v\xE1rios tipos de desempenho em muitos estudos, mas n\xE3o em todos. O efeito mais consistente, de moderado a grande, aparece em exerc\xEDcios de resist\xEAncia, como correr ou pedalar por muito tempo [ref:pmid-33388079].",
          "As doses que funcionam ficam entre 3 e 6 mg por quilo, o que numa pessoa de 70 kg d\xE1 210 a 420 mg. Doses muito altas trazem efeitos colaterais sem ganho extra. O mais comum \xE9 tomar 60 minutos antes. A resposta varia de pessoa para pessoa, inclusive por gen\xE9tica, e pode atrapalhar o sono e aumentar a ansiedade [ref:pmid-33388079]."
        ],
        na_pratica: "Calcule a dose pelo peso, teste no treino antes de usar em prova e pergunte sobre sono e ansiedade. Quem j\xE1 consome muita cafe\xEDna no dia a dia pode responder de outro jeito."
      },
      referencias: [
        "pmid-33388079"
      ],
      motivo_inclusao: "Ergog\xEAnico com evid\xEAncia ampla e presente na rotina de quase todo atleta; ensina dose por peso e varia\xE7\xE3o individual.",
      revisao: {
        criado_em: "2026-12-16",
        revisado_em: "2026-12-17",
        ciclos: [
          3,
          5,
          9,
          12,
          13
        ],
        notas: [
          "ciclo3: escada reescrita; candidatos d1..d4 = 7/3/2/1; mecanismo (adenosina) desceu para a dica 5; contraste separa nitrato e taurina",
          "ciclo5: d1 subiu de recurso ergog\xEAnico para composto vegetal estudado em ensaios; d2 sem dose por quilo; d1 admite: cafe\xEDna, nitrato, teanina, inulina, pectina",
          "ciclo9: s\xF3 reda\xE7\xE3o (ant\xEDteses, vocabul\xE1rio de IA, fechos de efeito); n\xFAmeros, refer\xEAncias e termo sem mudan\xE7a",
          "ciclo12: dicas reescritas como frases completas, com verbo e artigo; conte\xFAdo, termo e refer\xEAncias sem mudan\xE7a",
          "ciclo13: lista de chutes das dicas 1 e 2 e conta do mesmo tamanho; selo do pacote"
        ],
        selo: "78072fc66dab"
      },
      ordem_sugerida: 34,
      ambiguidade: {
        concorrentes: [
          "nitrato",
          "polifenol",
          "flavonoide",
          "catequina",
          "beterraba",
          "teobromina",
          "carboidrato",
          "taurina",
          "quercetina",
          "resveratrol",
          "antocianina"
        ],
        mesmo_tamanho: 2
      }
    },
    {
      id: "nutricao-026",
      jogo: "nutricao",
      versao: 2,
      status: "revisado",
      termo: {
        exibicao: "Antioxidante",
        normalizado: "ANTIOXIDANTE",
        tamanho: 12,
        separadores: [],
        classe: "substantivo"
      },
      nivel: 2,
      subtema: "nutrientes",
      tags: [
        "suplementos",
        "vitaminas",
        "mortalidade"
      ],
      dicas: [
        {
          ordem: 1,
          tipo: "categoria",
          texto: "\xC9 uma classe de subst\xE2ncias que aparece em r\xF3tulos de alimentos e suplementos."
        },
        {
          ordem: 2,
          tipo: "funcao",
          texto: "Aparece em listas de ingredientes e em propagandas de ch\xE1s, cosm\xE9ticos e c\xE1psulas."
        },
        {
          ordem: 3,
          tipo: "exemplo",
          texto: "C\xE1psulas desse tipo aumentaram a mortalidade nos ensaios cl\xEDnicos com baixo risco de vi\xE9s."
        },
        {
          ordem: 4,
          tipo: "contraste",
          texto: "O alvo s\xE3o os radicais livres. A cascata da inflama\xE7\xE3o fica com outra classe."
        },
        {
          ordem: 5,
          tipo: "detalhe",
          texto: "\xC9 a subst\xE2ncia que neutraliza radicais livres ou impede que outras mol\xE9culas percam el\xE9trons para eles."
        },
        {
          ordem: 6,
          tipo: "quase_entrega",
          texto: "Vitaminas C e E, betacaroteno e sel\xEAnio s\xE3o os exemplos vendidos em c\xE1psula com esse r\xF3tulo."
        }
      ],
      explicacao: {
        resumo: "Subst\xE2ncia que neutraliza radicais livres ou retarda a oxida\xE7\xE3o de outras mol\xE9culas. Em c\xE1psulas, n\xE3o reduziu mortes em ensaios cl\xEDnicos randomizados.",
        texto: [
          "Radicais livres s\xE3o mol\xE9culas inst\xE1veis que podem danificar c\xE9lulas, e antioxidantes os neutralizam. A ideia de que tomar antioxidantes em c\xE1psula preveniria doen\xE7as parecia l\xF3gica. Uma revis\xE3o Cochrane de 2012 testou essa ideia em 78 ensaios cl\xEDnicos randomizados com quase 300 mil pessoas, usando betacaroteno, vitaminas A, C e E e sel\xEAnio, contra placebo ou nada [ref:pmid-22419320].",
          "No conjunto, os suplementos n\xE3o reduziram as mortes. Nos 56 ensaios cl\xEDnicos com baixo risco de vi\xE9s, as mortes at\xE9 aumentaram um pouco (risco relativo 1,04). Betacaroteno e vitamina E aumentaram a mortalidade; vitamina A, vitamina C e sel\xEAnio n\xE3o tiveram efeito claro. Os autores concluem que n\xE3o h\xE1 evid\xEAncia para usar esses suplementos na preven\xE7\xE3o [ref:pmid-22419320]."
        ],
        na_pratica: "N\xE3o prescreva suplemento antioxidante para preven\xE7\xE3o. Os ensaios cl\xEDnicos n\xE3o mostram benef\xEDcio e sugerem dano com betacaroteno e vitamina E."
      },
      referencias: [
        "pmid-22419320"
      ],
      motivo_inclusao: "Termo de marketing onipresente; ensina que o efeito biol\xF3gico plaus\xEDvel n\xE3o virou benef\xEDcio em ensaio randomizado.",
      revisao: {
        criado_em: "2026-12-16",
        revisado_em: "2026-12-17",
        ciclos: [
          3,
          5,
          9,
          12,
          13
        ],
        notas: [
          "ciclo3: escada reescrita; candidatos d1..d4 = 5/3/2/1; lista de vitaminas testadas saiu; defini\xE7\xE3o foi para a dica 5",
          "ciclo5: d2 sem ensaios de preven\xE7\xE3o; d5 e d6 sem oxida\xE7\xE3o e sem a instru\xE7\xE3o do prefixo; d4 sem o prefixo anti; d1 admite: antioxidante, aromatizante, termog\xEAnicos, fitoter\xE1pico, anabolizante",
          "ciclo9: s\xF3 reda\xE7\xE3o (ant\xEDteses, vocabul\xE1rio de IA, fechos de efeito); n\xFAmeros, refer\xEAncias e termo sem mudan\xE7a",
          "ciclo12: dicas reescritas como frases completas, com verbo e artigo; conte\xFAdo, termo e refer\xEAncias sem mudan\xE7a",
          "ciclo13: lista de chutes das dicas 1 e 2 e conta do mesmo tamanho; selo do pacote"
        ],
        selo: "8c6531e06cde"
      },
      ordem_sugerida: 35,
      ambiguidade: {
        concorrentes: [
          "antioxidantes",
          "corantes",
          "conservantes",
          "ado\xE7antes",
          "flavonoides",
          "edulcorantes",
          "aromatizantes",
          "emulsificantes",
          "polifen\xF3is",
          "vitaminas",
          "probi\xF3ticos",
          "fitoter\xE1picos"
        ],
        mesmo_tamanho: 2
      }
    },
    {
      id: "nutricao-012",
      jogo: "nutricao",
      versao: 1,
      status: "revisado",
      termo: {
        exibicao: "Termog\xEAnese",
        normalizado: "TERMOGENESE",
        tamanho: 11,
        separadores: [],
        classe: "substantivo"
      },
      nivel: 2,
      subtema: "metabolismo energ\xE9tico",
      tags: [
        "gasto energ\xE9tico",
        "macronutrientes",
        "calorimetria"
      ],
      dicas: [
        {
          ordem: 1,
          tipo: "categoria",
          texto: "\xC9 um processo fisiol\xF3gico discutido em metabolismo e nutri\xE7\xE3o."
        },
        {
          ordem: 2,
          tipo: "funcao",
          texto: "Aparece em estudos com c\xE2mara metab\xF3lica e em compara\xE7\xF5es entre prote\xEDna, carboidrato e gordura."
        },
        {
          ordem: 3,
          tipo: "exemplo",
          texto: "Depois de uma refei\xE7\xE3o rica em prote\xEDna, o gasto fica acima do basal por algumas horas."
        },
        {
          ordem: 4,
          tipo: "contraste",
          texto: "N\xE3o \xE9 a taxa basal nem o gasto com movimento. A parte induzida pela dieta \xE9 o terceiro componente do gasto di\xE1rio."
        },
        {
          ordem: 5,
          tipo: "detalhe",
          texto: "\xC9 a produ\xE7\xE3o de calor. Ap\xF3s comer, soma de 5% a 15% do gasto di\xE1rio, com efeito maior para prote\xEDna e menor para gordura."
        },
        {
          ordem: 6,
          tipo: "quase_entrega",
          texto: "O nome vem do grego e quer dizer gera\xE7\xE3o de calor. A gordura marrom e o tremor de frio tamb\xE9m produzem esse efeito."
        }
      ],
      explicacao: {
        resumo: "Produ\xE7\xE3o de calor pelo corpo. A que vem da digest\xE3o \xE9 o aumento do gasto de energia depois de comer e responde por 5% a 15% do gasto do dia.",
        texto: [
          "O corpo gasta energia de tr\xEAs jeitos: para se manter vivo em repouso (metabolismo basal), para digerir e processar o que come e para se mexer. O gasto da digest\xE3o aparece como calor e \xE9 chamado de termog\xEAnese induzida pela dieta. A maioria dos estudos mede esse gasto como o aumento acima do basal depois de comer [ref:pmid-15507147].",
          "Os nutrientes n\xE3o custam o mesmo para processar. Em ordem decrescente: \xE1lcool, prote\xEDna, carboidrato e gordura. Numa dieta mista, com calorias equilibradas, esse gasto fica entre 5% e 15% do total do dia. \xC9 maior quando a dieta tem mais prote\xEDna ou \xE1lcool e menor quando tem mais gordura. A prote\xEDna, por esse gasto, tamb\xE9m se liga \xE0 saciedade [ref:pmid-15507147]."
        ],
        na_pratica: "Esse gasto fica entre 5% e 15% do total do dia. A diferen\xE7a entre nutrientes existe, mas \xE9 pequena perto do total; desconfie de alimento vendido como queimador de gordura."
      },
      referencias: [
        "pmid-15507147"
      ],
      motivo_inclusao: "Componente do gasto energ\xE9tico cobrado em c\xE1lculo de necessidades; ensina a dimensionar o efeito t\xE9rmico dos macronutrientes e a desconfiar de alimentos termog\xEAnicos.",
      revisao: {
        criado_em: "2026-12-16",
        revisado_em: "2026-12-17",
        ciclos: [
          3,
          5,
          12,
          13
        ],
        notas: [
          "ciclo3: escada reescrita; candidatos d1..d4 = 5/3/2/1; dica sobre gordura corrigida (menor efeito, n\xE3o redu\xE7\xE3o do gasto)",
          "ciclo5: d4 corrigida (a induzida pela dieta \xE9 o terceiro componente); d6 sem thermogenesis; d2 sem queimadores; d1 admite: termog\xEAnese, glicog\xEAnese, fermenta\xE7\xE3o, eritropoese, mobiliza\xE7\xE3o",
          "ciclo12: dicas reescritas como frases completas, com verbo e artigo; conte\xFAdo, termo e refer\xEAncias sem mudan\xE7a",
          "ciclo13: lista de chutes das dicas 1 e 2 e conta do mesmo tamanho; selo do pacote"
        ],
        selo: "d130553bf6ad"
      },
      ordem_sugerida: 36,
      ambiguidade: {
        concorrentes: [
          "digest\xE3o",
          "absor\xE7\xE3o",
          "saciedade",
          "oxida\xE7\xE3o",
          "gasto",
          "metabolismo",
          "respira\xE7\xE3o",
          "lip\xF3lise",
          "termorregula\xE7\xE3o",
          "disp\xEAndio",
          "calorimetria",
          "catabolismo"
        ],
        mesmo_tamanho: 2
      }
    },
    {
      id: "nutricao-007",
      jogo: "nutricao",
      versao: 2,
      status: "revisado",
      termo: {
        exibicao: "Ultraprocessado",
        normalizado: "ULTRAPROCESSADO",
        tamanho: 15,
        separadores: [],
        classe: "substantivo"
      },
      nivel: 1,
      subtema: "alimenta\xE7\xE3o e sa\xFAde p\xFAblica",
      tags: [
        "guia alimentar",
        "classifica\xE7\xE3o NOVA",
        "padr\xE3o alimentar"
      ],
      dicas: [
        {
          ordem: 1,
          tipo: "categoria",
          texto: "\xC9 uma palavra do vocabul\xE1rio de alimenta\xE7\xE3o e sa\xFAde p\xFAblica."
        },
        {
          ordem: 2,
          tipo: "funcao",
          texto: "Aparece em inqu\xE9ritos de consumo e em estudos de coorte sobre mortalidade e doen\xE7a cr\xF4nica."
        },
        {
          ordem: 3,
          tipo: "exemplo",
          texto: "Leva aditivos de uso s\xF3 industrial, como aromatizante, emulsificante e real\xE7ador de sabor."
        },
        {
          ordem: 4,
          tipo: "contraste",
          texto: "N\xE3o \xE9 qualquer alimento feito em f\xE1brica: queijo, p\xE3o franc\xEAs e conserva ficam em outro grupo."
        },
        {
          ordem: 5,
          tipo: "detalhe",
          texto: "\xC9 uma formula\xE7\xE3o industrial feita inteira ou principalmente de subst\xE2ncias extra\xEDdas de alimentos ou sintetizadas."
        },
        {
          ordem: 6,
          tipo: "quase_entrega",
          texto: "\xC9 o quarto grupo da classifica\xE7\xE3o NOVA, e a regra de ouro do guia brasileiro manda evitar esse grupo."
        }
      ],
      explicacao: {
        resumo: "Produto industrial feito todo ou quase todo de subst\xE2ncias extra\xEDdas de alimentos ou criadas em laborat\xF3rio, como refrigerante e salgadinho de pacote. \xC9 o grupo que o Guia Alimentar manda evitar.",
        texto: [
          "O Guia Alimentar para a Popula\xE7\xE3o Brasileira separa os alimentos pelo processamento, em quatro grupos: in natura ou minimamente processados, como arroz, feij\xE3o e frutas; \xF3leos, gorduras, sal e a\xE7\xFAcar; processados, como queijo e p\xE3o feito na padaria; e ultraprocessados, como refrigerante, biscoito recheado e salgadinho de pacote. A regra de ouro \xE9 preferir sempre os alimentos in natura ou minimamente processados e as prepara\xE7\xF5es feitas na cozinha [ref:ms-guia-alimentar-2014].",
          "Uma revis\xE3o de 45 an\xE1lises com quase 10 milh\xF5es de pessoas achou que comer mais ultraprocessados se associou a pior resultado em 71% dos desfechos, entre eles morte cardiovascular, diabetes tipo 2 e ansiedade. Mas os dados s\xE3o observacionais, e a certeza foi baixa ou muito baixa na maioria das an\xE1lises [ref:pmid-38418082]."
        ],
        na_pratica: "A associa\xE7\xE3o \xE9 ampla e se repete, mas vem de estudos observacionais com certeza baixa na maioria. Na consulta, use a regra de ouro como orienta\xE7\xE3o de padr\xE3o alimentar."
      },
      referencias: [
        "ms-guia-alimentar-2014",
        "pmid-38418082"
      ],
      motivo_inclusao: "Conceito central do guia alimentar brasileiro e tema de muitas manchetes; ensina a defini\xE7\xE3o e o grau de certeza da evid\xEAncia.",
      revisao: {
        criado_em: "2026-12-16",
        revisado_em: "2026-12-17",
        ciclos: [
          3,
          5,
          7,
          9,
          12,
          13
        ],
        notas: [
          "ciclo3: escada reescrita; candidatos d1..d4 = 5/3/2/1; dica 1 alargada (industrializado, antinutricional, vulnerabilidade cabem); NOVA s\xF3 na dica 6",
          "ciclo5: d2 sem guia alimentar e rotulagem; d3 troca a lista de exemplos por caracter\xEDstica (aditivos de uso industrial); d1 admite: ultraprocessado, industrializado, biofortifica\xE7\xE3o, vulnerabilidade, antinutricional",
          "ciclo7: tom ajustado na leitura final (f\xF3rmula repetida ou paralelismo negativo)",
          "ciclo9: s\xF3 reda\xE7\xE3o (ant\xEDteses, vocabul\xE1rio de IA, fechos de efeito); n\xFAmeros, refer\xEAncias e termo sem mudan\xE7a",
          "ciclo12: dicas reescritas como frases completas, com verbo e artigo; conte\xFAdo, termo e refer\xEAncias sem mudan\xE7a",
          "ciclo13: lista de chutes das dicas 1 e 2 e conta do mesmo tamanho; selo do pacote"
        ],
        selo: "5a6653466f9e"
      },
      ordem_sugerida: 37,
      ambiguidade: {
        concorrentes: [
          "processado",
          "industrializado",
          "a\xE7\xFAcar",
          "s\xF3dio",
          "refrigerante",
          "embutido",
          "obesidade",
          "sedentarismo",
          "fritura",
          "gordura",
          "lanche"
        ],
        mesmo_tamanho: 1
      }
    },
    {
      id: "nutricao-015",
      jogo: "nutricao",
      versao: 2,
      status: "revisado",
      termo: {
        exibicao: "Micronutriente",
        normalizado: "MICRONUTRIENTE",
        tamanho: 14,
        separadores: [],
        classe: "substantivo"
      },
      nivel: 1,
      subtema: "nutrientes",
      tags: [
        "vitaminas",
        "minerais",
        "fome oculta"
      ],
      dicas: [
        {
          ordem: 1,
          tipo: "categoria",
          texto: "\xC9 uma classe de componentes da dieta usada na an\xE1lise de consumo alimentar."
        },
        {
          ordem: 2,
          tipo: "funcao",
          texto: "Aparece em tabelas de composi\xE7\xE3o de alimentos, em r\xF3tulos e em inqu\xE9ritos diet\xE9ticos."
        },
        {
          ordem: 3,
          tipo: "exemplo",
          texto: "Uma dieta pode ter energia de sobra e, mesmo assim, faltar algum item dessa classe."
        },
        {
          ordem: 4,
          tipo: "contraste",
          texto: "Prote\xEDnas, carboidratos e gorduras, que fornecem energia, formam o grupo oposto."
        },
        {
          ordem: 5,
          tipo: "detalhe",
          texto: "A dieta exige pouca quantidade, como no caso de vitaminas e minerais. A car\xEAncia sem falta de calorias \xE9 a fome oculta."
        },
        {
          ordem: 6,
          tipo: "quase_entrega",
          texto: "Ferro, zinco, vitamina A e folato entram nas estimativas globais de car\xEAncia, com doses em mg ou \xB5g."
        }
      ],
      explicacao: {
        resumo: "Vitamina ou mineral de que o corpo precisa em pequenas quantidades. A falta pode existir mesmo em quem come calorias suficientes, a chamada fome oculta.",
        texto: [
          "Uma pessoa pode comer calorias de sobra e, ainda assim, ter falta de ferro, zinco ou vitamina A. Isso \xE9 a fome oculta. A \xFAltima estimativa mundial tinha mais de 30 anos e olhava s\xF3 a anemia. Em 2022, pesquisadores reanalisaram exames de sangue de 24 inqu\xE9ritos nacionais feitos entre 2003 e 2019 [ref:pmid-36240826].",
          "O resultado: 56% das crian\xE7as de 6 meses a 5 anos tinham falta de pelo menos um de tr\xEAs micronutrientes (ferro, zinco ou vitamina A), e 69% das mulheres de 15 a 49 anos n\xE3o gr\xE1vidas tinham falta de ferro, zinco ou folato. Isso equivale a 372 milh\xF5es de crian\xE7as e 1,2 bilh\xE3o de mulheres. Os autores alertam que muitos pa\xEDses ainda t\xEAm poucos dados desse tipo [ref:pmid-36240826]."
        ],
        na_pratica: "Comer calorias suficientes n\xE3o garante ferro, zinco, vitamina A e folato. Em crian\xE7as pequenas e mulheres em idade f\xE9rtil, avalie a qualidade da dieta al\xE9m da quantidade."
      },
      referencias: [
        "pmid-36240826"
      ],
      motivo_inclusao: "Conceito de base da avalia\xE7\xE3o diet\xE9tica e da sa\xFAde p\xFAblica; ensina o tamanho real da fome oculta no mundo.",
      revisao: {
        criado_em: "2026-12-16",
        revisado_em: "2026-12-17",
        ciclos: [
          3,
          5,
          9,
          12,
          13
        ],
        notas: [
          "ciclo3: escada reescrita; candidatos d1..d4 = 4/3/2/1; exemplo deixa macronutriente em jogo (prote\xEDna pode faltar com energia suficiente)",
          "ciclo5: d1, d5 e d6 sem nutriente e sem o par montado; d6 com os quatro micronutrientes da explica\xE7\xE3o; d1 admite: micronutriente, macronutriente, monoinsaturado, oligoelementos, bioflavonoides",
          "ciclo9: s\xF3 reda\xE7\xE3o (ant\xEDteses, vocabul\xE1rio de IA, fechos de efeito); n\xFAmeros, refer\xEAncias e termo sem mudan\xE7a",
          "ciclo12: dicas reescritas como frases completas, com verbo e artigo; conte\xFAdo, termo e refer\xEAncias sem mudan\xE7a",
          "ciclo13: lista de chutes das dicas 1 e 2 e conta do mesmo tamanho; selo do pacote"
        ],
        selo: "bcafad3bba12"
      },
      ordem_sugerida: 38,
      ambiguidade: {
        concorrentes: [
          "macronutriente",
          "vitamina",
          "mineral",
          "nutriente",
          "fibra",
          "caloria",
          "prote\xEDna",
          "aditivo",
          "oligoelemento",
          "s\xF3dio",
          "composto"
        ],
        mesmo_tamanho: 1
      }
    },
    {
      id: "medicina-002",
      jogo: "medicina",
      versao: 1,
      status: "revisado",
      termo: {
        exibicao: "Hipertens\xE3o",
        normalizado: "HIPERTENSAO",
        tamanho: 11,
        separadores: [],
        classe: "substantivo"
      },
      nivel: 1,
      subtema: "cardiovascular",
      tags: [
        "preven\xE7\xE3o cardiovascular",
        "anti-hipertensivos"
      ],
      dicas: [
        {
          ordem: 1,
          tipo: "categoria",
          texto: "\xC9 um termo que aparece com frequ\xEAncia na lista de diagn\xF3sticos de um idoso."
        },
        {
          ordem: 2,
          tipo: "funcao",
          texto: "Pesa na escolha de rem\xE9dios e na avalia\xE7\xE3o de risco antes de uma cirurgia."
        },
        {
          ordem: 3,
          tipo: "exemplo",
          texto: "Costuma passar anos sem sintoma, e o dano aparece no cora\xE7\xE3o, no c\xE9rebro, nos rins e nos olhos."
        },
        {
          ordem: 4,
          tipo: "contraste",
          texto: "N\xE3o se confirma com uma medida isolada no consult\xF3rio. Pede repeti\xE7\xE3o ou monitoriza\xE7\xE3o fora dele."
        },
        {
          ordem: 5,
          tipo: "detalhe",
          texto: "\xC9 a press\xE3o arterial elevada de forma persistente. Cada 10 mmHg a menos na sist\xF3lica reduz eventos cardiovasculares."
        },
        {
          ordem: 6,
          tipo: "quase_entrega",
          texto: "Na fala leiga, \xE9 a press\xE3o alta."
        }
      ],
      explicacao: {
        resumo: "Press\xE3o arterial alta de forma persistente, que aumenta o risco de AVC, infarto, insufici\xEAncia card\xEDaca e doen\xE7a dos rins.",
        texto: [
          "A press\xE3o alta costuma n\xE3o doer nem dar sintoma, e por isso muita gente s\xF3 descobre depois de um AVC ou infarto. O sangue empurrando com for\xE7a demais desgasta os vasos ao longo dos anos. A boa not\xEDcia \xE9 que baixar a press\xE3o funciona, e de forma proporcional: quanto mais cai, maior o benef\xEDcio. Uma metan\xE1lise de 123 estudos com mais de 600 mil pessoas mostrou que cada 10 mmHg a menos na press\xE3o sist\xF3lica, a m\xE1xima, reduziu eventos cardiovasculares graves em 20%, AVC em 27%, insufici\xEAncia card\xEDaca em 28% e mortes por qualquer causa em 13% [ref:pmid-26724178].",
          "O benef\xEDcio foi parecido em quem come\xE7ava com press\xE3o mais alta ou mais baixa. Para insufici\xEAncia renal, o efeito n\xE3o foi claro. Entre os rem\xE9dios, os betabloqueadores protegeram menos que as outras classes contra eventos graves e AVC [ref:pmid-26724178]."
        ],
        na_pratica: "O benef\xEDcio acompanha quantos mmHg caem. Ao ler um ensaio cl\xEDnico de rem\xE9dio para press\xE3o, olhe quanto a press\xE3o caiu em cada grupo antes de atribuir o efeito a algo especial da droga."
      },
      referencias: [
        "pmid-26724178"
      ],
      motivo_inclusao: "Condi\xE7\xE3o cr\xF4nica mais comum da aten\xE7\xE3o prim\xE1ria; ensina a ler benef\xEDcio por mmHg reduzido e a comparar classes de f\xE1rmacos.",
      revisao: {
        criado_em: "2026-12-16",
        revisado_em: "2026-12-17",
        ciclos: [
          3,
          5,
          12,
          13
        ],
        notas: [
          "ciclo3: escada reescrita; candidatos d1..d4 = 6/3/2/1; dica 1 abre para doen\xE7as cr\xF4nicas do adulto (osteoporose, cardiopatia, retinopatia); press\xE3o s\xF3 aparece na dica 4",
          "ciclo5: d1 subiu para lista de diagn\xF3sticos do idoso; d2 sem rastreamento; d6 sem cognato ingl\xEAs; d1 admite: hipertens\xE3o, osteoporose, fragilidade, cardiopatia, depend\xEAncia",
          "ciclo12: dicas reescritas como frases completas, com verbo e artigo; conte\xFAdo, termo e refer\xEAncias sem mudan\xE7a",
          "ciclo13: lista de chutes das dicas 1 e 2 e conta do mesmo tamanho; selo do pacote"
        ],
        selo: "7c247bc69262"
      },
      ordem_sugerida: 1,
      ambiguidade: {
        concorrentes: [
          "diabetes",
          "fragilidade",
          "dem\xEAncia",
          "polifarm\xE1cia",
          "insufici\xEAncia",
          "osteoporose",
          "arritmia",
          "sarcopenia",
          "anemia",
          "comorbidade",
          "dislipidemia"
        ],
        mesmo_tamanho: 3
      }
    },
    {
      id: "medicina-001",
      jogo: "medicina",
      versao: 2,
      status: "revisado",
      termo: {
        exibicao: "Febre",
        normalizado: "FEBRE",
        tamanho: 5,
        separadores: [],
        classe: "substantivo"
      },
      nivel: 1,
      subtema: "sinais e sintomas",
      tags: [
        "sinais vitais",
        "infec\xE7\xE3o"
      ],
      dicas: [
        {
          ordem: 1,
          tipo: "categoria",
          texto: "\xC9 uma queixa comum que leva gente de qualquer idade ao posto de sa\xFAde."
        },
        {
          ordem: 2,
          tipo: "funcao",
          texto: "\xC9 um motivo frequente de liga\xE7\xE3o dos pais ao pediatra e de volta ao pronto atendimento."
        },
        {
          ordem: 3,
          tipo: "exemplo",
          texto: "Em crian\xE7a pequena assusta a fam\xEDlia, mas o que pesa quase sempre \xE9 a causa."
        },
        {
          ordem: 4,
          tipo: "contraste",
          texto: "Envolve o corpo inteiro e passa pelo hipot\xE1lamo, ao contr\xE1rio do calor local de uma articula\xE7\xE3o inflamada."
        },
        {
          ordem: 5,
          tipo: "detalhe",
          texto: "\xC9 a eleva\xE7\xE3o da temperatura corporal por aumento do ponto de ajuste no hipot\xE1lamo, em geral por infec\xE7\xE3o."
        },
        {
          ordem: 6,
          tipo: "quase_entrega",
          texto: "O sin\xF4nimo t\xE9cnico \xE9 pirexia. Quem sente diz que o corpo est\xE1 quente ou ardendo."
        }
      ],
      explicacao: {
        resumo: "Aumento da temperatura do corpo porque o termostato do c\xE9rebro, no hipot\xE1lamo, \xE9 regulado para cima, quase sempre por infec\xE7\xE3o ou inflama\xE7\xE3o.",
        texto: [
          "Na febre, o corpo n\xE3o perde o controle da temperatura: o hipot\xE1lamo, que funciona como termostato, passa a mirar um valor mais alto. Mas o que \xE9 temperatura normal? O n\xFAmero de 37 \xB0C vem do s\xE9culo 19. Um estudo mediu v\xE1rias vezes ao dia a temperatura oral de 148 adultos saud\xE1veis de 18 a 40 anos. A m\xE9dia foi 36,8 \xB0C, e o limite superior do normal, 37,7 \xB0C. A temperatura tamb\xE9m muda ao longo do dia: \xE9 mais baixa por volta das 6h e mais alta entre 16h e 18h [ref:pmid-1302471].",
          "No tratamento, o objetivo costuma ser o conforto. Em crian\xE7as com menos de 2 anos, uma revis\xE3o de 19 estudos mostrou que o ibuprofeno baixou a febre e a dor um pouco mais que o paracetamol nas primeiras 24 horas, com seguran\xE7a equivalente [ref:pmid-33125495]."
        ],
        na_pratica: "Uma medida \xFAnica de 37,5 \xB0C n\xE3o fecha diagn\xF3stico: veja o hor\xE1rio, onde foi medida e o paciente. Use antit\xE9rmico para o conforto e investigue a causa, que \xE9 o que define o risco."
      },
      referencias: [
        "pmid-1302471",
        "pmid-33125495"
      ],
      motivo_inclusao: "Sinal mais comum da pr\xE1tica cl\xEDnica; ensina que o limite de 37 \xB0C \xE9 conven\xE7\xE3o antiga e que tratar o n\xFAmero n\xE3o \xE9 o mesmo que tratar a causa.",
      revisao: {
        criado_em: "2026-12-16",
        revisado_em: "2026-12-17",
        ciclos: [
          3,
          5,
          9,
          12,
          13
        ],
        notas: [
          "ciclo3: escada reescrita; candidatos d1..d4 = 7/4/2/1; dica 1 alargada para sinais de inflama\xE7\xE3o e infec\xE7\xE3o; defini\xE7\xE3o foi para a dica 5",
          "ciclo5: d1 alargada de sinal inflamat\xF3rio para queixa de posto; d6 sem o cognato ingl\xEAs; d1 admite: tosse, febre, gripe, otite, edema",
          "ciclo9: s\xF3 reda\xE7\xE3o (ant\xEDteses, vocabul\xE1rio de IA, fechos de efeito); n\xFAmeros, refer\xEAncias e termo sem mudan\xE7a",
          "ciclo12: dicas reescritas como frases completas, com verbo e artigo; conte\xFAdo, termo e refer\xEAncias sem mudan\xE7a",
          "ciclo13: lista de chutes das dicas 1 e 2 e conta do mesmo tamanho; selo do pacote"
        ],
        selo: "1e5fd543d748"
      },
      ordem_sugerida: 2,
      ambiguidade: {
        concorrentes: [
          "tosse",
          "diarreia",
          "v\xF4mito",
          "dor",
          "resfriado",
          "gripe",
          "dispneia",
          "cefaleia",
          "otite",
          "convuls\xE3o",
          "manchas"
        ],
        mesmo_tamanho: 3
      }
    },
    {
      id: "medicina-013",
      jogo: "medicina",
      versao: 1,
      status: "revisado",
      termo: {
        exibicao: "Trombose",
        normalizado: "TROMBOSE",
        tamanho: 8,
        separadores: [],
        classe: "substantivo"
      },
      nivel: 1,
      subtema: "hematologia e trombose",
      tags: [
        "tromboembolismo venoso",
        "diagn\xF3stico"
      ],
      dicas: [
        {
          ordem: 1,
          tipo: "categoria",
          texto: "\xC9 um achado que pode constar no laudo de um exame de imagem."
        },
        {
          ordem: 2,
          tipo: "funcao",
          texto: "Pode surgir durante uma interna\xE7\xE3o ou depois de uma cirurgia, e \xE0s vezes \xE9 o motivo de voltar ao hospital."
        },
        {
          ordem: 3,
          tipo: "exemplo",
          texto: "C\xE2ncer ativo, imobilidade, gravidez, fratura e estrog\xEAnio aumentam o risco."
        },
        {
          ordem: 4,
          tipo: "contraste",
          texto: "Difere da embolia porque o co\xE1gulo se forma no pr\xF3prio local, sem ter migrado de outro ponto."
        },
        {
          ordem: 5,
          tipo: "detalhe",
          texto: "\xC9 a forma\xE7\xE3o de co\xE1gulo dentro de um vaso. Com baixa probabilidade cl\xEDnica, um D-d\xEDmero negativo ajuda a excluir."
        },
        {
          ordem: 6,
          tipo: "quase_entrega",
          texto: "Na fala leiga, \xE9 a veia entupida por co\xE1gulo. No doppler, a veia n\xE3o se deixa comprimir."
        }
      ],
      explicacao: {
        resumo: "Forma\xE7\xE3o de um co\xE1gulo dentro de um vaso, que bloqueia o fluxo de sangue. Quando acontece numa veia profunda da perna, o co\xE1gulo pode se soltar e ir para o pulm\xE3o.",
        texto: [
          "O sangue parado ou um vaso machucado favorecem a forma\xE7\xE3o de um co\xE1gulo. Numa veia profunda da perna, ele causa incha\xE7o e dor; se um peda\xE7o se solta e viaja at\xE9 o pulm\xE3o, vira embolia pulmonar, que pode matar. Juntas, essas duas formas s\xE3o chamadas de tromboembolismo venoso. \xC9 relativamente comum, sobretudo em idosos, e volta com frequ\xEAncia. Os principais fatores de risco s\xE3o interna\xE7\xE3o por cirurgia ou doen\xE7a aguda, c\xE2ncer ativo, paralisia de perna, trauma ou fratura, gravidez e p\xF3s-parto, anticoncepcional oral e terapia hormonal [ref:pmid-26076949].",
          "O diagn\xF3stico pode poupar exames. Num ensaio cl\xEDnico, quem tinha baixa probabilidade cl\xEDnica e D-d\xEDmero negativo no sangue dispensou o ultrassom com seguran\xE7a, o que poupou o exame em 39% dos pacientes [ref:pmid-14507948]."
        ],
        na_pratica: "D-d\xEDmero serve para descartar quando a suspeita cl\xEDnica \xE9 baixa; positivo n\xE3o confirma. Em paciente internado, avaliar o risco e indicar preven\xE7\xE3o faz parte da rotina."
      },
      referencias: [
        "pmid-26076949",
        "pmid-14507948"
      ],
      motivo_inclusao: "Complica\xE7\xE3o frequente de interna\xE7\xF5es e cirurgias; ensina fatores de risco e o uso combinado de probabilidade cl\xEDnica e D-d\xEDmero.",
      revisao: {
        criado_em: "2026-12-16",
        revisado_em: "2026-12-17",
        ciclos: [
          3,
          5,
          12,
          13
        ],
        notas: [
          "ciclo3: escada reescrita; candidatos d1..d4 = 5/3/1/1; interna\xE7\xE3o e viagem sa\xEDram da dica 1; T2 corrigido (0,4% vale para todos em quem a estrat\xE9gia descartou a trombose)",
          "ciclo5: d1 sem veia ou art\xE9ria; d2 sem doppler e avalia\xE7\xE3o de risco; d6 sem sigla (inicial) e sem cognato; d1 admite: trombose, estenose, hematoma, abscesso, isquemia",
          "ciclo12: dicas reescritas como frases completas, com verbo e artigo; conte\xFAdo, termo e refer\xEAncias sem mudan\xE7a",
          "ciclo13: lista de chutes das dicas 1 e 2 e conta do mesmo tamanho; selo do pacote"
        ],
        selo: "4a0e00023bfb"
      },
      ordem_sugerida: 3,
      ambiguidade: {
        concorrentes: [
          "derrame",
          "n\xF3dulo",
          "abscesso",
          "hematoma",
          "cole\xE7\xE3o",
          "fratura",
          "edema",
          "infarto",
          "pneumot\xF3rax",
          "atelectasia",
          "embolia"
        ],
        mesmo_tamanho: 2
      }
    },
    {
      id: "medicina-031",
      jogo: "medicina",
      versao: 1,
      status: "revisado",
      termo: {
        exibicao: "Delirium",
        normalizado: "DELIRIUM",
        tamanho: 8,
        separadores: [],
        classe: "substantivo"
      },
      nivel: 2,
      subtema: "geriatria hospitalar",
      tags: [
        "idoso",
        "seguran\xE7a do paciente"
      ],
      dicas: [
        {
          ordem: 1,
          tipo: "categoria",
          texto: "\xC9 uma condi\xE7\xE3o cl\xEDnica comum em idosos internados."
        },
        {
          ordem: 2,
          tipo: "funcao",
          texto: "\xC9 registrada no prontu\xE1rio de enfermaria e de terapia intensiva, muitas vezes tarde ou nunca."
        },
        {
          ordem: 3,
          tipo: "exemplo",
          texto: "Pode surgir depois de uma cirurgia, de uma infec\xE7\xE3o ou de um rem\xE9dio novo, e flutua ao longo do dia."
        },
        {
          ordem: 4,
          tipo: "contraste",
          texto: "Diferente da dem\xEAncia, come\xE7a de forma aguda e mexe sobretudo com a aten\xE7\xE3o."
        },
        {
          ordem: 5,
          tipo: "detalhe",
          texto: "\xC9 um dist\xFArbio agudo da aten\xE7\xE3o e da cogni\xE7\xE3o; o diagn\xF3stico pede avalia\xE7\xE3o cognitiva formal e hist\xF3ria de in\xEDcio agudo."
        },
        {
          ordem: 6,
          tipo: "quase_entrega",
          texto: "\xC9 o quadro que o CAM, sigla de um m\xE9todo de avalia\xE7\xE3o de confus\xE3o, ajuda a reconhecer."
        }
      ],
      explicacao: {
        resumo: "Confus\xE3o mental que come\xE7a de repente e vai e volta ao longo do dia, com falha de aten\xE7\xE3o. \xC9 comum em idosos internados e muitas vezes passa despercebida.",
        texto: [
          "Um idoso internado por pneumonia, que estava l\xFAcido, de repente fica confuso, n\xE3o consegue prestar aten\xE7\xE3o numa conversa e \xE0 noite fica agitado. Isso pode ser delirium: um dist\xFArbio agudo da aten\xE7\xE3o e da cogni\xE7\xE3o, comum, grave, caro, pouco reconhecido e muitas vezes fatal. O diagn\xF3stico exige testar a cogni\xE7\xE3o e saber que os sintomas come\xE7aram de repente, o que o diferencia da dem\xEAncia, que avan\xE7a devagar [ref:pmid-23992774].",
          "Como ele tem v\xE1rias causas ao mesmo tempo, a melhor preven\xE7\xE3o junta medidas sem rem\xE9dio voltadas a cada fator de risco. N\xE3o h\xE1 evid\xEAncia convincente de que rem\xE9dios previnam ou tratem o delirium, e a recomenda\xE7\xE3o \xE9 reduzir sedativos e analg\xE9sicos [ref:pmid-23992774]."
        ],
        na_pratica: "Em idoso internado que fica sonolento ou agitado de repente, teste a aten\xE7\xE3o antes de pensar em dem\xEAncia e revise a lista de sedativos e analg\xE9sicos."
      },
      referencias: [
        "pmid-23992774"
      ],
      motivo_inclusao: "Quadro frequente, grave e subdiagnosticado no hospital; ensina preven\xE7\xE3o sem rem\xE9dio.",
      revisao: {
        criado_em: "2026-12-17",
        revisado_em: "2026-12-17",
        ciclos: [
          13
        ],
        notas: [
          "ciclo13: desafio novo, escrito com a regra do tamanho; refer\xEAncia conferida no PubMed"
        ],
        selo: "632f1a3b1b16"
      },
      ambiguidade: {
        concorrentes: [
          "dem\xEAncia",
          "queda",
          "confus\xE3o",
          "agita\xE7\xE3o",
          "desnutri\xE7\xE3o",
          "desidrata\xE7\xE3o",
          "sarcopenia",
          "fragilidade",
          "escara",
          "pneumonia",
          "infec\xE7\xE3o",
          "depress\xE3o"
        ],
        mesmo_tamanho: 4
      },
      ordem_sugerida: 4
    },
    {
      id: "medicina-023",
      jogo: "medicina",
      versao: 2,
      status: "revisado",
      termo: {
        exibicao: "Comorbidade",
        normalizado: "COMORBIDADE",
        tamanho: 11,
        separadores: [],
        classe: "substantivo"
      },
      nivel: 2,
      subtema: "condi\xE7\xF5es comuns",
      tags: [
        "multimorbidade",
        "aten\xE7\xE3o prim\xE1ria"
      ],
      dicas: [
        {
          ordem: 1,
          tipo: "categoria",
          texto: "\xC9 um conceito usado para descrever pacientes em prontu\xE1rios e em artigos cient\xEDficos."
        },
        {
          ordem: 2,
          tipo: "funcao",
          texto: "Aparece em artigos e em resumos de alta, e pesa na escolha do tratamento."
        },
        {
          ordem: 3,
          tipo: "exemplo",
          texto: "Um paciente internado por pneumonia tamb\xE9m tem diabetes e insufici\xEAncia card\xEDaca."
        },
        {
          ordem: 4,
          tipo: "contraste",
          texto: "Difere da complica\xE7\xE3o, que \xE9 consequ\xEAncia da doen\xE7a principal, e n\xE3o condi\xE7\xE3o paralela."
        },
        {
          ordem: 5,
          tipo: "detalhe",
          texto: "\xC9 a doen\xE7a que coexiste com a condi\xE7\xE3o principal. \xCDndices como o de Charlson somam essas condi\xE7\xF5es."
        },
        {
          ordem: 6,
          tipo: "quase_entrega",
          texto: "Na fala da enfermaria, s\xE3o as doen\xE7as que o paciente j\xE1 tinha antes de internar."
        }
      ],
      explicacao: {
        resumo: "Doen\xE7a ou condi\xE7\xE3o que existe junto com a doen\xE7a principal do paciente e que pode mudar o progn\xF3stico, o tratamento e o resultado dos estudos.",
        texto: [
          "O paciente real raramente tem uma doen\xE7a s\xF3. Pode chegar com diabetes, mas tamb\xE9m ter press\xE3o alta, artrose e depress\xE3o. Cada uma dessas \xE9 uma comorbidade, e elas mudam tudo: os rem\xE9dios interagem e as metas competem. Um estudo com 1,75 milh\xE3o de pessoas atendidas na aten\xE7\xE3o prim\xE1ria da Esc\xF3cia mostrou que 42% tinham ao menos uma doen\xE7a cr\xF4nica e 23% tinham duas ou mais. Embora isso aumente com a idade, o n\xFAmero de pessoas com v\xE1rias doen\xE7as era maior entre os com menos de 65 anos [ref:pmid-22579043].",
          "A desigualdade pesa: nas \xE1reas mais pobres, as doen\xE7as se acumulavam 10 a 15 anos mais cedo, e doen\xE7a f\xEDsica junto com transtorno mental era quase duas vezes mais comum [ref:pmid-22579043]."
        ],
        na_pratica: "Diretrizes, ensaios cl\xEDnicos e servi\xE7os costumam ser pensados para uma doen\xE7a s\xF3, e o paciente real tem v\xE1rias. Ao ler um ensaio cl\xEDnico, compare as doen\xE7as dos participantes com as dos seus pacientes."
      },
      referencias: [
        "pmid-22579043"
      ],
      motivo_inclusao: "Termo presente em prontu\xE1rios e tabelas de artigos; ensina que doen\xE7as coexistentes s\xE3o a regra e mudam a aplicabilidade das evid\xEAncias.",
      revisao: {
        criado_em: "2026-12-16",
        revisado_em: "2026-12-17",
        ciclos: [
          3,
          5,
          9,
          12,
          13
        ],
        notas: [
          "ciclo3: escada reescrita; candidatos d1..d4 = 6/3/2/1; Charlson saiu da dica 5 antiga para a nova dica 5; dica 2 passou a contexto de artigo",
          "ciclo5: d2 sem tabela de caracter\xEDsticas e crit\xE9rios de exclus\xE3o; d6 sem multimorbidade (trecho do termo); d1 admite: comorbidade, progn\xF3stico, fragilidade, depend\xEAncia, complica\xE7\xE3o",
          "ciclo9: s\xF3 reda\xE7\xE3o (ant\xEDteses, vocabul\xE1rio de IA, fechos de efeito); n\xFAmeros, refer\xEAncias e termo sem mudan\xE7a",
          "ciclo12: dicas reescritas como frases completas, com verbo e artigo; conte\xFAdo, termo e refer\xEAncias sem mudan\xE7a",
          "ciclo13: lista de chutes das dicas 1 e 2 e conta do mesmo tamanho; selo do pacote"
        ],
        selo: "56e2e81957f6"
      },
      ordem_sugerida: 5,
      ambiguidade: {
        concorrentes: [
          "antecedente",
          "complica\xE7\xE3o",
          "gravidade",
          "fragilidade",
          "polifarm\xE1cia",
          "multimorbidade",
          "progn\xF3stico",
          "funcionalidade",
          "depend\xEAncia",
          "alergia",
          "diagn\xF3stico"
        ],
        mesmo_tamanho: 6
      }
    },
    {
      id: "medicina-010",
      jogo: "medicina",
      versao: 3,
      status: "revisado",
      termo: {
        exibicao: "Desprescri\xE7\xE3o",
        normalizado: "DESPRESCRICAO",
        tamanho: 13,
        separadores: [],
        classe: "substantivo"
      },
      nivel: 3,
      subtema: "seguran\xE7a do paciente",
      tags: [
        "geriatria",
        "uso de medicamentos"
      ],
      dicas: [
        {
          ordem: 1,
          tipo: "categoria",
          texto: "\xC9 um termo usado no cuidado farmac\xEAutico e na receita m\xE9dica, em hospitais e na aten\xE7\xE3o prim\xE1ria."
        },
        {
          ordem: 2,
          tipo: "funcao",
          texto: "Costuma acontecer na admiss\xE3o, na alta ou numa consulta de revis\xE3o, com a lista de rem\xE9dios na m\xE3o."
        },
        {
          ordem: 3,
          tipo: "exemplo",
          texto: "Uma idosa toma oito rem\xE9dios, e o inibidor de bomba sem indica\xE7\xE3o h\xE1 anos sai da receita, com retirada gradual."
        },
        {
          ordem: 4,
          tipo: "contraste",
          texto: "\xC9 uma decis\xE3o cl\xEDnica, com plano e acompanhamento, diferente do abandono do tratamento pelo paciente."
        },
        {
          ordem: 5,
          tipo: "detalhe",
          texto: "Consiste em reduzir a dose ou suspender, de modo planejado, rem\xE9dios cujo risco j\xE1 supera o benef\xEDcio."
        },
        {
          ordem: 6,
          tipo: "quase_entrega",
          texto: "Na geriatria, \xE9 o oposto planejado de acrescentar mais um item \xE0 receita."
        }
      ],
      explicacao: {
        resumo: "Reduzir ou suspender rem\xE9dios de forma planejada, para diminuir o excesso de medicamentos e melhorar a sa\xFAde do paciente.",
        texto: [
          "Uma idosa toma 12 rem\xE9dios por dia, alguns receitados h\xE1 anos por m\xE9dicos diferentes, e ningu\xE9m lembra por qu\xEA. Ela tem tontura e caiu duas vezes. Desprescrever \xE9 rever essa lista e tirar o que n\xE3o ajuda mais. Em idosos, o excesso de rem\xE9dios inadequados causa efeitos adversos, incapacidade, interna\xE7\xF5es e at\xE9 mortes, e o n\xFAmero de rem\xE9dios \xE9 o principal fator de risco para prescri\xE7\xF5es inadequadas [ref:pmid-25798731].",
          "Os autores prop\xF5em cinco passos: listar todos os rem\xE9dios e o motivo de cada um; estimar o risco de dano daquele paciente; pesar benef\xEDcio e dano de cada rem\xE9dio; come\xE7ar pelos de pior rela\xE7\xE3o e menor risco de rebote ao parar; e retirar com acompanhamento de perto [ref:pmid-25798731]. Contar rem\xE9dios n\xE3o basta: a maioria das defini\xE7\xF5es de polifarm\xE1cia \xE9 s\xF3 num\xE9rica e n\xE3o diz se cada um \xE9 adequado [ref:pmid-29017448]."
        ],
        na_pratica: "Toda receita de uso cont\xEDnuo merece data para reavaliar. Retire um rem\xE9dio por vez, combine com o paciente o que observar e registre o motivo, para que ningu\xE9m volte a receitar sem saber."
      },
      referencias: [
        "pmid-25798731",
        "pmid-29017448"
      ],
      motivo_inclusao: "Pr\xE1tica crescente em geriatria e aten\xE7\xE3o prim\xE1ria; ensina que parar um rem\xE9dio \xE9 decis\xE3o cl\xEDnica com m\xE9todo, n\xE3o omiss\xE3o.",
      revisao: {
        criado_em: "2026-12-16",
        revisado_em: "2026-12-17",
        ciclos: [
          3,
          5,
          9,
          12,
          13
        ],
        notas: [
          "ciclo3: escada reescrita; candidatos d1..d4 = 5/3/2/1; dica 3 descreve o processo sem dizer retirar, e convive com reconcilia\xE7\xE3o at\xE9 a dica 4",
          "ciclo5: d1 e d2 sem geriatria e paliativos; d3 deixou de casar com reconcilia\xE7\xE3o; d6 sem cognato; d1 admite: desprescri\xE7\xE3o, reconcilia\xE7\xE3o, monitoriza\xE7\xE3o, automedica\xE7\xE3o, polimedica\xE7\xE3o",
          "ciclo9: s\xF3 reda\xE7\xE3o (ant\xEDteses, vocabul\xE1rio de IA, fechos de efeito); n\xFAmeros, refer\xEAncias e termo sem mudan\xE7a",
          "ciclo11: dica de categoria reescrita para n\xE3o ler como o nome do termo (pedido do Gabriel, 16/12/2026)",
          "ciclo12: dicas reescritas como frases completas, com verbo e artigo; conte\xFAdo, termo e refer\xEAncias sem mudan\xE7a",
          "ciclo13: lista de chutes das dicas 1 e 2 e conta do mesmo tamanho; selo do pacote"
        ],
        selo: "47b1c9b4b449"
      },
      ordem_sugerida: 6,
      ambiguidade: {
        concorrentes: [
          "concilia\xE7\xE3o",
          "revis\xE3o",
          "reconcilia\xE7\xE3o",
          "suspens\xE3o",
          "substitui\xE7\xE3o",
          "ajuste",
          "orienta\xE7\xE3o",
          "polifarm\xE1cia",
          "intera\xE7\xE3o",
          "dispensa\xE7\xE3o",
          "titula\xE7\xE3o"
        ],
        mesmo_tamanho: 1
      }
    },
    {
      id: "medicina-026",
      jogo: "medicina",
      versao: 2,
      status: "revisado",
      termo: {
        exibicao: "Hemorragia",
        normalizado: "HEMORRAGIA",
        tamanho: 10,
        separadores: [],
        classe: "substantivo"
      },
      nivel: 2,
      subtema: "hematologia e trombose",
      tags: [
        "trauma",
        "antitromb\xF3ticos"
      ],
      dicas: [
        {
          ordem: 1,
          tipo: "categoria",
          texto: "\xC9 uma intercorr\xEAncia registrada em prontu\xE1rio de paciente internado ou operado."
        },
        {
          ordem: 2,
          tipo: "funcao",
          texto: "Entra como evento adverso em ensaios cl\xEDnicos e em notifica\xE7\xF5es do centro cir\xFArgico."
        },
        {
          ordem: 3,
          tipo: "exemplo",
          texto: "Um paciente em uso de varfarina chega com fezes escurecidas, tontura e press\xE3o baixa."
        },
        {
          ordem: 4,
          tipo: "contraste",
          texto: "Descreve o evento em si. A anemia que pode vir depois aparece no hemograma."
        },
        {
          ordem: 5,
          tipo: "detalhe",
          texto: "\xC9 a perda de sangue para fora dos vasos, vis\xEDvel ou oculta. \xC1cido tranex\xE2mico precoce reduz mortes no trauma."
        },
        {
          ordem: 6,
          tipo: "quase_entrega",
          texto: "Na linguagem do dia a dia, \xE9 sangramento, perder sangue."
        }
      ],
      explicacao: {
        resumo: "Perda de sangue para fora dos vasos, vis\xEDvel ou dentro do corpo. \xC9 causa evit\xE1vel de morte no trauma e um risco esperado dos rem\xE9dios que afinam o sangue.",
        texto: [
          "No trauma, sangrar \xE9 uma das principais causas de morte que d\xE1 para evitar. O ensaio cl\xEDnico CRASH-2 sorteou 20.211 adultos com sangramento importante para receber \xE1cido tranex\xE2mico, um rem\xE9dio que segura o co\xE1gulo, ou placebo. As mortes ca\xEDram de 16,0% para 14,5% [ref:pmid-20554319]. O tempo fez diferen\xE7a: numa an\xE1lise explorat\xF3ria do mesmo ensaio cl\xEDnico, o rem\xE9dio reduziu a morte por sangramento quando dado at\xE9 3 horas depois da les\xE3o; depois disso, pareceu aumentar [ref:pmid-21439633].",
          "Do outro lado est\xE1 o sangramento causado pelo pr\xF3prio tratamento. Em quem n\xE3o tinha doen\xE7a vascular, o AAS reduziu eventos vasculares graves em 12%, mas aumentou sangramentos graves no est\xF4mago e fora do cr\xE2nio, de 0,07% para 0,10% ao ano. Os fatores de risco para infarto tamb\xE9m eram fatores de risco para sangrar [ref:pmid-19482214]."
        ],
        na_pratica: "Ao indicar antiagregante ou anticoagulante, estime o risco de sangrar com o mesmo cuidado que o de trombose. No trauma, o \xE1cido tranex\xE2mico ajudou quando dado nas primeiras 3 horas."
      },
      referencias: [
        "pmid-20554319",
        "pmid-19482214",
        "pmid-21439633"
      ],
      motivo_inclusao: "Evento agudo comum a trauma, cirurgia e farmacoterapia; ensina tratamento com evid\xEAncia e o balan\xE7o entre prevenir trombose e causar sangramento.",
      revisao: {
        criado_em: "2026-12-16",
        revisado_em: "2026-12-17",
        ciclos: [
          3,
          5,
          9,
          12,
          13
        ],
        notas: [
          "ciclo3: escada reescrita; candidatos d1..d4 = 5/4/2/1; antitromb\xF3ticos sa\xEDram da dica 1 (com 10 letras entregavam); cabem deisc\xEAncia, perfura\xE7\xE3o, hipotermia, hipotens\xE3o",
          "ciclo5: d1 sem trauma; d6 sem a palavra grega; na_pratica corrigida (IMPRECISA, 3 horas com pmid-21439633 conferido); d1 admite: hemorragia, deisc\xEAncia, hipotens\xE3o, hipotermia, septicemia",
          "ciclo9: s\xF3 reda\xE7\xE3o (ant\xEDteses, vocabul\xE1rio de IA, fechos de efeito); n\xFAmeros, refer\xEAncias e termo sem mudan\xE7a",
          "ciclo12: dicas reescritas como frases completas, com verbo e artigo; conte\xFAdo, termo e refer\xEAncias sem mudan\xE7a",
          "ciclo13: lista de chutes das dicas 1 e 2 e conta do mesmo tamanho; selo do pacote"
        ],
        selo: "fdf74b59a39d"
      },
      ordem_sugerida: 7,
      ambiguidade: {
        concorrentes: [
          "infec\xE7\xE3o",
          "queda",
          "deisc\xEAncia",
          "trombose",
          "flebite",
          "delirium",
          "hipotens\xE3o",
          "sangramento",
          "infiltra\xE7\xE3o",
          "hipoglicemia",
          "broncoaspira\xE7\xE3o"
        ],
        mesmo_tamanho: 2
      }
    },
    {
      id: "medicina-006",
      jogo: "medicina",
      versao: 2,
      status: "revisado",
      termo: {
        exibicao: "Estatina",
        normalizado: "ESTATINA",
        tamanho: 8,
        separadores: [],
        classe: "substantivo"
      },
      nivel: 2,
      subtema: "farmacologia cl\xEDnica",
      tags: [
        "preven\xE7\xE3o cardiovascular",
        "LDL"
      ],
      dicas: [
        {
          ordem: 1,
          tipo: "categoria",
          texto: "\xC9 um medicamento de uso cont\xEDnuo, comum em receitas da aten\xE7\xE3o prim\xE1ria."
        },
        {
          ordem: 2,
          tipo: "funcao",
          texto: "Costuma ser mantido pelo resto da vida, com renova\xE7\xE3o da receita a cada poucos meses."
        },
        {
          ordem: 3,
          tipo: "exemplo",
          texto: "Pede exame de sangue antes e durante o uso, porque o efeito se mede num n\xFAmero do laborat\xF3rio."
        },
        {
          ordem: 4,
          tipo: "contraste",
          texto: "N\xE3o \xE9 fibrato nem ezetimiba, que baixam lip\xEDdios por outros mecanismos."
        },
        {
          ordem: 5,
          tipo: "detalhe",
          texto: "Inibe a HMG-CoA redutase e reduz o LDL. Cada 1 mmol/L a menos corta eventos vasculares maiores."
        },
        {
          ordem: 6,
          tipo: "quase_entrega",
          texto: "\xC9 a classe da sinva, da atorva e da rosuva, como se fala no balc\xE3o da farm\xE1cia."
        }
      ],
      explicacao: {
        resumo: "Classe de rem\xE9dios que bloqueia uma enzima do f\xEDgado e baixa o colesterol LDL, com benef\xEDcio comprovado na preven\xE7\xE3o de infarto e AVC.",
        texto: [
          "O f\xEDgado fabrica boa parte do colesterol do corpo, e a estatina freia uma enzima dessa f\xE1brica, a HMG-CoA redutase. Com isso, o LDL, o colesterol que se deposita nas art\xE9rias, cai. A metan\xE1lise do grupo CTT juntou dados de 26 ensaios cl\xEDnicos e cerca de 170 mil pessoas. A cada 1 mmol/L a menos de LDL (cerca de 39 mg/dL), os eventos vasculares graves, como infarto e AVC isqu\xEAmico, ca\xEDram pouco mais de um quinto, e as mortes por qualquer causa ca\xEDram 10% [ref:pmid-21067804].",
          "Doses mais intensas trouxeram 15% de redu\xE7\xE3o a mais do que doses menores. O benef\xEDcio apareceu mesmo em quem j\xE1 tinha LDL baixo, sem um limite a partir do qual parasse de ajudar. E n\xE3o houve aumento de c\xE2ncer nem de mortes por c\xE2ncer [ref:pmid-21067804]."
        ],
        na_pratica: "O efeito depende de quanto o LDL cai. A mesma redu\xE7\xE3o relativa evita mais eventos em quem tem risco cardiovascular alto, e \xE9 essa conta que orienta a indica\xE7\xE3o."
      },
      referencias: [
        "pmid-21067804"
      ],
      motivo_inclusao: "Um dos f\xE1rmacos mais prescritos no mundo; ensina a ler benef\xEDcio por unidade de LDL reduzida e a separar risco relativo de absoluto.",
      revisao: {
        criado_em: "2026-12-16",
        revisado_em: "2026-12-17",
        ciclos: [
          3,
          5,
          9,
          12,
          13
        ],
        notas: [
          "ciclo3: escada reescrita; candidatos d1..d4 = 6/3/2/1; dica 1 virou medicamento de uso cont\xEDnuo (insulina, digoxina, atenolol, heparina); lip\xEDdio s\xF3 na dica 4",
          "ciclo5: d2 sem alta p\xF3s-infarto; d6 sem cognato ingl\xEAs; d1 admite: estatina, insulina, atenolol, aspirina, digoxina",
          "ciclo9: s\xF3 reda\xE7\xE3o (ant\xEDteses, vocabul\xE1rio de IA, fechos de efeito); n\xFAmeros, refer\xEAncias e termo sem mudan\xE7a",
          "ciclo12: dicas reescritas como frases completas, com verbo e artigo; conte\xFAdo, termo e refer\xEAncias sem mudan\xE7a",
          "ciclo13: lista de chutes das dicas 1 e 2 e conta do mesmo tamanho; selo do pacote"
        ],
        selo: "46079e65ce84"
      },
      ordem_sugerida: 8,
      ambiguidade: {
        concorrentes: [
          "losartana",
          "metformina",
          "levotiroxina",
          "anlodipino",
          "omeprazol",
          "enalapril",
          "sinvastatina",
          "hidroclorotiazida",
          "insulina",
          "aspirina",
          "atenolol"
        ],
        mesmo_tamanho: 3
      }
    },
    {
      id: "medicina-032",
      jogo: "medicina",
      versao: 1,
      status: "revisado",
      termo: {
        exibicao: "Cefaleia",
        normalizado: "CEFALEIA",
        tamanho: 8,
        separadores: [],
        classe: "substantivo"
      },
      nivel: 1,
      subtema: "sinais de alerta",
      tags: [
        "neurologia",
        "aten\xE7\xE3o prim\xE1ria"
      ],
      dicas: [
        {
          ordem: 1,
          tipo: "categoria",
          texto: "\xC9 uma queixa frequente no consult\xF3rio e no pronto-socorro."
        },
        {
          ordem: 2,
          tipo: "funcao",
          texto: "O m\xE9dico pergunta quando come\xE7ou, como evolui e o que piora."
        },
        {
          ordem: 3,
          tipo: "exemplo",
          texto: "Come\xE7ar de repente e no m\xE1ximo da intensidade, depois dos 65 anos ou com febre s\xE3o sinais que pedem investiga\xE7\xE3o."
        },
        {
          ordem: 4,
          tipo: "contraste",
          texto: "Na maioria dos casos \xE9 prim\xE1ria, sem doen\xE7a por tr\xE1s, mas uma minoria esconde causa grave."
        },
        {
          ordem: 5,
          tipo: "detalhe",
          texto: "\xC9 a dor de cabe\xE7a; a lista SNNOOP10 re\xFAne sinais de alerta para as formas secund\xE1rias."
        },
        {
          ordem: 6,
          tipo: "quase_entrega",
          texto: "\xC9 o nome t\xE9cnico da queixa que a enxaqueca e a dor tensional t\xEAm em comum."
        }
      ],
      explicacao: {
        resumo: "Dor de cabe\xE7a. Quase sempre \xE9 prim\xE1ria, como a enxaqueca; sinais de alerta ajudam a achar a minoria que tem uma causa por tr\xE1s.",
        texto: [
          "A maioria das dores de cabe\xE7a \xE9 prim\xE1ria, como a enxaqueca e a cefaleia tensional: a dor \xE9 a pr\xF3pria doen\xE7a. Uma minoria \xE9 secund\xE1ria, sinal de outro problema, como tumor, sangramento ou infec\xE7\xE3o. O desafio \xE9 achar essa minoria sem pedir tomografia para todo mundo. Para isso existem os sinais de alerta, reunidos na lista SNNOOP10. Entre eles: febre ou outros sintomas gerais, hist\xF3ria de c\xE2ncer, d\xE9ficit neurol\xF3gico, in\xEDcio s\xFAbito, in\xEDcio depois dos 65 anos, mudan\xE7a no padr\xE3o da dor, piora com a posi\xE7\xE3o, dor que vem com tosse ou esfor\xE7o, edema no fundo de olho e gravidez [ref:pmid-30587518].",
          "Faltam estudos grandes sobre o quanto cada sinal acerta. Uma ferramenta validada poderia reduzir exames de imagem desnecess\xE1rios [ref:pmid-30587518]."
        ],
        na_pratica: "Use a lista de sinais de alerta para decidir quem precisa de investiga\xE7\xE3o e evite pedir imagem para todo paciente com dor de cabe\xE7a."
      },
      referencias: [
        "pmid-30587518"
      ],
      motivo_inclusao: "Queixa di\xE1ria em qualquer servi\xE7o; ensina a usar sinais de alerta em vez de exame para todos.",
      revisao: {
        criado_em: "2026-12-17",
        revisado_em: "2026-12-17",
        ciclos: [
          13
        ],
        notas: [
          "ciclo13: desafio novo, escrito com a regra do tamanho; refer\xEAncia conferida no PubMed"
        ],
        selo: "e52b60c40498"
      },
      ambiguidade: {
        concorrentes: [
          "dor",
          "lombalgia",
          "tontura",
          "enxaqueca",
          "febre",
          "dispneia",
          "palpita\xE7\xE3o",
          "n\xE1usea",
          "fadiga",
          "vertigem",
          "fraqueza"
        ],
        mesmo_tamanho: 3
      },
      ordem_sugerida: 9
    },
    {
      id: "medicina-027",
      jogo: "medicina",
      versao: 2,
      status: "revisado",
      termo: {
        exibicao: "Hiponatremia",
        normalizado: "HIPONATREMIA",
        tamanho: 12,
        separadores: [],
        classe: "substantivo"
      },
      nivel: 3,
      subtema: "condi\xE7\xF5es comuns",
      tags: [
        "eletr\xF3litos",
        "pacientes internados"
      ],
      dicas: [
        {
          ordem: 1,
          tipo: "categoria",
          texto: "\xC9 um dist\xFArbio do meio interno visto em exames de pacientes internados."
        },
        {
          ordem: 2,
          tipo: "funcao",
          texto: "Aparece no resultado do laborat\xF3rio e em alertas de bula de v\xE1rios rem\xE9dios de uso comum."
        },
        {
          ordem: 3,
          tipo: "exemplo",
          texto: "P\xF3s-operat\xF3rio, maratona com muita \xE1gua e cerveja em excesso est\xE3o entre as causas, e a confus\xE3o \xE9 um sintoma comum."
        },
        {
          ordem: 4,
          tipo: "contraste",
          texto: "Na maioria das vezes sobra \xE1gua livre em rela\xE7\xE3o ao soluto, mesmo sem falta de sal."
        },
        {
          ordem: 5,
          tipo: "detalhe",
          texto: "O s\xF3dio s\xE9rico fica abaixo de 135 mmol/L, e a corre\xE7\xE3o r\xE1pida demais pode causar desmieliniza\xE7\xE3o osm\xF3tica."
        },
        {
          ordem: 6,
          tipo: "quase_entrega",
          texto: "Na fala do paciente, ficou com o sal baixo no sangue."
        }
      ],
      explicacao: {
        resumo: "S\xF3dio no sangue abaixo de 135 mmol/L. \xC9 o dist\xFArbio de \xE1gua e sais mais comum na pr\xE1tica cl\xEDnica.",
        texto: [
          "Na maioria das vezes, o problema n\xE3o \xE9 falta de s\xF3dio, e sim excesso de \xE1gua em rela\xE7\xE3o ao s\xF3dio: o s\xF3dio fica dilu\xEDdo. Isso pode acontecer, por exemplo, com alguns diur\xE9ticos ou quando o corpo segura \xE1gua demais. A \xE1gua em excesso entra nas c\xE9lulas, inclusive nas do c\xE9rebro, que incham. Da\xED v\xEAm sintomas que v\xE3o de n\xE1usea e confus\xE3o at\xE9 convuls\xE3o.",
          "A diretriz europeia de medicina intensiva, endocrinologia e nefrologia define o quadro como s\xF3dio abaixo de 135 mmol/L, o dist\xFArbio de l\xEDquidos e eletr\xF3litos mais comum na pr\xE1tica. Os sintomas v\xE3o de sutis a graves, com risco de vida, e a hiponatremia se associa a mais mortes e interna\xE7\xF5es mais longas. Como cada especialidade tratava de um jeito, a diretriz foi escrita para unificar a conduta [ref:pmid-24569125]."
        ],
        na_pratica: "S\xF3dio baixo pede avaliar o volume de l\xEDquido do corpo, os sintomas e os rem\xE9dios em uso antes de prescrever soro. A velocidade de corre\xE7\xE3o importa tanto quanto o valor."
      },
      referencias: [
        "pmid-24569125"
      ],
      motivo_inclusao: "Dist\xFArbio eletrol\xEDtico mais comum da cl\xEDnica; ensina a defini\xE7\xE3o e que o achado, mesmo discreto, se associa a pior evolu\xE7\xE3o.",
      revisao: {
        criado_em: "2026-12-16",
        revisado_em: "2026-12-17",
        ciclos: [
          3,
          5,
          9,
          12,
          13
        ],
        notas: [
          "ciclo3: escada reescrita; candidatos d1..d4 = 6/3/2/1; dica 3 n\xE3o cita mais o s\xF3dio; ionograma na dica 2 deixa hipercalemia e hipocalcemia vivas",
          "ciclo5: d2 sem ionograma e classes de rem\xE9dio; d3 sem repetir a d2; d6 sem cognato e sem natrium; d1 admite: hiponatremia, hipoglicemia, hipercalemia, hipocalcemia, desidrata\xE7\xE3o",
          "ciclo9: s\xF3 reda\xE7\xE3o (ant\xEDteses, vocabul\xE1rio de IA, fechos de efeito); n\xFAmeros, refer\xEAncias e termo sem mudan\xE7a",
          "ciclo12: dicas reescritas como frases completas, com verbo e artigo; conte\xFAdo, termo e refer\xEAncias sem mudan\xE7a",
          "ciclo13: lista de chutes das dicas 1 e 2 e conta do mesmo tamanho; selo do pacote"
        ],
        selo: "aeb74b7d1407"
      },
      ordem_sugerida: 10,
      ambiguidade: {
        concorrentes: [
          "hipocalemia",
          "hipercalemia",
          "hipernatremia",
          "hipocalcemia",
          "hipomagnesemia",
          "acidose",
          "alcalose",
          "hipofosfatemia",
          "desidrata\xE7\xE3o",
          "hipoglicemia",
          "uremia"
        ],
        mesmo_tamanho: 4
      }
    },
    {
      id: "medicina-011",
      jogo: "medicina",
      versao: 2,
      status: "revisado",
      termo: {
        exibicao: "Taquicardia",
        normalizado: "TAQUICARDIA",
        tamanho: 11,
        separadores: [],
        classe: "substantivo"
      },
      nivel: 1,
      subtema: "cardiovascular",
      tags: [
        "sinais vitais",
        "frequ\xEAncia card\xEDaca"
      ],
      dicas: [
        {
          ordem: 1,
          tipo: "categoria",
          texto: "\xC9 um achado cl\xEDnico frequente em pacientes atendidos no pronto-socorro."
        },
        {
          ordem: 2,
          tipo: "funcao",
          texto: "Aparece em escores de alerta precoce da enfermaria e em crit\xE9rios de gravidade de v\xE1rias doen\xE7as."
        },
        {
          ordem: 3,
          tipo: "exemplo",
          texto: "Febre, dor, anemia, sangramento, hipertireoidismo e ansiedade est\xE3o entre as causas."
        },
        {
          ordem: 4,
          tipo: "contraste",
          texto: "Costuma ser sinusal, a resposta do cora\xE7\xE3o a um est\xEDmulo do corpo, e por si s\xF3 n\xE3o configura arritmia."
        },
        {
          ordem: 5,
          tipo: "detalhe",
          texto: "\xC9 a frequ\xEAncia card\xEDaca acima do esperado em repouso. Cada 10 bpm a mais se associou a mortalidade maior."
        },
        {
          ordem: 6,
          tipo: "quase_entrega",
          texto: "O nome vem do grego e quer dizer cora\xE7\xE3o r\xE1pido. Na fala do paciente, \xE9 o cora\xE7\xE3o disparado."
        }
      ],
      explicacao: {
        resumo: "Cora\xE7\xE3o batendo mais r\xE1pido que o esperado em repouso, em geral acima de 100 batimentos por minuto no adulto. \xC9 um sinal que pede procurar a causa.",
        texto: [
          "O cora\xE7\xE3o acelera por muitas raz\xF5es: febre, dor, desidrata\xE7\xE3o, anemia, infec\xE7\xE3o, ansiedade, problema de tireoide ou rem\xE9dios. A taquicardia raramente \xE9 a doen\xE7a em si; \xE9 um aviso. E mesmo dentro da faixa considerada normal, o pulso de repouso diz algo sobre o futuro. Uma metan\xE1lise de 46 estudos com mais de 1,2 milh\xE3o de pessoas mostrou risco de morte 9% maior a cada 10 batimentos por minuto a mais [ref:pmid-26598376].",
          "Quem tinha pulso de repouso acima de 80 teve risco de morte 45% maior que o grupo com pulso mais baixo, mesmo depois de ajustar para outros fatores de risco. Os estudos variaram muito entre si e houve sinal de vi\xE9s de publica\xE7\xE3o [ref:pmid-26598376]. E como s\xE3o estudos observacionais, n\xE3o mostram que baixar o pulso com rem\xE9dio reduz mortes."
        ],
        na_pratica: "Pulso alto em repouso pede causa: febre, dor, desidrata\xE7\xE3o, anemia, infec\xE7\xE3o, embolia, tireoide ou rem\xE9dios."
      },
      referencias: [
        "pmid-26598376"
      ],
      motivo_inclusao: "Sinal vital alterado presente em quase toda emerg\xEAncia; ensina a tratar como pista de causa e a ler associa\xE7\xE3o progn\xF3stica com cautela.",
      revisao: {
        criado_em: "2026-12-16",
        revisado_em: "2026-12-17",
        ciclos: [
          3,
          5,
          9,
          12,
          13
        ],
        notas: [
          "ciclo3: escada reescrita; candidatos d1..d4 = 5/3/2/1; dica 1 virou achado de pronto-socorro (bradicardia, hipertens\xE3o, intoxica\xE7\xE3o); frequ\xEAncia card\xEDaca s\xF3 na dica 5",
          "ciclo5: d4 sem o ant\xF4nimo que montava o termo; d6 sem cognato; d1 e d2 mantidas (ambiguidade honesta com o par, separado na d3); d1 admite: taquicardia, bradicardia, hipertermia, hipertens\xE3o, hipovolemia",
          "ciclo9: s\xF3 reda\xE7\xE3o (ant\xEDteses, vocabul\xE1rio de IA, fechos de efeito); n\xFAmeros, refer\xEAncias e termo sem mudan\xE7a",
          "ciclo12: dicas reescritas como frases completas, com verbo e artigo; conte\xFAdo, termo e refer\xEAncias sem mudan\xE7a",
          "ciclo13: lista de chutes das dicas 1 e 2 e conta do mesmo tamanho; selo do pacote"
        ],
        selo: "7790f97d572d"
      },
      ordem_sugerida: 11,
      ambiguidade: {
        concorrentes: [
          "hipotens\xE3o",
          "febre",
          "taquipneia",
          "hipoxemia",
          "bradicardia",
          "confus\xE3o",
          "hipertens\xE3o",
          "dessatura\xE7\xE3o",
          "olig\xFAria",
          "sudorese",
          "palidez"
        ],
        mesmo_tamanho: 2
      }
    },
    {
      id: "medicina-014",
      jogo: "medicina",
      versao: 2,
      status: "revisado",
      termo: {
        exibicao: "Embolia",
        normalizado: "EMBOLIA",
        tamanho: 7,
        separadores: [],
        classe: "substantivo"
      },
      nivel: 2,
      subtema: "hematologia e trombose",
      tags: [
        "tromboembolismo venoso",
        "diagn\xF3stico"
      ],
      dicas: [
        {
          ordem: 1,
          tipo: "categoria",
          texto: "\xC9 um evento circulat\xF3rio agudo, temido em interna\xE7\xF5es e p\xF3s-operat\xF3rios."
        },
        {
          ordem: 2,
          tipo: "funcao",
          texto: "Aparece em prontu\xE1rio de UTI e de pronto-socorro, e \xE0s vezes \xE9 a causa registrada numa declara\xE7\xE3o de \xF3bito."
        },
        {
          ordem: 3,
          tipo: "exemplo",
          texto: "Dias ap\xF3s a alta, um paciente com a perna inchada tem falta de ar s\xFAbita, dor ao respirar e satura\xE7\xE3o de 88%."
        },
        {
          ordem: 4,
          tipo: "contraste",
          texto: "Nomeia o deslocamento do co\xE1gulo at\xE9 um vaso distante. A forma\xE7\xE3o no pr\xF3prio local tem outro nome."
        },
        {
          ordem: 5,
          tipo: "detalhe",
          texto: "\xC9 a obstru\xE7\xE3o de um vaso por material que viajou na circula\xE7\xE3o. A forma pulmonar se investiga com D-d\xEDmero e angiotomografia."
        },
        {
          ordem: 6,
          tipo: "quase_entrega",
          texto: "Pode ser gordurosa ap\xF3s fratura de f\xEAmur, gasosa na descompress\xE3o r\xE1pida e pulmonar ap\xF3s trombose venosa."
        }
      ],
      explicacao: {
        resumo: "Bloqueio s\xFAbito de um vaso por algo que veio de outro ponto da circula\xE7\xE3o. O mais comum \xE9 um co\xE1gulo da perna que chega \xE0 art\xE9ria do pulm\xE3o.",
        texto: [
          "Um co\xE1gulo se forma numa veia profunda da perna, se solta e viaja pelo sangue at\xE9 entupir uma art\xE9ria do pulm\xE3o. Isso \xE9 a embolia pulmonar, a complica\xE7\xE3o da trombose venosa profunda. As duas formam o tromboembolismo venoso, doen\xE7a comum, que volta com frequ\xEAncia e reduz a sobrevida [ref:pmid-26076949].",
          "O desafio \xE9 descartar a embolia sem pedir tomografia para todos com falta de ar. O estudo YEARS testou um atalho com 3.465 pacientes: tr\xEAs perguntas (h\xE1 sinais de trombose na perna? h\xE1 tosse com sangue? a embolia \xE9 o diagn\xF3stico mais prov\xE1vel?) somadas a um exame de sangue, o D-d\xEDmero, com corte que muda conforme as respostas. Entre os 2.946 em quem a embolia foi descartada assim, s\xF3 0,61% tiveram trombose ou embolia em 3 meses. A tomografia foi dispensada em 48% dos pacientes, contra 34% com o m\xE9todo anterior [ref:pmid-28549662]."
        ],
        na_pratica: "A suspeita cl\xEDnica vem antes do exame. Um algoritmo validado reduz tomografias desnecess\xE1rias, desde que aplicado como foi testado."
      },
      referencias: [
        "pmid-26076949",
        "pmid-28549662"
      ],
      motivo_inclusao: "Diagn\xF3stico frequente em emerg\xEAncia; ensina a l\xF3gica de excluir com probabilidade cl\xEDnica e D-d\xEDmero antes de pedir imagem.",
      revisao: {
        criado_em: "2026-12-16",
        revisado_em: "2026-12-17",
        ciclos: [
          3,
          5,
          9,
          12,
          13
        ],
        notas: [
          "ciclo3: escada reescrita; candidatos d1..d4 = 5/4/2/1; dica 2 passou a contexto (UTI, centro cir\xFArgico, tomografia); tipos de \xEAmbolo ficaram na dica 6",
          "ciclo5: d2 sem centro cir\xFArgico e laudo de tomografia; d1 admite: embolia, infarto, derrame, s\xEDncope, colapso",
          "ciclo9: s\xF3 reda\xE7\xE3o (ant\xEDteses, vocabul\xE1rio de IA, fechos de efeito); n\xFAmeros, refer\xEAncias e termo sem mudan\xE7a",
          "ciclo12: dicas reescritas como frases completas, com verbo e artigo; conte\xFAdo, termo e refer\xEAncias sem mudan\xE7a",
          "ciclo13: lista de chutes das dicas 1 e 2 e conta do mesmo tamanho; selo do pacote"
        ],
        selo: "3593e2a30e22"
      },
      ordem_sugerida: 12,
      ambiguidade: {
        concorrentes: [
          "infarto",
          "trombose",
          "arritmia",
          "choque",
          "isquemia",
          "aneurisma",
          "hemorragia",
          "dissec\xE7\xE3o",
          "sepse",
          "tamponamento",
          "derrame"
        ],
        mesmo_tamanho: 2
      }
    },
    {
      id: "medicina-020",
      jogo: "medicina",
      versao: 1,
      status: "revisado",
      termo: {
        exibicao: "Edema",
        normalizado: "EDEMA",
        tamanho: 5,
        separadores: [],
        classe: "substantivo"
      },
      nivel: 1,
      subtema: "sinais e sintomas",
      tags: [
        "exame f\xEDsico",
        "insufici\xEAncia venosa"
      ],
      dicas: [
        {
          ordem: 1,
          tipo: "categoria",
          texto: "\xC9 um achado do exame f\xEDsico que o examinador v\xEA e palpa."
        },
        {
          ordem: 2,
          tipo: "funcao",
          texto: "Aparece na evolu\xE7\xE3o de enfermagem e na consulta, com localiza\xE7\xE3o e intensidade."
        },
        {
          ordem: 3,
          tipo: "exemplo",
          texto: "Surge na insufici\xEAncia card\xEDaca, na doen\xE7a renal, na cirrose e com alguns anti-hipertensivos."
        },
        {
          ordem: 4,
          tipo: "contraste",
          texto: "N\xE3o \xE9 ganho de gordura. Costuma piorar no fim do dia e com a pessoa em p\xE9, e melhorar com a perna elevada."
        },
        {
          ordem: 5,
          tipo: "detalhe",
          texto: "\xC9 o ac\xFAmulo de l\xEDquido no interst\xEDcio, graduado em cruzes pelo sinal do cacifo."
        },
        {
          ordem: 6,
          tipo: "quase_entrega",
          texto: "No dia a dia, o paciente chama de incha\xE7o ou reten\xE7\xE3o de l\xEDquido."
        }
      ],
      explicacao: {
        resumo: "Incha\xE7o causado por l\xEDquido acumulado fora dos vasos, nos tecidos. Aparece quando sai mais l\xEDquido dos capilares do que a linfa consegue drenar.",
        texto: [
          "O tempo todo, um pouco de l\xEDquido sai dos vasos para os tecidos, e o sistema linf\xE1tico o devolve \xE0 circula\xE7\xE3o. Quando sai mais do que a drenagem d\xE1 conta, o l\xEDquido se acumula e aparece o incha\xE7o. Incha\xE7o generalizado, que deixa a marca do dedo e surge r\xE1pido junto com uma doen\xE7a sist\xEAmica, pede diagn\xF3stico e tratamento sem demora [ref:pmid-23939641].",
          "Nas pernas, o incha\xE7o cr\xF4nico, de um lado ou dos dois, costuma indicar insufici\xEAncia das veias, sobretudo se piora com as pernas para baixo e a pele fica escurecida. Apneia do sono pode inchar as duas pernas. Pele dura, que n\xE3o marca com o dedo, sugere linfedema, que pode vir de tumor, trauma, cirurgia na pelve, retirada de g\xE2nglios da virilha ou radioterapia [ref:pmid-23939641]."
        ],
        na_pratica: "Pergunte se \xE9 de um lado ou dos dois, se marca com o dedo e h\xE1 quanto tempo. De um lado s\xF3 e recente, pense em trombose antes de pensar em reten\xE7\xE3o de l\xEDquido, e revise os rem\xE9dios."
      },
      referencias: [
        "pmid-23939641"
      ],
      motivo_inclusao: "Achado frequente do exame f\xEDsico; ensina o mecanismo e a separar causas pela distribui\xE7\xE3o, cacifo e tempo de evolu\xE7\xE3o.",
      revisao: {
        criado_em: "2026-12-16",
        revisado_em: "2026-12-17",
        ciclos: [
          3,
          5,
          12,
          13
        ],
        notas: [
          "ciclo3: escada reescrita; candidatos d1..d4 = 6/3/1/1; dica 1 virou achado que se v\xEA e palpa (cisto, bolha, placa, rubor); p\xE9s no fim do dia saiu da dica 1",
          "ciclo5: d2 sem cardiologia e p\xF3s-operat\xF3rio; d4 corrigida (IMPRECISA, linfedema n\xE3o some com a posi\xE7\xE3o); d1 admite: edema, massa, ictus, pulso, tumor",
          "ciclo12: dicas reescritas como frases completas, com verbo e artigo; conte\xFAdo, termo e refer\xEAncias sem mudan\xE7a",
          "ciclo13: lista de chutes das dicas 1 e 2 e conta do mesmo tamanho; selo do pacote"
        ],
        selo: "c6ba94f05326"
      },
      ordem_sugerida: 13,
      ambiguidade: {
        concorrentes: [
          "cianose",
          "icter\xEDcia",
          "hematoma",
          "palidez",
          "n\xF3dulo",
          "massa",
          "sopro",
          "estertor",
          "eritema",
          "linfonodo",
          "hepatomegalia"
        ],
        mesmo_tamanho: 2
      }
    },
    {
      id: "medicina-033",
      jogo: "medicina",
      versao: 1,
      status: "revisado",
      termo: {
        exibicao: "Lombalgia",
        normalizado: "LOMBALGIA",
        tamanho: 9,
        separadores: [],
        classe: "substantivo"
      },
      nivel: 1,
      subtema: "dor musculoesquel\xE9tica",
      tags: [
        "aten\xE7\xE3o prim\xE1ria",
        "excesso de interven\xE7\xE3o"
      ],
      dicas: [
        {
          ordem: 1,
          tipo: "categoria",
          texto: "\xC9 uma queixa muito comum na aten\xE7\xE3o prim\xE1ria."
        },
        {
          ordem: 2,
          tipo: "funcao",
          texto: "Afasta gente do trabalho e est\xE1 entre as grandes causas de incapacidade."
        },
        {
          ordem: 3,
          tipo: "exemplo",
          texto: "Diretrizes recomendam educa\xE7\xE3o, retorno \xE0s atividades e exerc\xEDcio como primeira linha."
        },
        {
          ordem: 4,
          tipo: "contraste",
          texto: "Na maioria dos casos n\xE3o se acha uma les\xE3o espec\xEDfica que explique a dor."
        },
        {
          ordem: 5,
          tipo: "detalhe",
          texto: "\xC9 a dor na parte baixa das costas; imagem, repouso, opioides e cirurgia costumam ser usados al\xE9m do que a evid\xEAncia apoia."
        },
        {
          ordem: 6,
          tipo: "quase_entrega",
          texto: "Em ingl\xEAs, \xE9 chamada de low back pain."
        }
      ],
      explicacao: {
        resumo: "Dor na parte baixa das costas. \xC9 uma das maiores causas de incapacidade, e a pr\xE1tica costuma se afastar do que a evid\xEAncia recomenda.",
        texto: [
          "Quase todo mundo ter\xE1 dor nas costas em algum momento, e na maioria das vezes n\xE3o h\xE1 uma les\xE3o grave por tr\xE1s. As diretrizes concordam no caminho: olhar o corpo, a mente e o contexto da pessoa e come\xE7ar sem rem\xE9dio, com explica\xE7\xE3o que ajude a pessoa a cuidar de si, volta \xE0s atividades normais e exerc\xEDcio. Para quem segue com dor, programas psicol\xF3gicos. Rem\xE9dios, exames de imagem e cirurgia devem ser usados com parcim\xF4nia [ref:pmid-29573872].",
          "No mundo real acontece o contr\xE1rio: o tratamento de primeira linha \xE9 pouco usado, e exames de imagem, repouso, opioides, infiltra\xE7\xF5es e cirurgias s\xE3o usados demais. Os autores defendem alinhar a pr\xE1tica \xE0 evid\xEAncia, dar menos peso \xE0s altera\xE7\xF5es que aparecem na imagem e estimular a pessoa a se manter ativa e trabalhando [ref:pmid-29573872]."
        ],
        na_pratica: "Sem sinal de alerta, priorize explica\xE7\xE3o, atividade e exerc\xEDcio, e evite imagem, repouso e opioide como primeira resposta."
      },
      referencias: [
        "pmid-29573872"
      ],
      motivo_inclusao: "Exemplo cl\xE1ssico de dist\xE2ncia entre evid\xEAncia e pr\xE1tica na aten\xE7\xE3o prim\xE1ria.",
      revisao: {
        criado_em: "2026-12-17",
        revisado_em: "2026-12-17",
        ciclos: [
          13
        ],
        notas: [
          "ciclo13: desafio novo, escrito com a regra do tamanho; refer\xEAncia conferida no PubMed"
        ],
        selo: "9f60e8a11bf9"
      },
      ambiguidade: {
        concorrentes: [
          "depress\xE3o",
          "ansiedade",
          "artrose",
          "dor",
          "cefaleia",
          "obesidade",
          "enxaqueca",
          "fadiga",
          "ins\xF4nia",
          "tendinite",
          "burnout"
        ],
        mesmo_tamanho: 5
      },
      ordem_sugerida: 14
    },
    {
      id: "medicina-024",
      jogo: "medicina",
      versao: 2,
      status: "revisado",
      termo: {
        exibicao: "Fragilidade",
        normalizado: "FRAGILIDADE",
        tamanho: 11,
        separadores: [],
        classe: "substantivo"
      },
      nivel: 2,
      subtema: "condi\xE7\xF5es comuns",
      tags: [
        "geriatria",
        "progn\xF3stico cl\xEDnico"
      ],
      dicas: [
        {
          ordem: 1,
          tipo: "categoria",
          texto: "\xC9 uma condi\xE7\xE3o frequente em geriatria, com impacto em autonomia e progn\xF3stico."
        },
        {
          ordem: 2,
          tipo: "funcao",
          texto: "Entra na avalia\xE7\xE3o geri\xE1trica ampla e na conversa sobre metas de cuidado com a fam\xEDlia."
        },
        {
          ordem: 3,
          tipo: "exemplo",
          texto: "Uma idosa tem perda de peso, marcha lenta, cansa\xE7o e pouca for\xE7a de preens\xE3o."
        },
        {
          ordem: 4,
          tipo: "contraste",
          texto: "N\xE3o \xE9 sin\xF4nimo de idade avan\xE7ada nem de incapacidade, e h\xE1 octogen\xE1rios que n\xE3o t\xEAm essa condi\xE7\xE3o."
        },
        {
          ordem: 5,
          tipo: "detalhe",
          texto: "\xC9 a menor reserva diante de estressores por decl\xEDnio acumulado de v\xE1rios sistemas. Rockwood e Fried prop\xF5em escalas."
        },
        {
          ordem: 6,
          tipo: "quase_entrega",
          texto: "Na fala da fam\xEDlia, o idoso foi ficando fraquinho e passou a cair \xE0 toa."
        }
      ],
      explicacao: {
        resumo: "Estado de vulnerabilidade do idoso, em que o corpo perdeu reservas e um problema pequeno pode causar uma piora grande.",
        texto: [
          "Dois idosos de 80 anos pegam a mesma gripe. Um fica uns dias de cama e se recupera. O outro cai, fica confuso, para de andar e precisa ser internado. A diferen\xE7a \xE9 a fragilidade. Ao longo da vida, v\xE1rios sistemas do corpo v\xE3o perdendo reserva, at\xE9 que um estresse pequeno, como uma infec\xE7\xE3o ou um rem\xE9dio novo, provoca uma mudan\xE7a desproporcional na sa\xFAde [ref:pmid-23395245].",
          "Estudos com modelos validados mostram que a fragilidade se associa a desfechos ruins. Os autores pedem formas mais simples de detect\xE1-la e medir sua gravidade na rotina, sobretudo na aten\xE7\xE3o prim\xE1ria. Isso ajudaria a escolher quem deve passar por cirurgias e tratamentos agressivos e a orientar o cuidado pelos objetivos de cada pessoa [ref:pmid-23395245]."
        ],
        na_pratica: "A idade no documento diz pouco. Antes de indicar cirurgia ou tratamento agressivo num idoso, avalie a reserva funcional e ajuste a proposta aos objetivos do paciente."
      },
      referencias: [
        "pmid-23395245"
      ],
      motivo_inclusao: "Conceito central em geriatria; ensina a separar idade de vulnerabilidade e a usar a avalia\xE7\xE3o para decidir interven\xE7\xF5es.",
      revisao: {
        criado_em: "2026-12-16",
        revisado_em: "2026-12-17",
        ciclos: [
          3,
          5,
          9,
          12,
          13
        ],
        notas: [
          "ciclo3: escada reescrita; candidatos d1..d4 = 5/3/2/1; dica 1 abre para condi\xE7\xF5es geri\xE1tricas (imobilidade, depend\xEAncia, osteoporose, desnutri\xE7\xE3o); escalas nomeadas s\xF3 na dica 5",
          "ciclo5: d2 sem avalia\xE7\xE3o pr\xE9-cir\xFArgica; d5 sem trecho do termo; d6 sem cognato ingl\xEAs; d1 admite: fragilidade, osteoporose, desnutri\xE7\xE3o, depend\xEAncia, imobilidade",
          "ciclo9: s\xF3 reda\xE7\xE3o (ant\xEDteses, vocabul\xE1rio de IA, fechos de efeito); n\xFAmeros, refer\xEAncias e termo sem mudan\xE7a",
          "ciclo12: dicas reescritas como frases completas, com verbo e artigo; conte\xFAdo, termo e refer\xEAncias sem mudan\xE7a",
          "ciclo13: lista de chutes das dicas 1 e 2 e conta do mesmo tamanho; selo do pacote"
        ],
        selo: "d37c255bfca4"
      },
      ordem_sugerida: 15,
      ambiguidade: {
        concorrentes: [
          "sarcopenia",
          "dem\xEAncia",
          "depend\xEAncia",
          "incapacidade",
          "quedas",
          "osteoporose",
          "delirium",
          "polifarm\xE1cia",
          "incontin\xEAncia",
          "imobilidade",
          "depress\xE3o"
        ],
        mesmo_tamanho: 3
      }
    },
    {
      id: "medicina-008",
      jogo: "medicina",
      versao: 2,
      status: "revisado",
      termo: {
        exibicao: "Iatrogenia",
        normalizado: "IATROGENIA",
        tamanho: 10,
        separadores: [],
        classe: "substantivo"
      },
      nivel: 3,
      subtema: "seguran\xE7a do paciente",
      tags: [
        "eventos adversos",
        "dano evit\xE1vel"
      ],
      dicas: [
        {
          ordem: 1,
          tipo: "categoria",
          texto: "\xC9 uma palavra do dia a dia de qualquer servi\xE7o de sa\xFAde, do posto ao hospital."
        },
        {
          ordem: 2,
          tipo: "funcao",
          texto: "Entra em discuss\xF5es de caso, em auditorias e em aulas de \xE9tica da gradua\xE7\xE3o."
        },
        {
          ordem: 3,
          tipo: "exemplo",
          texto: "Uma idosa internada por pneumonia cai da cama depois de receber benzodiazep\xEDnico para dormir."
        },
        {
          ordem: 4,
          tipo: "contraste",
          texto: "N\xE3o exige erro nem neglig\xEAncia, porque o efeito adverso de uma conduta correta tamb\xE9m entra."
        },
        {
          ordem: 5,
          tipo: "detalhe",
          texto: "\xC9 o dano ao paciente causado pela pr\xF3pria aten\xE7\xE3o \xE0 sa\xFAde, e n\xE3o pela doen\xE7a de base."
        },
        {
          ordem: 6,
          tipo: "quase_entrega",
          texto: "O nome vem do grego e quer dizer gerado pelo m\xE9dico."
        }
      ],
      explicacao: {
        resumo: "Dano causado ao paciente pelo pr\xF3prio cuidado em sa\xFAde, seja diagn\xF3stico, tratamento ou procedimento, com ou sem erro.",
        texto: [
          "Um rem\xE9dio certo pode dar efeito colateral; um exame pode gerar uma bi\xF3psia desnecess\xE1ria; uma interna\xE7\xE3o pode trazer uma infec\xE7\xE3o. Tudo isso \xE9 dano causado pelo cuidado. Parte dele \xE9 inevit\xE1vel, mas parte d\xE1 para evitar. Uma revis\xE3o de 70 estudos com 337.025 pacientes estimou que cerca de 1 em cada 20 pacientes (6%) sofre dano evit\xE1vel no cuidado m\xE9dico, e que 12% desses danos s\xE3o graves ou levam \xE0 morte [ref:pmid-31315828].",
          "Os rem\xE9dios responderam pela maior fatia (25%), seguidos de outros tratamentos (24%). O dano evit\xE1vel foi mais comum em terapia intensiva e cirurgia do que em hospitais gerais [ref:pmid-31315828]."
        ],
        na_pratica: "Ao investigar a piora de um paciente internado, inclua o pr\xF3prio tratamento na lista de causas. Antes de acrescentar exame ou rem\xE9dio, pergunte o que pode dar errado com ele."
      },
      referencias: [
        "pmid-31315828"
      ],
      motivo_inclusao: "Conceito central de seguran\xE7a do paciente; ensina que parte do dano vem do pr\xF3prio cuidado e que medicamentos lideram os danos evit\xE1veis.",
      revisao: {
        criado_em: "2026-12-16",
        revisado_em: "2026-12-17",
        ciclos: [
          3,
          5,
          9,
          12,
          13
        ],
        notas: [
          "ciclo3: escada reescrita; candidatos d1..d4 = 5/3/1/1; dica 2 passou a contexto (comiss\xF5es de seguran\xE7a); defini\xE7\xE3o foi para a dica 5",
          "ciclo5: d1 alargada; d2 sem seguran\xE7a do paciente e morbimortalidade; d1 admite: iatrogenia, prontu\xE1rio, prescri\xE7\xE3o, tratamento, interna\xE7\xE3o",
          "ciclo9: s\xF3 reda\xE7\xE3o (ant\xEDteses, vocabul\xE1rio de IA, fechos de efeito); n\xFAmeros, refer\xEAncias e termo sem mudan\xE7a",
          "ciclo12: dicas reescritas como frases completas, com verbo e artigo; conte\xFAdo, termo e refer\xEAncias sem mudan\xE7a",
          "ciclo13: lista de chutes das dicas 1 e 2 e conta do mesmo tamanho; selo do pacote"
        ],
        selo: "39a3df93879a"
      },
      ordem_sugerida: 16,
      ambiguidade: {
        concorrentes: [
          "neglig\xEAncia",
          "erro",
          "imper\xEDcia",
          "\xE9tica",
          "sigilo",
          "prontu\xE1rio",
          "acolhimento",
          "seguran\xE7a",
          "notifica\xE7\xE3o",
          "humaniza\xE7\xE3o",
          "imprud\xEAncia",
          "distan\xE1sia"
        ],
        mesmo_tamanho: 2
      }
    },
    {
      id: "medicina-018",
      jogo: "medicina",
      versao: 2,
      status: "revisado",
      termo: {
        exibicao: "Insulina",
        normalizado: "INSULINA",
        tamanho: 8,
        separadores: [],
        classe: "substantivo"
      },
      nivel: 2,
      subtema: "farmacologia cl\xEDnica",
      tags: [
        "diabetes",
        "medicamentos de alta vigil\xE2ncia"
      ],
      dicas: [
        {
          ordem: 1,
          tipo: "categoria",
          texto: "\xC9 uma subst\xE2ncia produzida pelo pr\xF3prio corpo que tamb\xE9m \xE9 usada como medicamento."
        },
        {
          ordem: 2,
          tipo: "funcao",
          texto: "Um erro de dose no hospital pode causar dano grave, por isso a prescri\xE7\xE3o pede aten\xE7\xE3o redobrada."
        },
        {
          ordem: 3,
          tipo: "exemplo",
          texto: "O pr\xF3prio paciente aplica em casa, por via subcut\xE2nea, com caneta ou seringa."
        },
        {
          ordem: 4,
          tipo: "contraste",
          texto: "N\xE3o \xE9 hipoglicemiante oral e, ao contr\xE1rio do glucagon, baixa a glicose."
        },
        {
          ordem: 5,
          tipo: "detalhe",
          texto: "\xC9 o horm\xF4nio das c\xE9lulas beta do p\xE2ncreas que faz m\xFAsculo e gordura captarem glicose e o f\xEDgado parar de produzi-la."
        },
        {
          ordem: 6,
          tipo: "quase_entrega",
          texto: "O nome remete \xE0s ilhotas do p\xE2ncreas. Banting e Best isolaram essa subst\xE2ncia."
        }
      ],
      explicacao: {
        resumo: "Horm\xF4nio do p\xE2ncreas que coloca a glicose do sangue para dentro das c\xE9lulas. Como rem\xE9dio, trata o diabetes tipo 1 e muitos casos de tipo 2.",
        texto: [
          "A insulina funciona como uma chave que abre as c\xE9lulas para a glicose entrar. No diabetes tipo 1, o p\xE2ncreas deixa de produzi-la, e a reposi\xE7\xE3o \xE9 obrigat\xF3ria. No tipo 2, ela \xE9 usada quando outros rem\xE9dios n\xE3o bastam. O ensaio cl\xEDnico UKPDS 33 sorteou 3.867 pessoas com diabetes tipo 2 rec\xE9m-diagnosticado para controle intensivo da glicose, com sulfonilureia ou insulina, ou para tratamento convencional. Em 10 anos, a hemoglobina glicada m\xE9dia ficou em 7,0% no grupo intensivo e 7,9% no convencional [ref:pmid-9742976].",
          "O controle intensivo reduziu em 25% as complica\xE7\xF5es dos pequenos vasos, como as de olhos e rins, sem diferen\xE7a clara em mortes. O pre\xE7o: mais hipoglicemias graves (1,8% ao ano com insulina) e mais ganho de peso (4,0 kg com insulina) [ref:pmid-9742976]."
        ],
        na_pratica: "No diabetes tipo 2, intensificar com insulina protege olhos e rins e cobra em hipoglicemia e peso. A meta precisa pesar os dois lados com o paciente."
      },
      referencias: [
        "pmid-9742976"
      ],
      motivo_inclusao: "Medicamento de alta vigil\xE2ncia presente em todo hospital; ensina benef\xEDcio microvascular e custos do controle intensivo.",
      revisao: {
        criado_em: "2026-12-16",
        revisado_em: "2026-12-17",
        ciclos: [
          3,
          5,
          9,
          12,
          13
        ],
        notas: [
          "ciclo3: escada reescrita; candidatos d1..d4 = 6/3/2/1; dica 1 abre para subst\xE2ncias do corpo usadas como rem\xE9dio (cortisol, glucagon, heparina, dopamina, tiroxina); ano de 1921 saiu da dica 6",
          "ciclo5: d2 sem lista de alta vigil\xE2ncia nominal; d5 corrigida (IMPRECISA, capta\xE7\xE3o dependente s\xF3 em m\xFAsculo e tecido adiposo); d1 admite: insulina, cortisol, heparina, dopamina, digoxina",
          "ciclo9: s\xF3 reda\xE7\xE3o (ant\xEDteses, vocabul\xE1rio de IA, fechos de efeito); n\xFAmeros, refer\xEAncias e termo sem mudan\xE7a",
          "ciclo12: dicas reescritas como frases completas, com verbo e artigo; conte\xFAdo, termo e refer\xEAncias sem mudan\xE7a",
          "ciclo13: lista de chutes das dicas 1 e 2 e conta do mesmo tamanho; selo do pacote"
        ],
        selo: "d5338c203d04"
      },
      ordem_sugerida: 17,
      ambiguidade: {
        concorrentes: [
          "heparina",
          "adrenalina",
          "cortisol",
          "glucagon",
          "tiroxina",
          "melatonina",
          "ocitocina",
          "noradrenalina",
          "dopamina",
          "eritropoetina",
          "vasopressina"
        ],
        mesmo_tamanho: 5
      }
    },
    {
      id: "medicina-019",
      jogo: "medicina",
      versao: 3,
      status: "revisado",
      termo: {
        exibicao: "Vacina\xE7\xE3o",
        normalizado: "VACINACAO",
        tamanho: 9,
        separadores: [],
        classe: "substantivo"
      },
      nivel: 1,
      subtema: "preven\xE7\xE3o",
      tags: [
        "imuniza\xE7\xE3o",
        "sa\xFAde p\xFAblica"
      ],
      dicas: [
        {
          ordem: 1,
          tipo: "categoria",
          texto: "\xC9 um termo usado em sa\xFAde coletiva, em boletins e metas de secretarias de sa\xFAde."
        },
        {
          ordem: 2,
          tipo: "funcao",
          texto: "Aparece em relat\xF3rios de indicadores municipais, com compara\xE7\xF5es entre bairros e faixas et\xE1rias."
        },
        {
          ordem: 3,
          tipo: "exemplo",
          texto: "Tem calend\xE1rio pr\xF3prio para crian\xE7as, gestantes, adultos e idosos."
        },
        {
          ordem: 4,
          tipo: "contraste",
          texto: "Difere da imuniza\xE7\xE3o passiva com soro ou imunoglobulina, que n\xE3o treina o sistema imune."
        },
        {
          ordem: 5,
          tipo: "detalhe",
          texto: "\xC9 a aplica\xE7\xE3o de imunizante (agente atenuado, inativado, fra\xE7\xE3o dele ou RNA que a codifica) para induzir imunidade ativa."
        },
        {
          ordem: 6,
          tipo: "quase_entrega",
          texto: "Jenner usou a var\xEDola bovina para proteger contra a humana, e o nome do procedimento veio da\xED."
        }
      ],
      explicacao: {
        resumo: "Aplicar uma vacina para que o corpo aprenda a se defender de uma infec\xE7\xE3o. \xC9 uma das medidas de preven\xE7\xE3o que mais salvam vidas.",
        texto: [
          "A vacina apresenta ao sistema imune uma vers\xE3o inofensiva do micr\xF3bio, ou de parte dele, e o corpo aprende a reconhec\xEA-lo. Quando o micr\xF3bio de verdade aparece, a defesa j\xE1 est\xE1 pronta. Um estudo estimou o impacto de 50 anos do Programa Ampliado de Imuniza\xE7\xF5es da OMS, com vacinas contra 14 doen\xE7as. Desde 1974, a vacina\xE7\xE3o teria evitado 154 milh\xF5es de mortes, 101 milh\xF5es delas de beb\xEAs com menos de 1 ano [ref:pmid-38705159].",
          "Pelas estimativas, a vacina\xE7\xE3o respondeu por 40% da queda da mortalidade infantil no mundo nesse per\xEDodo, e uma crian\xE7a com menos de 10 anos em 2024 teria 40% mais chance de chegar ao pr\xF3ximo anivers\xE1rio do que num mundo sem vacinas. S\xE3o n\xFAmeros de modelos matem\xE1ticos, comparados com um cen\xE1rio imagin\xE1rio sem vacina\xE7\xE3o [ref:pmid-38705159]."
        ],
        na_pratica: "Toda consulta \xE9 chance de conferir a caderneta, de crian\xE7a, adulto ou idoso. Diante de hesita\xE7\xE3o, ou\xE7a a d\xFAvida antes de responder com dados."
      },
      referencias: [
        "pmid-38705159"
      ],
      motivo_inclusao: "Medida preventiva de maior alcance populacional; ensina a dimens\xE3o do impacto e a ler estimativas de modelagem como tal.",
      revisao: {
        criado_em: "2026-12-16",
        revisado_em: "2026-12-17",
        ciclos: [
          3,
          5,
          9,
          12,
          13
        ],
        notas: [
          "ciclo3: escada reescrita; candidatos d1..d4 = 6/3/1/1; dica 1 abre para medidas de preven\xE7\xE3o (fluora\xE7\xE3o, camisinha, repelente); dica 5 vale para vacinas vivas atenuadas, inativadas e de subunidade",
          "ciclo5: d1 subiu para sa\xFAde coletiva; d2 sem campanha na televis\xE3o; d5 corrigida (IMPRECISA, inclui RNA); d6 sem a palavra latina; na_pratica sem slogan; d1 admite: vacina\xE7\xE3o, preven\xE7\xE3o, cobertura, morbidade, fluora\xE7\xE3o",
          "ciclo9: s\xF3 reda\xE7\xE3o (ant\xEDteses, vocabul\xE1rio de IA, fechos de efeito); n\xFAmeros, refer\xEAncias e termo sem mudan\xE7a",
          "ciclo11: dica de categoria reescrita para n\xE3o ler como o nome do termo (pedido do Gabriel, 16/12/2026)",
          "ciclo12: dicas reescritas como frases completas, com verbo e artigo; conte\xFAdo, termo e refer\xEAncias sem mudan\xE7a",
          "ciclo13: lista de chutes das dicas 1 e 2 e conta do mesmo tamanho; selo do pacote"
        ],
        selo: "5129e0b89038"
      },
      ordem_sugerida: 18,
      ambiguidade: {
        concorrentes: [
          "cobertura",
          "mortalidade",
          "natalidade",
          "interna\xE7\xE3o",
          "testagem",
          "imuniza\xE7\xE3o",
          "notifica\xE7\xE3o",
          "incid\xEAncia",
          "preval\xEAncia",
          "rastreamento",
          "triagem",
          "morbidade"
        ],
        mesmo_tamanho: 2
      }
    },
    {
      id: "medicina-034",
      jogo: "medicina",
      versao: 1,
      status: "revisado",
      termo: {
        exibicao: "Diur\xE9tico",
        normalizado: "DIURETICO",
        tamanho: 9,
        separadores: [],
        classe: "substantivo"
      },
      nivel: 2,
      subtema: "hipertens\xE3o",
      tags: [
        "farmacologia cl\xEDnica",
        "ensaio cl\xEDnico"
      ],
      dicas: [
        {
          ordem: 1,
          tipo: "categoria",
          texto: "\xC9 uma classe de medicamentos usada em cl\xEDnica geral."
        },
        {
          ordem: 2,
          tipo: "funcao",
          texto: "Aparece em receitas de hipertens\xE3o e em listas de rem\xE9dios baratos da farm\xE1cia b\xE1sica."
        },
        {
          ordem: 3,
          tipo: "exemplo",
          texto: "Num grande ensaio cl\xEDnico com mais de 33 mil hipertensos, um representante dessa classe n\xE3o perdeu para dois rem\xE9dios mais novos."
        },
        {
          ordem: 4,
          tipo: "contraste",
          texto: "N\xE3o age sobre a frequ\xEAncia do cora\xE7\xE3o: age nos rins."
        },
        {
          ordem: 5,
          tipo: "detalhe",
          texto: "Aumenta a elimina\xE7\xE3o de sal e \xE1gua pela urina; os do tipo tiaz\xEDdico, como a clortalidona, s\xE3o primeira escolha em muitos guias."
        },
        {
          ordem: 6,
          tipo: "quase_entrega",
          texto: "\xC9 o tipo de rem\xE9dio que faz a pessoa ir mais ao banheiro."
        }
      ],
      explicacao: {
        resumo: "Rem\xE9dio que faz os rins eliminarem mais sal e \xE1gua. \xC9 usado para tratar press\xE3o alta e insufici\xEAncia card\xEDaca.",
        texto: [
          "O diur\xE9tico faz o rim jogar mais s\xF3dio na urina, e a \xE1gua vai junto. Com menos l\xEDquido nos vasos, a press\xE3o cai. \xC9 um dos rem\xE9dios mais antigos e baratos para press\xE3o alta, e o ensaio cl\xEDnico ALLHAT mostrou que continua dos melhores. Ele sorteou 33.357 hipertensos com 55 anos ou mais para clortalidona (um diur\xE9tico tiaz\xEDdico), anlodipino ou lisinopril, por cerca de 5 anos. Infartos e mortes coronarianas foram iguais nos tr\xEAs grupos, assim como as mortes por qualquer causa [ref:pmid-12479763].",
          "Nos desfechos secund\xE1rios, o diur\xE9tico se saiu melhor: o anlodipino teve mais insufici\xEAncia card\xEDaca em seis anos (10,2% contra 7,7%), e o lisinopril teve mais AVC e insufici\xEAncia card\xEDaca. Os autores conclu\xEDram que os tiaz\xEDdicos previnem melhor algumas formas de doen\xE7a cardiovascular, custam menos e devem ser preferidos para come\xE7ar o tratamento [ref:pmid-12479763]."
        ],
        na_pratica: "Para come\xE7ar o tratamento da press\xE3o alta, um tiaz\xEDdico em dose baixa \xE9 op\xE7\xE3o com bom respaldo e custo baixo. Acompanhe s\xF3dio e pot\xE1ssio."
      },
      referencias: [
        "pmid-12479763"
      ],
      motivo_inclusao: "Rem\xE9dio barato com um dos maiores ensaios da cardiologia; ensina que novo n\xE3o quer dizer melhor.",
      revisao: {
        criado_em: "2026-12-17",
        revisado_em: "2026-12-17",
        ciclos: [
          13
        ],
        notas: [
          "ciclo13: desafio novo, escrito com a regra do tamanho; refer\xEAncia conferida no PubMed"
        ],
        selo: "0a7ae001e0d3"
      },
      ambiguidade: {
        concorrentes: [
          "betabloqueador",
          "anti-hipertensivo",
          "estatina",
          "losartana",
          "enalapril",
          "captopril",
          "anlodipino",
          "gen\xE9rico",
          "atenolol",
          "vasodilatador"
        ],
        mesmo_tamanho: 3
      },
      ordem_sugerida: 19
    },
    {
      id: "medicina-025",
      jogo: "medicina",
      versao: 2,
      status: "revisado",
      termo: {
        exibicao: "Taquipneia",
        normalizado: "TAQUIPNEIA",
        tamanho: 10,
        separadores: [],
        classe: "substantivo"
      },
      nivel: 2,
      subtema: "sinais e sintomas",
      tags: [
        "sinais vitais",
        "sepse"
      ],
      dicas: [
        {
          ordem: 1,
          tipo: "categoria",
          texto: "\xC9 um achado de beira de leito anotado pela enfermagem a cada plant\xE3o."
        },
        {
          ordem: 2,
          tipo: "funcao",
          texto: "Entra em escores de gravidade usados na enfermaria e no pronto-socorro."
        },
        {
          ordem: 3,
          tipo: "exemplo",
          texto: "A contagem deve durar um minuto inteiro, com o paciente sem perceber que est\xE1 sendo observado."
        },
        {
          ordem: 4,
          tipo: "contraste",
          texto: "\xC9 um sinal medido pelo examinador. A falta de ar relatada pelo paciente e a respira\xE7\xE3o lenta demais s\xE3o outra coisa."
        },
        {
          ordem: 5,
          tipo: "detalhe",
          texto: "\xC9 a frequ\xEAncia respirat\xF3ria acima do normal para a idade. No qSOFA, 22 incurs\xF5es por minuto ou mais pontuam."
        },
        {
          ordem: 6,
          tipo: "quase_entrega",
          texto: "O nome vem do grego e quer dizer respira\xE7\xE3o r\xE1pida. Na fala da enfermagem, o paciente est\xE1 respirando acelerado."
        }
      ],
      explicacao: {
        resumo: "Respira\xE7\xE3o mais r\xE1pida que o normal para a idade. Em adultos com infec\xE7\xE3o, \xE9 um dos sinais mais simples de gravidade.",
        texto: [
          "Quando o corpo est\xE1 em apuros, por febre, infec\xE7\xE3o, acidose ou falta de oxig\xEAnio, a respira\xE7\xE3o acelera. Por isso contar quantas vezes a pessoa respira por minuto \xE9 um dos sinais vitais mais \xFAteis e mais esquecidos. Na defini\xE7\xE3o de sepse de 2016, uma for\xE7a-tarefa internacional criou um escore de beira de leito, o qSOFA, para achar r\xE1pido, fora da UTI, os adultos com suspeita de infec\xE7\xE3o com mais risco de evoluir mal [ref:pmid-26903338].",
          "O qSOFA tem tr\xEAs crit\xE9rios: respirar 22 vezes por minuto ou mais, altera\xE7\xE3o do n\xEDvel de consci\xEAncia e press\xE3o sist\xF3lica de 100 mmHg ou menos. Ter pelo menos dois indica maior chance de evolu\xE7\xE3o ruim t\xEDpica da sepse. A for\xE7a-tarefa tamb\xE9m considerou os crit\xE9rios antigos de inflama\xE7\xE3o sist\xEAmica pouco sens\xEDveis e pouco espec\xEDficos [ref:pmid-26903338]."
        ],
        na_pratica: "Conte a respira\xE7\xE3o de verdade, por 30 segundos ou um minuto, sem estimar no olho. Um n\xFAmero alto em paciente com infec\xE7\xE3o muda a urg\xEAncia da reavalia\xE7\xE3o."
      },
      referencias: [
        "pmid-26903338"
      ],
      motivo_inclusao: "Sinal vital simples e muitas vezes negligenciado; ensina seu peso na identifica\xE7\xE3o de pacientes infectados com risco de piora.",
      revisao: {
        criado_em: "2026-12-16",
        revisado_em: "2026-12-17",
        ciclos: [
          3,
          5,
          9,
          12,
          13
        ],
        notas: [
          "ciclo3: escada reescrita; candidatos d1..d4 = 5/4/2/1; dica 3 mant\xE9m bradipneia viva at\xE9 a dica 4; qSOFA s\xF3 na dica 5",
          "ciclo5: d6 sem cognato; corte de 20 por minuto n\xE3o usado por n\xE3o estar na refer\xEAncia; d1 admite: taquipneia, bradipneia, hipotens\xE3o, hipotermia, hiperpneia",
          "ciclo9: s\xF3 reda\xE7\xE3o (ant\xEDteses, vocabul\xE1rio de IA, fechos de efeito); n\xFAmeros, refer\xEAncias e termo sem mudan\xE7a",
          "ciclo12: dicas reescritas como frases completas, com verbo e artigo; conte\xFAdo, termo e refer\xEAncias sem mudan\xE7a",
          "ciclo13: lista de chutes das dicas 1 e 2 e conta do mesmo tamanho; selo do pacote"
        ],
        selo: "b5b38b5af1bd"
      },
      ordem_sugerida: 20,
      ambiguidade: {
        concorrentes: [
          "taquicardia",
          "febre",
          "hipotens\xE3o",
          "dessatura\xE7\xE3o",
          "dispneia",
          "hipoxemia",
          "confus\xE3o",
          "cianose",
          "bradicardia",
          "sonol\xEAncia",
          "agita\xE7\xE3o"
        ],
        mesmo_tamanho: 2
      }
    },
    {
      id: "medicina-016",
      jogo: "medicina",
      versao: 1,
      status: "revisado",
      termo: {
        exibicao: "Asma",
        normalizado: "ASMA",
        tamanho: 4,
        separadores: [],
        classe: "substantivo"
      },
      nivel: 1,
      subtema: "condi\xE7\xF5es comuns",
      tags: [
        "respirat\xF3rio",
        "corticoide inalat\xF3rio"
      ],
      dicas: [
        {
          ordem: 1,
          tipo: "categoria",
          texto: "\xC9 uma doen\xE7a cr\xF4nica frequente, com per\xEDodos de piora e de calmaria."
        },
        {
          ordem: 2,
          tipo: "funcao",
          texto: "\xC9 acompanhada na aten\xE7\xE3o prim\xE1ria e por especialista, com retornos de controle a cada poucos meses."
        },
        {
          ordem: 3,
          tipo: "exemplo",
          texto: "A crian\xE7a tosse \xE0 noite e chia no peito quando pega friagem, poeira ou corre na escola."
        },
        {
          ordem: 4,
          tipo: "contraste",
          texto: "Diferente da DPOC, a obstru\xE7\xE3o costuma reverter bem com broncodilatador."
        },
        {
          ordem: 5,
          tipo: "detalhe",
          texto: "\xC9 uma inflama\xE7\xE3o cr\xF4nica das vias a\xE9reas com obstru\xE7\xE3o vari\xE1vel, e o corticoide inalat\xF3rio \xE9 a base do controle."
        },
        {
          ordem: 6,
          tipo: "quase_entrega",
          texto: "O nome vem do grego e quer dizer respira\xE7\xE3o ofegante. Muita fam\xEDlia ainda chama de bronquite."
        }
      ],
      explicacao: {
        resumo: "Doen\xE7a cr\xF4nica com inflama\xE7\xE3o nas vias a\xE9reas, em que os br\xF4nquios se estreitam em crises que melhoram com tratamento.",
        texto: [
          "Na asma, os br\xF4nquios ficam inflamados e sens\xEDveis. Diante de um gatilho, como poeira, frio ou infec\xE7\xE3o, eles se fecham, e v\xEAm chiado, tosse e falta de ar. O broncodilatador abre os br\xF4nquios na crise; o corticoide inalado trata a inflama\xE7\xE3o de fundo, que \xE9 o que previne as crises. Em 2015, cerca de 400 mil pessoas morreram de asma no mundo, 27% menos que em 1990 [ref:pmid-28822787].",
          "Parte dessas mortes \xE9 evit\xE1vel com o tratamento de manuten\xE7\xE3o. Num estudo com 30.569 usu\xE1rios de rem\xE9dios para asma no Canad\xE1, cada frasco a mais de corticoide inalado usado no ano anterior se associou a 21% menos risco de morrer de asma. O risco subiu nos tr\xEAs meses depois de parar o corticoide. O estudo \xE9 observacional, mas vai na dire\xE7\xE3o do corticoide como base do controle [ref:pmid-10922423]."
        ],
        na_pratica: "Paciente que s\xF3 usa a bombinha de resgate est\xE1 desprotegido. Pergunte pelo corticoide inalado e pela t\xE9cnica de uso, e desconfie de quem parou por conta pr\xF3pria."
      },
      referencias: [
        "pmid-28822787",
        "pmid-10922423"
      ],
      motivo_inclusao: "Doen\xE7a cr\xF4nica muito prevalente; ensina que o tratamento de manuten\xE7\xE3o se associa a menos mortes e que suspender tem risco.",
      revisao: {
        criado_em: "2026-12-16",
        revisado_em: "2026-12-17",
        ciclos: [
          3,
          5,
          12,
          13
        ],
        notas: [
          "ciclo3: escada reescrita; candidatos d1..d4 = 5/3/1/1; dica 1 tirou respirat\xF3ria e inf\xE2ncia (cabem gota, acne, DPOC, aids); com 4 letras continua item de n\xEDvel 1",
          "ciclo5: d2 sem pediatria e adulto, que deixava um candidato; d6 sem cognato; d1 admite: asma, gota, acne, aids, lues",
          "ciclo12: dicas reescritas como frases completas, com verbo e artigo; conte\xFAdo, termo e refer\xEAncias sem mudan\xE7a",
          "ciclo13: lista de chutes das dicas 1 e 2 e conta do mesmo tamanho; selo do pacote"
        ],
        selo: "b07b5325a730"
      },
      ordem_sugerida: 21,
      ambiguidade: {
        concorrentes: [
          "diabetes",
          "hipertens\xE3o",
          "epilepsia",
          "artrite",
          "psor\xEDase",
          "enxaqueca",
          "colite",
          "l\xFApus",
          "rinite",
          "dermatite",
          "gota",
          "acne"
        ],
        mesmo_tamanho: 2
      }
    },
    {
      id: "medicina-028",
      jogo: "medicina",
      versao: 3,
      status: "revisado",
      termo: {
        exibicao: "Nefrotoxicidade",
        normalizado: "NEFROTOXICIDADE",
        tamanho: 15,
        separadores: [],
        classe: "substantivo"
      },
      nivel: 3,
      subtema: "farmacologia cl\xEDnica",
      tags: [
        "les\xE3o renal aguda",
        "intera\xE7\xF5es medicamentosas"
      ],
      dicas: [
        {
          ordem: 1,
          tipo: "categoria",
          texto: "\xC9 um termo usado em farmacologia cl\xEDnica, presente em bulas e em fichas de seguran\xE7a de medicamentos."
        },
        {
          ordem: 2,
          tipo: "funcao",
          texto: "\xC9 monitorada com exames seriados em internados que recebem certos antimicrobianos e quimioter\xE1picos."
        },
        {
          ordem: 3,
          tipo: "exemplo",
          texto: "Aminoglicos\xEDdeo, anti-inflamat\xF3rio e contraste iodado est\xE3o na lista de suspeitos."
        },
        {
          ordem: 4,
          tipo: "contraste",
          texto: "N\xE3o atinge nervos nem medula \xF3ssea, e n\xE3o \xE9 o simples ajuste de dose para uma fun\xE7\xE3o j\xE1 reduzida."
        },
        {
          ordem: 5,
          tipo: "detalhe",
          texto: "\xC9 a capacidade de um f\xE1rmaco de lesar os rins. Diur\xE9tico, IECA ou BRA e anti-inflamat\xF3rio juntos formam um trio de risco."
        },
        {
          ordem: 6,
          tipo: "quase_entrega",
          texto: "Na fala leiga, \xE9 o rem\xE9dio que ataca os rins."
        }
      ],
      explicacao: {
        resumo: "Les\xE3o dos rins causada por rem\xE9dios ou outras subst\xE2ncias, por efeito t\xF3xico direto ou porque reduzem o fluxo de sangue nos rins.",
        texto: [
          "Os rins dependem de um bom fluxo de sangue para filtrar. Alguns rem\xE9dios comuns mexem nesse fluxo: o diur\xE9tico reduz o volume de l\xEDquido, os rem\xE9dios de press\xE3o da fam\xEDlia do IECA e do BRA mudam a press\xE3o dentro do filtro e o anti-inflamat\xF3rio fecha a entrada de sangue. Sozinhos, costumam ser seguros; juntos, podem somar efeitos. Um estudo com 487.372 usu\xE1rios de rem\xE9dios para press\xE3o no Reino Unido olhou exatamente isso [ref:pmid-23299844].",
          "Juntar um anti-inflamat\xF3rio a um s\xF3 desses rem\xE9dios n\xE3o aumentou a les\xE3o renal aguda. J\xE1 a combina\xE7\xE3o tripla, diur\xE9tico mais IECA ou BRA mais anti-inflamat\xF3rio, aumentou o risco em 31%, e em 82% nos primeiros 30 dias. O estudo \xE9 observacional, e os autores pedem vigil\xE2ncia, n\xE3o proibi\xE7\xE3o [ref:pmid-23299844]."
        ],
        na_pratica: "Antes de orientar um anti-inflamat\xF3rio para quem usa diur\xE9tico e IECA ou BRA, pense no rim. O risco se concentra no come\xE7o do uso conjunto."
      },
      referencias: [
        "pmid-23299844"
      ],
      motivo_inclusao: "Efeito adverso comum e evit\xE1vel; ensina a combina\xE7\xE3o tripla de risco que qualquer profissional pode identificar numa lista de rem\xE9dios.",
      revisao: {
        criado_em: "2026-12-16",
        revisado_em: "2026-12-17",
        ciclos: [
          3,
          5,
          9,
          12,
          13
        ],
        notas: [
          "ciclo3: escada reescrita; candidatos d1..d4 = 6/4/1/1; dica 2 virou monitoriza\xE7\xE3o em internados, sem citar o rim; dica 4 exclui neuro e mielotoxicidade",
          "ciclo5: d6 sem a etimologia que soletrava o termo; d1 admite: nefrotoxicidade, neurotoxicidade, mielotoxicidade, contraindica\xE7\xE3o, hepatotoxicidade",
          "ciclo9: s\xF3 reda\xE7\xE3o (ant\xEDteses, vocabul\xE1rio de IA, fechos de efeito); n\xFAmeros, refer\xEAncias e termo sem mudan\xE7a",
          "ciclo11: dica de categoria reescrita para n\xE3o ler como o nome do termo (pedido do Gabriel, 16/12/2026)",
          "ciclo12: dicas reescritas como frases completas, com verbo e artigo; conte\xFAdo, termo e refer\xEAncias sem mudan\xE7a",
          "ciclo13: lista de chutes das dicas 1 e 2 e conta do mesmo tamanho; selo do pacote"
        ],
        selo: "b87bb61bd419"
      },
      ordem_sugerida: 22,
      ambiguidade: {
        concorrentes: [
          "hepatotoxicidade",
          "ototoxicidade",
          "cardiotoxicidade",
          "mielotoxicidade",
          "toxicidade",
          "neurotoxicidade",
          "neutropenia",
          "intera\xE7\xE3o",
          "hipersensibilidade",
          "resist\xEAncia",
          "mielossupress\xE3o"
        ],
        mesmo_tamanho: 3
      }
    },
    {
      id: "medicina-021",
      jogo: "medicina",
      versao: 2,
      status: "revisado",
      termo: {
        exibicao: "S\xEDncope",
        normalizado: "SINCOPE",
        tamanho: 7,
        separadores: [],
        classe: "substantivo"
      },
      nivel: 2,
      subtema: "sinais e sintomas",
      tags: [
        "emerg\xEAncia",
        "estratifica\xE7\xE3o de risco"
      ],
      dicas: [
        {
          ordem: 1,
          tipo: "categoria",
          texto: "\xC9 um motivo frequente de atendimento de emerg\xEAncia, com causas que v\xE3o do benigno ao fatal."
        },
        {
          ordem: 2,
          tipo: "funcao",
          texto: "Leva a uma investiga\xE7\xE3o que pode incluir exames de sangue, eletrocardiograma e imagem."
        },
        {
          ordem: 3,
          tipo: "exemplo",
          texto: "Um jovem perde os sentidos em p\xE9 na fila do banco, no calor, e acorda em segundos, sem confus\xE3o."
        },
        {
          ordem: 4,
          tipo: "contraste",
          texto: "N\xE3o \xE9 convuls\xE3o, que deixa confus\xE3o prolongada. E o prontu\xE1rio n\xE3o usa a palavra leiga que o paciente usa."
        },
        {
          ordem: 5,
          tipo: "detalhe",
          texto: "\xC9 o termo t\xE9cnico para a perda transit\xF3ria da consci\xEAncia por hipoperfus\xE3o cerebral global, com recupera\xE7\xE3o espont\xE2nea."
        },
        {
          ordem: 6,
          tipo: "quase_entrega",
          texto: "O nome vem do grego e quer dizer corte s\xFAbito. Na fala do paciente, deu um apag\xE3o e ca\xED."
        }
      ],
      explicacao: {
        resumo: "Desmaio: perda r\xE1pida e breve da consci\xEAncia porque falta sangue no c\xE9rebro, com recupera\xE7\xE3o completa e espont\xE2nea.",
        texto: [
          "No desmaio, o c\xE9rebro fica alguns segundos com pouco sangue, a pessoa cai e logo volta a si. Quase sempre a causa \xE9 benigna, como o desmaio comum ao ver sangue ou ao ficar muito tempo em p\xE9. \xC0s vezes, por\xE9m, \xE9 aviso de uma arritmia ou de outro problema s\xE9rio. Na emerg\xEAncia, a pergunta \xE9 quem pode ir para casa. Numa revis\xE3o de 17 estudos com 24.234 atendimentos por desmaio sem causa clara, 7,5% dos pacientes tiveram um evento grave em 30 dias, como morte, infarto ou AVC [ref:pmid-33382159].",
          "Dos nove escores avaliados para separar alto e baixo risco, s\xF3 o Canadian Syncope Risk Score mostrou boa acur\xE1cia em valida\xE7\xE3o. Ainda n\xE3o se sabe se us\xE1-lo muda decis\xF5es ou desfechos [ref:pmid-33382159]."
        ],
        na_pratica: "Use escore validado como apoio, com hist\xF3ria, exame e eletrocardiograma \xE0 frente. Acertar o risco ainda deixa em aberto se o escore muda o desfecho."
      },
      referencias: [
        "pmid-33382159"
      ],
      motivo_inclusao: "Queixa comum de pronto atendimento; ensina estratifica\xE7\xE3o de risco e a diferen\xE7a entre acur\xE1cia e impacto de um escore.",
      revisao: {
        criado_em: "2026-12-16",
        revisado_em: "2026-12-17",
        ciclos: [
          3,
          5,
          9,
          12,
          13
        ],
        notas: [
          "ciclo3: escada reescrita; candidatos d1..d4 = 6/4/2/1; a palavra desmaio saiu de todas as dicas; dica 4 separa do termo leigo e dica 5 traz a defini\xE7\xE3o t\xE9cnica (hipoperfus\xE3o cerebral global, recupera\xE7\xE3o espont\xE2nea)",
          "ciclo5: d2 sem hist\xF3ria detalhada e monitor de ritmo; d6 sem a palavra grega e o cognato; desmaio continua separado na d4; d1 admite: s\xEDncope, tontura, desmaio, infarto, derrame",
          "ciclo9: s\xF3 reda\xE7\xE3o (ant\xEDteses, vocabul\xE1rio de IA, fechos de efeito); n\xFAmeros, refer\xEAncias e termo sem mudan\xE7a",
          "ciclo12: dicas reescritas como frases completas, com verbo e artigo; conte\xFAdo, termo e refer\xEAncias sem mudan\xE7a",
          "ciclo13: lista de chutes das dicas 1 e 2 e conta do mesmo tamanho; selo do pacote"
        ],
        selo: "5e70b0884dce"
      },
      ordem_sugerida: 23,
      ambiguidade: {
        concorrentes: [
          "dispneia",
          "convuls\xE3o",
          "sangramento",
          "febre",
          "trauma",
          "palpita\xE7\xE3o",
          "cefaleia",
          "desmaio",
          "v\xF4mito",
          "tontura",
          "confus\xE3o"
        ],
        mesmo_tamanho: 2
      }
    },
    {
      id: "medicina-035",
      jogo: "medicina",
      versao: 1,
      status: "revisado",
      termo: {
        exibicao: "Pneumonia",
        normalizado: "PNEUMONIA",
        tamanho: 9,
        separadores: [],
        classe: "substantivo"
      },
      nivel: 1,
      subtema: "infec\xE7\xF5es respirat\xF3rias",
      tags: [
        "diretriz",
        "antibi\xF3tico"
      ],
      dicas: [
        {
          ordem: 1,
          tipo: "categoria",
          texto: "\xC9 um diagn\xF3stico comum em adultos atendidos no pronto-socorro."
        },
        {
          ordem: 2,
          tipo: "funcao",
          texto: "Muitas vezes \xE9 tratada em casa, mas pode levar \xE0 interna\xE7\xE3o conforme a gravidade."
        },
        {
          ordem: 3,
          tipo: "exemplo",
          texto: "A radiografia de t\xF3rax costuma ajudar a confirmar a suspeita quando h\xE1 febre, tosse e falta de ar."
        },
        {
          ordem: 4,
          tipo: "contraste",
          texto: "Diferente da bronquite aguda, atinge o tecido do pr\xF3prio pulm\xE3o."
        },
        {
          ordem: 5,
          tipo: "detalhe",
          texto: "\xC9 a infec\xE7\xE3o do par\xEAnquima pulmonar; a forma adquirida na comunidade tem diretriz da ATS e da IDSA de 2019."
        },
        {
          ordem: 6,
          tipo: "quase_entrega",
          texto: "\xC9 a infec\xE7\xE3o pulmonar tratada com antibi\xF3tico escolhido conforme a gravidade e o risco de germe resistente."
        }
      ],
      explicacao: {
        resumo: "Infec\xE7\xE3o do pulm\xE3o. A pneumonia adquirida fora do hospital \xE9 causa frequente de consultas e interna\xE7\xF5es de adultos.",
        texto: [
          "Na pneumonia, os alv\xE9olos, os saquinhos onde o ar troca oxig\xEAnio com o sangue, se enchem de pus e l\xEDquido. Da\xED v\xEAm febre, tosse e falta de ar. A adquirida na comunidade \xE9 a que a pessoa pega fora do hospital. Para tratar bem, \xE9 preciso decidir tr\xEAs coisas: que exames pedir, onde tratar (em casa, na enfermaria ou na UTI) e qual antibi\xF3tico come\xE7ar antes de saber o germe.",
          "A diretriz de 2019 da American Thoracic Society e da Infectious Diseases Society of America respondeu a 16 perguntas sobre essas decis\xF5es. Um painel de v\xE1rias \xE1reas fez revis\xF5es sistem\xE1ticas e usou o GRADE. Parte das recomenda\xE7\xF5es de 2007 se manteve, mas novos ensaios cl\xEDnicos e estudos mudaram o antibi\xF3tico inicial indicado e outras condutas [ref:pmid-31573350]."
        ],
        na_pratica: "Decida onde tratar com uma regra de gravidade validada e escolha o antibi\xF3tico inicial pelo risco de germe resistente, n\xE3o pelo h\xE1bito."
      },
      referencias: [
        "pmid-31573350"
      ],
      motivo_inclusao: "Diagn\xF3stico de todo plant\xE3o; mostra uma diretriz feita com GRADE e o que mudou de uma edi\xE7\xE3o para outra.",
      revisao: {
        criado_em: "2026-12-17",
        revisado_em: "2026-12-17",
        ciclos: [
          13
        ],
        notas: [
          "ciclo13: desafio novo, escrito com a regra do tamanho; refer\xEAncia conferida no PubMed"
        ],
        selo: "2f9ab1fe4fe9"
      },
      ambiguidade: {
        concorrentes: [
          "sepse",
          "infec\xE7\xE3o",
          "bronquite",
          "gripe",
          "asma",
          "covid",
          "dengue",
          "pielonefrite",
          "celulite",
          "apendicite",
          "influenza",
          "erisipela",
          "sinusite"
        ],
        mesmo_tamanho: 3
      },
      ordem_sugerida: 24
    },
    {
      id: "medicina-015",
      jogo: "medicina",
      versao: 2,
      status: "revisado",
      termo: {
        exibicao: "Anemia",
        normalizado: "ANEMIA",
        tamanho: 6,
        separadores: [],
        classe: "substantivo"
      },
      nivel: 1,
      subtema: "hematologia e trombose",
      tags: [
        "hemograma",
        "epidemiologia"
      ],
      dicas: [
        {
          ordem: 1,
          tipo: "categoria",
          texto: "\xC9 um diagn\xF3stico comum na aten\xE7\xE3o prim\xE1ria, em qualquer faixa et\xE1ria."
        },
        {
          ordem: 2,
          tipo: "funcao",
          texto: "Pode ser conduzida no posto de sa\xFAde, mas \xE0s vezes pede investiga\xE7\xE3o com especialista."
        },
        {
          ordem: 3,
          tipo: "exemplo",
          texto: "Uma mulher com fluxo menstrual intenso relata cansa\xE7o, palidez e falta de ar aos esfor\xE7os."
        },
        {
          ordem: 4,
          tipo: "contraste",
          texto: "\xC9 um achado que pede a causa, como perda de sangue ou falta de ferro, antes de virar diagn\xF3stico final."
        },
        {
          ordem: 5,
          tipo: "detalhe",
          texto: "A hemoglobina fica abaixo do valor de refer\xEAncia para idade, sexo e condi\xE7\xE3o fisiol\xF3gica."
        },
        {
          ordem: 6,
          tipo: "quase_entrega",
          texto: "O nome vem do grego e quer dizer falta de sangue."
        }
      ],
      explicacao: {
        resumo: "Hemoglobina abaixo do esperado para a idade, o sexo e a fase da vida, como a gesta\xE7\xE3o. \xC9 um achado, n\xE3o um diagn\xF3stico: sempre tem uma causa por tr\xE1s.",
        texto: [
          "A hemoglobina \xE9 a prote\xEDna que leva oxig\xEAnio dentro dos gl\xF3bulos vermelhos. Quando ela fica baixa, o corpo recebe menos oxig\xEAnio e aparecem cansa\xE7o, palidez e falta de ar aos esfor\xE7os. Pense na anemia como uma luz acesa no painel do carro: ela avisa que algo est\xE1 errado, mas n\xE3o diz o qu\xEA. No mundo, a estimativa para 2010 foi de quase um ter\xE7o da popula\xE7\xE3o com anemia (32,9%), com mais casos em mulheres e o maior peso em crian\xE7as menores de 5 anos [ref:pmid-24297872].",
          "A falta de ferro foi a causa mais comum no planeta, mas o mesmo estudo mostrou que a lista muda de regi\xE3o para regi\xE3o: dez condi\xE7\xF5es diferentes apareceram entre as tr\xEAs primeiras causas nos rankings regionais, incluindo mal\xE1ria, esquistossomose e doen\xE7a renal cr\xF4nica [ref:pmid-24297872]."
        ],
        na_pratica: "Hemoglobina baixa abre uma investiga\xE7\xE3o. Antes de prescrever ferro, descubra por que o paciente est\xE1 an\xEAmico: perda de sangue, dieta, doen\xE7a renal ou outra causa."
      },
      referencias: [
        "pmid-24297872"
      ],
      motivo_inclusao: "Achado laboratorial dos mais comuns; ensina que \xE9 sinal com v\xE1rias causas e que a carga global varia por regi\xE3o e idade.",
      revisao: {
        criado_em: "2026-12-16",
        revisado_em: "2026-12-17",
        ciclos: [
          3,
          5,
          9,
          12,
          13
        ],
        notas: [
          "ciclo3: escada reescrita; candidatos d1..d4 = 6/3/1/1; dica 1 deixou de citar hemograma; laborat\xF3rio s\xF3 na dica 2, sem dizer qual exame",
          "ciclo5: d1 sem crian\xE7as, gestantes e idosos; d2 sem achado de laborat\xF3rio; na_pratica sem ant\xEDtese; d1 admite: anemia, rinite, dengue, micose, herpes",
          "ciclo9: s\xF3 reda\xE7\xE3o (ant\xEDteses, vocabul\xE1rio de IA, fechos de efeito); n\xFAmeros, refer\xEAncias e termo sem mudan\xE7a",
          "ciclo12: dicas reescritas como frases completas, com verbo e artigo; conte\xFAdo, termo e refer\xEAncias sem mudan\xE7a",
          "ciclo13: lista de chutes das dicas 1 e 2 e conta do mesmo tamanho; selo do pacote"
        ],
        selo: "28f948477021"
      },
      ordem_sugerida: 25,
      ambiguidade: {
        concorrentes: [
          "hipertens\xE3o",
          "ansiedade",
          "depress\xE3o",
          "asma",
          "lombalgia",
          "rinite",
          "cefaleia",
          "obesidade",
          "diabetes",
          "dermatite",
          "hipotireoidismo",
          "eczema"
        ],
        mesmo_tamanho: 2
      }
    },
    {
      id: "medicina-004",
      jogo: "medicina",
      versao: 2,
      status: "revisado",
      termo: {
        exibicao: "Anafilaxia",
        normalizado: "ANAFILAXIA",
        tamanho: 10,
        separadores: [],
        classe: "substantivo"
      },
      nivel: 2,
      subtema: "emerg\xEAncia",
      tags: [
        "alergia",
        "adrenalina"
      ],
      dicas: [
        {
          ordem: 1,
          tipo: "categoria",
          texto: "\xC9 uma situa\xE7\xE3o de emerg\xEAncia que qualquer servi\xE7o de sa\xFAde precisa saber atender."
        },
        {
          ordem: 2,
          tipo: "funcao",
          texto: "Pode acontecer longe de hospital, e o primeiro atendimento costuma ser de quem est\xE1 por perto."
        },
        {
          ordem: 3,
          tipo: "exemplo",
          texto: "Minutos depois de uma picada de abelha, a pessoa tem urtic\xE1ria, chiado e tontura."
        },
        {
          ordem: 4,
          tipo: "contraste",
          texto: "Compromete a respira\xE7\xE3o ou a circula\xE7\xE3o, em geral com a pele junto. Urtic\xE1ria isolada e rea\xE7\xE3o vasovagal n\xE3o fazem isso."
        },
        {
          ordem: 5,
          tipo: "detalhe",
          texto: "\xC9 uma rea\xE7\xE3o al\xE9rgica sist\xEAmica, aguda e grave. A primeira linha de tratamento \xE9 adrenalina intramuscular na coxa."
        },
        {
          ordem: 6,
          tipo: "quase_entrega",
          texto: "O nome vem do grego e quer dizer o contr\xE1rio de prote\xE7\xE3o. Na fala leiga, \xE9 o choque al\xE9rgico."
        }
      ],
      explicacao: {
        resumo: "A forma mais grave de rea\xE7\xE3o al\xE9rgica: come\xE7a de repente e atinge o corpo inteiro, podendo fechar a respira\xE7\xE3o e derrubar a press\xE3o em minutos.",
        texto: [
          "Numa alergia comum, a rea\xE7\xE3o fica num lugar s\xF3, como uma coceira na pele. Na anafilaxia, o corpo inteiro reage ao mesmo tempo ao alimento, ao rem\xE9dio ou \xE0 picada de inseto: a garganta pode fechar, o chiado aparece e a press\xE3o cai. A diretriz da Organiza\xE7\xE3o Mundial de Alergia de 2020 lembra que os casos aumentaram nos \xFAltimos anos e que todo profissional de sa\xFAde precisa estar pronto para reconhecer e tratar o quadro [ref:pmid-33204386].",
          "O tratamento de primeira linha \xE9 a adrenalina no m\xFAsculo, mas ela ainda \xE9 usada menos do que deveria. Depois da crise, a pessoa deve ir a um especialista para descobrir a causa, aprender a evit\xE1-la e saber agir sozinha numa pr\xF3xima vez. O pre\xE7o e a falta do autoinjetor de adrenalina ainda atrapalham em muitos pa\xEDses [ref:pmid-33204386]."
        ],
        na_pratica: "Rea\xE7\xE3o al\xE9rgica com chiado, incha\xE7o na garganta ou press\xE3o baixa pede adrenalina no m\xFAsculo primeiro. Todo servi\xE7o que aplica inje\xE7\xF5es precisa ter adrenalina \xE0 m\xE3o."
      },
      referencias: [
        "pmid-33204386"
      ],
      motivo_inclusao: "Emerg\xEAncia que qualquer profissional de sa\xFAde pode presenciar; ensina que a adrenalina IM \xE9 a primeira linha e ainda \xE9 subutilizada.",
      revisao: {
        criado_em: "2026-12-16",
        revisado_em: "2026-12-17",
        ciclos: [
          3,
          5,
          9,
          12,
          13
        ],
        notas: [
          "ciclo3: escada reescrita; candidatos d1..d4 = 6/4/2/1; dica 1 virou emerg\xEAncia gen\xE9rica (afogamento, queimadura, hipotermia, hemorragia); sala de imuniza\xE7\xE3o saiu",
          "ciclo5: d2 sem restaurante e escola; d4 corrigida (IMPRECISA, broncoespasmo isolado fecha o quadro pela WAO); d6 sem cognato; d1 admite: anafilaxia, hemorragia, hipotermia, afogamento, queimadura",
          "ciclo9: s\xF3 reda\xE7\xE3o (ant\xEDteses, vocabul\xE1rio de IA, fechos de efeito); n\xFAmeros, refer\xEAncias e termo sem mudan\xE7a",
          "ciclo12: dicas reescritas como frases completas, com verbo e artigo; conte\xFAdo, termo e refer\xEAncias sem mudan\xE7a",
          "ciclo13: lista de chutes das dicas 1 e 2 e conta do mesmo tamanho; selo do pacote"
        ],
        selo: "98379960ad39"
      },
      ordem_sugerida: 26,
      ambiguidade: {
        concorrentes: [
          "parada",
          "afogamento",
          "engasgo",
          "convuls\xE3o",
          "desmaio",
          "queimadura",
          "sangramento",
          "infarto",
          "trauma",
          "s\xEDncope",
          "choque"
        ],
        mesmo_tamanho: 2
      }
    },
    {
      id: "medicina-009",
      jogo: "medicina",
      versao: 2,
      status: "revisado",
      termo: {
        exibicao: "Antibi\xF3tico",
        normalizado: "ANTIBIOTICO",
        tamanho: 11,
        separadores: [],
        classe: "substantivo"
      },
      nivel: 1,
      subtema: "farmacologia cl\xEDnica",
      tags: [
        "infec\xE7\xE3o",
        "resist\xEAncia antimicrobiana"
      ],
      dicas: [
        {
          ordem: 1,
          tipo: "categoria",
          texto: "\xC9 um grupo amplo de medicamentos encontrado em qualquer farm\xE1cia b\xE1sica."
        },
        {
          ordem: 2,
          tipo: "funcao",
          texto: "Tem op\xE7\xF5es orais e injet\xE1veis, e a escolha e a dose mudam com idade, peso e fun\xE7\xE3o renal."
        },
        {
          ordem: 3,
          tipo: "exemplo",
          texto: "No Brasil, a farm\xE1cia ret\xE9m uma via da receita para poder vender esse tipo de rem\xE9dio."
        },
        {
          ordem: 4,
          tipo: "contraste",
          texto: "N\xE3o serve para resfriado comum, porque n\xE3o age sobre v\xEDrus."
        },
        {
          ordem: 5,
          tipo: "detalhe",
          texto: "Mata bact\xE9rias ou impede que se multipliquem, e cada uso seleciona germes resistentes no pr\xF3prio paciente."
        },
        {
          ordem: 6,
          tipo: "quase_entrega",
          texto: "O nome vem do grego e quer dizer contra a vida. A penicilina foi o primeiro de origem microbiana em uso amplo, e as sulfas vieram antes."
        }
      ],
      explicacao: {
        resumo: "Rem\xE9dio que mata bact\xE9rias ou impede que elas se multipliquem. N\xE3o age contra v\xEDrus, e cada uso favorece as bact\xE9rias que resistem a ele.",
        texto: [
          "Imagine um campo com muitas bact\xE9rias. O antibi\xF3tico elimina as sens\xEDveis, e as poucas que resistem ficam com o espa\xE7o todo para crescer. Esse efeito acontece dentro da pr\xF3pria pessoa que tomou o rem\xE9dio. Uma revis\xE3o sistem\xE1tica de 24 estudos da aten\xE7\xE3o prim\xE1ria mostrou que, depois de tratar infec\xE7\xE3o urin\xE1ria, a chance de carregar bact\xE9ria resistente foi 2,5 vezes maior nos 2 meses seguintes e ainda 1,33 vez maior em 12 meses [ref:pmid-20483949].",
          "Nas infec\xE7\xF5es respirat\xF3rias, a chance foi 2,4 vezes maior. Tratamentos mais longos e repetidos se associaram a mais resist\xEAncia. O efeito \xE9 mais forte no primeiro m\xEAs e pode durar at\xE9 um ano, e essas bact\xE9rias resistentes passam a circular na comunidade [ref:pmid-20483949]."
        ],
        na_pratica: "Antes de prescrever, pergunte se a infec\xE7\xE3o \xE9 mesmo bacteriana e se o benef\xEDcio compensa a resist\xEAncia que vem junto. Quando o tratamento cabe, a dura\xE7\xE3o mais curta que funciona reduz esse custo."
      },
      referencias: [
        "pmid-20483949"
      ],
      motivo_inclusao: "Classe de f\xE1rmacos usada por todas as \xE1reas; ensina que a resist\xEAncia \xE9 efeito adverso individual, n\xE3o s\xF3 coletivo.",
      revisao: {
        criado_em: "2026-12-16",
        revisado_em: "2026-12-17",
        ciclos: [
          3,
          5,
          7,
          9,
          12,
          13
        ],
        notas: [
          "ciclo3: escada reescrita; candidatos d1..d4 = 5/4/2/1; dica 3 usa a reten\xE7\xE3o de receita (separa de antit\xE9rmico e antiem\xE9tico, n\xE3o de ansiol\xEDtico); dica 6 com nuance sobre sulfas e penicilina",
          "ciclo5: d2 sem automedica\xE7\xE3o, que apontava s\xF3 para ele; d1 admite: antibi\xF3tico, antit\xE9rmico, antiem\xE9tico, ansiol\xEDtico, antif\xFAngico",
          "ciclo7: tom ajustado na leitura final (f\xF3rmula repetida ou paralelismo negativo)",
          "ciclo9: s\xF3 reda\xE7\xE3o (ant\xEDteses, vocabul\xE1rio de IA, fechos de efeito); n\xFAmeros, refer\xEAncias e termo sem mudan\xE7a",
          "ciclo12: dicas reescritas como frases completas, com verbo e artigo; conte\xFAdo, termo e refer\xEAncias sem mudan\xE7a",
          "ciclo13: lista de chutes das dicas 1 e 2 e conta do mesmo tamanho; selo do pacote"
        ],
        selo: "b7bda544d56b"
      },
      ordem_sugerida: 27,
      ambiguidade: {
        concorrentes: [
          "antibi\xF3ticos",
          "analg\xE9sicos",
          "corticoides",
          "antiinflamat\xF3rios",
          "anti-hipertensivos",
          "diur\xE9ticos",
          "anti\xE1cidos",
          "insulinas",
          "antit\xE9rmicos",
          "anticonvulsivantes",
          "vitaminas",
          "antivirais"
        ],
        mesmo_tamanho: 2
      }
    },
    {
      id: "medicina-030",
      jogo: "medicina",
      versao: 2,
      status: "revisado",
      termo: {
        exibicao: "Hipoxemia",
        normalizado: "HIPOXEMIA",
        tamanho: 9,
        separadores: [],
        classe: "substantivo"
      },
      nivel: 3,
      subtema: "sinais e sintomas",
      tags: [
        "oxigenoterapia",
        "terapia intensiva"
      ],
      dicas: [
        {
          ordem: 1,
          tipo: "categoria",
          texto: "\xC9 um achado de exame descrito como valor fora da faixa normal no sangue."
        },
        {
          ordem: 2,
          tipo: "funcao",
          texto: "Aparece em laudo de exame colhido na emerg\xEAncia e no resumo de passagem de plant\xE3o."
        },
        {
          ordem: 3,
          tipo: "exemplo",
          texto: "Corrigir esse achado \xE9 indicado, mas passar do ponto na corre\xE7\xE3o aumentou a mortalidade em ensaios cl\xEDnicos com doentes agudos."
        },
        {
          ordem: 4,
          tipo: "contraste",
          texto: "Diz respeito ao sangue arterial. A falta de oxig\xEAnio nos tecidos \xE9 outro conceito."
        },
        {
          ordem: 5,
          tipo: "detalhe",
          texto: "A press\xE3o parcial ou a satura\xE7\xE3o de oxig\xEAnio no sangue arterial fica abaixo do normal."
        },
        {
          ordem: 6,
          tipo: "quase_entrega",
          texto: "O nome vem do grego e quer dizer pouco oxig\xEAnio no sangue."
        }
      ],
      explicacao: {
        resumo: "Pouco oxig\xEAnio no sangue das art\xE9rias. Medida pela gasometria arterial ou estimada pelo ox\xEDmetro de dedo, que mostra a satura\xE7\xE3o.",
        texto: [
          "O ox\xEDmetro de dedo estima quanto da hemoglobina est\xE1 carregando oxig\xEAnio. Quando esse n\xFAmero cai, o oxig\xEAnio suplementar corrige a falta, e isso n\xE3o est\xE1 em discuss\xE3o. A d\xFAvida \xE9 outra: dar oxig\xEAnio a mais do que o necess\xE1rio faz bem? A revis\xE3o sistem\xE1tica IOTA reuniu 25 ensaios cl\xEDnicos randomizados com 16.037 adultos com doen\xE7a aguda, como sepse, AVC, trauma, infarto, parada card\xEDaca ou cirurgia de urg\xEAncia [ref:pmid-29726345].",
          "Quem recebeu oxig\xEAnio de forma liberal morreu mais no hospital (risco 21% maior) e em 30 dias (14% maior) do que quem recebeu de forma conservadora, sem ganho em outros desfechos. Os autores sugerem que, acima de uma satura\xE7\xE3o entre 94% e 96%, mais oxig\xEAnio pode passar a fazer mal [ref:pmid-29726345]."
        ],
        na_pratica: "Oxig\xEAnio \xE9 rem\xE9dio: tem indica\xE7\xE3o, dose e alvo. No adulto com doen\xE7a aguda, o objetivo \xE9 corrigir a queda da satura\xE7\xE3o, sem buscar 100% no ox\xEDmetro."
      },
      referencias: [
        "pmid-29726345"
      ],
      motivo_inclusao: "Achado frequente em pacientes agudos; ensina a defini\xE7\xE3o e que oxig\xEAnio em excesso tamb\xE9m causa dano.",
      revisao: {
        criado_em: "2026-12-16",
        revisado_em: "2026-12-17",
        ciclos: [
          3,
          5,
          7,
          9,
          12,
          13
        ],
        notas: [
          "ciclo3: escada reescrita; candidatos d1..d4 = 6/3/2/1; dica 1 tirou troca gasosa; dica 3 usa o achado do IOTA (exagerar na corre\xE7\xE3o aumentou mortalidade)",
          "ciclo5: d1 sem emerg\xEAncia e terapia intensiva; d2 sem gasometria; d6 sem cognato e sem limiar de PaO2; d1 admite: hipoxemia, hemat\xFAria, cetonemia, ceton\xFAria, lipidemia",
          "ciclo7: dica 1 reescrita depois do teste cego do ciclo 6 (leitura final)",
          "ciclo9: s\xF3 reda\xE7\xE3o (ant\xEDteses, vocabul\xE1rio de IA, fechos de efeito); n\xFAmeros, refer\xEAncias e termo sem mudan\xE7a",
          "ciclo12: dicas reescritas como frases completas, com verbo e artigo; conte\xFAdo, termo e refer\xEAncias sem mudan\xE7a",
          "ciclo13: lista de chutes das dicas 1 e 2 e conta do mesmo tamanho; selo do pacote"
        ],
        selo: "75f8db4e139c"
      },
      ordem_sugerida: 28,
      ambiguidade: {
        concorrentes: [
          "anemia",
          "hiponatremia",
          "hipocalemia",
          "hiperglicemia",
          "leucocitose",
          "plaquetopenia",
          "hipercalemia",
          "hipoglicemia",
          "acidose",
          "neutropenia",
          "hipocalcemia",
          "uremia",
          "alcalemia",
          "troponina"
        ],
        mesmo_tamanho: 2
      }
    },
    {
      id: "medicina-036",
      jogo: "medicina",
      versao: 1,
      status: "revisado",
      termo: {
        exibicao: "Tontura",
        normalizado: "TONTURA",
        tamanho: 7,
        separadores: [],
        classe: "substantivo"
      },
      nivel: 1,
      subtema: "sintomas inespec\xEDficos",
      tags: [
        "emerg\xEAncia",
        "erro diagn\xF3stico"
      ],
      dicas: [
        {
          ordem: 1,
          tipo: "categoria",
          texto: "\xC9 uma queixa comum no pronto-socorro e no consult\xF3rio."
        },
        {
          ordem: 2,
          tipo: "funcao",
          texto: "O paciente \xE0s vezes tem dificuldade de descrever o que sente."
        },
        {
          ordem: 3,
          tipo: "exemplo",
          texto: "Pode vir de um problema do ouvido interno ou, mais raramente, de um AVC."
        },
        {
          ordem: 4,
          tipo: "contraste",
          texto: "Um m\xE9todo mais novo d\xE1 mais peso ao tempo e ao gatilho dos sintomas do que ao jeito como o paciente descreve a sensa\xE7\xE3o."
        },
        {
          ordem: 5,
          tipo: "detalhe",
          texto: "Inclui vertigem e sensa\xE7\xE3o de desequil\xEDbrio; a abordagem TiTrATE usa tempo, gatilhos e exame dos olhos \xE0 beira do leito."
        },
        {
          ordem: 6,
          tipo: "quase_entrega",
          texto: "\xC9 a palavra do dia a dia para quem sente a cabe\xE7a rodar ou o ch\xE3o sumir."
        }
      ],
      explicacao: {
        resumo: "Queixa ampla que re\xFAne sensa\xE7\xE3o de giro, desequil\xEDbrio e mal-estar na cabe\xE7a. Comum no pronto-socorro, pode vir do ouvido interno ou de um AVC.",
        texto: [
          "Tontura \xE9 uma palavra que cada paciente usa de um jeito: um sente o quarto girar, outro sente que vai desmaiar, outro se sente inst\xE1vel ao andar. Por isso diagnosticar a causa \xE9 dif\xEDcil, e deixar passar algo grave, como um AVC, custa caro. Por mais de 40 anos, a maioria dos m\xE9dicos tentou classificar a tontura pelo tipo de sensa\xE7\xE3o, e essa abordagem falha com frequ\xEAncia [ref:pmid-26231273].",
          "A proposta TiTrATE muda as perguntas: olha para quando os sintomas come\xE7aram e quanto duram, para o que os desencadeia e para um exame dos olhos \xE0 beira do leito. Com isso, o paciente cai em uma de quatro s\xEDndromes, cada uma com suas causas poss\xEDveis e suas manobras de exame. Os autores defendem que esse caminho reduz erros no diagn\xF3stico de causas graves [ref:pmid-26231273]."
        ],
        na_pratica: "Pergunte quando a tontura come\xE7ou, quanto dura e o que a desencadeia, em vez de insistir em saber se o mundo gira. Depois, examine os olhos."
      },
      referencias: [
        "pmid-26231273"
      ],
      motivo_inclusao: "Queixa comum e fonte conhecida de erro diagn\xF3stico; ensina a trocar o tipo de sintoma pelo tempo e pelo gatilho.",
      revisao: {
        criado_em: "2026-12-17",
        revisado_em: "2026-12-17",
        ciclos: [
          13
        ],
        notas: [
          "ciclo13: desafio novo, escrito com a regra do tamanho; refer\xEAncia conferida no PubMed"
        ],
        selo: "acfa0aadf690"
      },
      ambiguidade: {
        concorrentes: [
          "dor",
          "fraqueza",
          "n\xE1usea",
          "cansa\xE7o",
          "ang\xFAstia",
          "ansiedade",
          "vertigem",
          "formigamento",
          "desmaio",
          "enjoo",
          "aperto",
          "zumbido",
          "c\xF3lica"
        ],
        mesmo_tamanho: 3
      },
      ordem_sugerida: 29
    },
    {
      id: "medicina-003",
      jogo: "medicina",
      versao: 2,
      status: "revisado",
      termo: {
        exibicao: "Sepse",
        normalizado: "SEPSE",
        tamanho: 5,
        separadores: [],
        classe: "substantivo"
      },
      nivel: 2,
      subtema: "emerg\xEAncia",
      tags: [
        "infec\xE7\xE3o",
        "terapia intensiva"
      ],
      dicas: [
        {
          ordem: 1,
          tipo: "categoria",
          texto: "\xC9 um diagn\xF3stico que pode aparecer em prontu\xE1rio de crian\xE7a, adulto ou idoso."
        },
        {
          ordem: 2,
          tipo: "funcao",
          texto: "Pode motivar interna\xE7\xE3o, de enfermaria ou de terapia intensiva, conforme a gravidade."
        },
        {
          ordem: 3,
          tipo: "exemplo",
          texto: "Pode partir do pulm\xE3o, da urina, do abdome, da pele ou de um cateter venoso."
        },
        {
          ordem: 4,
          tipo: "contraste",
          texto: "Pela defini\xE7\xE3o de 2016, infec\xE7\xE3o com febre n\xE3o fecha o quadro, e os crit\xE9rios de resposta inflamat\xF3ria sist\xEAmica sa\xEDram."
        },
        {
          ordem: 5,
          tipo: "detalhe",
          texto: "\xC9 a disfun\xE7\xE3o org\xE2nica amea\xE7adora \xE0 vida por resposta desregulada \xE0 infec\xE7\xE3o, com o SOFA subindo 2 pontos ou mais."
        },
        {
          ordem: 6,
          tipo: "quase_entrega",
          texto: "O choque \xE9 a forma mais grave: precisa de vasopressor e o lactato fica alto mesmo ap\xF3s volume."
        }
      ],
      explicacao: {
        resumo: "Infec\xE7\xE3o que faz o pr\xF3prio corpo reagir de forma desregulada e come\xE7ar a danificar \xF3rg\xE3os, com risco de morte. Defini\xE7\xE3o Sepsis-3, de 2016.",
        texto: [
          "Numa infec\xE7\xE3o comum, a defesa do corpo combate o germe e para por a\xED. Na sepse, essa resposta sai do controle e passa a prejudicar \xF3rg\xE3os como rim, pulm\xE3o e c\xE9rebro. A for\xE7a-tarefa de 2016 concluiu que as defini\xE7\xF5es antigas olhavam demais para a inflama\xE7\xE3o e trocou o foco para a falha de \xF3rg\xE3os, medida por um aumento de 2 pontos ou mais no escore SOFA. Esse aumento se associa a mortalidade hospitalar acima de 10% [ref:pmid-26903338].",
          "O choque s\xE9ptico \xE9 a forma mais grave: a pessoa precisa de rem\xE9dio vasopressor para manter a press\xE3o m\xE9dia em 65 mmHg ou mais e tem lactato acima de 2 mmol/L mesmo com volume reposto. Nesse grupo, a mortalidade hospitalar passa de 40%. Fora da UTI, o qSOFA ajuda a apontar quem tende a piorar: respira\xE7\xE3o de 22 por minuto ou mais, confus\xE3o mental e press\xE3o sist\xF3lica de 100 mmHg ou menos [ref:pmid-26903338]."
        ],
        na_pratica: "Paciente com suspeita de infec\xE7\xE3o e dois crit\xE9rios do qSOFA pede reavalia\xE7\xE3o r\xE1pida. O qSOFA s\xF3 sinaliza risco; ele n\xE3o define sepse."
      },
      referencias: [
        "pmid-26903338"
      ],
      motivo_inclusao: "Causa frequente de morte hospitalar; ensina a defini\xE7\xE3o atual (Sepsis-3) e a diferen\xE7a entre crit\xE9rio diagn\xF3stico e ferramenta de alerta.",
      revisao: {
        criado_em: "2026-12-16",
        revisado_em: "2026-12-17",
        ciclos: [
          3,
          5,
          9,
          12,
          13
        ],
        notas: [
          "ciclo3: escada reescrita; candidatos d1..d4 = 7/3/2/1; dica 1 deixou de ser s\xEDndrome de UTI e passou a diagn\xF3stico ligado a infec\xE7\xE3o (gripe, otite, raiva, lepra, p\xF3lio)",
          "ciclo5: d1 sem infec\xE7\xE3o; d2 sem declara\xE7\xE3o de \xF3bito; d4 sem f\xF3rmula n\xE3o \xE9 s\xF3; d6 sem septicemia (IMPRECISA e raiz); d1 admite: sepse, gripe, otite, febre, l\xFApus",
          "ciclo9: s\xF3 reda\xE7\xE3o (ant\xEDteses, vocabul\xE1rio de IA, fechos de efeito); n\xFAmeros, refer\xEAncias e termo sem mudan\xE7a",
          "ciclo12: dicas reescritas como frases completas, com verbo e artigo; conte\xFAdo, termo e refer\xEAncias sem mudan\xE7a",
          "ciclo13: lista de chutes das dicas 1 e 2 e conta do mesmo tamanho; selo do pacote"
        ],
        selo: "76d82be45d76"
      },
      ordem_sugerida: 30,
      ambiguidade: {
        concorrentes: [
          "pneumonia",
          "insufici\xEAncia",
          "infarto",
          "desidrata\xE7\xE3o",
          "fratura",
          "meningite",
          "bronquiolite",
          "asma",
          "diarreia",
          "anemia",
          "queimadura",
          "gripe",
          "covid"
        ],
        mesmo_tamanho: 2
      }
    },
    {
      id: "medicina-017",
      jogo: "medicina",
      versao: 2,
      status: "revisado",
      termo: {
        exibicao: "Hipoglicemia",
        normalizado: "HIPOGLICEMIA",
        tamanho: 12,
        separadores: [],
        classe: "substantivo"
      },
      nivel: 1,
      subtema: "condi\xE7\xF5es comuns",
      tags: [
        "diabetes",
        "eventos adversos"
      ],
      dicas: [
        {
          ordem: 1,
          tipo: "categoria",
          texto: "\xC9 um dist\xFArbio metab\xF3lico agudo que pode levar ao pronto-socorro."
        },
        {
          ordem: 2,
          tipo: "funcao",
          texto: "Aparece em alertas de prescri\xE7\xE3o e em exames colhidos na emerg\xEAncia."
        },
        {
          ordem: 3,
          tipo: "exemplo",
          texto: "Pode causar confus\xE3o, convuls\xE3o e coma, e \xE0s vezes \xE9 confundida com AVC."
        },
        {
          ordem: 4,
          tipo: "contraste",
          texto: "Em geral \xE9 efeito do pr\xF3prio tratamento do diabetes, e n\xE3o da doen\xE7a em si."
        },
        {
          ordem: 5,
          tipo: "detalhe",
          texto: "O a\xE7\xFAcar no sangue fica baixo o bastante para causar tremor, suor frio, fome ou altera\xE7\xE3o neurol\xF3gica."
        },
        {
          ordem: 6,
          tipo: "quase_entrega",
          texto: "Na fala do paciente diab\xE9tico, deu uma baixa, e por isso h\xE1 quem leve um doce na bolsa."
        }
      ],
      explicacao: {
        resumo: "A\xE7\xFAcar no sangue baixo o bastante para dar sintomas ou risco. Quase sempre \xE9 efeito do pr\xF3prio tratamento do diabetes, com insulina ou sulfonilureia.",
        texto: [
          "Quem trata diabetes tenta baixar a glicose, mas o rem\xE9dio pode baixar demais. A\xED v\xEAm tremor, suor frio, confus\xE3o e, nos casos graves, desmaio. Quanto mais apertado o controle, mais epis\xF3dios. No UKPDS 33, os epis\xF3dios graves por ano foram 0,7% com o tratamento convencional e 1,8% com insulina [ref:pmid-9742976]. No ADVANCE, com 11.140 pacientes com diabetes tipo 2, 2,7% do grupo de controle intensivo e 1,5% do grupo padr\xE3o tiveram pelo menos um epis\xF3dio grave em cerca de 5 anos [ref:pmid-20925543].",
          "Quem teve um epis\xF3dio grave apresentou risco quase tr\xEAs vezes maior de infarto, AVC e outros eventos cardiovasculares maiores e de morte nos anos seguintes. Os autores alertam que a hipoglicemia pode causar parte desse dano ou apenas marcar um paciente mais fr\xE1gil [ref:pmid-20925543]."
        ],
        na_pratica: "No idoso que usa sulfonilureia ou insulina, a meta de glicose precisa levar esse risco em conta. Depois de um epis\xF3dio grave, revise a dose e olhe para a fragilidade do paciente."
      },
      referencias: [
        "pmid-9742976",
        "pmid-20925543"
      ],
      motivo_inclusao: "Efeito adverso frequente do tratamento do diabetes; ensina o custo do controle intensivo e a diferen\xE7a entre causa e marcador de risco.",
      revisao: {
        criado_em: "2026-12-16",
        revisado_em: "2026-12-17",
        ciclos: [
          3,
          5,
          9,
          12,
          13
        ],
        notas: [
          "ciclo3: escada reescrita; candidatos d1..d4 = 5/4/3/1; dica 1 virou dist\xFArbio metab\xF3lico agudo (hiponatremia, hipercalemia, hipocalcemia); cortes de 70 e 54 mg/dL sa\xEDram por n\xE3o estarem nas fontes",
          "ciclo5: d2 sem pr\xE9-hospitalar; d5 sem glicose (raiz); d6 sem cognato; par com hiponatremia mantido at\xE9 a d3 e separado na d4; d1 admite: hipoglicemia, hiponatremia, hipercalemia, hipocalcemia, desidrata\xE7\xE3o",
          "ciclo9: s\xF3 reda\xE7\xE3o (ant\xEDteses, vocabul\xE1rio de IA, fechos de efeito); n\xFAmeros, refer\xEAncias e termo sem mudan\xE7a",
          "ciclo12: dicas reescritas como frases completas, com verbo e artigo; conte\xFAdo, termo e refer\xEAncias sem mudan\xE7a",
          "ciclo13: lista de chutes das dicas 1 e 2 e conta do mesmo tamanho; selo do pacote"
        ],
        selo: "1b9181217233"
      },
      ordem_sugerida: 31,
      ambiguidade: {
        concorrentes: [
          "cetoacidose",
          "hiponatremia",
          "hipercalemia",
          "acidose",
          "desidrata\xE7\xE3o",
          "hiperglicemia",
          "alcalose",
          "hipocalemia",
          "hipocalcemia",
          "uremia",
          "hipernatremia"
        ],
        mesmo_tamanho: 4
      }
    },
    {
      id: "medicina-012",
      jogo: "medicina",
      versao: 2,
      status: "revisado",
      termo: {
        exibicao: "Angina",
        normalizado: "ANGINA",
        tamanho: 6,
        separadores: [],
        classe: "substantivo"
      },
      nivel: 1,
      subtema: "cardiovascular",
      tags: [
        "doen\xE7a coronariana",
        "dor tor\xE1cica"
      ],
      dicas: [
        {
          ordem: 1,
          tipo: "categoria",
          texto: "\xC9 uma queixa que leva muita gente ao pronto-socorro e ao consult\xF3rio."
        },
        {
          ordem: 2,
          tipo: "funcao",
          texto: "O paciente costuma apontar com a m\xE3o onde sente e contar em que situa\xE7\xE3o come\xE7ou."
        },
        {
          ordem: 3,
          tipo: "exemplo",
          texto: "Costuma vir com esfor\xE7o, frio ou emo\xE7\xE3o forte e ceder com repouso em poucos minutos."
        },
        {
          ordem: 4,
          tipo: "contraste",
          texto: "N\xE3o h\xE1 necrose. Se a troponina sobe acima do limite, o quadro passa a se chamar infarto."
        },
        {
          ordem: 5,
          tipo: "detalhe",
          texto: "\xC9 a dor ou o aperto no peito por isquemia transit\xF3ria do mioc\xE1rdio, que alivia com repouso ou nitrato."
        },
        {
          ordem: 6,
          tipo: "quase_entrega",
          texto: "O nome vem do latim e quer dizer sufocar ou apertar. Na express\xE3o cl\xE1ssica completa, vem antes de pectoris."
        }
      ],
      explicacao: {
        resumo: "Dor ou aperto no peito causado por falta passageira de sangue no cora\xE7\xE3o. Costuma vir com esfor\xE7o e passar com repouso ou nitrato.",
        texto: [
          "As art\xE9rias do cora\xE7\xE3o podem estreitar com placas de gordura. Em repouso, o sangue que passa basta; no esfor\xE7o, o cora\xE7\xE3o pede mais e a falta aparece como aperto no peito. Na forma est\xE1vel, o stent serve principalmente para aliviar esse sintoma. O ensaio cl\xEDnico ORBITA testou se esse al\xEDvio vem do stent ou da expectativa: 200 pacientes com estreitamento grave em uma art\xE9ria, j\xE1 com rem\xE9dios ajustados por 6 semanas, foram sorteados para receber o stent ou um procedimento simulado, sem saber qual [ref:pmid-29103656].",
          "Depois de 6 semanas, o grupo do stent andou na esteira s\xF3 16,6 segundos a mais, diferen\xE7a sem signific\xE2ncia estat\xEDstica. Os autores concluem que procedimentos invasivos tamb\xE9m podem ser testados contra placebo, como j\xE1 se faz com rem\xE9dios [ref:pmid-29103656]."
        ],
        na_pratica: "Melhora relatada depois de um procedimento n\xE3o prova que o procedimento funcionou. Ao ler um estudo de procedimento invasivo, procure um controle com placebo, como no ORBITA."
      },
      referencias: [
        "pmid-29103656"
      ],
      motivo_inclusao: "Sintoma cardiovascular cl\xE1ssico; ensina que al\xEDvio de sintoma tamb\xE9m precisa de controle placebo para ser atribu\xEDdo \xE0 interven\xE7\xE3o.",
      revisao: {
        criado_em: "2026-12-16",
        revisado_em: "2026-12-17",
        ciclos: [
          3,
          5,
          9,
          12,
          13
        ],
        notas: [
          "ciclo3: escada reescrita; candidatos d1..d4 = 5/4/1/1; dica 1 virou queixa de pronto-socorro (c\xF3lica, v\xF4mito, n\xE1usea, pirose); a dica 3 com esfor\xE7o e repouso ainda fecha cedo",
          "ciclo5: d2 sem cardio e gastro; d4 corrigida (IMPRECISA, inst\xE1vel tamb\xE9m sem troponina); d6 sem a palavra latina de mesma raiz; d1 admite: angina, c\xF3lica, n\xE1usea, v\xF4mito, fadiga",
          "ciclo9: s\xF3 reda\xE7\xE3o (ant\xEDteses, vocabul\xE1rio de IA, fechos de efeito); n\xFAmeros, refer\xEAncias e termo sem mudan\xE7a",
          "ciclo12: dicas reescritas como frases completas, com verbo e artigo; conte\xFAdo, termo e refer\xEAncias sem mudan\xE7a",
          "ciclo13: lista de chutes das dicas 1 e 2 e conta do mesmo tamanho; selo do pacote"
        ],
        selo: "ae541497e69a"
      },
      ordem_sugerida: 32,
      ambiguidade: {
        concorrentes: [
          "dor",
          "cefaleia",
          "tontura",
          "palpita\xE7\xE3o",
          "dispneia",
          "lombalgia",
          "azia",
          "c\xF3lica",
          "formigamento",
          "n\xE1usea",
          "fadiga",
          "desmaio"
        ],
        mesmo_tamanho: 3
      }
    },
    {
      id: "medicina-005",
      jogo: "medicina",
      versao: 2,
      status: "revisado",
      termo: {
        exibicao: "Polifarm\xE1cia",
        normalizado: "POLIFARMACIA",
        tamanho: 12,
        separadores: [],
        classe: "substantivo"
      },
      nivel: 2,
      subtema: "seguran\xE7a do paciente",
      tags: [
        "geriatria",
        "uso de medicamentos"
      ],
      dicas: [
        {
          ordem: 1,
          tipo: "categoria",
          texto: "\xC9 uma situa\xE7\xE3o registrada com frequ\xEAncia no prontu\xE1rio de quem tem mais de 65 anos."
        },
        {
          ordem: 2,
          tipo: "funcao",
          texto: "Costuma ser levantada na admiss\xE3o hospitalar e revista antes da alta."
        },
        {
          ordem: 3,
          tipo: "exemplo",
          texto: "Cresce com a idade, com o n\xFAmero de doen\xE7as cr\xF4nicas e com o n\xFAmero de m\xE9dicos que atendem a pessoa."
        },
        {
          ordem: 4,
          tipo: "contraste",
          texto: "Pode ocorrer sem erro algum, porque \xE0s vezes a lista inteira de rem\xE9dios \xE9 adequada."
        },
        {
          ordem: 5,
          tipo: "detalhe",
          texto: "\xC9 o uso simult\xE2neo de muitos medicamentos pela mesma pessoa, e o corte mais citado \xE9 de cinco ou mais por dia."
        },
        {
          ordem: 6,
          tipo: "quase_entrega",
          texto: "Na fala leiga, \xE9 tomar rem\xE9dio demais, muitos ao mesmo tempo."
        }
      ],
      explicacao: {
        resumo: "Uso de muitos rem\xE9dios ao mesmo tempo pela mesma pessoa. O corte mais usado \xE9 cinco ou mais medicamentos por dia.",
        texto: [
          "N\xE3o existe uma defini\xE7\xE3o \xFAnica. Uma revis\xE3o sistem\xE1tica encontrou 138 defini\xE7\xF5es em 110 artigos. A mais comum foi o uso de cinco ou mais medicamentos por dia, em 46,4% dos artigos, mas os cortes iam de dois a onze. S\xF3 6,4% dos artigos separavam a lista de rem\xE9dios necess\xE1ria da lista que passou do ponto [ref:pmid-29017448].",
          "Essa separa\xE7\xE3o \xE9 o que importa. Um idoso com v\xE1rias doen\xE7as pode precisar de seis rem\xE9dios; outro toma seis porque ningu\xE9m revisou a receita. O dano vem da parte que sobra: eventos adversos, incapacidade, interna\xE7\xE3o e at\xE9 morte. Em idosos, o n\xFAmero de rem\xE9dios prescritos \xE9 o principal preditor de prescri\xE7\xE3o inadequada e de efeito adverso [ref:pmid-25798731]."
        ],
        na_pratica: "Contar rem\xE9dios s\xF3 abre a conversa. A pergunta \xFAtil \xE9 se cada um ainda tem indica\xE7\xE3o e se o benef\xEDcio supera o risco para aquele paciente."
      },
      referencias: [
        "pmid-29017448",
        "pmid-25798731"
      ],
      motivo_inclusao: "Situa\xE7\xE3o di\xE1ria em geriatria e aten\xE7\xE3o prim\xE1ria; ensina que o n\xFAmero de f\xE1rmacos \xE9 sinal de alerta, n\xE3o diagn\xF3stico de erro.",
      revisao: {
        criado_em: "2026-12-16",
        revisado_em: "2026-12-17",
        ciclos: [
          3,
          5,
          9,
          12,
          13
        ],
        notas: [
          "ciclo3: escada reescrita; candidatos d1..d4 = 5/3/1/1; dica 1 virou vocabul\xE1rio de medicamentos em geral (superdosagem, psicof\xE1rmaco, farmac\xEAutico); geriatria s\xF3 na dica 2",
          "ciclo5: d1 tirou o vocabul\xE1rio de prescri\xE7\xE3o; d2 sem geriatria e auditoria; d6 sem cognato; na_pratica sem ant\xEDtese; d1 admite: polifarm\xE1cia, hiponatremia, desidrata\xE7\xE3o, hipoglicemia, dislipidemia",
          "ciclo9: s\xF3 reda\xE7\xE3o (ant\xEDteses, vocabul\xE1rio de IA, fechos de efeito); n\xFAmeros, refer\xEAncias e termo sem mudan\xE7a",
          "ciclo12: dicas reescritas como frases completas, com verbo e artigo; conte\xFAdo, termo e refer\xEAncias sem mudan\xE7a",
          "ciclo13: lista de chutes das dicas 1 e 2 e conta do mesmo tamanho; selo do pacote"
        ],
        selo: "c07940dfe650"
      },
      ordem_sugerida: 33,
      ambiguidade: {
        concorrentes: [
          "fragilidade",
          "queda",
          "delirium",
          "desnutri\xE7\xE3o",
          "incontin\xEAncia",
          "dem\xEAncia",
          "depend\xEAncia",
          "imobilidade",
          "sarcopenia",
          "desidrata\xE7\xE3o",
          "depress\xE3o"
        ],
        mesmo_tamanho: 1
      }
    },
    {
      id: "medicina-029",
      jogo: "medicina",
      versao: 2,
      status: "revisado",
      termo: {
        exibicao: "Angioedema",
        normalizado: "ANGIOEDEMA",
        tamanho: 10,
        separadores: [],
        classe: "substantivo"
      },
      nivel: 3,
      subtema: "emerg\xEAncia",
      tags: [
        "rea\xE7\xF5es adversas",
        "IECA"
      ],
      dicas: [
        {
          ordem: 1,
          tipo: "categoria",
          texto: "\xC9 uma rea\xE7\xE3o adversa a medicamento que pode levar \xE0 emerg\xEAncia."
        },
        {
          ordem: 2,
          tipo: "funcao",
          texto: "Aparece em fichas de farmacovigil\xE2ncia e em alertas de alergia no prontu\xE1rio."
        },
        {
          ordem: 3,
          tipo: "exemplo",
          texto: "Um paciente que toma enalapril h\xE1 dois anos acorda com l\xE1bios e l\xEDngua muito inchados."
        },
        {
          ordem: 4,
          tipo: "contraste",
          texto: "N\xE3o \xE9 anafilaxia. No tipo mediado por bradicinina, adrenalina e anti-histam\xEDnico ajudam pouco."
        },
        {
          ordem: 5,
          tipo: "detalhe",
          texto: "\xC9 o incha\xE7o s\xFAbito da derme profunda e das mucosas, sem a coceira da urtic\xE1ria, mais comum com IECA que com BRA."
        },
        {
          ordem: 6,
          tipo: "quase_entrega",
          texto: "Leva o nome de Quincke em textos antigos, e a forma heredit\xE1ria vem da falta do inibidor de C1."
        }
      ],
      explicacao: {
        resumo: "Incha\xE7o r\xE1pido nas camadas mais fundas da pele e nas mucosas. Quando atinge l\xEDngua e garganta, pode fechar a passagem do ar.",
        texto: [
          "O angioedema incha l\xE1bios, p\xE1lpebras, l\xEDngua ou garganta em minutos ou horas. Uma causa conhecida s\xE3o os rem\xE9dios para press\xE3o que agem no sistema renina-angiotensina, como o enalapril e a losartana. \xC9 raro, mas pode matar. Uma meta-an\xE1lise de ensaios cl\xEDnicos randomizados encontrou incid\xEAncia de 0,30% com inibidores da ECA, contra 0,11% com bloqueadores do receptor de angiotensina (BRA), 0,13% com inibidor direto da renina e 0,07% com placebo [ref:pmid-22521308].",
          "Nos 7 ensaios cl\xEDnicos que compararam os dois grupos diretamente, o risco com inibidores da ECA foi 2,2 vezes o dos BRA. Com BRA, a taxa n\xE3o diferiu do placebo de forma significativa. O angioedema foi mais frequente em pacientes com insufici\xEAncia card\xEDaca [ref:pmid-22521308]."
        ],
        na_pratica: "Incha\xE7o de l\xE1bio ou l\xEDngua em quem usa IECA pede suspender o rem\xE9dio e n\xE3o voltar a ele. Como milh\xF5es de pessoas usam, uma taxa baixa ainda gera muitos casos."
      },
      referencias: [
        "pmid-22521308"
      ],
      motivo_inclusao: "Rea\xE7\xE3o adversa rara, grave e ligada a f\xE1rmacos muito prescritos; ensina a relacionar o quadro \xE0 lista de medicamentos.",
      revisao: {
        criado_em: "2026-12-16",
        revisado_em: "2026-12-17",
        ciclos: [
          3,
          5,
          9,
          12,
          13
        ],
        notas: [
          "ciclo3: escada reescrita; candidatos d1..d4 = 6/3/1/1; hipertens\xE3o saiu da dica 1; dica 2 de farmacovigil\xE2ncia deixa anafilaxia viva; o enalapril da dica 3 ainda fecha cedo",
          "ciclo5: d6 sem a metade final do termo; d1 admite: angioedema, anafilaxia, hemorragia, hipotens\xE3o, sonol\xEAncia",
          "ciclo9: s\xF3 reda\xE7\xE3o (ant\xEDteses, vocabul\xE1rio de IA, fechos de efeito); n\xFAmeros, refer\xEAncias e termo sem mudan\xE7a",
          "ciclo12: dicas reescritas como frases completas, com verbo e artigo; conte\xFAdo, termo e refer\xEAncias sem mudan\xE7a",
          "ciclo13: lista de chutes das dicas 1 e 2 e conta do mesmo tamanho; selo do pacote"
        ],
        selo: "14d8db9977b7"
      },
      ordem_sugerida: 34,
      ambiguidade: {
        concorrentes: [
          "anafilaxia",
          "urtic\xE1ria",
          "alergia",
          "exantema",
          "broncoespasmo",
          "hipotens\xE3o",
          "sangramento",
          "hipoglicemia",
          "intoxica\xE7\xE3o",
          "rash",
          "hepatite"
        ],
        mesmo_tamanho: 2
      }
    },
    {
      id: "medicina-022",
      jogo: "medicina",
      versao: 2,
      status: "revisado",
      termo: {
        exibicao: "Anticoagula\xE7\xE3o",
        normalizado: "ANTICOAGULACAO",
        tamanho: 14,
        separadores: [],
        classe: "substantivo"
      },
      nivel: 2,
      subtema: "farmacologia cl\xEDnica",
      tags: [
        "fibrila\xE7\xE3o atrial",
        "sangramento"
      ],
      dicas: [
        {
          ordem: 1,
          tipo: "categoria",
          texto: "\xC9 uma estrat\xE9gia de tratamento mantida por semanas ou anos, com riscos que pedem acompanhamento."
        },
        {
          ordem: 2,
          tipo: "funcao",
          texto: "Pede plano escrito, com dose, dura\xE7\xE3o e exames de controle, e alerta no prontu\xE1rio."
        },
        {
          ordem: 3,
          tipo: "exemplo",
          texto: "Um idoso com fibrila\xE7\xE3o atrial e escore de risco alto mant\xE9m esse tratamento por tempo indeterminado."
        },
        {
          ordem: 4,
          tipo: "contraste",
          texto: "Nomeia o tratamento e o estado de quem o recebe, e n\xE3o o comprimido. Tamb\xE9m n\xE3o \xE9 antiagrega\xE7\xE3o com AAS."
        },
        {
          ordem: 5,
          tipo: "detalhe",
          texto: "\xC9 o uso de f\xE1rmacos que reduzem a forma\xE7\xE3o de fibrina para prevenir ou tratar trombo. Com varfarina, o controle \xE9 pelo RNI."
        },
        {
          ordem: 6,
          tipo: "quase_entrega",
          texto: "Na linguagem do paciente, \xE9 afinar o sangue, embora o sangue n\xE3o fique mais fino."
        }
      ],
      explicacao: {
        resumo: "Uso de rem\xE9dios que deixam o sangue coagular mais devagar, para prevenir ou tratar trombose e embolia. O pre\xE7o \xE9 um risco maior de sangramento.",
        texto: [
          "Na fibrila\xE7\xE3o atrial, o cora\xE7\xE3o bate desorganizado e o sangue pode formar co\xE1gulos que sobem para o c\xE9rebro e causam AVC. Por d\xE9cadas, o rem\xE9dio padr\xE3o foi a varfarina, que exige exames frequentes. Uma meta-an\xE1lise dos quatro grandes ensaios cl\xEDnicos dos anticoagulantes orais diretos contra varfarina reuniu 71.683 participantes. Os rem\xE9dios novos reduziram AVC ou embolia em 19%, efeito puxado sobretudo pela queda de AVC hemorr\xE1gico, que caiu pela metade [ref:pmid-24315724].",
          "Eles tamb\xE9m reduziram a mortalidade total em 10% e o sangramento dentro do cr\xE2nio em 52%, mas aumentaram o sangramento gastrointestinal em 25%. A vantagem em sangramento grave foi maior nos centros onde a varfarina era mal controlada [ref:pmid-24315724]."
        ],
        na_pratica: "A prote\xE7\xE3o contra AVC vem junto com algum risco de sangramento. Revise fun\xE7\xE3o renal, intera\xE7\xF5es e ades\xE3o, e lembre que o resultado da varfarina depende de qu\xE3o bem ela \xE9 controlada."
      },
      referencias: [
        "pmid-24315724"
      ],
      motivo_inclusao: "Tratamento muito usado e de alto risco; ensina a pesar preven\xE7\xE3o de AVC contra sangramento e a ler compara\xE7\xF5es entre f\xE1rmacos.",
      revisao: {
        criado_em: "2026-12-16",
        revisado_em: "2026-12-17",
        ciclos: [
          3,
          5,
          9,
          12,
          13
        ],
        notas: [
          "ciclo3: escada reescrita; candidatos d1..d4 = 6/3/2/1; dica 1 abre para tratamentos prolongados (corticoterapia, oxigenoterapia); dica 3 e 4 apontam o estado e o tratamento, n\xE3o o comprimido; RNI sem n\xFAmero",
          "ciclo5: d2 sem revis\xE3o pr\xE9-cir\xFArgica; d5 sem trecho do termo; d1 admite: anticoagula\xE7\xE3o, corticoterapia, oxigenoterapia, farmacoterapia, hemotransfus\xE3o",
          "ciclo9: s\xF3 reda\xE7\xE3o (ant\xEDteses, vocabul\xE1rio de IA, fechos de efeito); n\xFAmeros, refer\xEAncias e termo sem mudan\xE7a",
          "ciclo12: dicas reescritas como frases completas, com verbo e artigo; conte\xFAdo, termo e refer\xEAncias sem mudan\xE7a",
          "ciclo13: lista de chutes das dicas 1 e 2 e conta do mesmo tamanho; selo do pacote"
        ],
        selo: "55df9679e22b"
      },
      ordem_sugerida: 35,
      ambiguidade: {
        concorrentes: [
          "quimioterapia",
          "corticoterapia",
          "imunossupress\xE3o",
          "antibioticoterapia",
          "insulinoterapia",
          "di\xE1lise",
          "opioide",
          "hormonioterapia",
          "radioterapia",
          "metotrexato",
          "l\xEDtio",
          "oxigenoterapia"
        ],
        mesmo_tamanho: 2
      }
    },
    {
      id: "medicina-007",
      jogo: "medicina",
      versao: 2,
      status: "revisado",
      termo: {
        exibicao: "Dispneia",
        normalizado: "DISPNEIA",
        tamanho: 8,
        separadores: [],
        classe: "substantivo"
      },
      nivel: 1,
      subtema: "sinais e sintomas",
      tags: [
        "respirat\xF3rio",
        "insufici\xEAncia card\xEDaca"
      ],
      dicas: [
        {
          ordem: 1,
          tipo: "categoria",
          texto: "\xC9 uma queixa relatada pelo paciente, comum em v\xE1rias especialidades."
        },
        {
          ordem: 2,
          tipo: "funcao",
          texto: "\xC9 um motivo comum de procura do pronto-socorro, e o paciente costuma contar quando come\xE7ou e o que piora."
        },
        {
          ordem: 3,
          tipo: "exemplo",
          texto: "Pode surgir ao esfor\xE7o, em repouso ou s\xF3 ao deitar, e o paciente compara com o que fazia antes."
        },
        {
          ordem: 4,
          tipo: "contraste",
          texto: "N\xE3o se mede com ox\xEDmetro, e d\xE1 para sentir isso com a satura\xE7\xE3o normal."
        },
        {
          ordem: 5,
          tipo: "detalhe",
          texto: "\xC9 a sensa\xE7\xE3o subjetiva de desconforto para respirar. \xC9 um sintoma relatado, e nenhum aparelho mede."
        },
        {
          ordem: 6,
          tipo: "quase_entrega",
          texto: "Na fala do paciente, \xE9 a falta de ar ou o f\xF4lego curto."
        }
      ],
      explicacao: {
        resumo: "A sensa\xE7\xE3o de falta de ar ou de respirar com esfor\xE7o. \xC9 um sintoma: s\xF3 o pr\xF3prio paciente pode dizer como e quanto sente.",
        texto: [
          "Falta de ar n\xE3o \xE9 uma coisa s\xF3. Um paciente sente aperto no peito, outro sente que o ar n\xE3o entra o suficiente, outro sente que precisa fazer for\xE7a para respirar. A declara\xE7\xE3o da American Thoracic Society descreve tipos diferentes de sensa\xE7\xE3o, com mecanismos diferentes. Exames de imagem mostram que a falta de ar ativa no c\xE9rebro \xE1reas ligadas \xE0 dor e \xE0 percep\xE7\xE3o do pr\xF3prio corpo [ref:pmid-22336677].",
          "No pronto-socorro, uma d\xFAvida frequente \xE9 se a causa \xE9 o cora\xE7\xE3o. Uma revis\xE3o de 22 estudos mostrou que ter tido insufici\xEAncia card\xEDaca antes torna essa causa bem mais prov\xE1vel, e que o exame BNP abaixo de 100 pg/mL \xE9 o achado que melhor ajuda a afast\xE1-la [ref:pmid-16234501]."
        ],
        na_pratica: "Pergunte como \xE9 a falta de ar, quando come\xE7a e o que a alivia. Em ensaio cl\xEDnico, ela \xE9 um desfecho relatado pelo paciente, e o question\xE1rio usado para medi-la merece aten\xE7\xE3o."
      },
      referencias: [
        "pmid-22336677",
        "pmid-16234501"
      ],
      motivo_inclusao: "Queixa de todas as \xE1reas da sa\xFAde; ensina a diferen\xE7a entre sintoma relatado e sinal medido e a usar raz\xE3o de verossimilhan\xE7a no diagn\xF3stico.",
      revisao: {
        criado_em: "2026-12-16",
        revisado_em: "2026-12-17",
        ciclos: [
          3,
          5,
          7,
          9,
          12,
          13
        ],
        notas: [
          "ciclo3: escada reescrita; candidatos d1..d4 = 7/3/2/1; dica 1 abre para queixas de 8 letras (vertigem, cefaleia, diarreia, disfagia); respira\xE7\xE3o s\xF3 aparece na dica 4",
          "ciclo5: d2 sem cardiologia e paliativos; d6 sem cognato e atribu\xEDda \xE0 fala do paciente; d1 admite: dispneia, cefaleia, vertigem, diarreia, disfagia",
          "ciclo7: tom ajustado na leitura final (f\xF3rmula repetida ou paralelismo negativo)",
          "ciclo9: s\xF3 reda\xE7\xE3o (ant\xEDteses, vocabul\xE1rio de IA, fechos de efeito); n\xFAmeros, refer\xEAncias e termo sem mudan\xE7a",
          "ciclo12: dicas reescritas como frases completas, com verbo e artigo; conte\xFAdo, termo e refer\xEAncias sem mudan\xE7a",
          "ciclo13: lista de chutes das dicas 1 e 2 e conta do mesmo tamanho; selo do pacote"
        ],
        selo: "81e36bc54018"
      },
      ordem_sugerida: 36,
      ambiguidade: {
        concorrentes: [
          "dor",
          "cefaleia",
          "tontura",
          "n\xE1usea",
          "fadiga",
          "palpita\xE7\xE3o",
          "tosse",
          "azia",
          "formigamento",
          "febre",
          "lombalgia",
          "fraqueza"
        ],
        mesmo_tamanho: 2
      }
    },
    {
      id: "psicologia-031",
      jogo: "psicologia",
      versao: 2,
      status: "revisado",
      termo: {
        exibicao: "Luto",
        normalizado: "LUTO",
        tamanho: 4,
        separadores: [],
        classe: "substantivo"
      },
      nivel: 1,
      subtema: "emo\xE7\xE3o e psicopatologia",
      tags: [
        "perda",
        "luto prolongado",
        "CID-11"
      ],
      dicas: [
        {
          ordem: 1,
          tipo: "categoria",
          texto: "\xC9 uma experi\xEAncia humana que quase todo mundo atravessa em algum momento da vida."
        },
        {
          ordem: 2,
          tipo: "funcao",
          texto: "\xC9 tema de can\xE7\xF5es e de poemas, e tamb\xE9m de estudos cl\xEDnicos e de neuroimagem."
        },
        {
          ordem: 3,
          tipo: "exemplo",
          texto: "Saudade intensa, choro e sensa\xE7\xE3o de vazio fazem parte, e na maioria das pessoas cedem com os meses."
        },
        {
          ordem: 4,
          tipo: "contraste",
          texto: "N\xE3o \xE9 doen\xE7a por padr\xE3o. Interven\xE7\xF5es preventivas oferecidas a quem perdeu algu\xE9m n\xE3o mostraram benef\xEDcio."
        },
        {
          ordem: 5,
          tipo: "detalhe",
          texto: "\xC9 a rea\xE7\xE3o emocional e comportamental \xE0 perda de algu\xE9m pr\xF3ximo por morte. A forma prolongada entrou na CID-11."
        },
        {
          ordem: 6,
          tipo: "quase_entrega",
          texto: "Em ingl\xEAs, o nome \xE9 grief. A palavra tamb\xE9m nomeia o per\xEDodo e as roupas pretas usadas depois de uma morte."
        }
      ],
      explicacao: {
        resumo: "A rea\xE7\xE3o \xE0 morte de algu\xE9m pr\xF3ximo. Na maioria das pessoas a dor diminui com o tempo; em cerca de uma em cada dez, vira transtorno de luto prolongado, diagn\xF3stico da CID-11.",
        texto: [
          "Sentir saudade, tristeza e at\xE9 raiva depois de uma morte \xE9 esperado, e a maioria das pessoas volta a funcionar aos poucos. Em algumas, a dor fica presa e domina a vida por muito tempo. Uma metan\xE1lise de 14 estudos com adultos que perderam algu\xE9m por morte n\xE3o violenta estimou que 9,8% desenvolvem transtorno de luto prolongado, mais em pessoas mais velhas. Os estudos eram bem diferentes entre si, ent\xE3o o n\xFAmero \xE9 uma estimativa aproximada [ref:pmid-28167398].",
          "O que ajuda tamb\xE9m foi estudado. Numa metan\xE1lise de 14 ensaios cl\xEDnicos randomizados, oferecer acompanhamento a todos os enlutados, para prevenir complica\xE7\xF5es, n\xE3o pareceu funcionar. J\xE1 tratar quem tinha luto complicado reduziu os sintomas, e o efeito at\xE9 cresceu com o tempo [ref:pmid-21130937]."
        ],
        na_pratica: "Oferecer terapia a todo enlutado n\xE3o mostrou benef\xEDcio. O esfor\xE7o rende mais quando identifica quem continua com sofrimento intenso meses depois e trata esse grupo."
      },
      referencias: [
        "pmid-28167398",
        "pmid-21130937"
      ],
      motivo_inclusao: "Situa\xE7\xE3o que todo profissional de sa\xFAde atende; ensina a separar luto esperado de luto prolongado e quando intervir.",
      revisao: {
        criado_em: "2026-12-16",
        revisado_em: "2026-12-17",
        ciclos: [
          3,
          5,
          9,
          12,
          13
        ],
        notas: [
          "ciclo3: escada reescrita; candidatos d1..d4 = 5/3/1/1; CID-11 saiu das primeiras dicas; seis meses saiu (n\xE3o est\xE1 na explica\xE7\xE3o)",
          "ciclo5: dica 2 sem paliativos; dica 4 e na_pratica sem a todos (n\xE3o est\xE1 no resumo da meta-an\xE1lise); d1 admite: medo, amor, \xF3dio, sono, fome",
          "ciclo9: s\xF3 reda\xE7\xE3o (ant\xEDteses, vocabul\xE1rio de IA, fechos de efeito); n\xFAmeros, refer\xEAncias e termo sem mudan\xE7a",
          "ciclo12: dicas reescritas como frases completas, com verbo e artigo; conte\xFAdo, termo e refer\xEAncias sem mudan\xE7a",
          "ciclo13: lista de chutes das dicas 1 e 2 e conta do mesmo tamanho; selo do pacote"
        ],
        selo: "08c9051ea369"
      },
      ordem_sugerida: 1,
      ambiguidade: {
        concorrentes: [
          "amor",
          "medo",
          "ansiedade",
          "tristeza",
          "perda",
          "solid\xE3o",
          "saudade",
          "raiva",
          "culpa",
          "esperan\xE7a",
          "felicidade"
        ],
        mesmo_tamanho: 2
      }
    },
    {
      id: "psicologia-002",
      jogo: "psicologia",
      versao: 2,
      status: "revisado",
      ordem_sugerida: 2,
      termo: {
        exibicao: "Refor\xE7o",
        normalizado: "REFORCO",
        tamanho: 7,
        separadores: [],
        classe: "substantivo"
      },
      nivel: 1,
      subtema: "aprendizagem e comportamento",
      tags: [
        "condicionamento operante",
        "manejo de conting\xEAncias"
      ],
      dicas: [
        {
          ordem: 1,
          tipo: "categoria",
          texto: "\xC9 um conceito usado por psic\xF3logos na escola, na cl\xEDnica e no trabalho."
        },
        {
          ordem: 2,
          tipo: "funcao",
          texto: "Entra na orienta\xE7\xE3o a pais sobre birra, hora de dormir e tarefas de casa."
        },
        {
          ordem: 3,
          tipo: "exemplo",
          texto: "Pode acrescentar algo ou retirar algo, e o que conta \xE9 o efeito sobre a frequ\xEAncia da resposta."
        },
        {
          ordem: 4,
          tipo: "contraste",
          texto: "N\xE3o depende da inten\xE7\xE3o: um elogio que n\xE3o aumenta a frequ\xEAncia do comportamento n\xE3o cumpriu esse papel."
        },
        {
          ordem: 5,
          tipo: "detalhe",
          texto: "\xC9 a consequ\xEAncia que aumenta a probabilidade de um comportamento voltar a ocorrer."
        },
        {
          ordem: 6,
          tipo: "quase_entrega",
          texto: "Na fala comum, \xE9 recompensa ou incentivo, embora o sentido t\xE9cnico inclua retirar algo ruim."
        }
      ],
      explicacao: {
        resumo: "Consequ\xEAncia que torna um comportamento mais prov\xE1vel no futuro. Positivo quando acrescenta algo; negativo quando tira algo desagrad\xE1vel.",
        texto: [
          "Refor\xE7o se reconhece pelo efeito. Se a crian\xE7a arruma o quarto, ganha elogio e passa a arrumar mais, o elogio foi refor\xE7o. Se nada muda, n\xE3o foi. O refor\xE7o negativo costuma ser confundido com puni\xE7\xE3o, mas \xE9 o contr\xE1rio: algo desagrad\xE1vel some e o comportamento aumenta. Quem coloca o cinto para o alarme do carro parar est\xE1 sendo refor\xE7ado negativamente.",
          "Na cl\xEDnica, o uso mais estudado \xE9 o manejo de conting\xEAncias na depend\xEAncia qu\xEDmica: cada exame que confirma a abstin\xEAncia rende um pr\xEAmio ou vale. Numa meta-an\xE1lise de 47 compara\xE7\xF5es, o efeito foi moderado, maior para opioides e coca\xEDna do que para tabaco. O efeito diminuiu depois que o tratamento terminou [ref:pmid-17034434]."
        ],
        na_pratica: "Para saber se algo funciona como refor\xE7o, observe se o comportamento ficou mais frequente. Ganhos que dependem do refor\xE7o tendem a cair quando ele acaba; planeje essa transi\xE7\xE3o."
      },
      referencias: [
        "pmid-17034434"
      ],
      motivo_inclusao: "Conceito b\xE1sico de aprendizagem que aparece em terapia comportamental, orienta\xE7\xE3o a pais e tratamento de depend\xEAncia; corrige a confus\xE3o entre refor\xE7o negativo e puni\xE7\xE3o.",
      revisao: {
        criado_em: "2026-12-16",
        revisado_em: "2026-12-17",
        ciclos: [
          3,
          5,
          9,
          12,
          13
        ],
        notas: [
          "ciclo3: escada reescrita; candidatos d1..d4 = 6/3/2/2; dicas 3 e 4 valem tamb\xE9m para puni\xE7\xE3o; a separa\xE7\xE3o fica para a dica 5",
          "ciclo5: dica 1 alargada (resolvido na d1 no ciclo 4); dica 2 abre limites e castigo; dica 3 vale para puni\xE7\xE3o e a 4 separa pelo aumento da frequ\xEAncia; dica 6 sem cognato; d1 admite: puni\xE7\xE3o, empatia, estigma, atitude, v\xEDnculo",
          "ciclo9: s\xF3 reda\xE7\xE3o (ant\xEDteses, vocabul\xE1rio de IA, fechos de efeito); n\xFAmeros, refer\xEAncias e termo sem mudan\xE7a",
          "ciclo12: dicas reescritas como frases completas, com verbo e artigo; conte\xFAdo, termo e refer\xEAncias sem mudan\xE7a",
          "ciclo13: lista de chutes das dicas 1 e 2 e conta do mesmo tamanho; selo do pacote"
        ],
        selo: "4f0b5467c62a"
      },
      ambiguidade: {
        concorrentes: [
          "limite",
          "disciplina",
          "rotina",
          "regula\xE7\xE3o",
          "autocontrole",
          "motiva\xE7\xE3o",
          "puni\xE7\xE3o",
          "recompensa",
          "autonomia",
          "autoestima",
          "v\xEDnculo"
        ],
        mesmo_tamanho: 2
      }
    },
    {
      id: "psicologia-017",
      jogo: "psicologia",
      versao: 1,
      status: "revisado",
      ordem_sugerida: 3,
      termo: {
        exibicao: "Estigma",
        normalizado: "ESTIGMA",
        tamanho: 7,
        separadores: [],
        classe: "substantivo"
      },
      nivel: 1,
      subtema: "psicologia da sa\xFAde",
      tags: [
        "sa\xFAde mental",
        "busca de ajuda",
        "preconceito"
      ],
      dicas: [
        {
          ordem: 1,
          tipo: "categoria",
          texto: "\xC9 um conceito da psicologia social estudado em sa\xFAde."
        },
        {
          ordem: 2,
          tipo: "funcao",
          texto: "Aparece em pesquisas de opini\xE3o p\xFAblica e em campanhas de sa\xFAde."
        },
        {
          ordem: 3,
          tipo: "exemplo",
          texto: "O paciente evita buscar ajuda porque teme ser visto como fraco ou perigoso no trabalho."
        },
        {
          ordem: 4,
          tipo: "contraste",
          texto: "A falta de informa\xE7\xE3o n\xE3o explica tudo, porque entender a base biol\xF3gica dos transtornos n\xE3o reduziu o problema."
        },
        {
          ordem: 5,
          tipo: "detalhe",
          texto: "\xC9 uma marca social negativa que leva a preconceito e discrimina\xE7\xE3o. Pode vir dos outros ou ser internalizada."
        },
        {
          ordem: 6,
          tipo: "quase_entrega",
          texto: "Na Gr\xE9cia antiga, era a marca feita a ferro em escravos e criminosos. Na bot\xE2nica, \xE9 uma parte da flor."
        }
      ],
      explicacao: {
        resumo: "Marca social negativa ligada a uma condi\xE7\xE3o, que gera preconceito e discrimina\xE7\xE3o. Em sa\xFAde mental, faz as pessoas adiarem ou evitarem o tratamento.",
        texto: [
          "Quem tem medo de ser visto como fraco ou louco tende a esconder o que sente e a n\xE3o procurar ajuda. Uma revis\xE3o sistem\xE1tica de 144 estudos, com 90.189 participantes, mostrou que mais estigma se associa a menos busca de ajuda, com efeito pequeno a moderado. Pesaram mais o estigma que a pessoa absorve sobre si mesma e o ligado ao tratamento, e o medo de contar aos outros foi a preocupa\xE7\xE3o mais citada. Jovens, homens, minorias \xE9tnicas, militares e profissionais de sa\xFAde foram os mais afetados [ref:pmid-24569086].",
          "Informar a popula\xE7\xE3o n\xE3o resolveu sozinho. Uma revis\xE3o de tend\xEAncias mostrou que as pessoas passaram a entender melhor a base biol\xF3gica dos transtornos e a aceitar mais a ajuda profissional, mas as atitudes em rela\xE7\xE3o a quem tem um transtorno n\xE3o melhoraram, e \xE0s vezes pioraram [ref:pmid-22242976]."
        ],
        na_pratica: "Profissionais de sa\xFAde est\xE3o entre os que o estigma mais afasta do tratamento. Ao atender um colega, pergunte sobre o medo de exposi\xE7\xE3o; explicar a biologia do transtorno n\xE3o basta para reduzir o preconceito."
      },
      referencias: [
        "pmid-24569086",
        "pmid-22242976"
      ],
      motivo_inclusao: "Barreira de acesso presente em todo servi\xE7o de sa\xFAde mental; os dados mostram que informar sobre biologia n\xE3o basta.",
      revisao: {
        criado_em: "2026-12-16",
        revisado_em: "2026-12-17",
        ciclos: [
          3,
          5,
          12,
          13
        ],
        notas: [
          "ciclo3: escada reescrita; candidatos d1..d4 = 6/3/2/1; atitude e segredo (7) ficam at\xE9 a dica 3; defini\xE7\xE3o na dica 5",
          "ciclo5: dica 2 sem busca de tratamento, que fechava; dica 4 sem a f\xF3rmula n\xE3o \xE9 s\xF3; na_pratica diz como os profissionais s\xE3o afetados; d1 admite: atitude, empatia, suporte, v\xEDnculo, racismo",
          "ciclo12: dicas reescritas como frases completas, com verbo e artigo; conte\xFAdo, termo e refer\xEAncias sem mudan\xE7a",
          "ciclo13: lista de chutes das dicas 1 e 2 e conta do mesmo tamanho; selo do pacote"
        ],
        selo: "045ee5407724"
      },
      ambiguidade: {
        concorrentes: [
          "preconceito",
          "discrimina\xE7\xE3o",
          "estere\xF3tipo",
          "r\xF3tulo",
          "vergonha",
          "exclus\xE3o",
          "atitude",
          "cren\xE7a",
          "tabu",
          "racismo",
          "segrega\xE7\xE3o"
        ],
        mesmo_tamanho: 2
      }
    },
    {
      id: "psicologia-033",
      jogo: "psicologia",
      versao: 1,
      status: "revisado",
      termo: {
        exibicao: "Burnout",
        normalizado: "BURNOUT",
        tamanho: 7,
        separadores: [],
        classe: "substantivo"
      },
      nivel: 1,
      subtema: "sa\xFAde do trabalhador",
      tags: [
        "trabalho",
        "profissionais de sa\xFAde"
      ],
      dicas: [
        {
          ordem: 1,
          tipo: "categoria",
          texto: "\xC9 um problema de sa\xFAde mental ligado ao trabalho."
        },
        {
          ordem: 2,
          tipo: "funcao",
          texto: "\xC9 estudado sobretudo em profiss\xF5es de cuidado, como sa\xFAde e educa\xE7\xE3o."
        },
        {
          ordem: 3,
          tipo: "exemplo",
          texto: "Profissionais de sa\xFAde mental tamb\xE9m passam por isso, sobretudo com pacientes dif\xEDceis ou violentos."
        },
        {
          ordem: 4,
          tipo: "contraste",
          texto: "Al\xE9m do cansa\xE7o, envolve distanciamento c\xEDnico do trabalho e sensa\xE7\xE3o de pouca efic\xE1cia."
        },
        {
          ordem: 5,
          tipo: "detalhe",
          texto: "\xC9 uma s\xEDndrome de esgotamento profissional descrita e medida por Christina Maslach."
        },
        {
          ordem: 6,
          tipo: "quase_entrega",
          texto: "\xC9 a palavra inglesa usada no Brasil para o esgotamento profissional."
        }
      ],
      explicacao: {
        resumo: "Desgaste ligado ao trabalho, com tr\xEAs marcas: exaust\xE3o, distanciamento c\xEDnico das pessoas e da tarefa e sensa\xE7\xE3o de render pouco.",
        texto: [
          "N\xE3o \xE9 s\xF3 cansa\xE7o. A pessoa com burnout se sente esgotada, passa a tratar o trabalho e as pessoas com frieza ou ironia e sente que nada do que faz adianta. O tema \xE9 estudado h\xE1 d\xE9cadas, com question\xE1rios e modelos pr\xF3prios, sobretudo em profiss\xF5es de cuidado, em especial na sa\xFAde. Profissionais de sa\xFAde mental enfrentam ainda estressores pr\xF3prios, como atender pacientes dif\xEDceis ou violentos [ref:pmid-27265691].",
          "H\xE1 debates abertos: a rela\xE7\xE3o do burnout com transtornos mentais, a tentativa de reduzi-lo s\xF3 \xE0 exaust\xE3o e a falta de estudos que testem formas de tratar ou prevenir o problema. Como a meta costuma ser voltar a trabalhar bem, ainda falta saber quais estrat\xE9gias funcionam melhor [ref:pmid-27265691]."
        ],
        na_pratica: "Ao avaliar esgotamento, pergunte sobre exaust\xE3o, cinismo e sensa\xE7\xE3o de render pouco, e olhe tamb\xE9m para como o trabalho est\xE1 organizado, n\xE3o s\xF3 para a pessoa."
      },
      referencias: [
        "pmid-27265691"
      ],
      motivo_inclusao: "Tema frequente entre profissionais de sa\xFAde e no consult\xF3rio; ensina as tr\xEAs dimens\xF5es al\xE9m do cansa\xE7o.",
      revisao: {
        criado_em: "2026-12-17",
        revisado_em: "2026-12-17",
        ciclos: [
          13
        ],
        notas: [
          "ciclo13: desafio novo, escrito com a regra do tamanho; refer\xEAncia conferida no PubMed"
        ],
        selo: "de15e7c92691"
      },
      ambiguidade: {
        concorrentes: [
          "estresse",
          "ass\xE9dio",
          "exaust\xE3o",
          "ansiedade",
          "depress\xE3o",
          "cansa\xE7o",
          "esgotamento",
          "fadiga",
          "ins\xF4nia",
          "absente\xEDsmo",
          "des\xE2nimo"
        ],
        mesmo_tamanho: 3
      },
      ordem_sugerida: 4
    },
    {
      id: "psicologia-032",
      jogo: "psicologia",
      versao: 2,
      status: "revisado",
      termo: {
        exibicao: "Reca\xEDda",
        normalizado: "RECAIDA",
        tamanho: 7,
        separadores: [],
        classe: "substantivo"
      },
      nivel: 2,
      subtema: "psicoterapias e rela\xE7\xE3o terap\xEAutica",
      tags: [
        "depend\xEAncia qu\xEDmica",
        "depress\xE3o",
        "manuten\xE7\xE3o"
      ],
      dicas: [
        {
          ordem: 1,
          tipo: "categoria",
          texto: "\xC9 um conceito da cl\xEDnica de condi\xE7\xF5es cr\xF4nicas e de longa dura\xE7\xE3o."
        },
        {
          ordem: 2,
          tipo: "funcao",
          texto: "\xC9 tema central em programas para depend\xEAncia qu\xEDmica e em grupos de ajuda m\xFAtua."
        },
        {
          ordem: 3,
          tipo: "exemplo",
          texto: "Depois de tr\xEAs meses sem beber, a pessoa volta ao padr\xE3o antigo de consumo ap\xF3s uma festa."
        },
        {
          ordem: 4,
          tipo: "contraste",
          texto: "\xC9 o retorno ao padr\xE3o anterior. Um lapso isolado, como um \xFAnico cigarro, fica de fora."
        },
        {
          ordem: 5,
          tipo: "detalhe",
          texto: "\xC9 a volta dos sintomas ou do uso ap\xF3s melhora. Em ensaios cl\xEDnicos, manter o antidepressivo baixou a taxa de 41% para 18%."
        },
        {
          ordem: 6,
          tipo: "quase_entrega",
          texto: "Em ingl\xEAs, o nome \xE9 relapse. Marlatt e Gordon criaram um modelo de preven\xE7\xE3o com esse nome."
        }
      ],
      explicacao: {
        resumo: "A volta dos sintomas ou do uso depois de um per\xEDodo de melhora. \xC9 esperada em problemas cr\xF4nicos e define quanto tempo o tratamento e o acompanhamento precisam durar.",
        texto: [
          "Melhorar n\xE3o \xE9 o mesmo que estar livre do problema. Na depress\xE3o, uma revis\xE3o sistem\xE1tica de 31 ensaios cl\xEDnicos randomizados, com 4.410 pessoas que tinham respondido ao antidepressivo, comparou continuar com parar o rem\xE9dio. Continuar reduziu as chances de reca\xEDda em 70%: 41% dos que receberam placebo tiveram reca\xEDda, contra 18% dos que seguiram com o medicamento [ref:pmid-12606176].",
          "Na depend\xEAncia de \xE1lcool e outras drogas, uma revis\xE3o comparou o quadro com diabetes tipo 2, hipertens\xE3o e asma e encontrou taxas parecidas de ades\xE3o ao rem\xE9dio e de reca\xEDda. Mesmo assim, a depend\xEAncia costuma ser tratada como problema de curto prazo. Os autores mostram que acompanhamento prolongado, com manejo da medica\xE7\xE3o e monitoramento cont\xEDnuo, traz benef\xEDcio duradouro [ref:pmid-11015800]."
        ],
        na_pratica: "Reca\xEDda depois de um tratamento que funcionou \xE9 comum, como em outras doen\xE7as cr\xF4nicas. Planeje manuten\xE7\xE3o e acompanhamento desde o in\xEDcio, sobretudo em quem tem risco alto."
      },
      referencias: [
        "pmid-12606176",
        "pmid-11015800"
      ],
      motivo_inclusao: "Conceito central na depend\xEAncia qu\xEDmica e na depress\xE3o; ensina a tratar o transtorno como cr\xF4nico e a planejar a manuten\xE7\xE3o.",
      revisao: {
        criado_em: "2026-12-16",
        revisado_em: "2026-12-17",
        ciclos: [
          3,
          5,
          9,
          12,
          13
        ],
        notas: [
          "ciclo3: escada reescrita; candidatos d1..d4 = 5/3/1/1; dica 1 sem depend\xEAncia e depress\xE3o; defini\xE7\xE3o na dica 5",
          "ciclo5: dica 5 corrigida (IMPRECISA: 70% era redu\xE7\xE3o de odds; risco caiu de 41% para 18%); dica 2 deixa fissura e estigma; d1 admite: estigma, cuidado, suporte, v\xEDnculo, fissura",
          "ciclo9: s\xF3 reda\xE7\xE3o (ant\xEDteses, vocabul\xE1rio de IA, fechos de efeito); n\xFAmeros, refer\xEAncias e termo sem mudan\xE7a",
          "ciclo12: dicas reescritas como frases completas, com verbo e artigo; conte\xFAdo, termo e refer\xEAncias sem mudan\xE7a",
          "ciclo13: lista de chutes das dicas 1 e 2 e conta do mesmo tamanho; selo do pacote"
        ],
        selo: "6bbc6eb3409e"
      },
      ordem_sugerida: 5,
      ambiguidade: {
        concorrentes: [
          "abstin\xEAncia",
          "lapso",
          "fissura",
          "toler\xE2ncia",
          "depend\xEAncia",
          "remiss\xE3o",
          "cronicidade",
          "ades\xE3o",
          "motiva\xE7\xE3o",
          "reincid\xEAncia",
          "manuten\xE7\xE3o",
          "estigma"
        ],
        mesmo_tamanho: 2
      }
    },
    {
      id: "psicologia-029",
      jogo: "psicologia",
      versao: 2,
      status: "revisado",
      ordem_sugerida: 6,
      termo: {
        exibicao: "Perfeccionismo",
        normalizado: "PERFECCIONISMO",
        tamanho: 14,
        separadores: [],
        classe: "substantivo"
      },
      nivel: 3,
      subtema: "personalidade e desenvolvimento",
      tags: [
        "transdiagn\xF3stico",
        "coortes"
      ],
      dicas: [
        {
          ordem: 1,
          tipo: "categoria",
          texto: "\xC9 um tra\xE7o estudado tanto pela psicologia da personalidade quanto pela cl\xEDnica."
        },
        {
          ordem: 2,
          tipo: "funcao",
          texto: "Aparece em estudos com universit\xE1rios, atletas e profissionais de sa\xFAde, medido por escalas de v\xE1rias dimens\xF5es."
        },
        {
          ordem: 3,
          tipo: "exemplo",
          texto: "Uma estudante refaz o mesmo slide dez vezes porque nenhuma vers\xE3o parece boa o bastante."
        },
        {
          ordem: 4,
          tipo: "contraste",
          texto: "Inclui autocr\xEDtica, mas o centro s\xE3o padr\xF5es altos demais e medo de errar."
        },
        {
          ordem: 5,
          tipo: "detalhe",
          texto: "\xC9 a busca de padr\xF5es excessivamente altos, com autocr\xEDtica dura, e pode ser socialmente prescrita."
        },
        {
          ordem: 6,
          tipo: "quase_entrega",
          texto: "\xC9 o tra\xE7o de quem n\xE3o aceita nada abaixo do impec\xE1vel."
        }
      ],
      explicacao: {
        resumo: "Tra\xE7o de quem se cobra padr\xF5es alt\xEDssimos e avalia o pr\xF3prio desempenho com dureza. Aparece associado a v\xE1rios transtornos mentais.",
        texto: [
          "Querer fazer bem feito n\xE3o \xE9 problema. O perfeccionismo tem duas faces: buscar padr\xF5es muito altos e viver com medo de errar e de ser julgado. Uma meta-an\xE1lise de 284 estudos olhou para as duas e encontrou associa\xE7\xE3o de ambas com depress\xE3o, ansiedade, transtorno obsessivo-compulsivo, transtornos alimentares, autoles\xE3o e idea\xE7\xE3o suicida. Por isso o tra\xE7o \xE9 visto como um fator que atravessa v\xE1rios diagn\xF3sticos [ref:pmid-28026869].",
          "E ele parece estar crescendo. Numa meta-an\xE1lise de 164 amostras, com 41.641 universit\xE1rios dos Estados Unidos, do Canad\xE1 e do Reino Unido, de 1989 a 2016, as tr\xEAs formas medidas aumentaram. O maior aumento foi na sensa\xE7\xE3o de que os outros exigem cada vez mais de n\xF3s [ref:pmid-29283599]."
        ],
        na_pratica: "Pergunte de onde vem a cobran\xE7a: da pr\xF3pria pessoa ou do que ela acha que os outros esperam. As duas faces se associam a sofrimento, at\xE9 a que parece mais produtiva."
      },
      referencias: [
        "pmid-28026869",
        "pmid-29283599"
      ],
      motivo_inclusao: "Tra\xE7o frequente em estudantes e profissionais de sa\xFAde, com papel em v\xE1rios transtornos; os dados de coorte mostram tend\xEAncia de alta.",
      revisao: {
        criado_em: "2026-12-16",
        revisado_em: "2026-12-17",
        ciclos: [
          3,
          5,
          7,
          9,
          12,
          13
        ],
        notas: [
          "ciclo3: escada reescrita; candidatos d1..d4 = 5/3/2/1; procrastina\xE7\xE3o e autocriticismo (14) ficam at\xE9 a dica 3 ou 4",
          "ciclo5: dica 1 alargada (resolvido na d1 no ciclo 4); dica 2 sem escalas multidimensionais; dica 3 sem prazo perdido, que apontava para procrastina\xE7\xE3o; d1 admite: autocriticismo, irritabilidade, procrastina\xE7\xE3o, culpabiliza\xE7\xE3o, hiperatividade",
          "ciclo7: dica 1 reescrita depois do teste cego do ciclo 6 (leitura final)",
          "ciclo9: s\xF3 reda\xE7\xE3o (ant\xEDteses, vocabul\xE1rio de IA, fechos de efeito); n\xFAmeros, refer\xEAncias e termo sem mudan\xE7a",
          "ciclo12: dicas reescritas como frases completas, com verbo e artigo; conte\xFAdo, termo e refer\xEAncias sem mudan\xE7a",
          "ciclo13: lista de chutes das dicas 1 e 2 e conta do mesmo tamanho; selo do pacote"
        ],
        selo: "fa6ae7005bc8"
      },
      ambiguidade: {
        concorrentes: [
          "neuroticismo",
          "conscienciosidade",
          "narcisismo",
          "autocr\xEDtica",
          "ansiedade",
          "impulsividade",
          "extrovers\xE3o",
          "resili\xEAncia",
          "rigidez",
          "obsessividade",
          "otimismo",
          "irritabilidade"
        ],
        mesmo_tamanho: 1
      }
    },
    {
      id: "psicologia-023",
      jogo: "psicologia",
      versao: 2,
      status: "revisado",
      ordem_sugerida: 7,
      termo: {
        exibicao: "Esquiva",
        normalizado: "ESQUIVA",
        tamanho: 7,
        separadores: [],
        classe: "substantivo"
      },
      nivel: 2,
      subtema: "aprendizagem e comportamento",
      tags: [
        "ansiedade",
        "refor\xE7o negativo",
        "exposi\xE7\xE3o"
      ],
      dicas: [
        {
          ordem: 1,
          tipo: "categoria",
          texto: "\xC9 um conceito da an\xE1lise do comportamento com uso direto na cl\xEDnica."
        },
        {
          ordem: 2,
          tipo: "funcao",
          texto: "Aparece na formula\xE7\xE3o de casos em terapia cognitivo-comportamental."
        },
        {
          ordem: 3,
          tipo: "exemplo",
          texto: "Traz al\xEDvio imediato, e \xE9 esse al\xEDvio que faz o comportamento se repetir."
        },
        {
          ordem: 4,
          tipo: "contraste",
          texto: "Difere da fuga, que interrompe algo aversivo j\xE1 presente. Aqui o contato com o temido nem come\xE7a."
        },
        {
          ordem: 5,
          tipo: "detalhe",
          texto: "\xC9 o comportamento que impede o contato com um est\xEDmulo temido, de modo que ele nem chega a acontecer."
        },
        {
          ordem: 6,
          tipo: "quase_entrega",
          texto: "No boxe, \xE9 o movimento de tronco que desvia do golpe sem bloquear."
        }
      ],
      explicacao: {
        resumo: "Comportamento que evita o contato com aquilo que se teme. Traz al\xEDvio na hora e, por isso, tende a se repetir e a manter a ansiedade viva.",
        texto: [
          "Quem tem medo de elevador e sobe sempre de escada sente al\xEDvio na hora. O problema \xE9 que nunca descobre que o elevador era seguro, e o medo continua igual. Na vis\xE3o cl\xE1ssica, a esquiva \xE9 uma resposta mal adaptada ao medo excessivo e ajuda a manter os transtornos de ansiedade. Por isso a terapia de exposi\xE7\xE3o pede contato repetido e prolongado com o que se teme, sem fugir nem usar comportamentos de seguran\xE7a [ref:pmid-29550689].",
          "Hofmann e Hay prop\xF5em um olhar mais equilibrado. Em algumas situa\xE7\xF5es, evitar funciona como estrat\xE9gia de enfrentamento: d\xE1 \xE0 pessoa sensa\xE7\xE3o de controle sobre a amea\xE7a e pode at\xE9 ajudar no tratamento. O que decide \xE9 a fun\xE7\xE3o do comportamento [ref:pmid-29550689]. \xC9 uma proposta te\xF3rica de artigo de revis\xE3o, que ainda precisa ser testada em ensaios cl\xEDnicos."
        ],
        na_pratica: "Antes de pedir que o paciente largue todo comportamento de seguran\xE7a, pergunte para que ele serve. Se impede o teste do medo, \xE9 alvo; se d\xE1 controle para avan\xE7ar, pode ser um degrau."
      },
      referencias: [
        "pmid-29550689"
      ],
      motivo_inclusao: "Mecanismo de manuten\xE7\xE3o da ansiedade citado em toda formula\xE7\xE3o de TCC; a revis\xE3o mostra que a fun\xE7\xE3o importa mais que a forma.",
      revisao: {
        criado_em: "2026-12-16",
        revisado_em: "2026-12-17",
        ciclos: [
          3,
          5,
          9,
          12,
          13
        ],
        notas: [
          "ciclo3: escada reescrita; candidatos d1..d4 = 5/3/2/1; exemplo do metr\xF4 saiu; dica 3 deixa refor\xE7o e avers\xE3o em jogo",
          "ciclo5: dica 2 sem p\xE2nico e fobias, que fechavam; d1 admite: refor\xE7o, puni\xE7\xE3o, avers\xE3o, reflexo, esquema",
          "ciclo9: s\xF3 reda\xE7\xE3o (ant\xEDteses, vocabul\xE1rio de IA, fechos de efeito); n\xFAmeros, refer\xEAncias e termo sem mudan\xE7a",
          "ciclo12: dicas reescritas como frases completas, com verbo e artigo; conte\xFAdo, termo e refer\xEAncias sem mudan\xE7a",
          "ciclo13: lista de chutes das dicas 1 e 2 e conta do mesmo tamanho; selo do pacote"
        ],
        selo: "dbedd7140423"
      },
      ambiguidade: {
        concorrentes: [
          "refor\xE7o",
          "puni\xE7\xE3o",
          "fuga",
          "extin\xE7\xE3o",
          "exposi\xE7\xE3o",
          "evita\xE7\xE3o",
          "modelagem",
          "conting\xEAncia",
          "ansiedade",
          "compuls\xE3o",
          "generaliza\xE7\xE3o"
        ],
        mesmo_tamanho: 2
      }
    },
    {
      id: "psicologia-007",
      jogo: "psicologia",
      versao: 2,
      status: "revisado",
      ordem_sugerida: 8,
      termo: {
        exibicao: "Autoefic\xE1cia",
        normalizado: "AUTOEFICACIA",
        tamanho: 12,
        separadores: [],
        classe: "substantivo"
      },
      nivel: 2,
      subtema: "psicologia da sa\xFAde",
      tags: [
        "mudan\xE7a de comportamento",
        "Bandura"
      ],
      dicas: [
        {
          ordem: 1,
          tipo: "categoria",
          texto: "\xC9 um construto psicol\xF3gico medido em pesquisas com estudantes, pacientes e trabalhadores."
        },
        {
          ordem: 2,
          tipo: "funcao",
          texto: "Aparece em programas de atividade f\xEDsica, reeduca\xE7\xE3o alimentar e controle do diabetes."
        },
        {
          ordem: 3,
          tipo: "exemplo",
          texto: "O paciente sabe que deve caminhar, mas duvida que consiga manter a rotina, e essa d\xFAvida antecipa o abandono."
        },
        {
          ordem: 4,
          tipo: "contraste",
          texto: "Difere da expectativa de resultado: crer que caminhar ajuda e crer que se consegue caminhar s\xE3o cren\xE7as distintas."
        },
        {
          ordem: 5,
          tipo: "detalhe",
          texto: "\xC9 a cren\xE7a da pessoa na pr\xF3pria capacidade de executar a a\xE7\xE3o necess\xE1ria para chegar a um resultado."
        },
        {
          ordem: 6,
          tipo: "quase_entrega",
          texto: "Vem da teoria social cognitiva de Albert Bandura, de 1977. Na fala comum, \xE9 acreditar que d\xE1 conta."
        }
      ],
      explicacao: {
        resumo: "A cren\xE7a de que se consegue fazer aquilo que leva a um resultado. Proposta por Bandura em 1977, aparece em quase todo modelo de mudan\xE7a de comportamento em sa\xFAde.",
        texto: [
          "Saber que precisa caminhar todo dia \xE9 uma coisa; acreditar que vai conseguir encaixar a caminhada na rotina \xE9 outra. Essa segunda cren\xE7a \xE9 a autoefic\xE1cia. Bandura apresentou o conceito como base de uma teoria para explicar a mudan\xE7a de comportamento [ref:pmid-847061]. Por d\xE9cadas, a evid\xEAncia a favor veio sobretudo de correla\xE7\xF5es, que n\xE3o mostram se mudar a cren\xE7a muda o comportamento [ref:pmid-27280365].",
          "Uma meta-an\xE1lise de 204 experimentos enfrentou essa d\xFAvida e incluiu s\xF3 estudos que mudaram a cren\xE7a por sorteio. Aumentar a autoefic\xE1cia mudou a inten\xE7\xE3o de forma moderada e o comportamento de forma pequena a moderada, um pouco mais do que mudar atitudes ou normas sociais [ref:pmid-27280365]."
        ],
        na_pratica: "Al\xE9m de explicar por que mudar, pergunte de 0 a 10 quanto a pessoa se sente capaz de fazer. Nota baixa mostra onde a interven\xE7\xE3o precisa atuar antes de cobrar ades\xE3o."
      },
      referencias: [
        "pmid-847061",
        "pmid-27280365"
      ],
      motivo_inclusao: "Construto presente em quase todo modelo de comportamento em sa\xFAde e em escalas de pesquisa; a meta-an\xE1lise experimental mostra que mexer nele muda conduta.",
      revisao: {
        criado_em: "2026-12-16",
        revisado_em: "2026-12-17",
        ciclos: [
          3,
          5,
          9,
          12,
          13
        ],
        notas: [
          "ciclo3: escada reescrita; candidatos d1..d4 = 6/3/2/1; dica 2 deixa autocontrole e ambival\xEAncia em jogo; defini\xE7\xE3o na dica 5",
          "ciclo5: dica 1 alargada e sem atletas (resolvido na d1 no ciclo 4); dica 2 sem a r\xE9gua de 0 a 10; dica 6 sem cognato; d1 admite: autocontrole, autoconceito, ambival\xEAncia, neuroticismo, desesperan\xE7a",
          "ciclo9: s\xF3 reda\xE7\xE3o (ant\xEDteses, vocabul\xE1rio de IA, fechos de efeito); n\xFAmeros, refer\xEAncias e termo sem mudan\xE7a",
          "ciclo12: dicas reescritas como frases completas, com verbo e artigo; conte\xFAdo, termo e refer\xEAncias sem mudan\xE7a",
          "ciclo13: lista de chutes das dicas 1 e 2 e conta do mesmo tamanho; selo do pacote"
        ],
        selo: "8cdacccae617"
      },
      ambiguidade: {
        concorrentes: [
          "motiva\xE7\xE3o",
          "autoestima",
          "autocontrole",
          "ades\xE3o",
          "autoconfian\xE7a",
          "resili\xEAncia",
          "otimismo",
          "estresse",
          "expectativa",
          "engajamento",
          "autonomia",
          "determina\xE7\xE3o"
        ],
        mesmo_tamanho: 2
      }
    },
    {
      id: "psicologia-034",
      jogo: "psicologia",
      versao: 1,
      status: "revisado",
      termo: {
        exibicao: "Motiva\xE7\xE3o",
        normalizado: "MOTIVACAO",
        tamanho: 9,
        separadores: [],
        classe: "substantivo"
      },
      nivel: 1,
      subtema: "teoria da autodetermina\xE7\xE3o",
      tags: [
        "mudan\xE7a de comportamento",
        "ades\xE3o"
      ],
      dicas: [
        {
          ordem: 1,
          tipo: "categoria",
          texto: "\xC9 um conceito estudado pela psicologia."
        },
        {
          ordem: 2,
          tipo: "funcao",
          texto: "Aparece em pesquisas sobre escola, trabalho, esporte e tratamento de sa\xFAde."
        },
        {
          ordem: 3,
          tipo: "exemplo",
          texto: "Pode vir do prazer da pr\xF3pria atividade ou de recompensas e press\xF5es de fora."
        },
        {
          ordem: 4,
          tipo: "contraste",
          texto: "Diferente do h\xE1bito, que segue no autom\xE1tico, explica por que a pessoa come\xE7a e persiste."
        },
        {
          ordem: 5,
          tipo: "detalhe",
          texto: "A teoria da autodetermina\xE7\xE3o liga essa for\xE7a a tr\xEAs necessidades psicol\xF3gicas b\xE1sicas."
        },
        {
          ordem: 6,
          tipo: "quase_entrega",
          texto: "Na forma intr\xEDnseca, a pessoa faz algo pelo interesse que a tarefa desperta."
        }
      ],
      explicacao: {
        resumo: "O que leva a pessoa a come\xE7ar uma a\xE7\xE3o e a mant\xEA-la. Pode vir do interesse pela pr\xF3pria atividade ou de press\xF5es e recompensas de fora.",
        texto: [
          "H\xE1 quem pratique viol\xE3o porque gosta e h\xE1 quem pratique s\xF3 porque os pais mandam. A teoria da autodetermina\xE7\xE3o estuda essa diferen\xE7a. Ela parte da observa\xE7\xE3o de que as pessoas podem ser ativas e engajadas ou passivas e desligadas, em boa parte conforme o ambiente em que vivem, e investiga o que fortalece ou enfraquece a motiva\xE7\xE3o que vem de dentro [ref:pmid-11392867].",
          "Os estudos levaram a propor tr\xEAs necessidades psicol\xF3gicas b\xE1sicas: sentir-se capaz, sentir que escolhe e sentir-se ligado aos outros. Quando atendidas, a motiva\xE7\xE3o e a sa\xFAde mental melhoram; quando frustradas, as duas caem. A teoria foi aplicada a sa\xFAde, educa\xE7\xE3o, trabalho, esporte e psicoterapia [ref:pmid-11392867]."
        ],
        na_pratica: "Ao propor uma mudan\xE7a ao paciente, ofere\xE7a escolha, explique o porqu\xEA e reconhe\xE7a o progresso. Pela teoria, controle e press\xE3o enfraquecem a motiva\xE7\xE3o."
      },
      referencias: [
        "pmid-11392867"
      ],
      motivo_inclusao: "Base da conversa sobre mudan\xE7a de comportamento em qualquer \xE1rea da sa\xFAde.",
      revisao: {
        criado_em: "2026-12-17",
        revisado_em: "2026-12-17",
        ciclos: [
          13
        ],
        notas: [
          "ciclo13: desafio novo, escrito com a regra do tamanho; refer\xEAncia conferida no PubMed"
        ],
        selo: "46169e678718"
      },
      ambiguidade: {
        concorrentes: [
          "autoestima",
          "desempenho",
          "engajamento",
          "aprendizagem",
          "ansiedade",
          "lideran\xE7a",
          "disciplina",
          "autonomia",
          "resili\xEAncia",
          "ades\xE3o",
          "aten\xE7\xE3o",
          "satisfa\xE7\xE3o",
          "estresse"
        ],
        mesmo_tamanho: 3
      },
      ordem_sugerida: 9
    },
    {
      id: "psicologia-030",
      jogo: "psicologia",
      versao: 2,
      status: "revisado",
      ordem_sugerida: 10,
      termo: {
        exibicao: "Desesperan\xE7a",
        normalizado: "DESESPERANCA",
        tamanho: 12,
        separadores: [],
        classe: "substantivo"
      },
      nivel: 3,
      subtema: "emo\xE7\xE3o e psicopatologia",
      tags: [
        "suic\xEDdio",
        "depress\xE3o",
        "predi\xE7\xE3o"
      ],
      dicas: [
        {
          ordem: 1,
          tipo: "categoria",
          texto: "\xC9 um construto cognitivo estudado na psicologia cl\xEDnica."
        },
        {
          ordem: 2,
          tipo: "funcao",
          texto: "Entra na avalia\xE7\xE3o cl\xEDnica de pacientes com depress\xE3o, durante a entrevista."
        },
        {
          ordem: 3,
          tipo: "exemplo",
          texto: "O paciente diz que n\xE3o adianta tentar outro tratamento porque a vida dele nunca vai ter jeito."
        },
        {
          ordem: 4,
          tipo: "contraste",
          texto: "Ao contr\xE1rio da tristeza, \xE9 uma expectativa sobre o futuro e pode persistir mesmo quando o humor melhora."
        },
        {
          ordem: 5,
          tipo: "detalhe",
          texto: "\xC9 a expectativa negativa e generalizada sobre o futuro. Aaron Beck criou uma escala para medir isso."
        },
        {
          ordem: 6,
          tipo: "quase_entrega",
          texto: "\xC9 o estado de quem acha que nada vai melhorar, fa\xE7a o que fizer."
        }
      ],
      explicacao: {
        resumo: "A expectativa de que o futuro ser\xE1 ruim e de que nada vai mudar. Faz parte do modelo cognitivo da depress\xE3o de Beck e \xE9 estudada como fator de risco para suic\xEDdio.",
        texto: [
          "Na desesperan\xE7a, a pessoa n\xE3o v\xEA sa\xEDda: acha que as coisas v\xE3o continuar mal e que tentar n\xE3o adianta. Por isso ela \xE9 estudada como sinal de risco de suic\xEDdio. Uma meta-an\xE1lise de estudos que acompanharam pessoas ao longo do tempo, publicados de 1971 a 2014, encontrou que a desesperan\xE7a e a depress\xE3o quase dobram a chance de idea\xE7\xE3o suicida (raz\xE3o de chances 1,96), aumentam a de tentativa (1,63) e menos ainda a de morte por suic\xEDdio (1,33). A associa\xE7\xE3o foi mais fraca que o esperado e diminuiu ap\xF3s corrigir o vi\xE9s de publica\xE7\xE3o [ref:pmid-29587888].",
          "Isso mostra a diferen\xE7a entre fator de risco e ferramenta de previs\xE3o: associa\xE7\xF5es desse tamanho n\xE3o permitem prever quem vai tentar ou morrer. Os autores tamb\xE9m apontam limita\xE7\xF5es de m\xE9todo comuns aos estudos [ref:pmid-29587888]."
        ],
        na_pratica: "Pergunte sempre sobre desesperan\xE7a, sem us\xE1-la como teste que decide o risco sozinha. Avaliar o risco de suic\xEDdio pede um olhar cl\xEDnico amplo."
      },
      referencias: [
        "pmid-29587888"
      ],
      motivo_inclusao: "Construto cl\xE1ssico na avalia\xE7\xE3o de risco de suic\xEDdio; os n\xFAmeros mostram por que um escore sozinho n\xE3o prediz o desfecho.",
      revisao: {
        criado_em: "2026-12-16",
        revisado_em: "2026-12-17",
        ciclos: [
          3,
          5,
          7,
          9,
          12,
          13
        ],
        notas: [
          "ciclo3: escada reescrita; candidatos d1..d4 = 5/3/1/1; dica 1 sem suic\xEDdio; n\xFAmero de itens da escala de Beck saiu (n\xE3o est\xE1 na explica\xE7\xE3o)",
          "ciclo5: dica 2 sem risco de suic\xEDdio; dica 6 sem a palavra final do termo; d1 admite: metacogni\xE7\xE3o, autoconceito, ambival\xEAncia, autoefic\xE1cia, mentaliza\xE7\xE3o",
          "ciclo7: tom ajustado na leitura final (f\xF3rmula repetida ou paralelismo negativo)",
          "ciclo9: s\xF3 reda\xE7\xE3o (ant\xEDteses, vocabul\xE1rio de IA, fechos de efeito); n\xFAmeros, refer\xEAncias e termo sem mudan\xE7a",
          "ciclo12: dicas reescritas como frases completas, com verbo e artigo; conte\xFAdo, termo e refer\xEAncias sem mudan\xE7a",
          "ciclo13: lista de chutes das dicas 1 e 2 e conta do mesmo tamanho; selo do pacote"
        ],
        selo: "77d5dbafbea5"
      },
      ambiguidade: {
        concorrentes: [
          "pessimismo",
          "rumina\xE7\xE3o",
          "culpa",
          "desamparo",
          "autocr\xEDtica",
          "anedonia",
          "catastrofiza\xE7\xE3o",
          "idea\xE7\xE3o",
          "negativismo",
          "inutilidade",
          "negatividade",
          "desmotiva\xE7\xE3o"
        ],
        mesmo_tamanho: 2
      }
    },
    {
      id: "psicologia-012",
      jogo: "psicologia",
      versao: 3,
      status: "revisado",
      ordem_sugerida: 11,
      termo: {
        exibicao: "Ancoragem",
        normalizado: "ANCORAGEM",
        tamanho: 9,
        separadores: [],
        classe: "substantivo"
      },
      nivel: 2,
      subtema: "cogni\xE7\xE3o",
      tags: [
        "julgamento",
        "racioc\xEDnio cl\xEDnico",
        "vieses cognitivos"
      ],
      dicas: [
        {
          ordem: 1,
          tipo: "categoria",
          texto: "\xC9 um fen\xF4meno estudado pela psicologia experimental, em laborat\xF3rio e na vida real."
        },
        {
          ordem: 2,
          tipo: "funcao",
          texto: "Aparece em estudos sobre negocia\xE7\xE3o de pre\xE7os, laudos periciais e passagem de plant\xE3o."
        },
        {
          ordem: 3,
          tipo: "exemplo",
          texto: "Atinge leigos e especialistas e acontece mesmo quando o primeiro n\xFAmero \xE9 claramente aleat\xF3rio."
        },
        {
          ordem: 4,
          tipo: "contraste",
          texto: "Difere da disponibilidade, que depende da facilidade de lembrar casos parecidos. Aqui o erro vem do ponto de partida."
        },
        {
          ordem: 5,
          tipo: "detalhe",
          texto: "Um valor ou uma primeira impress\xE3o vira ponto de partida, e o ajuste a partir dele fica insuficiente."
        },
        {
          ordem: 6,
          tipo: "quase_entrega",
          texto: "O nome vem da imagem do navio preso ao fundo do mar, que s\xF3 se afasta at\xE9 onde a amarra deixa."
        }
      ],
      explicacao: {
        resumo: "Tend\xEAncia de partir de um primeiro valor ou impress\xE3o e ajustar pouco a partir dele. Atinge leigos e especialistas.",
        texto: [
          "Se o vendedor anuncia um carro por 80 mil, uma oferta de 70 mil parece boa, mesmo que o carro valha 60 mil. O primeiro n\xFAmero vira \xE2ncora. Tversky e Kahneman descreveram esse ajuste a partir de um valor inicial como um dos tr\xEAs atalhos mentais usados para julgar sob incerteza. Como os outros, economiza esfor\xE7o e costuma funcionar, mas gera erros sistem\xE1ticos e previs\xEDveis [ref:pmid-17835457].",
          "Na medicina, uma revis\xE3o sistem\xE1tica de 20 estudos com 6.810 m\xE9dicos encontrou a ancoragem entre os vieses associados a erro diagn\xF3stico, ao lado do excesso de confian\xE7a e do vi\xE9s de disponibilidade. A evid\xEAncia ainda \xE9 limitada: 60% dos estudos foram de baixa qualidade e s\xF3 dois mediram o efeito nos pacientes [ref:pmid-27809908]."
        ],
        na_pratica: "Na passagem de plant\xE3o, o primeiro diagn\xF3stico vira ponto de partida. Antes de aceit\xE1-lo, pergunte que dado mudaria sua conclus\xE3o e se ele j\xE1 apareceu."
      },
      referencias: [
        "pmid-17835457",
        "pmid-27809908"
      ],
      motivo_inclusao: "Efeito cognitivo dos mais citados em erro diagn\xF3stico; ajuda a ler estudos de racioc\xEDnio cl\xEDnico e a revisar hip\xF3teses.",
      revisao: {
        criado_em: "2026-12-16",
        revisado_em: "2026-12-17",
        ciclos: [
          3,
          5,
          9,
          12,
          13
        ],
        notas: [
          "ciclo3: escada reescrita; candidatos d1..d4 = 5/3/2/1; dica 1 agora diferente da de heur\xEDstica; roleta saiu",
          "ciclo5: dica 1 sem estimativa num\xE9rica, julgamento e economia comportamental (resolvido na d1 no ciclo 4); d1 admite: persuas\xE3o, confian\xE7a, distra\xE7\xE3o, percep\xE7\xE3o, tend\xEAncia",
          "ciclo9: s\xF3 reda\xE7\xE3o (ant\xEDteses, vocabul\xE1rio de IA, fechos de efeito); n\xFAmeros, refer\xEAncias e termo sem mudan\xE7a",
          "ciclo11: dica de categoria reescrita para n\xE3o ler como o nome do termo (pedido do Gabriel, 16/12/2026)",
          "ciclo12: dicas reescritas como frases completas, com verbo e artigo; conte\xFAdo, termo e refer\xEAncias sem mudan\xE7a",
          "ciclo13: lista de chutes das dicas 1 e 2 e conta do mesmo tamanho; selo do pacote"
        ],
        selo: "e3be60bfff95"
      },
      ambiguidade: {
        concorrentes: [
          "vi\xE9s",
          "heur\xEDstica",
          "enquadramento",
          "disponibilidade",
          "conformidade",
          "obedi\xEAncia",
          "persuas\xE3o",
          "priming",
          "aten\xE7\xE3o",
          "mem\xF3ria",
          "julgamento"
        ],
        mesmo_tamanho: 1
      }
    },
    {
      id: "psicologia-010",
      jogo: "psicologia",
      versao: 2,
      status: "revisado",
      ordem_sugerida: 12,
      termo: {
        exibicao: "Empatia",
        normalizado: "EMPATIA",
        tamanho: 7,
        separadores: [],
        classe: "substantivo"
      },
      nivel: 1,
      subtema: "psicoterapias e rela\xE7\xE3o terap\xEAutica",
      tags: [
        "alian\xE7a",
        "fatores comuns"
      ],
      dicas: [
        {
          ordem: 1,
          tipo: "categoria",
          texto: "\xC9 um tema de pesquisa em psicologia social e do desenvolvimento."
        },
        {
          ordem: 2,
          tipo: "funcao",
          texto: "Aparece em meta-an\xE1lises sobre o que, na rela\xE7\xE3o com o terapeuta, se associa ao resultado da terapia."
        },
        {
          ordem: 3,
          tipo: "exemplo",
          texto: "O terapeuta diz: parece que voc\xEA se sente sozinho mesmo cercado de gente. O paciente responde: \xE9 isso."
        },
        {
          ordem: 4,
          tipo: "contraste",
          texto: "Compreender o outro dispensa sentir pena dele ou concordar com ele."
        },
        {
          ordem: 5,
          tipo: "detalhe",
          texto: "\xC9 compreender o que o outro vive ou tenta expressar e mostrar que entendeu. Rogers p\xF4s isso entre as condi\xE7\xF5es da terapia."
        },
        {
          ordem: 6,
          tipo: "quase_entrega",
          texto: "Costuma ser descrita como a capacidade de se colocar no lugar do outro."
        }
      ],
      explicacao: {
        resumo: "Compreender o que a outra pessoa est\xE1 vivendo ou tentando dizer. Na psicoterapia, \xE9 um dos aspectos da rela\xE7\xE3o mais estudados em associa\xE7\xE3o com o resultado.",
        texto: [
          "Empatia \xE9 mostrar ao paciente que voc\xEA entendeu o que ele sente, e n\xE3o s\xF3 ouvir em sil\xEAncio. Uma meta-an\xE1lise reuniu 82 amostras com 6.138 clientes e encontrou que a empatia do terapeuta se associa de forma moderada ao resultado da terapia. A rela\xE7\xE3o apareceu em diferentes abordagens e tipos de queixa, mas os estudos variaram bastante entre si [ref:pmid-30335453].",
          "Dois cuidados na leitura. A empatia percebida pelo cliente, por observadores ou pelo pr\xF3prio terapeuta previu o resultado melhor do que testes de acerto emp\xE1tico [ref:pmid-30335453]. E, por serem dados de associa\xE7\xE3o, n\xE3o provam que aumentar a empatia melhora o resultado: quem est\xE1 melhorando tamb\xE9m pode perceber mais empatia."
        ],
        na_pratica: "Devolver em palavras o que entendeu e checar se acertou torna a empatia vis\xEDvel. Nos estudos, a empatia percebida se associou ao resultado mais do que o acerto medido em teste."
      },
      referencias: [
        "pmid-30335453"
      ],
      motivo_inclusao: "Termo de uso di\xE1rio em psicologia e comunica\xE7\xE3o cl\xEDnica; a meta-an\xE1lise d\xE1 tamanho e limites \xE0 associa\xE7\xE3o com o resultado.",
      revisao: {
        criado_em: "2026-12-16",
        revisado_em: "2026-12-17",
        ciclos: [
          3,
          5,
          7,
          9,
          12,
          13
        ],
        notas: [
          "ciclo3: escada reescrita; candidatos d1..d4 = 6/4/2/1; alian\xE7a, v\xEDnculo e rapport (7) ficam at\xE9 a dica 3",
          "ciclo5: na_pratica corrigida (ERRO: empatia percebida, observada e relatada pelo terapeuta se associaram ao desfecho); dica 4 sem simpatia; dica 1 alargada (resolvido na d1 no ciclo 4); d1 admite: estigma, atitude, v\xEDnculo, ego\xEDsmo, alian\xE7a",
          "ciclo7: tom ajustado na leitura final (f\xF3rmula repetida ou paralelismo negativo)",
          "ciclo9: s\xF3 reda\xE7\xE3o (ant\xEDteses, vocabul\xE1rio de IA, fechos de efeito); n\xFAmeros, refer\xEAncias e termo sem mudan\xE7a",
          "ciclo12: dicas reescritas como frases completas, com verbo e artigo; conte\xFAdo, termo e refer\xEAncias sem mudan\xE7a",
          "ciclo13: lista de chutes das dicas 1 e 2 e conta do mesmo tamanho; selo do pacote"
        ],
        selo: "036934eaee26"
      },
      ambiguidade: {
        concorrentes: [
          "apego",
          "alian\xE7a",
          "v\xEDnculo",
          "coopera\xE7\xE3o",
          "altru\xEDsmo",
          "agressividade",
          "moralidade",
          "compaix\xE3o",
          "confian\xE7a",
          "acolhimento",
          "escuta"
        ],
        mesmo_tamanho: 2
      }
    },
    {
      id: "psicologia-025",
      jogo: "psicologia",
      versao: 2,
      status: "revisado",
      ordem_sugerida: 13,
      termo: {
        exibicao: "Temperamento",
        normalizado: "TEMPERAMENTO",
        tamanho: 12,
        separadores: [],
        classe: "substantivo"
      },
      nivel: 2,
      subtema: "personalidade e desenvolvimento",
      tags: [
        "inibi\xE7\xE3o comportamental",
        "ansiedade social",
        "inf\xE2ncia"
      ],
      dicas: [
        {
          ordem: 1,
          tipo: "categoria",
          texto: "\xC9 um conceito que atravessa a psicologia do desenvolvimento e a da personalidade."
        },
        {
          ordem: 2,
          tipo: "funcao",
          texto: "\xC9 estudado em coortes que acompanham crian\xE7as desde o nascimento."
        },
        {
          ordem: 3,
          tipo: "exemplo",
          texto: "O retraimento diante do novo \xE9 uma das dimens\xF5es mais estudadas e um forte fator de risco para fobia social."
        },
        {
          ordem: 4,
          tipo: "contraste",
          texto: "\xC9 o ponto de partida sobre o qual a experi\xEAncia trabalha at\xE9 formar a personalidade adulta."
        },
        {
          ordem: 5,
          tipo: "detalhe",
          texto: "S\xE3o diferen\xE7as individuais precoces de reatividade e autorregula\xE7\xE3o, com base biol\xF3gica."
        },
        {
          ordem: 6,
          tipo: "quase_entrega",
          texto: "Na medicina de Hip\xF3crates e Galeno, havia quatro tipos: sangu\xEDneo, col\xE9rico, melanc\xF3lico e fleum\xE1tico."
        }
      ],
      explicacao: {
        resumo: "O jeito de reagir e de se acalmar que a crian\xE7a mostra desde muito cedo, com base biol\xF3gica. \xC9 o ponto de partida sobre o qual a personalidade se forma.",
        texto: [
          "Desde beb\xEAs, algumas crian\xE7as se jogam no novo e outras travam diante de rostos e lugares desconhecidos. Esse retraimento, chamado inibi\xE7\xE3o comportamental, \xE9 o aspecto do temperamento com mais dados cl\xEDnicos. Numa meta-an\xE1lise de sete estudos, crian\xE7as com inibi\xE7\xE3o comportamental tiveram chance mais de sete vezes maior de desenvolver transtorno de ansiedade social. A associa\xE7\xE3o se manteve apesar das diferen\xE7as de m\xE9todo entre os estudos [ref:pmid-23021481].",
          "Os autores estimam que cerca de 15% das crian\xE7as s\xE3o muito inibidas e que quase metade delas desenvolve o transtorno, o que faria desse tra\xE7o um dos maiores fatores de risco conhecidos para ansiedade social [ref:pmid-23021481]. A conta vem de s\xF3 sete estudos. E quase metade tamb\xE9m quer dizer que muitas crian\xE7as inibidas n\xE3o desenvolvem o transtorno."
        ],
        na_pratica: "Crian\xE7a muito retra\xEDda diante do novo merece acompanhamento e orienta\xE7\xE3o aos pais, sem r\xF3tulo: muitas crian\xE7as inibidas n\xE3o desenvolvem o transtorno."
      },
      referencias: [
        "pmid-23021481"
      ],
      motivo_inclusao: "Conceito-chave em desenvolvimento e personalidade; a inibi\xE7\xE3o comportamental \xE9 um dos fatores de risco infantis mais estudados para ansiedade.",
      revisao: {
        criado_em: "2026-12-16",
        revisado_em: "2026-12-17",
        ciclos: [
          3,
          5,
          9,
          12,
          13
        ],
        notas: [
          "ciclo3: escada reescrita; candidatos d1..d4 = 5/3/2/1; neuroticismo e autocontrole (12) ficam at\xE9 a dica 3",
          "ciclo5: dica 2 sem question\xE1rio de pais, que fechava; autocontrole e intelig\xEAncia cabem na coorte; d1 admite: autoconceito, autocontrole, intelig\xEAncia, neuroticismo, socializa\xE7\xE3o",
          "ciclo9: s\xF3 reda\xE7\xE3o (ant\xEDteses, vocabul\xE1rio de IA, fechos de efeito); n\xFAmeros, refer\xEAncias e termo sem mudan\xE7a",
          "ciclo12: dicas reescritas como frases completas, com verbo e artigo; conte\xFAdo, termo e refer\xEAncias sem mudan\xE7a",
          "ciclo13: lista de chutes das dicas 1 e 2 e conta do mesmo tamanho; selo do pacote"
        ],
        selo: "ae925ba1b564"
      },
      ambiguidade: {
        concorrentes: [
          "personalidade",
          "apego",
          "intelig\xEAncia",
          "autoestima",
          "resili\xEAncia",
          "car\xE1ter",
          "linguagem",
          "autocontrole",
          "timidez",
          "v\xEDnculo",
          "maturidade"
        ],
        mesmo_tamanho: 2
      }
    },
    {
      id: "psicologia-035",
      jogo: "psicologia",
      versao: 1,
      status: "revisado",
      termo: {
        exibicao: "Otimismo",
        normalizado: "OTIMISMO",
        tamanho: 8,
        separadores: [],
        classe: "substantivo"
      },
      nivel: 1,
      subtema: "psicologia da sa\xFAde",
      tags: [
        "tra\xE7o",
        "progn\xF3stico"
      ],
      dicas: [
        {
          ordem: 1,
          tipo: "categoria",
          texto: "\xC9 um tra\xE7o psicol\xF3gico estudado na rela\xE7\xE3o entre mente e sa\xFAde f\xEDsica."
        },
        {
          ordem: 2,
          tipo: "funcao",
          texto: "\xC9 medido por question\xE1rios de autorrelato em estudos de coorte."
        },
        {
          ordem: 3,
          tipo: "exemplo",
          texto: "Numa revis\xE3o de 83 estudos, previu melhores desfechos de sa\xFAde f\xEDsica, como sobrevida e sa\xFAde do cora\xE7\xE3o."
        },
        {
          ordem: 4,
          tipo: "contraste",
          texto: "Diferente de uma esperan\xE7a vaga, envolve a expectativa geral de que coisas boas v\xE3o acontecer."
        },
        {
          ordem: 5,
          tipo: "detalhe",
          texto: "\xC9 a tend\xEAncia a esperar resultados favor\xE1veis; o tra\xE7o oposto \xE9 o pessimismo."
        },
        {
          ordem: 6,
          tipo: "quase_entrega",
          texto: "\xC9 o tra\xE7o da pessoa que v\xEA o copo meio cheio."
        }
      ],
      explicacao: {
        resumo: "Tend\xEAncia a esperar que as coisas deem certo. Em estudos observacionais, aparece associada a melhor sa\xFAde f\xEDsica.",
        texto: [
          "Diante de uma cirurgia, o otimista espera se recuperar bem; o pessimista espera complica\xE7\xF5es. Estudos antigos j\xE1 ligavam o otimismo \xE0 sa\xFAde do corpo, mas ningu\xE9m tinha medido o tamanho dessa liga\xE7\xE3o de forma sistem\xE1tica. Uma meta-an\xE1lise reuniu 83 estudos para fazer essa conta [ref:pmid-19711142].",
          "A associa\xE7\xE3o foi pequena, por\xE9m consistente, e maior quando a sa\xFAde era relatada pela pr\xF3pria pessoa. O otimismo previu mortalidade, sobrevida, problemas cardiovasculares, marcadores do sistema imune, c\xE2ncer, desfechos da gravidez, sintomas f\xEDsicos e dor [ref:pmid-19711142]. Por serem dados observacionais, n\xE3o provam que mudar o jeito de pensar mude a sa\xFAde: pessoas mais saud\xE1veis tamb\xE9m podem ter mais motivo para ser otimistas."
        ],
        na_pratica: "Trate o otimismo como um sinal de progn\xF3stico, n\xE3o como receita. O efeito \xE9 pequeno, e cobrar pensamento positivo do paciente pode virar culpa."
      },
      referencias: [
        "pmid-19711142"
      ],
      motivo_inclusao: "Associa\xE7\xE3o muito citada entre mente e corpo; ensina a ler efeito pequeno e dado observacional.",
      revisao: {
        criado_em: "2026-12-17",
        revisado_em: "2026-12-17",
        ciclos: [
          13
        ],
        notas: [
          "ciclo13: desafio novo, escrito com a regra do tamanho; refer\xEAncia conferida no PubMed"
        ],
        selo: "2c1353a2b2b6"
      },
      ambiguidade: {
        concorrentes: [
          "neuroticismo",
          "ansiedade",
          "depress\xE3o",
          "estresse",
          "hostilidade",
          "extrovers\xE3o",
          "raiva",
          "resili\xEAncia",
          "impulsividade",
          "solid\xE3o",
          "autoestima",
          "felicidade",
          "pessimismo",
          "temperamento"
        ],
        mesmo_tamanho: 1
      },
      ordem_sugerida: 14
    },
    {
      id: "psicologia-011",
      jogo: "psicologia",
      versao: 2,
      status: "revisado",
      ordem_sugerida: 15,
      termo: {
        exibicao: "Puni\xE7\xE3o",
        normalizado: "PUNICAO",
        tamanho: 7,
        separadores: [],
        classe: "substantivo"
      },
      nivel: 1,
      subtema: "aprendizagem e comportamento",
      tags: [
        "condicionamento operante",
        "parentalidade"
      ],
      dicas: [
        {
          ordem: 1,
          tipo: "categoria",
          texto: "\xC9 um conceito discutido por psic\xF3logos, educadores e juristas."
        },
        {
          ordem: 2,
          tipo: "funcao",
          texto: "\xC9 assunto frequente na orienta\xE7\xE3o a pais e nos debates sobre leis de prote\xE7\xE3o \xE0 inf\xE2ncia."
        },
        {
          ordem: 3,
          tipo: "exemplo",
          texto: "A crian\xE7a perde o tempo de tela depois de bater no irm\xE3o, e as agress\xF5es passam a ocorrer menos."
        },
        {
          ordem: 4,
          tipo: "contraste",
          texto: "Ao contr\xE1rio do castigo do dia a dia, se define pelo efeito, e o que n\xE3o reduz a resposta n\xE3o conta."
        },
        {
          ordem: 5,
          tipo: "detalhe",
          texto: "\xC9 a consequ\xEAncia que diminui a probabilidade de o comportamento que a produziu voltar a ocorrer."
        },
        {
          ordem: 6,
          tipo: "quase_entrega",
          texto: "Na an\xE1lise do comportamento, tem o efeito contr\xE1rio ao do refor\xE7o. Na fala comum, \xE9 pena ou san\xE7\xE3o."
        }
      ],
      explicacao: {
        resumo: "Consequ\xEAncia que torna um comportamento menos prov\xE1vel no futuro. Positiva quando acrescenta algo desagrad\xE1vel; negativa quando retira algo de que a pessoa gosta.",
        texto: [
          "Assim como o refor\xE7o, a puni\xE7\xE3o se reconhece pelo efeito. Se a crian\xE7a perde o videogame por responder mal e passa a responder mal menos vezes, houve puni\xE7\xE3o negativa. Se nada muda, a consequ\xEAncia n\xE3o funcionou como puni\xE7\xE3o, por mais desagrad\xE1vel que pare\xE7a. Ela pode frear um comportamento, mas n\xE3o ensina o que fazer no lugar; por isso costuma ser combinada com refor\xE7o de uma alternativa.",
          "A puni\xE7\xE3o f\xEDsica \xE9 a forma mais debatida. Numa meta-an\xE1lise sobre palmadas, com 160.927 crian\xE7as, 13 de 17 efeitos m\xE9dios foram diferentes de zero, todos apontando para piores desfechos. Os efeitos das palmadas foram parecidos com os do abuso f\xEDsico e n\xE3o mudaram conforme o desenho do estudo [ref:pmid-27055181]. S\xE3o dados de associa\xE7\xE3o, porque n\xE3o h\xE1 como sortear crian\xE7as para apanhar."
        ],
        na_pratica: "Na orienta\xE7\xE3o a pais, puni\xE7\xE3o f\xEDsica n\xE3o tem respaldo e se associa a piores desfechos. Retirar privil\xE9gios de forma previs\xEDvel e elogiar o comportamento desejado s\xE3o alternativas."
      },
      referencias: [
        "pmid-27055181"
      ],
      motivo_inclusao: "Conceito b\xE1sico de aprendizagem, frequente na orienta\xE7\xE3o parental; corrige a ideia de que palmada educa sem custo.",
      revisao: {
        criado_em: "2026-12-16",
        revisado_em: "2026-12-17",
        ciclos: [
          3,
          5,
          9,
          12,
          13
        ],
        notas: [
          "ciclo3: escada reescrita; candidatos d1..d4 = 6/3/2/1; dica 6 sem Skinner e sem castigo; dica 4 separa do castigo leigo",
          "ciclo5: dica 1 alargada; dica 2 deixa castigo e palmada; dica 6 sem poena; d1 admite: castigo, estigma, refor\xE7o, palmada, v\xEDnculo",
          "ciclo9: s\xF3 reda\xE7\xE3o (ant\xEDteses, vocabul\xE1rio de IA, fechos de efeito); n\xFAmeros, refer\xEAncias e termo sem mudan\xE7a",
          "ciclo12: dicas reescritas como frases completas, com verbo e artigo; conte\xFAdo, termo e refer\xEAncias sem mudan\xE7a",
          "ciclo13: lista de chutes das dicas 1 e 2 e conta do mesmo tamanho; selo do pacote"
        ],
        selo: "fb671c56bada"
      },
      ambiguidade: {
        concorrentes: [
          "castigo",
          "disciplina",
          "viol\xEAncia",
          "refor\xE7o",
          "palmada",
          "neglig\xEAncia",
          "guarda",
          "autoridade",
          "limite",
          "responsabilidade",
          "san\xE7\xE3o"
        ],
        mesmo_tamanho: 3
      }
    },
    {
      id: "psicologia-022",
      jogo: "psicologia",
      versao: 2,
      status: "revisado",
      ordem_sugerida: 16,
      termo: {
        exibicao: "Alexitimia",
        normalizado: "ALEXITIMIA",
        tamanho: 10,
        separadores: [],
        classe: "substantivo"
      },
      nivel: 3,
      subtema: "emo\xE7\xE3o e psicopatologia",
      tags: [
        "psicossom\xE1tica",
        "regula\xE7\xE3o emocional"
      ],
      dicas: [
        {
          ordem: 1,
          tipo: "categoria",
          texto: "\xC9 um tra\xE7o psicol\xF3gico que varia de forma cont\xEDnua na popula\xE7\xE3o."
        },
        {
          ordem: 2,
          tipo: "funcao",
          texto: "\xC9 medido por question\xE1rio de autorrelato em estudos populacionais, com preval\xEAncia maior em homens."
        },
        {
          ordem: 3,
          tipo: "exemplo",
          texto: "Um paciente com dor no peito recorrente sem causa org\xE2nica n\xE3o consegue dizer o que sente al\xE9m de que est\xE1 ruim."
        },
        {
          ordem: 4,
          tipo: "contraste",
          texto: "A emo\xE7\xE3o existe, e o que falta \xE9 reconhec\xEA-la e nome\xE1-la. Frieza deliberada \xE9 outra coisa."
        },
        {
          ordem: 5,
          tipo: "detalhe",
          texto: "\xC9 a dificuldade de identificar e descrever os pr\xF3prios sentimentos e de distingui-los de sensa\xE7\xF5es do corpo."
        },
        {
          ordem: 6,
          tipo: "quase_entrega",
          texto: "O nome vem do grego e quer dizer sem palavras para as emo\xE7\xF5es. Sifneos criou o termo nos anos 1970."
        }
      ],
      explicacao: {
        resumo: "Tra\xE7o de quem tem dificuldade de reconhecer e de p\xF4r em palavras o que sente, com o pensamento voltado para fatos externos. Varia em grau na popula\xE7\xE3o.",
        texto: [
          "Pergunte como a pessoa se sente e ela responde contando o que aconteceu, ou fala de dor de cabe\xE7a e aperto no est\xF4mago. Num estudo com 1.285 pessoas da popula\xE7\xE3o da Finl\xE2ndia, medido pela Escala de Toronto de 20 itens, o tra\xE7o variou de forma cont\xEDnua nos dois sexos, como uma dimens\xE3o da personalidade e n\xE3o um diagn\xF3stico de sim ou n\xE3o. A preval\xEAncia foi de 13%: 17% nos homens e 10% nas mulheres [ref:pmid-10088984].",
          "Mais idade, menos estudo e menor renda tamb\xE9m se associaram ao tra\xE7o. Os homens tiveram mais dificuldade de descrever sentimentos e mais pensamento voltado para fora, mas n\xE3o mais dificuldade de identific\xE1-los [ref:pmid-10088984]. Como a escala \xE9 respondida pela pr\xF3pria pessoa, ela depende em parte da capacidade que tenta medir."
        ],
        na_pratica: "Em queixas f\xEDsicas sem causa encontrada, veja se o paciente consegue nomear o que sente. Pontua\xE7\xE3o alta descreve um jeito de funcionar, n\xE3o uma doen\xE7a."
      },
      referencias: [
        "pmid-10088984"
      ],
      motivo_inclusao: "Conceito recorrente em psicossom\xE1tica e em estudos de regula\xE7\xE3o emocional; ensina que \xE9 dimens\xE3o cont\xEDnua, n\xE3o r\xF3tulo.",
      revisao: {
        criado_em: "2026-12-16",
        revisado_em: "2026-12-17",
        ciclos: [
          3,
          5,
          9,
          12,
          13
        ],
        notas: [
          "ciclo3: escada reescrita; candidatos d1..d4 = 5/3/1/1; psicossom\xE1tica saiu da dica 1; narcisismo e sociopatia (10) ficam at\xE9 a dica 3",
          "ciclo5: sem mudan\xE7a nas dicas (resolvido na d3 no ciclo 4); d1 admite: narcisismo, psicopatia, pessimismo, autoestima, sociopatia",
          "ciclo9: s\xF3 reda\xE7\xE3o (ant\xEDteses, vocabul\xE1rio de IA, fechos de efeito); n\xFAmeros, refer\xEAncias e termo sem mudan\xE7a",
          "ciclo12: dicas reescritas como frases completas, com verbo e artigo; conte\xFAdo, termo e refer\xEAncias sem mudan\xE7a",
          "ciclo13: lista de chutes das dicas 1 e 2 e conta do mesmo tamanho; selo do pacote"
        ],
        selo: "ffb57cdf62c9"
      },
      ambiguidade: {
        concorrentes: [
          "neuroticismo",
          "impulsividade",
          "agressividade",
          "psicopatia",
          "narcisismo",
          "ansiedade",
          "timidez",
          "introvers\xE3o",
          "autismo",
          "empatia",
          "depress\xE3o"
        ],
        mesmo_tamanho: 2
      }
    },
    {
      id: "psicologia-028",
      jogo: "psicologia",
      versao: 2,
      status: "revisado",
      ordem_sugerida: 17,
      termo: {
        exibicao: "Autocontrole",
        normalizado: "AUTOCONTROLE",
        tamanho: 12,
        separadores: [],
        classe: "substantivo"
      },
      nivel: 2,
      subtema: "psicologia da sa\xFAde",
      tags: [
        "autorregula\xE7\xE3o",
        "replica\xE7\xE3o",
        "coorte"
      ],
      dicas: [
        {
          ordem: 1,
          tipo: "categoria",
          texto: "\xC9 uma capacidade estudada nas psicologias da personalidade, da sa\xFAde e do desenvolvimento."
        },
        {
          ordem: 2,
          tipo: "funcao",
          texto: "Aparece em estudos de economia comportamental e de sa\xFAde p\xFAblica."
        },
        {
          ordem: 3,
          tipo: "exemplo",
          texto: "Numa coorte acompanhada at\xE9 os 32 anos, o n\xEDvel dessa capacidade na inf\xE2ncia previu sa\xFAde, finan\xE7as e crimes, al\xE9m do QI."
        },
        {
          ordem: 4,
          tipo: "contraste",
          texto: "N\xE3o \xE9 a cren\xE7a de que se \xE9 capaz, e sim frear o impulso. O esgotamento pelo uso n\xE3o se confirmou em 23 laborat\xF3rios."
        },
        {
          ordem: 5,
          tipo: "detalhe",
          texto: "\xC9 inibir impulsos e adiar a gratifica\xE7\xE3o imediata em favor de objetivos de longo prazo."
        },
        {
          ordem: 6,
          tipo: "quase_entrega",
          texto: "Na linguagem comum, \xE9 a for\xE7a de vontade. O teste do marshmallow tentou medir isso em crian\xE7as."
        }
      ],
      explicacao: {
        resumo: "A capacidade de segurar impulsos, emo\xE7\xF5es e a\xE7\xF5es em favor de objetivos de longo prazo. Medida na inf\xE2ncia, prev\xEA como a vida vai estar d\xE9cadas depois.",
        texto: [
          "\xC9 trocar o prazer de agora por um ganho maior depois, como estudar em vez de ver mais um epis\xF3dio. Numa coorte de 1.000 crian\xE7as acompanhadas do nascimento aos 32 anos, quanto menor o autocontrole na inf\xE2ncia, pior a sa\xFAde f\xEDsica, maior a depend\xEAncia de subst\xE2ncias, piores as finan\xE7as e maior a chance de cometer crimes, mesmo descontando intelig\xEAncia e classe social. Em outra coorte, com 500 pares de irm\xE3os, o irm\xE3o com menos autocontrole teve vida pior [ref:pmid-21262822].",
          "Uma ideia famosa dizia que o autocontrole \xE9 como um m\xFAsculo que cansa: depois de um esfor\xE7o, sobraria menos. Uma replica\xE7\xE3o pr\xE9-registrada em 23 laborat\xF3rios, com 2.141 participantes, praticamente n\xE3o encontrou esse efeito [ref:pmid-27474142]."
        ],
        na_pratica: "Coorte mostra previs\xE3o, mas n\xE3o diz se treinar autocontrole muda o futuro. Desconfie de conselhos baseados na ideia de que a for\xE7a de vontade se esgota: o efeito n\xE3o se repetiu."
      },
      referencias: [
        "pmid-21262822",
        "pmid-27474142"
      ],
      motivo_inclusao: "Construto popular com um achado forte (predi\xE7\xE3o em coorte) e um que caiu (esgotamento); bom caso para ler evid\xEAncia com cuidado.",
      revisao: {
        criado_em: "2026-12-16",
        revisado_em: "2026-12-17",
        ciclos: [
          3,
          5,
          9,
          12,
          13
        ],
        notas: [
          "ciclo3: escada reescrita; candidatos d1..d4 = 6/4/2/1; dica 4 reescrita conforme a corre\xE7\xE3o da replica\xE7\xE3o; exemplo dos doces saiu",
          "ciclo5: dica 4 agora contrasta (com autoefic\xE1cia e com o esgotamento); dica 2 sem dieta e poupan\xE7a; dica 6 sem cognato; d1 admite: autoefic\xE1cia, intelig\xEAncia, planejamento, mentaliza\xE7\xE3o, metacogni\xE7\xE3o",
          "ciclo9: s\xF3 reda\xE7\xE3o (ant\xEDteses, vocabul\xE1rio de IA, fechos de efeito); n\xFAmeros, refer\xEAncias e termo sem mudan\xE7a",
          "ciclo12: dicas reescritas como frases completas, com verbo e artigo; conte\xFAdo, termo e refer\xEAncias sem mudan\xE7a",
          "ciclo13: lista de chutes das dicas 1 e 2 e conta do mesmo tamanho; selo do pacote"
        ],
        selo: "e935c2c383be"
      },
      ambiguidade: {
        concorrentes: [
          "impulsividade",
          "autoefic\xE1cia",
          "procrastina\xE7\xE3o",
          "disciplina",
          "paci\xEAncia",
          "resili\xEAncia",
          "otimismo",
          "autoestima",
          "persist\xEAncia",
          "motiva\xE7\xE3o",
          "racionalidade"
        ],
        mesmo_tamanho: 2
      }
    },
    {
      id: "psicologia-013",
      jogo: "psicologia",
      versao: 2,
      status: "revisado",
      ordem_sugerida: 18,
      termo: {
        exibicao: "Apego",
        normalizado: "APEGO",
        tamanho: 5,
        separadores: [],
        classe: "substantivo"
      },
      nivel: 1,
      subtema: "personalidade e desenvolvimento",
      tags: [
        "Bowlby",
        "inf\xE2ncia",
        "externaliza\xE7\xE3o"
      ],
      dicas: [
        {
          ordem: 1,
          tipo: "categoria",
          texto: "\xC9 um conceito usado por psic\xF3logos que atendem fam\xEDlias."
        },
        {
          ordem: 2,
          tipo: "funcao",
          texto: "\xC9 discutido com pais de beb\xEAs e de crian\xE7as pequenas nas consultas de puericultura."
        },
        {
          ordem: 3,
          tipo: "exemplo",
          texto: "O beb\xEA chora quando a m\xE3e sai da sala e se acalma r\xE1pido quando ela volta."
        },
        {
          ordem: 4,
          tipo: "contraste",
          texto: "Envolve a rela\xE7\xE3o com quem cuida, al\xE9m de caracter\xEDsticas da crian\xE7a, e por isso difere do temperamento."
        },
        {
          ordem: 5,
          tipo: "detalhe",
          texto: "\xC9 o v\xEDnculo da crian\xE7a com quem cuida dela, que orienta a busca de prote\xE7\xE3o diante de amea\xE7a."
        },
        {
          ordem: 6,
          tipo: "quase_entrega",
          texto: "Em ingl\xEAs, o nome \xE9 attachment. Na teoria de John Bowlby, os tipos s\xE3o seguro, evitativo, resistente e desorganizado."
        }
      ],
      explicacao: {
        resumo: "O la\xE7o emocional que a crian\xE7a forma com quem cuida dela e que guia como ela busca prote\xE7\xE3o. Pode ser seguro ou inseguro (evitativo, resistente ou desorganizado).",
        texto: [
          "A crian\xE7a com apego seguro usa o cuidador como base: explora o ambiente e volta a ele quando se assusta. Nos padr\xF5es inseguros, ela evita o cuidador, fica presa a ele sem se acalmar ou age de forma confusa e contradit\xF3ria, o padr\xE3o desorganizado. Uma meta-an\xE1lise de 69 amostras, com 5.947 crian\xE7as, ligou o apego inseguro a mais problemas de comportamento, como agressividade e desobedi\xEAncia, com efeito pequeno a moderado. O efeito foi maior em meninos e em amostras cl\xEDnicas [ref:pmid-20438450].",
          "O risco se concentrou no padr\xE3o desorganizado. Os padr\xF5es evitativo e resistente tiveram associa\xE7\xF5es fracas [ref:pmid-20438450]. S\xE3o efeitos pequenos e de associa\xE7\xE3o: saber que uma crian\xE7a tem apego inseguro n\xE3o basta para prever que ela ter\xE1 problemas de comportamento."
        ],
        na_pratica: "Apego inseguro conta como fator de risco modesto, sem valor de diagn\xF3stico. Na avalia\xE7\xE3o infantil, sinais de desorganiza\xE7\xE3o pesam mais do que evita\xE7\xE3o ou resist\xEAncia."
      },
      referencias: [
        "pmid-20438450"
      ],
      motivo_inclusao: "Conceito central em desenvolvimento infantil e em muitas abordagens cl\xEDnicas; a meta-an\xE1lise mostra o tamanho modesto do risco.",
      revisao: {
        criado_em: "2026-12-16",
        revisado_em: "2026-12-17",
        ciclos: [
          3,
          5,
          9,
          12,
          13
        ],
        notas: [
          "ciclo3: escada reescrita; candidatos d1..d4 = 6/3/2/2; Bowlby saiu da dica 1 e foi para a 6; Situa\xE7\xE3o Estranha n\xE3o \xE9 mais nomeada",
          "ciclo5: dica 1 sem desenvolvimento infantil (resolvido na d1 no ciclo 4); dica 2 sem ado\xE7\xE3o e creche; d1 admite: afeto, birra, culpa, ci\xFAme, regra",
          "ciclo9: s\xF3 reda\xE7\xE3o (ant\xEDteses, vocabul\xE1rio de IA, fechos de efeito); n\xFAmeros, refer\xEAncias e termo sem mudan\xE7a",
          "ciclo12: dicas reescritas como frases completas, com verbo e artigo; conte\xFAdo, termo e refer\xEAncias sem mudan\xE7a",
          "ciclo13: lista de chutes das dicas 1 e 2 e conta do mesmo tamanho; selo do pacote"
        ],
        selo: "58e9887b022d"
      },
      ambiguidade: {
        concorrentes: [
          "v\xEDnculo",
          "temperamento",
          "afeto",
          "birra",
          "sono",
          "amamenta\xE7\xE3o",
          "desenvolvimento",
          "linguagem",
          "limite",
          "autonomia",
          "separa\xE7\xE3o"
        ],
        mesmo_tamanho: 2
      }
    },
    {
      id: "psicologia-036",
      jogo: "psicologia",
      versao: 1,
      status: "revisado",
      termo: {
        exibicao: "Vergonha",
        normalizado: "VERGONHA",
        tamanho: 8,
        separadores: [],
        classe: "substantivo"
      },
      nivel: 2,
      subtema: "emo\xE7\xF5es morais",
      tags: [
        "culpa",
        "autoconsci\xEAncia"
      ],
      dicas: [
        {
          ordem: 1,
          tipo: "categoria",
          texto: "\xC9 uma emo\xE7\xE3o estudada pela psicologia."
        },
        {
          ordem: 2,
          tipo: "funcao",
          texto: "\xC9 estudada ao lado de outras emo\xE7\xF5es ligadas a regras morais e ao olhar dos outros."
        },
        {
          ordem: 3,
          tipo: "exemplo",
          texto: "Pode recair sobre o corpo ou ser sentida em nome de um grupo, como a fam\xEDlia."
        },
        {
          ordem: 4,
          tipo: "contraste",
          texto: "Diferente da culpa, que mira um ato, recai sobre o eu inteiro."
        },
        {
          ordem: 5,
          tipo: "detalhe",
          texto: "\xC9 a emo\xE7\xE3o de quem se sente exposto e diminu\xEDdo; estudos ligam a propens\xE3o a ela a abuso na inf\xE2ncia."
        },
        {
          ordem: 6,
          tipo: "quase_entrega",
          texto: "\xC9 a emo\xE7\xE3o que faz o rosto corar e d\xE1 vontade de sumir."
        }
      ],
      explicacao: {
        resumo: "Emo\xE7\xE3o de quem se sente exposto e diminu\xEDdo como pessoa inteira. Difere da culpa, que se volta para um ato espec\xEDfico.",
        texto: [
          'Depois de esquecer o anivers\xE1rio de um amigo, a culpa diz "fiz uma coisa ruim"; a vergonha diz "sou uma pessoa ruim". A culpa aponta para o ato e convida a reparar; a vergonha aponta para quem a pessoa \xE9 e convida a se esconder. Uma revis\xE3o sobre emo\xE7\xF5es morais, que ligam nossos valores ao que fazemos, mostra que a pesquisa nessa \xE1rea se concentra justamente em separar vergonha e culpa e nas vantagens e desvantagens de cada uma [ref:pmid-16953797].',
          "Temas mais novos incluem a vergonha do pr\xF3prio corpo, as formas de lidar com ela, a liga\xE7\xE3o entre abuso na inf\xE2ncia e tend\xEAncia a sentir vergonha mais tarde, e a vergonha sentida em nome de um grupo [ref:pmid-16953797]."
        ],
        na_pratica: "Na cl\xEDnica, diferencie: a culpa aponta para o que a pessoa fez e pode ser reparado; a vergonha aponta para quem ela \xE9. Acolha antes de confrontar."
      },
      referencias: [
        "pmid-16953797"
      ],
      motivo_inclusao: "Emo\xE7\xE3o presente em muitas queixas cl\xEDnicas e confundida com culpa; ensina a diferen\xE7a.",
      revisao: {
        criado_em: "2026-12-17",
        revisado_em: "2026-12-17",
        ciclos: [
          13
        ],
        notas: [
          "ciclo13: desafio novo, escrito com a regra do tamanho; refer\xEAncia conferida no PubMed"
        ],
        selo: "419964874ffe"
      },
      ambiguidade: {
        concorrentes: [
          "culpa",
          "orgulho",
          "nojo",
          "raiva",
          "empatia",
          "constrangimento",
          "ressentimento",
          "indigna\xE7\xE3o",
          "gratid\xE3o",
          "compaix\xE3o",
          "embara\xE7o",
          "inveja",
          "desprezo"
        ],
        mesmo_tamanho: 3
      },
      ordem_sugerida: 19
    },
    {
      id: "psicologia-015",
      jogo: "psicologia",
      versao: 2,
      status: "revisado",
      ordem_sugerida: 20,
      termo: {
        exibicao: "Psicoeduca\xE7\xE3o",
        normalizado: "PSICOEDUCACAO",
        tamanho: 13,
        separadores: [],
        classe: "substantivo"
      },
      nivel: 1,
      subtema: "psicoterapias e rela\xE7\xE3o terap\xEAutica",
      tags: [
        "depress\xE3o",
        "aten\xE7\xE3o prim\xE1ria",
        "interven\xE7\xE3o breve"
      ],
      dicas: [
        {
          ordem: 1,
          tipo: "categoria",
          texto: "\xC9 uma interven\xE7\xE3o oferecida em servi\xE7os de sa\xFAde mental."
        },
        {
          ordem: 2,
          tipo: "funcao",
          texto: "J\xE1 foi testada em ensaios cl\xEDnicos contra lista de espera, \xE0s vezes s\xF3 com material impresso."
        },
        {
          ordem: 3,
          tipo: "exemplo",
          texto: "Costuma abrir o tratamento, na primeira ou na segunda sess\xE3o, e tamb\xE9m \xE9 oferecida a familiares."
        },
        {
          ordem: 4,
          tipo: "contraste",
          texto: "Ao contr\xE1rio da leitura terap\xEAutica de livros, o foco \xE9 explicar o transtorno, seu curso e o tratamento."
        },
        {
          ordem: 5,
          tipo: "detalhe",
          texto: "Consiste em informar o paciente e a fam\xEDlia sobre o transtorno, seus sintomas, seu curso e as op\xE7\xF5es de tratamento."
        },
        {
          ordem: 6,
          tipo: "quase_entrega",
          texto: "O nome junta o prefixo grego que remete \xE0 mente com a palavra para o ato de ensinar."
        }
      ],
      explicacao: {
        resumo: "Ensinar ao paciente e \xE0 fam\xEDlia o que \xE9 o transtorno, como ele se comporta e como se trata. Costuma abrir a terapia, mas tamb\xE9m foi testada sozinha.",
        texto: [
          "Muita gente acredita que s\xF3 informar n\xE3o muda sintoma. Uma meta-an\xE1lise de ensaios cl\xEDnicos randomizados testou a forma mais simples, um material para ler sem contato com terapeuta, contra nenhuma interven\xE7\xE3o ou lista de espera. Em quatro estudos, os sintomas de depress\xE3o e sofrimento psicol\xF3gico ca\xEDram pouco, mas de forma significativa: a cada 9 pessoas que receberam o material, uma melhorou a mais do que melhoraria sem ele [ref:pmid-20015347].",
          "S\xE3o poucos estudos e o efeito \xE9 pequeno. Os autores veem a psicoeduca\xE7\xE3o como um primeiro passo barato e f\xE1cil de aplicar na aten\xE7\xE3o prim\xE1ria e na comunidade, e apontam que a qualidade do material parece fazer diferen\xE7a [ref:pmid-20015347]."
        ],
        na_pratica: "Material claro e bem feito j\xE1 conta como interven\xE7\xE3o. Serve como primeiro degrau e n\xE3o substitui tratamento para quem precisa de mais."
      },
      referencias: [
        "pmid-20015347"
      ],
      motivo_inclusao: "Componente presente em quase todo protocolo cl\xEDnico; a meta-an\xE1lise mostra que at\xE9 a vers\xE3o passiva tem efeito, pequeno.",
      revisao: {
        criado_em: "2026-12-16",
        revisado_em: "2026-12-17",
        ciclos: [
          3,
          5,
          9,
          12,
          13
        ],
        notas: [
          "ciclo3: escada reescrita; candidatos d1..d4 = 5/3/2/1; biblioterapia (13) fica em jogo at\xE9 a dica 4",
          "ciclo5: dica 2 deixa biblioterapia em jogo; antiga dica 2 virou dica 3; dica 6 sem a palavra final do termo; na_pratica sem ant\xEDtese; d1 admite: musicoterapia, biblioterapia, matriciamento, interconsulta, neurofeedback",
          "ciclo9: s\xF3 reda\xE7\xE3o (ant\xEDteses, vocabul\xE1rio de IA, fechos de efeito); n\xFAmeros, refer\xEAncias e termo sem mudan\xE7a",
          "ciclo12: dicas reescritas como frases completas, com verbo e artigo; conte\xFAdo, termo e refer\xEAncias sem mudan\xE7a",
          "ciclo13: lista de chutes das dicas 1 e 2 e conta do mesmo tamanho; selo do pacote"
        ],
        selo: "41f33cfba850"
      },
      ambiguidade: {
        concorrentes: [
          "psicoterapia",
          "autoajuda",
          "biblioterapia",
          "terapia",
          "aconselhamento",
          "grupoterapia",
          "mindfulness",
          "acolhimento",
          "orienta\xE7\xE3o",
          "treinamento",
          "relaxamento"
        ],
        mesmo_tamanho: 1
      }
    },
    {
      id: "psicologia-027",
      jogo: "psicologia",
      versao: 2,
      status: "revisado",
      ordem_sugerida: 21,
      termo: {
        exibicao: "Metacogni\xE7\xE3o",
        normalizado: "METACOGNICAO",
        tamanho: 12,
        separadores: [],
        classe: "substantivo"
      },
      nivel: 2,
      subtema: "cogni\xE7\xE3o",
      tags: [
        "terapia metacognitiva",
        "preocupa\xE7\xE3o"
      ],
      dicas: [
        {
          ordem: 1,
          tipo: "categoria",
          texto: "\xC9 uma capacidade mental estudada pela psicologia e pela neuroci\xEAncia."
        },
        {
          ordem: 2,
          tipo: "funcao",
          texto: "Aparece em pesquisas sobre aprendizagem escolar e desempenho acad\xEAmico."
        },
        {
          ordem: 3,
          tipo: "exemplo",
          texto: "Na escola, inclui saber o que j\xE1 aprendeu e escolher como estudar o que falta."
        },
        {
          ordem: 4,
          tipo: "contraste",
          texto: "Mira a cren\xE7a sobre o pr\xF3prio pensar. O conte\xFAdo do pensamento e a leitura da mente alheia ficam de fora."
        },
        {
          ordem: 5,
          tipo: "detalhe",
          texto: "\xC9 conhecer e monitorar os pr\xF3prios processos de pensamento. Adrian Wells criou uma terapia com base nisso."
        },
        {
          ordem: 6,
          tipo: "quase_entrega",
          texto: "O nome junta um prefixo grego que indica al\xE9m ou sobre com a palavra que nomeia o ato de conhecer."
        }
      ],
      explicacao: {
        resumo: "O que a pessoa sabe e controla sobre o pr\xF3prio pensar. Na cl\xEDnica, inclui cren\xE7as sobre para que serve e o quanto \xE9 perigoso pensar de certo jeito.",
        texto: [
          'Uma coisa \xE9 o pensamento "e se eu perder o emprego?". Outra \xE9 o que a pessoa acha desse pensamento: "preocupar-me me prepara" ou "n\xE3o consigo parar de me preocupar". Isso \xE9 metacogni\xE7\xE3o. A terapia metacognitiva trabalha esse segundo n\xEDvel e deixa de lado o conte\xFAdo das preocupa\xE7\xF5es. Uma meta-an\xE1lise reuniu 25 estudos, 15 deles randomizados. Comparada \xE0 lista de espera, o efeito foi grande; comparada a terapias cognitivas e comportamentais, foi moderado ao fim do tratamento e menor no seguimento [ref:pmid-30487770].',
          "A evid\xEAncia mais forte \xE9 em ansiedade e depress\xE3o. Os autores sugerem vantagem sobre outras terapias, mas pedem ensaios cl\xEDnicos maiores antes de conclus\xF5es firmes [ref:pmid-30487770]. Comparar com lista de espera quase sempre d\xE1 efeito maior; para escolher entre terapias, vale a compara\xE7\xE3o com tratamento ativo."
        ],
        na_pratica: "Pergunte ao paciente o que ele acha que a preocupa\xE7\xE3o faz por ele. A cren\xE7a de que ela protege, ou de que \xE9 incontrol\xE1vel, \xE9 alvo direto de interven\xE7\xE3o."
      },
      referencias: [
        "pmid-30487770"
      ],
      motivo_inclusao: "Conceito que sustenta uma terapia com crescente evid\xEAncia; ensina a separar conte\xFAdo de cren\xE7a sobre o pensamento e a ler comparadores.",
      revisao: {
        criado_em: "2026-12-16",
        revisado_em: "2026-12-17",
        ciclos: [
          3,
          5,
          9,
          12,
          13
        ],
        notas: [
          "ciclo3: escada reescrita; candidatos d1..d4 = 6/3/2/1; mentaliza\xE7\xE3o e introspec\xE7\xE3o (12) ficam em jogo at\xE9 a dica 4",
          "ciclo5: dica 1 sem psicologia cognitiva (raiz do termo); dica 2 sem terapia para preocupa\xE7\xE3o; dica 5 com tom ajustado; d1 admite: intelig\xEAncia, planejamento, autocontrole, mentaliza\xE7\xE3o, introspec\xE7\xE3o",
          "ciclo9: s\xF3 reda\xE7\xE3o (ant\xEDteses, vocabul\xE1rio de IA, fechos de efeito); n\xFAmeros, refer\xEAncias e termo sem mudan\xE7a",
          "ciclo12: dicas reescritas como frases completas, com verbo e artigo; conte\xFAdo, termo e refer\xEAncias sem mudan\xE7a",
          "ciclo13: lista de chutes das dicas 1 e 2 e conta do mesmo tamanho; selo do pacote"
        ],
        selo: "29b09a8e9f28"
      },
      ambiguidade: {
        concorrentes: [
          "mem\xF3ria",
          "aten\xE7\xE3o",
          "intelig\xEAncia",
          "racioc\xEDnio",
          "aprendizagem",
          "linguagem",
          "leitura",
          "cogni\xE7\xE3o",
          "motiva\xE7\xE3o",
          "concentra\xE7\xE3o",
          "percep\xE7\xE3o",
          "planejamento"
        ],
        mesmo_tamanho: 4
      }
    },
    {
      id: "psicologia-009",
      jogo: "psicologia",
      versao: 2,
      status: "revisado",
      ordem_sugerida: 22,
      termo: {
        exibicao: "Neuroticismo",
        normalizado: "NEUROTICISMO",
        tamanho: 12,
        separadores: [],
        classe: "substantivo"
      },
      nivel: 3,
      subtema: "personalidade e desenvolvimento",
      tags: [
        "Cinco Grandes Fatores",
        "transdiagn\xF3stico"
      ],
      dicas: [
        {
          ordem: 1,
          tipo: "categoria",
          texto: "\xC9 uma dimens\xE3o da personalidade medida por question\xE1rios de autorrelato."
        },
        {
          ordem: 2,
          tipo: "funcao",
          texto: "Aparece em estudos de g\xEAmeos e em coortes que acompanham adultos por d\xE9cadas."
        },
        {
          ordem: 3,
          tipo: "exemplo",
          texto: "Em pacientes com depress\xE3o, ansiedade e uso de subst\xE2ncias, os escores m\xE9dios saem bem acima da popula\xE7\xE3o."
        },
        {
          ordem: 4,
          tipo: "contraste",
          texto: "Tem a ver com emo\xE7\xF5es negativas. O fator de Eysenck ligado a hostilidade e frieza \xE9 outro."
        },
        {
          ordem: 5,
          tipo: "detalhe",
          texto: "\xC9 a tend\xEAncia est\xE1vel a reagir com emo\xE7\xF5es negativas a amea\xE7a, frustra\xE7\xE3o ou perda, e \xE9 um dos Cinco Grandes Fatores."
        },
        {
          ordem: 6,
          tipo: "quase_entrega",
          texto: "Tamb\xE9m se diz instabilidade emocional, e \xE9 um dos tr\xEAs fatores do modelo de Eysenck."
        }
      ],
      explicacao: {
        resumo: "Tra\xE7o de personalidade de quem tende, de forma est\xE1vel, a reagir com emo\xE7\xF5es negativas a amea\xE7a, frustra\xE7\xE3o ou perda. Varia em grau entre as pessoas.",
        texto: [
          "Diante de um atraso no \xF4nibus, uma pessoa d\xE1 de ombros e outra passa o dia irritada e preocupada. O neuroticismo mede essa diferen\xE7a. Lahey reuniu evid\xEAncia de que o tra\xE7o acompanha e prev\xEA muitos transtornos mentais e f\xEDsicos, o ac\xFAmulo deles na mesma pessoa e o uso de servi\xE7os de sa\xFAde, e at\xE9 a qualidade e a dura\xE7\xE3o da vida. Por isso o tratou como tema de sa\xFAde p\xFAblica [ref:pmid-19449983].",
          "Numa meta-an\xE1lise de 175 estudos, todos os grupos com depress\xE3o, ansiedade ou uso de subst\xE2ncias tiveram neuroticismo bem mais alto do que pessoas sem esses diagn\xF3sticos, e esse foi o tra\xE7o mais ligado a todos eles. Em amostras da popula\xE7\xE3o geral, as diferen\xE7as foram menores do que em amostras de pacientes [ref:pmid-20804236]. S\xE3o associa\xE7\xF5es: sozinhas, n\xE3o provam que o tra\xE7o cause os transtornos."
        ],
        na_pratica: "Escore alto sinaliza uma vulnerabilidade comum a v\xE1rios transtornos, sem fechar diagn\xF3stico. Ao ler estudos, lembre que amostras de pacientes aumentam a associa\xE7\xE3o em rela\xE7\xE3o \xE0 popula\xE7\xE3o geral."
      },
      referencias: [
        "pmid-19449983",
        "pmid-20804236"
      ],
      motivo_inclusao: "Tra\xE7o mais ligado a psicopatologia nos modelos de personalidade; aparece em artigos de risco e progn\xF3stico em sa\xFAde mental e f\xEDsica.",
      revisao: {
        criado_em: "2026-12-16",
        revisado_em: "2026-12-17",
        ciclos: [
          3,
          5,
          9,
          12,
          13
        ],
        notas: [
          "ciclo3: escada reescrita; candidatos d1..d4 = 5/3/2/1; psicoticismo (12) fica em jogo at\xE9 a dica 4",
          "ciclo5: dica 2 sem preditor de transtornos, que fechava; dica 6 sem a repeti\xE7\xE3o; d1 admite: psicoticismo, autocontrole, autoconceito, temperamento, intelig\xEAncia",
          "ciclo9: s\xF3 reda\xE7\xE3o (ant\xEDteses, vocabul\xE1rio de IA, fechos de efeito); n\xFAmeros, refer\xEAncias e termo sem mudan\xE7a",
          "ciclo12: dicas reescritas como frases completas, com verbo e artigo; conte\xFAdo, termo e refer\xEAncias sem mudan\xE7a",
          "ciclo13: lista de chutes das dicas 1 e 2 e conta do mesmo tamanho; selo do pacote"
        ],
        selo: "2e10afb4d200"
      },
      ambiguidade: {
        concorrentes: [
          "extrovers\xE3o",
          "amabilidade",
          "conscienciosidade",
          "abertura",
          "temperamento",
          "impulsividade",
          "otimismo",
          "introvers\xE3o",
          "resili\xEAncia",
          "estabilidade",
          "agressividade"
        ],
        mesmo_tamanho: 2
      }
    },
    {
      id: "psicologia-001",
      jogo: "psicologia",
      versao: 2,
      status: "revisado",
      ordem_sugerida: 23,
      termo: {
        exibicao: "Ansiedade",
        normalizado: "ANSIEDADE",
        tamanho: 9,
        separadores: [],
        classe: "substantivo"
      },
      nivel: 1,
      subtema: "emo\xE7\xE3o e psicopatologia",
      tags: [
        "transtornos de ansiedade",
        "epidemiologia",
        "TCC"
      ],
      dicas: [
        {
          ordem: 1,
          tipo: "categoria",
          texto: "\xC9 uma experi\xEAncia emocional estudada na psicologia cl\xEDnica."
        },
        {
          ordem: 2,
          tipo: "funcao",
          texto: "\xC9 uma palavra do dia a dia que tamb\xE9m nomeia um grupo inteiro de transtornos nos manuais diagn\xF3sticos."
        },
        {
          ordem: 3,
          tipo: "exemplo",
          texto: "Costuma vir com sono ruim, cansa\xE7o, irritabilidade e dificuldade de concentra\xE7\xE3o."
        },
        {
          ordem: 4,
          tipo: "contraste",
          texto: "Difere do medo, que responde a perigo presente, e da tristeza, voltada a perdas. Aqui o alvo \xE9 o futuro."
        },
        {
          ordem: 5,
          tipo: "detalhe",
          texto: "\xC9 a apreens\xE3o diante de amea\xE7a futura ou incerta, e os transtornos desse grupo s\xE3o os mais prevalentes da sa\xFAde mental."
        },
        {
          ordem: 6,
          tipo: "quase_entrega",
          texto: "Na fala comum, \xE9 nervoso ou afli\xE7\xE3o. No corpo, aparece como cora\xE7\xE3o acelerado e frio na barriga."
        }
      ],
      explicacao: {
        resumo: "Apreens\xE3o diante de uma amea\xE7a futura ou incerta. Faz parte da vida; vira transtorno quando \xE9 desproporcional, dura muito e atrapalha o dia a dia.",
        texto: [
          "Ficar nervoso antes de uma prova ajuda a estudar. O problema come\xE7a quando o medo \xE9 grande demais para a situa\xE7\xE3o, n\xE3o passa e impede a pessoa de viver. Os transtornos de ansiedade, como p\xE2nico, ansiedade generalizada, fobia social e fobias espec\xEDficas, s\xE3o os transtornos mentais mais comuns: em grandes inqu\xE9ritos, at\xE9 33,7% das pessoas s\xE3o afetadas em algum momento da vida. Muitas nunca recebem diagn\xF3stico nem tratamento, e o quadro tende a ser cr\xF4nico [ref:pmid-26487813].",
          "A terapia cognitivo-comportamental funciona melhor que placebo. Numa meta-an\xE1lise de 41 ensaios cl\xEDnicos com 2.843 pacientes, ela quase triplicou a chance de resposta em rela\xE7\xE3o ao placebo. O efeito foi grande em transtorno obsessivo-compulsivo, ansiedade generalizada e estresse agudo, e menor em estresse p\xF3s-traum\xE1tico, fobia social e p\xE2nico [ref:pmid-29451967]."
        ],
        na_pratica: "Para separar ansiedade comum de transtorno, pergunte por intensidade, dura\xE7\xE3o e preju\xEDzo. Quando h\xE1 transtorno, a TCC funciona melhor que placebo, com efeito que muda conforme o diagn\xF3stico."
      },
      referencias: [
        "pmid-26487813",
        "pmid-29451967"
      ],
      motivo_inclusao: "Termo de uso di\xE1rio em qualquer servi\xE7o de sa\xFAde; ensina a separar emo\xE7\xE3o normal de transtorno e mostra o tamanho real do efeito da TCC.",
      revisao: {
        criado_em: "2026-12-16",
        revisado_em: "2026-12-17",
        ciclos: [
          3,
          5,
          9,
          12,
          13
        ],
        notas: [
          "ciclo3: escada reescrita; candidatos d1..d4 = 6/3/3/2; dica 1 alargada; dica 2 abre a confus\xE3o com depress\xE3o, do mesmo tamanho",
          "ciclo5: dica 6 sem o cognato ingl\xEAs; dica 3 s\xF3 com sintomas comuns \xE0 depress\xE3o, do mesmo tamanho, e a dica 4 separa pela dire\xE7\xE3o ao futuro; d1 admite: depress\xE3o, desamparo, compaix\xE3o, esperan\xE7a, nostalgia",
          "ciclo9: s\xF3 reda\xE7\xE3o (ant\xEDteses, vocabul\xE1rio de IA, fechos de efeito); n\xFAmeros, refer\xEAncias e termo sem mudan\xE7a",
          "ciclo12: dicas reescritas como frases completas, com verbo e artigo; conte\xFAdo, termo e refer\xEAncias sem mudan\xE7a",
          "ciclo13: lista de chutes das dicas 1 e 2 e conta do mesmo tamanho; selo do pacote"
        ],
        selo: "7f64218e0936"
      },
      ambiguidade: {
        concorrentes: [
          "medo",
          "tristeza",
          "raiva",
          "depress\xE3o",
          "ang\xFAstia",
          "humor",
          "estresse",
          "culpa",
          "vergonha",
          "p\xE2nico",
          "euforia"
        ],
        mesmo_tamanho: 1
      }
    },
    {
      id: "psicologia-037",
      jogo: "psicologia",
      versao: 1,
      status: "revisado",
      termo: {
        exibicao: "P\xE2nico",
        normalizado: "PANICO",
        tamanho: 6,
        separadores: [],
        classe: "substantivo"
      },
      nivel: 1,
      subtema: "transtornos de ansiedade",
      tags: [
        "ansiedade",
        "tratamento"
      ],
      dicas: [
        {
          ordem: 1,
          tipo: "categoria",
          texto: "\xC9 um termo da psicopatologia."
        },
        {
          ordem: 2,
          tipo: "funcao",
          texto: "Tamb\xE9m \xE9 palavra do dia a dia, usada para o medo que toma conta de algu\xE9m."
        },
        {
          ordem: 3,
          tipo: "exemplo",
          texto: "Uma crise chega ao pico em minutos, com cora\xE7\xE3o disparado, falta de ar e medo de morrer."
        },
        {
          ordem: 4,
          tipo: "contraste",
          texto: "Diferente da ansiedade generalizada, vem em crises que surgem de repente."
        },
        {
          ordem: 5,
          tipo: "detalhe",
          texto: "D\xE1 nome a um dos transtornos de ansiedade, tratado com terapia cognitivo-comportamental e certos antidepressivos."
        },
        {
          ordem: 6,
          tipo: "quase_entrega",
          texto: "\xC9 o nome da s\xEDndrome em que a pessoa teme ter uma nova crise."
        }
      ],
      explicacao: {
        resumo: "Medo intenso que chega de repente, em crises, com cora\xE7\xE3o disparado e sensa\xE7\xE3o de perigo. D\xE1 nome a um dos transtornos de ansiedade.",
        texto: [
          "Numa crise de p\xE2nico, o cora\xE7\xE3o dispara, falta ar, v\xEAm tremor e a certeza de que algo terr\xEDvel vai acontecer, muitas vezes sem motivo aparente. Os transtornos de ansiedade, entre eles o p\xE2nico, s\xE3o comuns e incapacitantes e come\xE7am em geral entre a inf\xE2ncia e o in\xEDcio da vida adulta. Diferem da ansiedade passageira por serem desproporcionais, persistentes e por atrapalharem a vida. Atingem quase o dobro de mulheres e costumam vir junto com depress\xE3o e uso de subst\xE2ncias [ref:pmid-27349358].",
          "Como os sintomas imitam doen\xE7as do corpo, \xE9 obrigat\xF3rio descartar problemas da tireoide, do cora\xE7\xE3o e da respira\xE7\xE3o, al\xE9m de intoxica\xE7\xE3o ou abstin\xEAncia. Sem tratamento, os quadros tendem a voltar. Terapia cognitivo-comportamental e antidepressivos como os inibidores da recapta\xE7\xE3o de serotonina funcionam, e a combina\xE7\xE3o pode ser melhor [ref:pmid-27349358]."
        ],
        na_pratica: "Na primeira crise, descarte causa card\xEDaca, tireoidiana e uso de subst\xE2ncias. Confirmado o quadro, ofere\xE7a terapia cognitivo-comportamental e discuta medica\xE7\xE3o."
      },
      referencias: [
        "pmid-27349358"
      ],
      motivo_inclusao: "Quadro comum na emerg\xEAncia e na aten\xE7\xE3o prim\xE1ria, muitas vezes confundido com doen\xE7a do cora\xE7\xE3o.",
      revisao: {
        criado_em: "2026-12-17",
        revisado_em: "2026-12-17",
        ciclos: [
          13
        ],
        notas: [
          "ciclo13: desafio novo, escrito com a regra do tamanho; refer\xEAncia conferida no PubMed"
        ],
        selo: "5f4328c61147"
      },
      ambiguidade: {
        concorrentes: [
          "pavor",
          "terror",
          "susto",
          "fobia",
          "ansiedade",
          "desespero",
          "ang\xFAstia",
          "afli\xE7\xE3o",
          "trauma",
          "medo",
          "histeria",
          "choque"
        ],
        mesmo_tamanho: 3
      },
      ordem_sugerida: 24
    },
    {
      id: "psicologia-005",
      jogo: "psicologia",
      versao: 2,
      status: "revisado",
      ordem_sugerida: 25,
      termo: {
        exibicao: "Heur\xEDstica",
        normalizado: "HEURISTICA",
        tamanho: 10,
        separadores: [],
        classe: "substantivo"
      },
      nivel: 2,
      subtema: "cogni\xE7\xE3o",
      tags: [
        "julgamento",
        "tomada de decis\xE3o",
        "racioc\xEDnio cl\xEDnico"
      ],
      dicas: [
        {
          ordem: 1,
          tipo: "categoria",
          texto: "\xC9 um conceito da psicologia cognitiva com uso em v\xE1rias \xE1reas da sa\xFAde."
        },
        {
          ordem: 2,
          tipo: "funcao",
          texto: "\xC9 ensinado em cursos de racioc\xEDnio cl\xEDnico, ao lado de probabilidade pr\xE9-teste e de raz\xE3o de verossimilhan\xE7a."
        },
        {
          ordem: 3,
          tipo: "exemplo",
          texto: "O m\xE9dico que acabou de ver dois casos de embolia passa a achar esse diagn\xF3stico mais prov\xE1vel no plant\xE3o."
        },
        {
          ordem: 4,
          tipo: "contraste",
          texto: "Vem antes do vi\xE9s: \xE9 o procedimento r\xE1pido de racioc\xEDnio que, em certas condi\xE7\xF5es, produz o vi\xE9s."
        },
        {
          ordem: 5,
          tipo: "detalhe",
          texto: "\xC9 um atalho mental que simplifica decis\xF5es sob incerteza e costuma funcionar, \xE0 custa de erros previs\xEDveis."
        },
        {
          ordem: 6,
          tipo: "quase_entrega",
          texto: "O nome vem do grego, ligado ao verbo descobrir. Tversky e Kahneman descreveram tr\xEAs desses atalhos em 1974."
        }
      ],
      explicacao: {
        resumo: "Atalho mental para julgar probabilidades e frequ\xEAncias com pouco esfor\xE7o. Economiza tempo e em geral acerta, mas produz erros previs\xEDveis.",
        texto: [
          "Ningu\xE9m calcula probabilidades o tempo todo; usamos atalhos. Em 1974, Tversky e Kahneman descreveram tr\xEAs. Representatividade: julgar se algo pertence a um grupo pela semelhan\xE7a, como achar que um rapaz t\xEDmido e organizado deve ser bibliotec\xE1rio. Disponibilidade: julgar se algo \xE9 frequente pela facilidade de lembrar exemplos. Ancoragem: partir de um n\xFAmero inicial e ajustar pouco. Esses atalhos economizam esfor\xE7o e costumam funcionar, mas levam a erros sistem\xE1ticos e previs\xEDveis [ref:pmid-17835457].",
          "Na cl\xEDnica, uma revis\xE3o sistem\xE1tica de 20 estudos com 6.810 m\xE9dicos encontrou excesso de confian\xE7a, ancoragem e vi\xE9s de disponibilidade associados a erro diagn\xF3stico em 36,5% a 77% dos casos estudados. A maioria dos estudos (60%) foi de baixa qualidade [ref:pmid-27809908]."
        ],
        na_pratica: "Use o atalho e confira depois. Diante de um diagn\xF3stico que veio r\xE1pido demais, pergunte o que mais explicaria o quadro."
      },
      referencias: [
        "pmid-17835457",
        "pmid-27809908"
      ],
      motivo_inclusao: "Base para entender racioc\xEDnio cl\xEDnico e erro diagn\xF3stico; aparece em discuss\xF5es de decis\xE3o compartilhada e seguran\xE7a do paciente.",
      revisao: {
        criado_em: "2026-12-16",
        revisado_em: "2026-12-17",
        ciclos: [
          3,
          5,
          9,
          12,
          13
        ],
        notas: [
          "ciclo3: escada reescrita; candidatos d1..d4 = 5/4/2/1; dica 1 diferente da de ancoragem; defini\xE7\xE3o desceu para a dica 5",
          "ciclo5: dica 1 alargada; dica 2 sem erro diagn\xF3stico, que fechava; dica 6 sem a palavra irm\xE3 de mesma raiz grega; d1 admite: infer\xEAncia, racioc\xEDnio, julgamento, habitua\xE7\xE3o, frustra\xE7\xE3o",
          "ciclo9: s\xF3 reda\xE7\xE3o (ant\xEDteses, vocabul\xE1rio de IA, fechos de efeito); n\xFAmeros, refer\xEAncias e termo sem mudan\xE7a",
          "ciclo12: dicas reescritas como frases completas, com verbo e artigo; conte\xFAdo, termo e refer\xEAncias sem mudan\xE7a",
          "ciclo13: lista de chutes das dicas 1 e 2 e conta do mesmo tamanho; selo do pacote"
        ],
        selo: "d7480eef1c13"
      },
      ambiguidade: {
        concorrentes: [
          "vi\xE9s",
          "intui\xE7\xE3o",
          "racioc\xEDnio",
          "julgamento",
          "ancoragem",
          "disponibilidade",
          "representatividade",
          "infer\xEAncia",
          "probabilidade",
          "decis\xE3o",
          "estimativa"
        ],
        mesmo_tamanho: 4
      }
    },
    {
      id: "psicologia-019",
      jogo: "psicologia",
      versao: 2,
      status: "revisado",
      ordem_sugerida: 26,
      termo: {
        exibicao: "Autoestima",
        normalizado: "AUTOESTIMA",
        tamanho: 10,
        separadores: [],
        classe: "substantivo"
      },
      nivel: 1,
      subtema: "personalidade e desenvolvimento",
      tags: [
        "depress\xE3o",
        "autoconceito"
      ],
      dicas: [
        {
          ordem: 1,
          tipo: "categoria",
          texto: "\xC9 um aspecto do modo como a pessoa se v\xEA, estudado pela psicologia da personalidade."
        },
        {
          ordem: 2,
          tipo: "funcao",
          texto: "Aparece em pesquisas com adolescentes e em estudos sobre redes sociais."
        },
        {
          ordem: 3,
          tipo: "exemplo",
          texto: "Programas para elevar esse aspecto n\xE3o mostraram causar desfechos melhores, e elogio indiscriminado pode favorecer narcisismo."
        },
        {
          ordem: 4,
          tipo: "contraste",
          texto: "\xC9 um julgamento amplo de valor, que abrange mais que a imagem do pr\xF3prio corpo ou a cren\xE7a de dar conta de uma tarefa."
        },
        {
          ordem: 5,
          tipo: "detalhe",
          texto: "\xC9 a avalia\xE7\xE3o global que a pessoa faz do pr\xF3prio valor, e o n\xEDvel baixo prev\xEA depress\xE3o mais que o inverso."
        },
        {
          ordem: 6,
          tipo: "quase_entrega",
          texto: "No dia a dia, \xE9 gostar de si mesmo e se sentir digno de respeito."
        }
      ],
      explicacao: {
        resumo: "A avalia\xE7\xE3o que a pessoa faz do pr\xF3prio valor. Muito usada como alvo de interven\xE7\xE3o, traz menos benef\xEDcios comprovados do que se costuma supor.",
        texto: [
          "Por anos, escolas e fam\xEDlias tentaram elevar a autoestima das crian\xE7as esperando melhores notas e menos problemas. Uma revis\xE3o extensa mostrou que a liga\xE7\xE3o com o desempenho escolar \xE9 modesta e que, em parte, \xE9 o caminho inverso: ir bem na escola \xE9 que eleva a autoestima. Os benef\xEDcios claros se resumem a mais iniciativa e sentimentos agrad\xE1veis, e programas para elev\xE1-la n\xE3o mostraram melhorar desfechos. Elogio sem crit\xE9rio pode at\xE9 favorecer o narcisismo [ref:pmid-26151640].",
          "Na depress\xE3o, a rela\xE7\xE3o existe. Numa meta-an\xE1lise de 77 estudos que acompanharam pessoas ao longo do tempo, autoestima baixa previu depress\xE3o futura com mais for\xE7a do que a depress\xE3o previu queda da autoestima. Na ansiedade, os dois sentidos tiveram peso parecido [ref:pmid-22730921]."
        ],
        na_pratica: "Elogio sem crit\xE9rio para elevar a autoestima n\xE3o tem respaldo. Autoestima baixa e persistente, por\xE9m, merece aten\xE7\xE3o como poss\xEDvel fator de risco para depress\xE3o."
      },
      referencias: [
        "pmid-26151640",
        "pmid-22730921"
      ],
      motivo_inclusao: "Termo onipresente na cl\xEDnica e no senso comum; a evid\xEAncia corrige a expectativa de que elev\xE1-la resolve tudo.",
      revisao: {
        criado_em: "2026-12-16",
        revisado_em: "2026-12-17",
        ciclos: [
          3,
          5,
          9,
          12,
          13
        ],
        notas: [
          "ciclo3: escada reescrita; candidatos d1..d4 = 5/3/2/1; escala de Rosenberg saiu; autoimagem (10) fica at\xE9 a dica 4",
          "ciclo5: dica 2 sem autoajuda; dica 6 sem cognato; d1 admite: autoimagem, identidade, narcisismo, autoengano, pessimismo",
          "ciclo9: s\xF3 reda\xE7\xE3o (ant\xEDteses, vocabul\xE1rio de IA, fechos de efeito); n\xFAmeros, refer\xEAncias e termo sem mudan\xE7a",
          "ciclo12: dicas reescritas como frases completas, com verbo e artigo; conte\xFAdo, termo e refer\xEAncias sem mudan\xE7a",
          "ciclo13: lista de chutes das dicas 1 e 2 e conta do mesmo tamanho; selo do pacote"
        ],
        selo: "3f8cbec4479a"
      },
      ambiguidade: {
        concorrentes: [
          "autoimagem",
          "identidade",
          "autoconceito",
          "vaidade",
          "narcisismo",
          "inseguran\xE7a",
          "apar\xEAncia",
          "perfeccionismo",
          "compara\xE7\xE3o",
          "autoconfian\xE7a",
          "corpo"
        ],
        mesmo_tamanho: 4
      }
    },
    {
      id: "psicologia-014",
      jogo: "psicologia",
      versao: 2,
      status: "revisado",
      ordem_sugerida: 27,
      termo: {
        exibicao: "Anedonia",
        normalizado: "ANEDONIA",
        tamanho: 8,
        separadores: [],
        classe: "substantivo"
      },
      nivel: 2,
      subtema: "emo\xE7\xE3o e psicopatologia",
      tags: [
        "depress\xE3o",
        "recompensa",
        "motiva\xE7\xE3o"
      ],
      dicas: [
        {
          ordem: 1,
          tipo: "categoria",
          texto: "\xC9 um sintoma descrito na psicopatologia."
        },
        {
          ordem: 2,
          tipo: "funcao",
          texto: "Entra nas perguntas de rastreio do humor feitas na aten\xE7\xE3o prim\xE1ria."
        },
        {
          ordem: 3,
          tipo: "exemplo",
          texto: "Um paciente que adorava futebol assiste ao jogo do time e diz que n\xE3o sente nada."
        },
        {
          ordem: 4,
          tipo: "contraste",
          texto: "Pode existir sem tristeza e ocupar o lugar do humor deprimido como crit\xE9rio central da depress\xE3o."
        },
        {
          ordem: 5,
          tipo: "detalhe",
          texto: "\xC9 a perda de interesse ou de prazer. Pesquisas separam o prazer de consumir da motiva\xE7\xE3o de buscar recompensa."
        },
        {
          ordem: 6,
          tipo: "quase_entrega",
          texto: "O nome vem do grego e quer dizer sem prazer."
        }
      ],
      explicacao: {
        resumo: "Perda do interesse ou do prazer em coisas que antes eram boas. \xC9 um dos dois sintomas centrais da depress\xE3o, ao lado do humor deprimido.",
        texto: [
          "Gostar de uma coisa tem duas partes: querer ir atr\xE1s dela e sentir prazer quando ela acontece. Treadway e Zald argumentam que d\xE9cadas de resultados contradit\xF3rios sobre a biologia da anedonia v\xEAm de misturar essas duas partes. Estudos em animais ligam a dopamina sobretudo ao querer, a parte da motiva\xE7\xE3o [ref:pmid-20603146].",
          "Por isso eles prop\xF5em separar falta de prazer de falta de motiva\xE7\xE3o e falam em anedonia decisional: o peso do sintoma na decis\xE3o de buscar algo bom [ref:pmid-20603146]. A diferen\xE7a importa na consulta, porque o paciente pode gostar do passeio quando vai e, mesmo assim, n\xE3o conseguir sair de casa para ir."
        ],
        na_pratica: "Pergunte separado: a pessoa n\xE3o sente prazer quando faz, ou n\xE3o consegue se mover para fazer? A segunda resposta aponta para a motiva\xE7\xE3o, que a pergunta cl\xE1ssica sobre prazer n\xE3o capta."
      },
      referencias: [
        "pmid-20603146"
      ],
      motivo_inclusao: "Sintoma central da depress\xE3o que todo profissional de sa\xFAde mental avalia; a distin\xE7\xE3o entre prazer e motiva\xE7\xE3o melhora a anamnese.",
      revisao: {
        criado_em: "2026-12-16",
        revisado_em: "2026-12-17",
        ciclos: [
          3,
          5,
          9,
          12,
          13
        ],
        notas: [
          "ciclo3: escada reescrita; candidatos d1..d4 = 7/5/2/1; dica 1 alargada; defini\xE7\xE3o desceu para a dica 5",
          "ciclo5: dica 2 sem o crit\xE9rio diagn\xF3stico; dica 4 esclarece que substitui o humor deprimido como crit\xE9rio; dica 6 sem hedon\xE9; d1 admite: tristeza, anorexia, letargia, obsess\xE3o, agita\xE7\xE3o",
          "ciclo9: s\xF3 reda\xE7\xE3o (ant\xEDteses, vocabul\xE1rio de IA, fechos de efeito); n\xFAmeros, refer\xEAncias e termo sem mudan\xE7a",
          "ciclo12: dicas reescritas como frases completas, com verbo e artigo; conte\xFAdo, termo e refer\xEAncias sem mudan\xE7a",
          "ciclo13: lista de chutes das dicas 1 e 2 e conta do mesmo tamanho; selo do pacote"
        ],
        selo: "9497ec2f815d"
      },
      ambiguidade: {
        concorrentes: [
          "tristeza",
          "ins\xF4nia",
          "apatia",
          "desesperan\xE7a",
          "culpa",
          "fadiga",
          "irritabilidade",
          "des\xE2nimo",
          "choro",
          "idea\xE7\xE3o",
          "humor"
        ],
        mesmo_tamanho: 2
      }
    },
    {
      id: "psicologia-016",
      jogo: "psicologia",
      versao: 2,
      status: "revisado",
      ordem_sugerida: 28,
      termo: {
        exibicao: "Disson\xE2ncia",
        normalizado: "DISSONANCIA",
        tamanho: 11,
        separadores: [],
        classe: "substantivo"
      },
      nivel: 3,
      subtema: "cogni\xE7\xE3o",
      tags: [
        "psicologia social",
        "Festinger",
        "preven\xE7\xE3o"
      ],
      dicas: [
        {
          ordem: 1,
          tipo: "categoria",
          texto: "\xC9 um conceito cl\xE1ssico da psicologia social."
        },
        {
          ordem: 2,
          tipo: "funcao",
          texto: "Aparece em estudos sobre propaganda, pol\xEDtica e h\xE1bitos de consumo."
        },
        {
          ordem: 3,
          tipo: "exemplo",
          texto: "Um fumante que conhece os riscos passa a dizer que o av\xF4 fumou a vida toda e viveu at\xE9 os 90."
        },
        {
          ordem: 4,
          tipo: "contraste",
          texto: "A ambival\xEAncia tolera os dois lados. Aqui o desconforto leva a justificar, minimizar ou mudar um deles."
        },
        {
          ordem: 5,
          tipo: "detalhe",
          texto: "\xC9 o desconforto de manter duas cren\xE7as, ou uma cren\xE7a e uma a\xE7\xE3o, incompat\xEDveis entre si."
        },
        {
          ordem: 6,
          tipo: "quase_entrega",
          texto: "Na m\xFAsica, \xE9 a combina\xE7\xE3o de sons que soa inst\xE1vel. A teoria \xE9 de Leon Festinger, de 1957."
        }
      ],
      explicacao: {
        resumo: "Desconforto de sustentar cren\xE7as, ou cren\xE7a e a\xE7\xE3o, que n\xE3o combinam. A pessoa alivia mudando uma delas ou arranjando justificativas. Teoria de Festinger, de 1957.",
        texto: [
          'Quem fuma e sabe que fumar faz mal sente um inc\xF4modo: ou para de fumar, ou se convence de que "o av\xF4 fumou e viveu at\xE9 os 90". Esse inc\xF4modo \xE9 a disson\xE2ncia. Ela \xE9 usada na preven\xE7\xE3o de transtornos alimentares: as participantes argumentam contra o ideal de magreza e, para manter a coer\xEAncia, passam a acreditar menos nele. Num ensaio cl\xEDnico com 481 adolescentes insatisfeitas com o corpo, o programa reduziu em 60% o risco de come\xE7ar um transtorno alimentar em 3 anos, comparado a s\xF3 avaliar [ref:pmid-18377128].',
          "Uma meta-an\xE1lise de 56 ensaios cl\xEDnicos com 7.808 participantes encontrou efeito pequeno nos sintomas contra controles m\xEDnimos e ainda menor contra outras interven\xE7\xF5es s\xE9rias. Programas com mais atividades que geram disson\xE2ncia tiveram efeito maior [ref:pmid-31004832]."
        ],
        na_pratica: "O efeito desses programas encolhe quando a compara\xE7\xE3o \xE9 com outra interven\xE7\xE3o s\xE9ria. Ao ler um ensaio cl\xEDnico, veja com o que ele comparou: controle m\xEDnimo e tratamento ativo d\xE3o n\xFAmeros diferentes."
      },
      referencias: [
        "pmid-18377128",
        "pmid-31004832"
      ],
      motivo_inclusao: "Teoria cl\xE1ssica que virou interven\xE7\xE3o testada em ensaios; ensina a ler o efeito conforme o comparador.",
      revisao: {
        criado_em: "2026-12-16",
        revisado_em: "2026-12-17",
        ciclos: [
          3,
          5,
          9,
          12,
          13
        ],
        notas: [
          "ciclo3: escada reescrita; candidatos d1..d4 = 5/4/1/1; dica 1 n\xE3o descreve mais a teoria; Festinger s\xF3 na dica 6",
          "ciclo5: dica 4 e resumo corrigidos (IMPRECISA: reduzir a tens\xE3o tamb\xE9m por justificativa ou minimiza\xE7\xE3o); T1 sem a aplica\xE7\xE3o com mais dados; na_pratica com sujeito; dica 2 sem tabagismo e transtornos alimentares; d1 admite: conformismo, estere\xF3tipo, preconceito, polariza\xE7\xE3o, favoritismo",
          "ciclo9: s\xF3 reda\xE7\xE3o (ant\xEDteses, vocabul\xE1rio de IA, fechos de efeito); n\xFAmeros, refer\xEAncias e termo sem mudan\xE7a",
          "ciclo12: dicas reescritas como frases completas, com verbo e artigo; conte\xFAdo, termo e refer\xEAncias sem mudan\xE7a",
          "ciclo13: lista de chutes das dicas 1 e 2 e conta do mesmo tamanho; selo do pacote"
        ],
        selo: "d6753d42b900"
      },
      ambiguidade: {
        concorrentes: [
          "persuas\xE3o",
          "conformidade",
          "atitude",
          "obedi\xEAncia",
          "influ\xEAncia",
          "estere\xF3tipo",
          "preconceito",
          "atribui\xE7\xE3o",
          "polariza\xE7\xE3o",
          "propaganda",
          "heur\xEDstica"
        ],
        mesmo_tamanho: 3
      }
    },
    {
      id: "psicologia-038",
      jogo: "psicologia",
      versao: 1,
      status: "revisado",
      termo: {
        exibicao: "Agorafobia",
        normalizado: "AGORAFOBIA",
        tamanho: 10,
        separadores: [],
        classe: "substantivo"
      },
      nivel: 2,
      subtema: "transtornos de ansiedade",
      tags: [
        "evita\xE7\xE3o",
        "ansiedade"
      ],
      dicas: [
        {
          ordem: 1,
          tipo: "categoria",
          texto: "\xC9 um diagn\xF3stico da psicopatologia ligado ao medo."
        },
        {
          ordem: 2,
          tipo: "funcao",
          texto: "Leva a evitar lugares de onde seria dif\xEDcil sair ou pedir ajuda."
        },
        {
          ordem: 3,
          tipo: "exemplo",
          texto: "Filas, transporte p\xFAblico, multid\xF5es e sair de casa sozinho est\xE3o entre as situa\xE7\xF5es temidas."
        },
        {
          ordem: 4,
          tipo: "contraste",
          texto: "Diferente da fobia social, o medo central n\xE3o \xE9 ser avaliado pelos outros, e sim ficar sem sa\xEDda."
        },
        {
          ordem: 5,
          tipo: "detalhe",
          texto: "\xC9 um dos transtornos de ansiedade e costuma come\xE7ar no in\xEDcio da vida adulta."
        },
        {
          ordem: 6,
          tipo: "quase_entrega",
          texto: "O nome vem do grego e junta a pra\xE7a do mercado ao medo."
        }
      ],
      explicacao: {
        resumo: "Transtorno de ansiedade em que a pessoa teme e evita lugares de onde seria dif\xEDcil sair ou receber ajuda, como \xF4nibus, filas e multid\xF5es.",
        texto: [
          "Na agorafobia, a pessoa passa a evitar \xF4nibus, shopping, fila de banco ou at\xE9 sair de casa sozinha, com medo de passar mal e n\xE3o conseguir escapar ou ser socorrida. O mundo dela vai encolhendo. A agorafobia faz parte dos transtornos de ansiedade, que s\xE3o comuns, incapacitantes e come\xE7am em geral entre a inf\xE2ncia e o in\xEDcio da vida adulta. Eles diferem da ansiedade passageira por serem desproporcionais \xE0 amea\xE7a real, persistentes e por atrapalharem a vida [ref:pmid-27349358].",
          "Atingem quase o dobro de mulheres e costumam vir junto com depress\xE3o e uso de \xE1lcool e outras drogas. Sem tratamento, tendem a voltar. Terapia cognitivo-comportamental e certos antidepressivos funcionam, e a combina\xE7\xE3o dos dois pode ser melhor do que cada um sozinho [ref:pmid-27349358]."
        ],
        na_pratica: "Pergunte quais lugares a pessoa deixou de frequentar. A exposi\xE7\xE3o gradual, dentro da terapia cognitivo-comportamental, ajuda a recuperar esses espa\xE7os."
      },
      referencias: [
        "pmid-27349358"
      ],
      motivo_inclusao: "Transtorno que encolhe a vida da pessoa sem chamar aten\xE7\xE3o; ensina a perguntar pela evita\xE7\xE3o.",
      revisao: {
        criado_em: "2026-12-17",
        revisado_em: "2026-12-17",
        ciclos: [
          13
        ],
        notas: [
          "ciclo13: desafio novo, escrito com a regra do tamanho; refer\xEAncia conferida no PubMed"
        ],
        selo: "5787637ae97a"
      },
      ambiguidade: {
        concorrentes: [
          "claustrofobia",
          "sociofobia",
          "p\xE2nico",
          "ansiedade",
          "acrofobia",
          "hipocondria",
          "fobia",
          "timidez",
          "evita\xE7\xE3o",
          "nosofobia"
        ],
        mesmo_tamanho: 1
      },
      ordem_sugerida: 29
    },
    {
      id: "psicologia-024",
      jogo: "psicologia",
      versao: 2,
      status: "revisado",
      ordem_sugerida: 30,
      termo: {
        exibicao: "Ambival\xEAncia",
        normalizado: "AMBIVALENCIA",
        tamanho: 12,
        separadores: [],
        classe: "substantivo"
      },
      nivel: 2,
      subtema: "psicoterapias e rela\xE7\xE3o terap\xEAutica",
      tags: [
        "entrevista motivacional",
        "mudan\xE7a de comportamento"
      ],
      dicas: [
        {
          ordem: 1,
          tipo: "categoria",
          texto: "\xC9 um estado psicol\xF3gico relevante em aconselhamento de sa\xFAde."
        },
        {
          ordem: 2,
          tipo: "funcao",
          texto: "Aparece no aconselhamento para parar de fumar, beber menos ou tomar o rem\xE9dio direito."
        },
        {
          ordem: 3,
          tipo: "exemplo",
          texto: "O paciente diz: sei que preciso parar de beber, mas \xE9 a \xFAnica hora do dia em que consigo relaxar."
        },
        {
          ordem: 4,
          tipo: "contraste",
          texto: "\xC9 parte normal do processo. Confundir isso com resist\xEAncia ou falta de motiva\xE7\xE3o leva a combater o que deveria ser explorado."
        },
        {
          ordem: 5,
          tipo: "detalhe",
          texto: "\xC9 querer e n\xE3o querer mudar ao mesmo tempo, com motivos reais dos dois lados."
        },
        {
          ordem: 6,
          tipo: "quase_entrega",
          texto: "Na psiquiatria cl\xE1ssica, s\xE3o sentimentos opostos dirigidos ao mesmo objeto, como amor e raiva pela mesma pessoa."
        }
      ],
      explicacao: {
        resumo: "Querer e n\xE3o querer mudar ao mesmo tempo. Na entrevista motivacional, \xE9 vista como etapa normal e trabalhada a partir das palavras do pr\xF3prio paciente.",
        texto: [
          '"Sei que preciso parar de beber, mas \xE9 o \xFAnico momento em que relaxo." Essa frase mostra a ambival\xEAncia: os dois lados existem de verdade. Quando o profissional insiste s\xF3 no lado da mudan\xE7a, o paciente tende a defender o outro. A entrevista motivacional, criada por Miller e Rollnick, foi constru\xEDda em torno desse conflito e \xE9 usada em problemas de estilo de vida e doen\xE7as [ref:pmid-15826439].',
          "Numa meta-an\xE1lise de 72 ensaios cl\xEDnicos randomizados, ela superou o conselho tradicional em peso, colesterol, press\xE3o arterial e consumo de \xE1lcool, sem efeito no n\xFAmero de cigarros e na glicemia. Funcionou em cerca de tr\xEAs de cada quatro estudos, e mais de um encontro com o paciente ajudou a garantir o efeito [ref:pmid-15826439]."
        ],
        na_pratica: 'Diante de um "sim, mas", pe\xE7a ao paciente os motivos dele para mudar e segure a vontade de argumentar por esse lado. A meta-an\xE1lise \xE9 de 2005 e mistura desfechos muito diferentes.'
      },
      referencias: [
        "pmid-15826439"
      ],
      motivo_inclusao: "Conceito que organiza a entrevista motivacional, usada em quase toda \xE1rea da sa\xFAde; ensina a n\xE3o confundir conflito com resist\xEAncia.",
      revisao: {
        criado_em: "2026-12-16",
        revisado_em: "2026-12-17",
        ciclos: [
          3,
          5,
          9,
          12,
          13
        ],
        notas: [
          "ciclo3: escada reescrita; candidatos d1..d4 = 5/3/2/1; discrep\xE2ncia e autoefic\xE1cia (12) ficam em jogo depois da dica 2",
          "ciclo5: dica 2 sem entrevista motivacional; dica 6 sem valer; na_pratica com antecedente; d1 admite: autoefic\xE1cia, desesperan\xE7a, autocontrole, desmotiva\xE7\xE3o, conformidade",
          "ciclo9: s\xF3 reda\xE7\xE3o (ant\xEDteses, vocabul\xE1rio de IA, fechos de efeito); n\xFAmeros, refer\xEAncias e termo sem mudan\xE7a",
          "ciclo12: dicas reescritas como frases completas, com verbo e artigo; conte\xFAdo, termo e refer\xEAncias sem mudan\xE7a",
          "ciclo13: lista de chutes das dicas 1 e 2 e conta do mesmo tamanho; selo do pacote"
        ],
        selo: "49dcc9fe5384"
      },
      ambiguidade: {
        concorrentes: [
          "motiva\xE7\xE3o",
          "prontid\xE3o",
          "resist\xEAncia",
          "autoefic\xE1cia",
          "nega\xE7\xE3o",
          "contempla\xE7\xE3o",
          "desejo",
          "culpa",
          "expectativa",
          "confian\xE7a",
          "decis\xE3o"
        ],
        mesmo_tamanho: 2
      }
    },
    {
      id: "psicologia-006",
      jogo: "psicologia",
      versao: 2,
      status: "revisado",
      ordem_sugerida: 31,
      termo: {
        exibicao: "Ins\xF4nia",
        normalizado: "INSONIA",
        tamanho: 7,
        separadores: [],
        classe: "substantivo"
      },
      nivel: 1,
      subtema: "psicologia da sa\xFAde",
      tags: [
        "sono",
        "TCC-I",
        "diretriz"
      ],
      dicas: [
        {
          ordem: 1,
          tipo: "categoria",
          texto: "\xC9 uma queixa comum na aten\xE7\xE3o prim\xE1ria, estudada pela psicologia da sa\xFAde."
        },
        {
          ordem: 2,
          tipo: "funcao",
          texto: "O acompanhamento usa um di\xE1rio que o pr\xF3prio paciente preenche em casa durante algumas semanas."
        },
        {
          ordem: 3,
          tipo: "exemplo",
          texto: "Costuma piorar com caf\xE9 \xE0 tarde, telas \xE0 noite e preocupa\xE7\xE3o com o dia seguinte."
        },
        {
          ordem: 4,
          tipo: "contraste",
          texto: "H\xE1 oportunidade adequada para dormir e mesmo assim o sono n\xE3o vem, o que separa o quadro da priva\xE7\xE3o volunt\xE1ria."
        },
        {
          ordem: 5,
          tipo: "detalhe",
          texto: "\xC9 a dificuldade de iniciar ou manter o sono, ou o despertar precoce, com preju\xEDzo no dia seguinte."
        },
        {
          ordem: 6,
          tipo: "quase_entrega",
          texto: "Na linguagem popular, \xE9 perder o sono ou passar a noite em claro."
        }
      ],
      explicacao: {
        resumo: "Dificuldade persistente para pegar no sono ou mant\xEA-lo, mesmo com tempo e lugar para dormir, que atrapalha o dia seguinte. No quadro cr\xF4nico, o primeiro tratamento \xE9 a terapia cognitivo-comportamental.",
        texto: [
          "A diretriz do American College of Physicians recomenda a terapia cognitivo-comportamental para ins\xF4nia como primeiro tratamento para todos os adultos com ins\xF4nia cr\xF4nica, com recomenda\xE7\xE3o forte. Rem\xE9dio entra depois, por decis\xE3o conjunta com o paciente, quando a terapia sozinha n\xE3o resolveu [ref:pmid-27136449].",
          "A terapia junta v\xE1rias t\xE9cnicas: mudar cren\xE7as sobre o sono, usar a cama s\xF3 para dormir, restringir o tempo na cama, cuidar dos h\xE1bitos de sono e relaxar. Numa meta-an\xE1lise de 20 ensaios cl\xEDnicos com 1.162 adultos, a pessoa passou a dormir 19 minutos mais r\xE1pido e a ficar 26 minutos a menos acordada no meio da noite. O tempo total de sono quase n\xE3o mudou; o que melhorou foi a qualidade do tempo na cama [ref:pmid-26054060]."
        ],
        na_pratica: "A terapia combina v\xE1rias t\xE9cnicas; higiene do sono \xE9 s\xF3 uma delas. Em ensaios cl\xEDnicos de ins\xF4nia, o tempo total de sono muda pouco; os ganhos aparecem em adormecer e em acordar menos."
      },
      referencias: [
        "pmid-27136449",
        "pmid-26054060"
      ],
      motivo_inclusao: "Queixa comum em qualquer servi\xE7o; mostra uma interven\xE7\xE3o psicol\xF3gica recomendada como primeira linha por diretriz m\xE9dica.",
      revisao: {
        criado_em: "2026-12-16",
        revisado_em: "2026-12-17",
        ciclos: [
          3,
          5,
          9,
          12,
          13
        ],
        notas: [
          "ciclo3: escada reescrita; candidatos d1..d4 = 6/3/1/1; dica 2 vale para outros quadros com di\xE1rio (bulimia, enurese); continua f\xE1cil a partir da dica 3",
          "ciclo5: dica 2 sem o question\xE1rio de gravidade e sem tratamento; di\xE1rio vale tamb\xE9m para bulimia e zumbido; d1 admite: cansa\xE7o, tontura, solid\xE3o, afli\xE7\xE3o, zumbido",
          "ciclo9: s\xF3 reda\xE7\xE3o (ant\xEDteses, vocabul\xE1rio de IA, fechos de efeito); n\xFAmeros, refer\xEAncias e termo sem mudan\xE7a",
          "ciclo12: dicas reescritas como frases completas, com verbo e artigo; conte\xFAdo, termo e refer\xEAncias sem mudan\xE7a",
          "ciclo13: lista de chutes das dicas 1 e 2 e conta do mesmo tamanho; selo do pacote"
        ],
        selo: "e2cbc4f32c75"
      },
      ambiguidade: {
        concorrentes: [
          "dor",
          "cefaleia",
          "ansiedade",
          "fadiga",
          "enxaqueca",
          "estresse",
          "tontura",
          "zumbido",
          "dispepsia",
          "constipa\xE7\xE3o",
          "palpita\xE7\xE3o"
        ],
        mesmo_tamanho: 2
      }
    },
    {
      id: "psicologia-003",
      jogo: "psicologia",
      versao: 2,
      status: "revisado",
      ordem_sugerida: 32,
      termo: {
        exibicao: "Rumina\xE7\xE3o",
        normalizado: "RUMINACAO",
        tamanho: 9,
        separadores: [],
        classe: "substantivo"
      },
      nivel: 2,
      subtema: "emo\xE7\xE3o e psicopatologia",
      tags: [
        "depress\xE3o",
        "pensamento repetitivo",
        "transdiagn\xF3stico"
      ],
      dicas: [
        {
          ordem: 1,
          tipo: "categoria",
          texto: "\xC9 um processo mental estudado na regula\xE7\xE3o das emo\xE7\xF5es."
        },
        {
          ordem: 2,
          tipo: "funcao",
          texto: "\xC9 investigado por question\xE1rios de autorrelato e por tarefas de laborat\xF3rio sobre emo\xE7\xE3o."
        },
        {
          ordem: 3,
          tipo: "exemplo",
          texto: "Aparece nos quadros de humor e tamb\xE9m em compuls\xE3o alimentar, abuso de \xE1lcool e autoles\xE3o."
        },
        {
          ordem: 4,
          tipo: "contraste",
          texto: "Parece com a preocupa\xE7\xE3o, que mira o futuro, mas gira em torno do passado e do humor atual."
        },
        {
          ordem: 5,
          tipo: "detalhe",
          texto: "\xC9 pensar de forma repetitiva e passiva nos pr\xF3prios sintomas, nas causas e nas consequ\xEAncias do mal-estar."
        },
        {
          ordem: 6,
          tipo: "quase_entrega",
          texto: "O nome vem da digest\xE3o dos bovinos, que voltam a mastigar o alimento j\xE1 engolido."
        }
      ],
      explicacao: {
        resumo: "Pensar de novo e de novo no pr\xF3prio sofrimento, nas causas e nas consequ\xEAncias dele, sem chegar a uma solu\xE7\xE3o.",
        texto: [
          '\xC9 ficar repetindo "por que isso aconteceu comigo?" ou "o que h\xE1 de errado comigo?" sem sair do lugar. Pela teoria dos estilos de resposta, esse h\xE1bito piora a depress\xE3o, deixa o pensamento mais negativo, atrapalha a solu\xE7\xE3o de problemas e afasta as pessoas que poderiam ajudar. A rumina\xE7\xE3o prev\xEA melhor quem vai entrar em depress\xE3o do que quanto tempo ela dura, e aparece tamb\xE9m na ansiedade, na compuls\xE3o alimentar, no beber em excesso e na autoles\xE3o [ref:pmid-26158958].',
          'Nem todo pensamento repetido faz mal. Repensar pode ajudar a se recuperar de um trauma, a planejar e a adotar h\xE1bitos saud\xE1veis. A diferen\xE7a est\xE1 no conte\xFAdo do pensamento, no contexto e em quanto ele \xE9 abstrato ("por que sou assim?") ou concreto ("o que fa\xE7o amanh\xE3?") [ref:pmid-18298268].'
        ],
        na_pratica: "Investigue o como, al\xE9m do o qu\xEA: pensamento em c\xEDrculo, perguntas de por qu\xEA sem resposta, nenhuma a\xE7\xE3o no fim. Pergunte por ela tamb\xE9m na ansiedade, na compuls\xE3o alimentar e no uso de \xE1lcool."
      },
      referencias: [
        "pmid-26158958",
        "pmid-18298268"
      ],
      motivo_inclusao: "Processo que aparece em depress\xE3o, ansiedade e outros quadros; ajuda a avaliar o estilo de pensamento e n\xE3o s\xF3 o conte\xFAdo.",
      revisao: {
        criado_em: "2026-12-16",
        revisado_em: "2026-12-17",
        ciclos: [
          3,
          5,
          9,
          12,
          13
        ],
        notas: [
          "ciclo3: escada reescrita; candidatos d1..d4 = 6/3/2/1; dica 2 deixa distra\xE7\xE3o e supress\xE3o em jogo; exemplo da briga saiu",
          "ciclo5: dica 2 sem o question\xE1rio de estilo de resposta, que s\xF3 evoca este termo; d1 admite: supress\xE3o, aceita\xE7\xE3o, distra\xE7\xE3o, motiva\xE7\xE3o, percep\xE7\xE3o",
          "ciclo9: s\xF3 reda\xE7\xE3o (ant\xEDteses, vocabul\xE1rio de IA, fechos de efeito); n\xFAmeros, refer\xEAncias e termo sem mudan\xE7a",
          "ciclo12: dicas reescritas como frases completas, com verbo e artigo; conte\xFAdo, termo e refer\xEAncias sem mudan\xE7a",
          "ciclo13: lista de chutes das dicas 1 e 2 e conta do mesmo tamanho; selo do pacote"
        ],
        selo: "420875fa7ba4"
      },
      ambiguidade: {
        concorrentes: [
          "supress\xE3o",
          "reavalia\xE7\xE3o",
          "aceita\xE7\xE3o",
          "evita\xE7\xE3o",
          "distra\xE7\xE3o",
          "preocupa\xE7\xE3o",
          "dissocia\xE7\xE3o",
          "nega\xE7\xE3o",
          "repress\xE3o",
          "catastrofiza\xE7\xE3o",
          "aten\xE7\xE3o"
        ],
        mesmo_tamanho: 4
      }
    },
    {
      id: "psicologia-008",
      jogo: "psicologia",
      versao: 2,
      status: "revisado",
      ordem_sugerida: 33,
      termo: {
        exibicao: "Extin\xE7\xE3o",
        normalizado: "EXTINCAO",
        tamanho: 8,
        separadores: [],
        classe: "substantivo"
      },
      nivel: 1,
      subtema: "aprendizagem e comportamento",
      tags: [
        "condicionamento",
        "exposi\xE7\xE3o",
        "reca\xEDda"
      ],
      dicas: [
        {
          ordem: 1,
          tipo: "categoria",
          texto: "\xC9 um processo estudado em laborat\xF3rios de aprendizagem animal e humana."
        },
        {
          ordem: 2,
          tipo: "funcao",
          texto: "Aparece em artigos sobre fobias e sobre tratamentos baseados em exposi\xE7\xE3o."
        },
        {
          ordem: 3,
          tipo: "exemplo",
          texto: "Ignorar a birra que antes rendia aten\xE7\xE3o faz o choro piorar no in\xEDcio, antes de diminuir."
        },
        {
          ordem: 4,
          tipo: "contraste",
          texto: "\xC9 um aprendizado novo que compete com o antigo sem apagar a mem\xF3ria original, e por isso a resposta pode voltar."
        },
        {
          ordem: 5,
          tipo: "detalhe",
          texto: "\xC9 a queda de uma resposta aprendida quando o est\xEDmulo ou a consequ\xEAncia que a mantinha deixa de aparecer."
        },
        {
          ordem: 6,
          tipo: "quase_entrega",
          texto: "Na biologia, o mesmo nome designa o desaparecimento definitivo de uma esp\xE9cie."
        }
      ],
      explicacao: {
        resumo: "Enfraquecimento de uma resposta aprendida quando ela deixa de vir acompanhada daquilo que a mantinha. \xC9 a base dos tratamentos por exposi\xE7\xE3o.",
        texto: [
          "Quem foi mordido por um cachorro passa a ter medo deles. Se convive com muitos cachorros que n\xE3o mordem, o medo diminui: isso \xE9 extin\xE7\xE3o. Mas o medo antigo n\xE3o \xE9 apagado; uma mem\xF3ria nova, de seguran\xE7a, passa a competir com ele. Por isso os tratamentos por exposi\xE7\xE3o funcionam bem na ansiedade, mas a reca\xEDda n\xE3o \xE9 rara. A s\xEDntese de Vervliet e colaboradores \xE9 que a extin\xE7\xE3o \xE9 f\xE1cil de aprender e dif\xEDcil de lembrar, e que o tratamento deve fortalecer essa lembran\xE7a no longo prazo [ref:pmid-23537484].",
          "Da\xED o modelo de aprendizagem inibit\xF3ria, que sugere formas de fortalecer a nova mem\xF3ria: surpreender a expectativa catastr\xF3fica, tirar sinais de seguran\xE7a, variar os est\xEDmulos e praticar em v\xE1rios lugares, entre outras [ref:pmid-24864005]."
        ],
        na_pratica: "Quando o medo volta depois da exposi\xE7\xE3o, a mem\xF3ria antiga foi reativada. Treinar em lugares variados e sem sinais de seguran\xE7a ajuda a nova aprendizagem a valer fora do consult\xF3rio."
      },
      referencias: [
        "pmid-23537484",
        "pmid-24864005"
      ],
      motivo_inclusao: "Explica por que a exposi\xE7\xE3o funciona e por que o medo volta; aparece em toda discuss\xE3o de TCC para ansiedade.",
      revisao: {
        criado_em: "2026-12-16",
        revisado_em: "2026-12-17",
        ciclos: [
          3,
          5,
          9,
          12,
          13
        ],
        notas: [
          "ciclo3: escada reescrita; candidatos d1..d4 = 5/3/2/1; dica 1 n\xE3o fala mais de condicionamento; inibi\xE7\xE3o e evita\xE7\xE3o (8) ficam at\xE9 a dica 3",
          "ciclo5: dica 2 restrita a fobias e exposi\xE7\xE3o, que deixa evita\xE7\xE3o e inibi\xE7\xE3o em jogo; d1 admite: imita\xE7\xE3o, inibi\xE7\xE3o, evita\xE7\xE3o, sacia\xE7\xE3o, priva\xE7\xE3o",
          "ciclo9: s\xF3 reda\xE7\xE3o (ant\xEDteses, vocabul\xE1rio de IA, fechos de efeito); n\xFAmeros, refer\xEAncias e termo sem mudan\xE7a",
          "ciclo12: dicas reescritas como frases completas, com verbo e artigo; conte\xFAdo, termo e refer\xEAncias sem mudan\xE7a",
          "ciclo13: lista de chutes das dicas 1 e 2 e conta do mesmo tamanho; selo do pacote"
        ],
        selo: "3800711bac5f"
      },
      ambiguidade: {
        concorrentes: [
          "habitua\xE7\xE3o",
          "condicionamento",
          "dessensibiliza\xE7\xE3o",
          "refor\xE7o",
          "generaliza\xE7\xE3o",
          "sensibiliza\xE7\xE3o",
          "aprendizagem",
          "puni\xE7\xE3o",
          "associa\xE7\xE3o",
          "discrimina\xE7\xE3o",
          "esquiva",
          "evita\xE7\xE3o"
        ],
        mesmo_tamanho: 1
      }
    },
    {
      id: "psicologia-026",
      jogo: "psicologia",
      versao: 2,
      status: "revisado",
      ordem_sugerida: 34,
      termo: {
        exibicao: "Autocompaix\xE3o",
        normalizado: "AUTOCOMPAIXAO",
        tamanho: 13,
        separadores: [],
        classe: "substantivo"
      },
      nivel: 3,
      subtema: "psicoterapias e rela\xE7\xE3o terap\xEAutica",
      tags: [
        "terapias de terceira onda",
        "Neff"
      ],
      dicas: [
        {
          ordem: 1,
          tipo: "categoria",
          texto: "\xC9 um construto estudado nas terapias contextuais e na psicologia positiva."
        },
        {
          ordem: 2,
          tipo: "funcao",
          texto: "\xC9 trabalhado em grupos de medita\xE7\xE3o e em programas para profissionais de sa\xFAde."
        },
        {
          ordem: 3,
          tipo: "exemplo",
          texto: "Depois de errar uma dose, a enfermeira reconhece o erro, lembra que qualquer um erra e planeja como evitar."
        },
        {
          ordem: 4,
          tipo: "contraste",
          texto: "N\xE3o \xE9 indulg\xEAncia nem baixar o padr\xE3o. A pessoa assume o erro, s\xF3 que sem se atacar por ele."
        },
        {
          ordem: 5,
          tipo: "detalhe",
          texto: "\xC9 tratar a si mesmo com gentileza diante de falhas e sofrimento, e a escala de Kristin Neff mede isso."
        },
        {
          ordem: 6,
          tipo: "quase_entrega",
          texto: "\xC9 a mesma atitude que se tem com um amigo que sofre, voltada para a pr\xF3pria pessoa."
        }
      ],
      explicacao: {
        resumo: "Tratar a si mesmo com gentileza diante de falhas e sofrimento, lembrando que errar e sofrer fazem parte da vida de todo mundo.",
        texto: [
          "\xC9 falar consigo mesmo como se falaria com um amigo que errou: reconhecer o erro sem se humilhar. Uma meta-an\xE1lise de 14 estudos que usaram a escala de Neff encontrou uma associa\xE7\xE3o forte: quem tem mais autocompaix\xE3o tende a ter menos sintomas de transtornos mentais [ref:pmid-22796446]. S\xE3o dados de associa\xE7\xE3o: n\xE3o mostram se pouca autocompaix\xE3o leva ao sofrimento ou se o sofrimento reduz a autocompaix\xE3o.",
          "Nas interven\xE7\xF5es, uma meta-an\xE1lise de 21 ensaios cl\xEDnicos randomizados com 1.285 participantes mostrou que terapias baseadas em compaix\xE3o aumentaram a autocompaix\xE3o e reduziram depress\xE3o e ansiedade, com efeitos moderados que se mantiveram na compara\xE7\xE3o com outros tratamentos. A base, por\xE9m, \xE9 feita sobretudo de estudos pequenos [ref:pmid-29029675]."
        ],
        na_pratica: "Ao propor esse trabalho, deixe claro que ser gentil consigo n\xE3o \xE9 baixar a exig\xEAncia. A evid\xEAncia das interven\xE7\xF5es \xE9 promissora, mas vem de ensaios cl\xEDnicos pequenos."
      },
      referencias: [
        "pmid-22796446",
        "pmid-29029675"
      ],
      motivo_inclusao: "Construto em alta nas terapias contempor\xE2neas; a explica\xE7\xE3o separa o tamanho da associa\xE7\xE3o do que os ensaios j\xE1 mostram.",
      revisao: {
        criado_em: "2026-12-16",
        revisado_em: "2026-12-17",
        ciclos: [
          3,
          5,
          9,
          12,
          13
        ],
        notas: [
          "ciclo3: escada reescrita; candidatos d1..d4 = 5/3/2/2; flexibilidade, autoaceita\xE7\xE3o e autoconfian\xE7a (13) ficam at\xE9 a dica 3 ou 4",
          "ciclo5: dica 2 sem escala pr\xF3pria; dica 6 sem cognato; d1 admite: flexibilidade, autoaceita\xE7\xE3o, autoconfian\xE7a, autenticidade, receptividade",
          "ciclo9: s\xF3 reda\xE7\xE3o (ant\xEDteses, vocabul\xE1rio de IA, fechos de efeito); n\xFAmeros, refer\xEAncias e termo sem mudan\xE7a",
          "ciclo12: dicas reescritas como frases completas, com verbo e artigo; conte\xFAdo, termo e refer\xEAncias sem mudan\xE7a",
          "ciclo13: lista de chutes das dicas 1 e 2 e conta do mesmo tamanho; selo do pacote"
        ],
        selo: "084cb0bad8ea"
      },
      ambiguidade: {
        concorrentes: [
          "compaix\xE3o",
          "aten\xE7\xE3o",
          "aceita\xE7\xE3o",
          "gratid\xE3o",
          "mindfulness",
          "empatia",
          "bondade",
          "presen\xE7a",
          "serenidade",
          "equanimidade",
          "flexibilidade",
          "autoaceita\xE7\xE3o"
        ],
        mesmo_tamanho: 2
      }
    },
    {
      id: "psicologia-004",
      jogo: "psicologia",
      versao: 2,
      status: "revisado",
      ordem_sugerida: 35,
      termo: {
        exibicao: "Resili\xEAncia",
        normalizado: "RESILIENCIA",
        tamanho: 11,
        separadores: [],
        classe: "substantivo"
      },
      nivel: 1,
      subtema: "psicologia da sa\xFAde",
      tags: [
        "trauma",
        "trajet\xF3rias"
      ],
      dicas: [
        {
          ordem: 1,
          tipo: "categoria",
          texto: "\xC9 um termo que aparece em estudos longitudinais da psicologia cl\xEDnica."
        },
        {
          ordem: 2,
          tipo: "funcao",
          texto: "\xC9 o nome de uma das trajet\xF3rias descritas em estudos que acompanham pessoas por anos ap\xF3s um trauma."
        },
        {
          ordem: 3,
          tipo: "exemplo",
          texto: "\xC9 o padr\xE3o mais comum nesses estudos, observado em cerca de dois ter\xE7os das pessoas."
        },
        {
          ordem: 4,
          tipo: "contraste",
          texto: "Os sintomas quase n\xE3o chegam a surgir, ao contr\xE1rio da recupera\xE7\xE3o, em que aparecem e depois cedem."
        },
        {
          ordem: 5,
          tipo: "detalhe",
          texto: "\xC9 manter um funcionamento est\xE1vel e saud\xE1vel ao longo do tempo depois de um evento potencialmente traum\xE1tico."
        },
        {
          ordem: 6,
          tipo: "quase_entrega",
          texto: "Na f\xEDsica, \xE9 a propriedade de um material voltar \xE0 forma original depois de deformado."
        }
      ],
      explicacao: {
        resumo: "Manter o funcionamento est\xE1vel depois de um evento potencialmente traum\xE1tico. Nos estudos que acompanham as pessoas ao longo do tempo, \xE9 a resposta mais comum.",
        texto: [
          "Depois de um assalto, um acidente ou uma perda, muita gente espera que a maioria fique traumatizada. Os dados mostram o contr\xE1rio. Uma revis\xE3o de 54 estudos que acompanharam pessoas depois de eventos assim encontrou quatro caminhos. O mais comum foi seguir funcionando bem, a resili\xEAncia, em m\xE9dia 65,7% das pessoas. Depois vieram a recupera\xE7\xE3o ap\xF3s um per\xEDodo dif\xEDcil (20,8%), o sofrimento que se torna cr\xF4nico (10,6%) e o que aparece s\xF3 mais tarde (8,9%) [ref:pmid-29902711].",
          "Nessa pesquisa, resili\xEAncia \xE9 um padr\xE3o observado ao longo do tempo, n\xE3o um tra\xE7o fixo medido uma vez nem um r\xF3tulo de for\xE7a pessoal. Programas que prometem treinar resili\xEAncia precisam mostrar mudan\xE7a em desfechos cl\xEDnicos, n\xE3o s\xF3 nas escalas."
        ],
        na_pratica: "Sofrimento logo depois de um trauma \xE9 esperado e, sozinho, n\xE3o indica que vir\xE1 um transtorno. Acompanhe a trajet\xF3ria e concentre a ajuda em quem n\xE3o melhora."
      },
      referencias: [
        "pmid-29902711"
      ],
      motivo_inclusao: "Palavra muito usada em sa\xFAde e no discurso leigo; a evid\xEAncia de trajet\xF3rias corrige a ideia de que reagir bem ao trauma \xE9 raro.",
      revisao: {
        criado_em: "2026-12-16",
        revisado_em: "2026-12-17",
        ciclos: [
          3,
          5,
          7,
          9,
          12,
          13
        ],
        notas: [
          "ciclo3: escada reescrita; candidatos d1..d4 = 5/3/2/1; dica 1 n\xE3o cita mais psicologia da sa\xFAde; recupera\xE7\xE3o e cronicidade (11) ficam em jogo at\xE9 a dica 4",
          "ciclo5: dica 1 alargada (resolvido na d1 no ciclo 4); dica 2 mant\xE9m recupera\xE7\xE3o e cronicidade, trajet\xF3rias do mesmo tamanho; d1 admite: recupera\xE7\xE3o, cronicidade, dissocia\xE7\xE3o, reatividade, introvers\xE3o",
          "ciclo7: tom ajustado na leitura final (f\xF3rmula repetida ou paralelismo negativo)",
          "ciclo9: s\xF3 reda\xE7\xE3o (ant\xEDteses, vocabul\xE1rio de IA, fechos de efeito); n\xFAmeros, refer\xEAncias e termo sem mudan\xE7a",
          "ciclo12: dicas reescritas como frases completas, com verbo e artigo; conte\xFAdo, termo e refer\xEAncias sem mudan\xE7a",
          "ciclo13: lista de chutes das dicas 1 e 2 e conta do mesmo tamanho; selo do pacote"
        ],
        selo: "1b910d035a3e"
      },
      ambiguidade: {
        concorrentes: [
          "recupera\xE7\xE3o",
          "cronicidade",
          "remiss\xE3o",
          "reca\xEDda",
          "vulnerabilidade",
          "adapta\xE7\xE3o",
          "crescimento",
          "estresse",
          "retraimento",
          "persist\xEAncia",
          "resist\xEAncia"
        ],
        mesmo_tamanho: 5
      }
    },
    {
      id: "psicologia-018",
      jogo: "psicologia",
      versao: 2,
      status: "revisado",
      ordem_sugerida: 36,
      termo: {
        exibicao: "Habitua\xE7\xE3o",
        normalizado: "HABITUACAO",
        tamanho: 10,
        separadores: [],
        classe: "substantivo"
      },
      nivel: 2,
      subtema: "aprendizagem e comportamento",
      tags: [
        "aprendizagem n\xE3o associativa",
        "exposi\xE7\xE3o"
      ],
      dicas: [
        {
          ordem: 1,
          tipo: "categoria",
          texto: "\xC9 um fen\xF4meno estudado em laborat\xF3rios de comportamento animal e humano."
        },
        {
          ordem: 2,
          tipo: "funcao",
          texto: "Aparece em artigos de neuroci\xEAncia, etologia e psicologia cl\xEDnica."
        },
        {
          ordem: 3,
          tipo: "exemplo",
          texto: "Quem se muda para perto de uma avenida deixa de notar o barulho dos carros depois de algumas semanas."
        },
        {
          ordem: 4,
          tipo: "contraste",
          texto: "N\xE3o \xE9 fadiga nem adapta\xE7\xE3o dos sentidos, porque um est\xEDmulo novo e intenso traz a resposta de volta na hora."
        },
        {
          ordem: 5,
          tipo: "detalhe",
          texto: "\xC9 a queda gradual de uma resposta a um est\xEDmulo que se repete sem consequ\xEAncia relevante."
        },
        {
          ordem: 6,
          tipo: "quase_entrega",
          texto: "Na linguagem comum, \xE9 acostumar-se a algo de tanto ver ou ouvir."
        }
      ],
      explicacao: {
        resumo: "Diminui\xE7\xE3o gradual da resposta a um est\xEDmulo que se repete. \xC9 uma das formas mais simples e comuns de aprendizagem.",
        texto: [
          "No primeiro dia num apartamento perto da avenida, o barulho incomoda; semanas depois, quase n\xE3o se percebe. Isso \xE9 habitua\xE7\xE3o. As caracter\xEDsticas que a definem foram revistas em 2009 por pesquisadores que a estudam em v\xE1rias esp\xE9cies, atualizando as descri\xE7\xF5es cl\xE1ssicas de 1966 e 1970 e acrescentando uma sobre a habitua\xE7\xE3o de longo prazo [ref:pmid-18854219].",
          "Na terapia de exposi\xE7\xE3o, por muito tempo se achou que o importante era o medo cair dentro de cada sess\xE3o. O modelo de aprendizagem inibit\xF3ria se afasta dessa ideia [ref:pmid-24864005]. Num estudo pequeno, com 16 mulheres com estresse p\xF3s-traum\xE1tico e transtorno de personalidade borderline, a queda do sofrimento de uma sess\xE3o para a outra previu a melhora no fim do tratamento, e a queda dentro da sess\xE3o n\xE3o previu [ref:pmid-26062135]."
        ],
        na_pratica: "Se o medo n\xE3o cai dentro da sess\xE3o, acompanhe a mudan\xE7a de uma sess\xE3o para outra, que parece dizer mais sobre o resultado."
      },
      referencias: [
        "pmid-18854219",
        "pmid-24864005",
        "pmid-26062135"
      ],
      motivo_inclusao: "Conceito b\xE1sico de aprendizagem muito usado para explicar a exposi\xE7\xE3o; ajuda a n\xE3o tomar a queda do medo na sess\xE3o como crit\xE9rio de sucesso.",
      revisao: {
        criado_em: "2026-12-16",
        revisado_em: "2026-12-17",
        ciclos: [
          3,
          5,
          9,
          12,
          13
        ],
        notas: [
          "ciclo3: escada reescrita; candidatos d1..d4 = 5/3/3/1; dica 1 deixou de dizer forma simples de aprendizagem; toler\xE2ncia e acomoda\xE7\xE3o (10) ficam at\xE9 a dica 3",
          "ciclo5: T1 com as descri\xE7\xF5es de 1966 e 1970; dica 2 sem notas de desconforto na exposi\xE7\xE3o; d1 admite: imprinting, frustra\xE7\xE3o, domin\xE2ncia, explora\xE7\xE3o, orienta\xE7\xE3o",
          "ciclo9: s\xF3 reda\xE7\xE3o (ant\xEDteses, vocabul\xE1rio de IA, fechos de efeito); n\xFAmeros, refer\xEAncias e termo sem mudan\xE7a",
          "ciclo12: dicas reescritas como frases completas, com verbo e artigo; conte\xFAdo, termo e refer\xEAncias sem mudan\xE7a",
          "ciclo13: lista de chutes das dicas 1 e 2 e conta do mesmo tamanho; selo do pacote"
        ],
        selo: "835512aa6fcc"
      },
      ambiguidade: {
        concorrentes: [
          "aprendizagem",
          "condicionamento",
          "imita\xE7\xE3o",
          "agress\xE3o",
          "apego",
          "extin\xE7\xE3o",
          "mem\xF3ria",
          "refor\xE7o",
          "domin\xE2ncia",
          "medo",
          "sensibiliza\xE7\xE3o",
          "imprinting"
        ],
        mesmo_tamanho: 2
      }
    },
    {
      id: "psicologia-020",
      jogo: "psicologia",
      versao: 2,
      status: "revisado",
      ordem_sugerida: 37,
      termo: {
        exibicao: "Catastrofiza\xE7\xE3o",
        normalizado: "CATASTROFIZACAO",
        tamanho: 15,
        separadores: [],
        classe: "substantivo"
      },
      nivel: 2,
      subtema: "cogni\xE7\xE3o",
      tags: [
        "dor",
        "distor\xE7\xE3o cognitiva",
        "cirurgia"
      ],
      dicas: [
        {
          ordem: 1,
          tipo: "categoria",
          texto: "\xC9 um conceito estudado na psicologia cl\xEDnica e na pesquisa sobre ansiedade."
        },
        {
          ordem: 2,
          tipo: "funcao",
          texto: "Aparece em cl\xEDnicas de dor cr\xF4nica e em estudos de recupera\xE7\xE3o depois de cirurgia."
        },
        {
          ordem: 3,
          tipo: "exemplo",
          texto: "Um paciente com dor nas costas diz: isso nunca vai passar e vou acabar numa cadeira de rodas."
        },
        {
          ordem: 4,
          tipo: "contraste",
          texto: "\xC9 um modo de pensar, distinto da aten\xE7\xE3o exagerada ao corpo e da amplifica\xE7\xE3o da dor no sistema nervoso."
        },
        {
          ordem: 5,
          tipo: "detalhe",
          texto: "\xC9 antecipar o pior desfecho e trat\xE1-lo como prov\xE1vel, com rumina\xE7\xE3o, exagero da amea\xE7a e desamparo."
        },
        {
          ordem: 6,
          tipo: "quase_entrega",
          texto: "\xC9 a distor\xE7\xE3o que transforma um contratempo em desastre, e est\xE1 nas listas de erros de pensamento de Beck."
        }
      ],
      explicacao: {
        resumo: "Rea\xE7\xE3o de pensamento e emo\xE7\xE3o \xE0 dor, presente ou esperada, que aumenta a amea\xE7a, prende a mente nela e traz sensa\xE7\xE3o de desamparo.",
        texto: [
          'Diante de uma dor nas costas, uma pessoa pensa "vai passar"; outra pensa "isso nunca vai melhorar, deve ser algo grave, n\xE3o aguento mais". Essa segunda rea\xE7\xE3o \xE9 a catastrofiza\xE7\xE3o. Ela se associa a v\xE1rios desfechos ruins na dor e \xE9 vista como um alvo do tratamento. Os mecanismos propostos v\xE3o da forma como a pessoa avalia a amea\xE7a e presta aten\xE7\xE3o \xE0 dor at\xE9 o modo como o c\xE9rebro processa a dor [ref:pmid-19402782].',
          "Antes de cirurgias, ansiedade e catastrofiza\xE7\xE3o foram estudadas como sinais de risco de dor cr\xF4nica depois da opera\xE7\xE3o. Numa revis\xE3o de 29 estudos, pouco mais da metade encontrou associa\xE7\xE3o, e o risco combinado ficou entre 1,5 e 2 vezes maior. A catastrofiza\xE7\xE3o pode prever melhor que a ansiedade, mas os estudos usaram 14 question\xE1rios diferentes [ref:pmid-22760489]."
        ],
        na_pratica: "Na dor persistente, pergunte o que o paciente acha que a dor significa e o que vai acontecer. A resposta orienta a educa\xE7\xE3o em dor e o trabalho com os pensamentos."
      },
      referencias: [
        "pmid-19402782",
        "pmid-22760489"
      ],
      motivo_inclusao: "Conceito comum em dor cr\xF4nica, fisioterapia e TCC; ajuda a identificar quem tem mais risco de cronificar.",
      revisao: {
        criado_em: "2026-12-16",
        revisado_em: "2026-12-17",
        ciclos: [
          3,
          5,
          9,
          12,
          13
        ],
        notas: [
          "ciclo3: escada reescrita; candidatos d1..d4 = 5/3/3/1; dica 1 sem dor; hipervigil\xE2ncia e sensibiliza\xE7\xE3o (15) ficam at\xE9 a dica 4; n\xFAmero de itens da escala saiu",
          "ciclo5: dica 1 alargada (resolvido na d1 no ciclo 4); dica 2 sem question\xE1rio pr\xF3prio; dica 3 nova, sem repetir o p\xF3s-operat\xF3rio; d1 admite: hipervigil\xE2ncia, condicionamento, vulnerabilidade, hiperventila\xE7\xE3o, ressignifica\xE7\xE3o",
          "ciclo9: s\xF3 reda\xE7\xE3o (ant\xEDteses, vocabul\xE1rio de IA, fechos de efeito); n\xFAmeros, refer\xEAncias e termo sem mudan\xE7a",
          "ciclo12: dicas reescritas como frases completas, com verbo e artigo; conte\xFAdo, termo e refer\xEAncias sem mudan\xE7a",
          "ciclo13: lista de chutes das dicas 1 e 2 e conta do mesmo tamanho; selo do pacote"
        ],
        selo: "cf52a5ee03f1"
      },
      ambiguidade: {
        concorrentes: [
          "ansiedade",
          "rumina\xE7\xE3o",
          "hipervigil\xE2ncia",
          "medo",
          "preocupa\xE7\xE3o",
          "estresse",
          "cinesiofobia",
          "desamparo",
          "depress\xE3o",
          "somatiza\xE7\xE3o",
          "evita\xE7\xE3o"
        ],
        mesmo_tamanho: 1
      }
    },
    {
      id: "psicologia-021",
      jogo: "psicologia",
      versao: 2,
      status: "revisado",
      ordem_sugerida: 38,
      termo: {
        exibicao: "Procrastina\xE7\xE3o",
        normalizado: "PROCRASTINACAO",
        tamanho: 14,
        separadores: [],
        classe: "substantivo"
      },
      nivel: 1,
      subtema: "psicologia da sa\xFAde",
      tags: [
        "autorregula\xE7\xE3o",
        "impulsividade"
      ],
      dicas: [
        {
          ordem: 1,
          tipo: "categoria",
          texto: "\xC9 um conceito estudado pelas psicologias da educa\xE7\xE3o, do trabalho e da sa\xFAde."
        },
        {
          ordem: 2,
          tipo: "funcao",
          texto: "\xC9 tema comum em consultas de universit\xE1rios em \xE9poca de prova e de entrega de trabalho."
        },
        {
          ordem: 3,
          tipo: "exemplo",
          texto: "Uma residente deixa o artigo da sess\xE3o cl\xEDnica para a madrugada anterior, apesar de ter tido duas semanas."
        },
        {
          ordem: 4,
          tipo: "contraste",
          texto: "N\xE3o \xE9 pregui\xE7a nem falta de organiza\xE7\xE3o. H\xE1 inten\xE7\xE3o de fazer, e o adiamento acontece mesmo assim."
        },
        {
          ordem: 5,
          tipo: "detalhe",
          texto: "\xC9 adiar de forma volunt\xE1ria uma tarefa pretendida, mesmo prevendo preju\xEDzo. A avers\xE3o \xE0 tarefa ajuda a prever."
        },
        {
          ordem: 6,
          tipo: "quase_entrega",
          texto: "\xC9 deixar para amanh\xE3 o que se planejou para hoje, mesmo sabendo que vai custar caro."
        }
      ],
      explicacao: {
        resumo: "Adiar por vontade pr\xF3pria uma tarefa que se pretende fazer, mesmo sabendo que o atraso vai sair caro. \xC9 estudada como uma falha de autorregula\xE7\xE3o.",
        texto: [
          "\xC9 deixar o relat\xF3rio para a \xFAltima noite mesmo sabendo que vai dormir mal e entregar pior. Uma meta-an\xE1lise de Steel reuniu 691 correla\xE7\xF5es para entender o que pesa. A tend\xEAncia a emo\xE7\xF5es negativas (neuroticismo), a rebeldia e a busca de emo\xE7\xF5es fortes tiveram liga\xE7\xE3o fraca. O que mais pesou foi o quanto a tarefa \xE9 desagrad\xE1vel, o quanto o prazo est\xE1 longe, a confian\xE7a na pr\xF3pria capacidade, a impulsividade e tra\xE7os de organiza\xE7\xE3o e autocontrole [ref:pmid-17201571].",
          "Os achados combinam com a teoria motivacional temporal: recompensas distantes parecem valer menos, e tarefas chatas com prazo longe perdem para qualquer distra\xE7\xE3o de agora. O autor observa ainda que a procrastina\xE7\xE3o parece estar crescendo [ref:pmid-17201571]. Como a maior parte dos dados \xE9 de correla\xE7\xE3o, conclus\xF5es sobre causa ficam limitadas."
        ],
        na_pratica: "Mexa no que pesa: quebre a tarefa desagrad\xE1vel em partes, crie prazos intermedi\xE1rios pr\xF3ximos e reduza as distra\xE7\xF5es."
      },
      referencias: [
        "pmid-17201571"
      ],
      motivo_inclusao: "Queixa frequente em estudantes e profissionais; a meta-an\xE1lise troca a explica\xE7\xE3o moral por preditores modific\xE1veis.",
      revisao: {
        criado_em: "2026-12-16",
        revisado_em: "2026-12-17",
        ciclos: [
          3,
          5,
          9,
          12,
          13
        ],
        notas: [
          "ciclo3: escada reescrita; candidatos d1..d4 = 5/4/3/1; dica 1 sem autorregula\xE7\xE3o; perfeccionismo, desorganiza\xE7\xE3o e autossabotagem (14) em jogo at\xE9 a dica 4",
          "ciclo5: dica 1 alargada, sem comportamento e sem universit\xE1rios (resolvido na d1 no ciclo 4); dica 6 sem crastinus; d1 admite: perfeccionismo, autossabotagem, hiperatividade, desorganiza\xE7\xE3o, autorregula\xE7\xE3o",
          "ciclo9: s\xF3 reda\xE7\xE3o (ant\xEDteses, vocabul\xE1rio de IA, fechos de efeito); n\xFAmeros, refer\xEAncias e termo sem mudan\xE7a",
          "ciclo12: dicas reescritas como frases completas, com verbo e artigo; conte\xFAdo, termo e refer\xEAncias sem mudan\xE7a",
          "ciclo13: lista de chutes das dicas 1 e 2 e conta do mesmo tamanho; selo do pacote"
        ],
        selo: "aeee8498359e"
      },
      ambiguidade: {
        concorrentes: [
          "ansiedade",
          "estresse",
          "desmotiva\xE7\xE3o",
          "burnout",
          "perfeccionismo",
          "ins\xF4nia",
          "pregui\xE7a",
          "desorganiza\xE7\xE3o",
          "desaten\xE7\xE3o",
          "cansa\xE7o",
          "esgotamento"
        ],
        mesmo_tamanho: 2
      }
    }
  ],
  provisorio: {
    pbe: false,
    nutricao: false,
    medicina: false,
    psicologia: false
  },
  fontes: {
    pbe: [
      "dados/banco-atual.json"
    ],
    nutricao: [
      "dados/banco-atual.json"
    ],
    medicina: [
      "dados/banco-atual.json"
    ],
    psicologia: [
      "dados/banco-atual.json"
    ]
  }
};

// src/conteudo/paraPagina.ts
var FORA_DO_DESAFIO = ["revisao", "motivo_inclusao", "tags", "subtema"];
var FORA_DA_REFERENCIA = ["verificacao", "titulo", "autores", "veiculo", "acessado_em", "ano", "tipo"];
function bancoParaPagina(bancoOriginal) {
  const b = JSON.parse(JSON.stringify(bancoOriginal));
  for (const d of b.desafios) {
    for (const k of FORA_DO_DESAFIO) delete d[k];
    if (d.ambiguidade) delete d.ambiguidade.concorrentes;
  }
  const refs = Array.isArray(b.referencias) ? b.referencias : Object.values(b.referencias);
  for (const r of refs) for (const k of FORA_DA_REFERENCIA) delete r[k];
  return b;
}

// src/motor/filtro.ts
var VOGAIS = /[AEIOUY]/;
var SEQUENCIAS = [
  { linha: "ABCDEFGHIJKLMNOPQRSTUVWXYZ", trecho: 4 },
  { linha: "QWERTYUIOP", trecho: 5 },
  { linha: "ASDFGHJKL", trecho: 5 },
  { linha: "ZXCVBNM", trecho: 5 }
].flatMap(({ linha, trecho }) => {
  const saida = [];
  for (const l of [linha, [...linha].reverse().join("")]) {
    for (let i = 0; i + trecho <= l.length; i++) saida.push(l.slice(i, i + trecho));
  }
  return saida;
});
function motivoNaoPalavra(palavra) {
  const n = palavra.length;
  if (n >= 3 && !VOGAIS.test(palavra)) return "sem_vogal";
  if (/(.)\1\1/.test(palavra)) return "letra_tripla";
  if (/[^AEIOUY]{5}/.test(palavra)) return "consoantes_demais";
  if (/[AEIOUY]{6}/.test(palavra)) return "vogais_demais";
  if (n >= 6 && new Set(palavra).size <= 2) return "pouca_variedade";
  if (SEQUENCIAS.some((s) => palavra.includes(s))) return "sequencia";
  return null;
}
function parecePalavra(palpite, tamanhos) {
  let i = 0;
  for (const t of tamanhos) {
    if (motivoNaoPalavra(palpite.slice(i, i + t)) !== null) return false;
    i += t;
  }
  return i >= palpite.length || motivoNaoPalavra(palpite.slice(i)) === null;
}

// src/motor/agenda.ts
var MINIMO_MESMO_TAMANHO = 2;
var JANELA_DIFICIL_DIAS = 10;
var PRIMEIRO_DIA_DIFICIL = 4;
var DIAS_PUBLICADOS = { pbe: [], nutricao: [], medicina: [], psicologia: [] };
var mesmoTamanho = (d) => d.ambiguidade?.mesmo_tamanho ?? 0;
var ehDificil = (d) => mesmoTamanho(d) === MINIMO_MESMO_TAMANHO - 1;
var reprovadoNoTamanho = (d) => mesmoTamanho(d) < MINIMO_MESMO_TAMANHO - 1;
function montarAgenda(desafios, publicados = []) {
  const reprovados = desafios.filter((d) => d.status !== "retirado" && reprovadoNoTamanho(d) && !publicados.includes(d.id));
  const fila = [...desafios].filter((d) => d.status !== "retirado" && !reprovados.includes(d)).sort((a, b) => (a.ordem_sugerida ?? 9999) - (b.ordem_sugerida ?? 9999) || a.id.localeCompare(b.id));
  const dias = [];
  for (const id of publicados) {
    const i = fila.findIndex((d) => d.id === id);
    if (i >= 0) dias.push(...fila.splice(i, 1));
  }
  while (fila.length) {
    const hoje = dias.length;
    const anterior = dias[hoje - 1];
    const ultimoDificil = dias.map(ehDificil).lastIndexOf(true);
    const tamanhoOk = (d) => !ehDificil(d) || hoje + 1 >= PRIMEIRO_DIA_DIFICIL && (ultimoDificil < 0 || hoje - ultimoDificil >= JANELA_DIFICIL_DIAS);
    const nivelOk = (d) => !(d.nivel === 3 && anterior?.nivel === 3);
    let i = fila.findIndex((d) => tamanhoOk(d) && nivelOk(d));
    if (i < 0) i = fila.findIndex(tamanhoOk);
    if (i < 0) break;
    dias.push(...fila.splice(i, 1));
  }
  return { dias, foraDaAgenda: [...reprovados, ...fila] };
}

// src/motor/tipos.ts
var TENTATIVA_PULADA = "-";
var TENTATIVA_DESISTENCIA = "!";
var semLetras = (p) => p === TENTATIVA_PULADA || p === TENTATIVA_DESISTENCIA;
var JOGOS = ["pbe", "nutricao", "medicina", "psicologia"];

// src/motor/avaliar.ts
function avaliar(resposta, palpite) {
  if (resposta.length !== palpite.length) {
    throw new Error(`tamanhos diferentes: resposta ${resposta.length}, palpite ${palpite.length}`);
  }
  const cores = Array.from({ length: palpite.length }, () => "vermelho");
  const estoque = /* @__PURE__ */ new Map();
  for (let i = 0; i < resposta.length; i++) {
    if (palpite[i] === resposta[i]) cores[i] = "verde";
    else estoque.set(resposta[i], (estoque.get(resposta[i]) ?? 0) + 1);
  }
  for (let i = 0; i < palpite.length; i++) {
    if (cores[i] === "verde") continue;
    const n = estoque.get(palpite[i]) ?? 0;
    if (n > 0) {
      cores[i] = "amarelo";
      estoque.set(palpite[i], n - 1);
    }
  }
  return cores;
}
var PESO = { vermelho: 1, amarelo: 2, verde: 3 };
function coresDoTeclado(palpites, avaliacoes) {
  const mapa = /* @__PURE__ */ new Map();
  palpites.forEach((p, i) => {
    const av = avaliacoes[i];
    if (!av || semLetras(p)) return;
    for (let j = 0; j < p.length; j++) {
      const atual = mapa.get(p[j]);
      if (!atual || PESO[av[j]] > PESO[atual]) mapa.set(p[j], av[j]);
    }
  });
  return mapa;
}
function letrasEliminadas(palpites, avaliacoes) {
  const fora = /* @__PURE__ */ new Set();
  for (const [l, c] of coresDoTeclado(palpites, avaliacoes)) if (c === "vermelho") fora.add(l);
  return fora;
}
function letraEliminadaEm(palpite, eliminadas) {
  for (const l of palpite) if (eliminadas.has(l)) return l;
  return null;
}

// src/motor/config.ts
var REGRAS_PADRAO = {
  maxTentativas: 6,
  // Q2, E10
  exigirDicionario: false,
  // Q3, E7, D5
  recusarPalpiteRepetido: true,
  // E7, P7
  sequencia: "vitorias",
  // 18/12/2026: Gabriel decidiu que errar ou desistir no termo do dia zera (antes D15 contava dias jogados)
  emojis: { verde: "\u{1F7E9}", amarelo: "\u{1F7E8}", vermelho: "\u{1F7E5}" },
  // E20, D8b: fixos; vermelho como Gabriel pediu
  separadorPalavras: "  ",
  // E20
  linkCompartilhar: "https://jogos.escolainterprete.com.br",
  // D8: link no fim do resultado copiado (site aberto desde 17/12/2026)
  revelarLetraAntesDaUltima: false
  // D6c
};
var REGRAS_FRENTE_01 = {
  ...REGRAS_PADRAO,
  sequencia: "vitorias",
  emojis: { verde: "\u{1F7E9}", amarelo: "\u{1F7E8}", vermelho: "\u2B1B" },
  separadorPalavras: " "
};
var REGRAS_ESPEC_01 = {
  ...REGRAS_PADRAO,
  exigirDicionario: true,
  recusarPalpiteRepetido: false,
  revelarLetraAntesDaUltima: true
};

// src/motor/dia.ts
var FUSO = "America/Sao_Paulo";
var fmtData = new Intl.DateTimeFormat("en-CA", {
  timeZone: FUSO,
  year: "numeric",
  month: "2-digit",
  day: "2-digit"
});
function dataSP(instante) {
  return fmtData.format(instante);
}
function offsetSPMinutos(instante) {
  const partes = new Intl.DateTimeFormat("en-US", {
    timeZone: FUSO,
    hourCycle: "h23",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit"
  }).formatToParts(instante);
  const v = (t) => Number(partes.find((p) => p.type === t)?.value);
  const comoUTC = Date.UTC(v("year"), v("month") - 1, v("day"), v("hour"), v("minute"), v("second"));
  return Math.round((comoUTC - Math.floor(instante.getTime() / 1e3) * 1e3) / 6e4);
}
function somarDias(data, dias) {
  const [a, m, d] = data.split("-").map(Number);
  const t = new Date(Date.UTC(a, m - 1, d + dias));
  return t.toISOString().slice(0, 10);
}
function diasEntre(a, b) {
  const [a1, m1, d1] = a.split("-").map(Number);
  const [a2, m2, d2] = b.split("-").map(Number);
  return Math.round((Date.UTC(a2, m2 - 1, d2) - Date.UTC(a1, m1 - 1, d1)) / 864e5);
}
function proximaVirada(instante) {
  const amanha = somarDias(dataSP(instante), 1);
  const [a, m, d] = amanha.split("-").map(Number);
  const palpite = Date.UTC(a, m - 1, d, 0, 0, 0);
  const off = offsetSPMinutos(new Date(palpite));
  let t = palpite - off * 6e4;
  const off2 = offsetSPMinutos(new Date(t));
  if (off2 !== off) t = palpite - off2 * 6e4;
  return new Date(t);
}

// src/motor/normalizar.ts
function normalizar(texto) {
  return texto.normalize("NFD").replace(/[̀-ͯ]/g, "").toUpperCase();
}
function soLetras(texto) {
  return normalizar(texto).replace(/[^A-Z]/g, "");
}

// src/motor/termo.ts
var PALAVRAS_FIXAS = /* @__PURE__ */ new Set(["DE", "DA", "DO", "DAS", "DOS", "E", "EM"]);
function segmentarResposta(exibicao) {
  const segs = [];
  const palavras = exibicao.trim().split(/\s+/);
  palavras.forEach((palavra, i) => {
    const partes = palavra.split("-");
    partes.forEach((parte, j) => {
      if (j > 0) segs.push({ tipo: "fixo", texto: "-" });
      if (parte.length === 0) return;
      const norm = soLetras(parte);
      const ligacao = partes.length === 1 && i > 0 && i < palavras.length - 1 && PALAVRAS_FIXAS.has(norm);
      if (ligacao) segs.push({ tipo: "fixo", texto: normalizar(parte) });
      else segs.push({ tipo: "letras", exibicao: parte, normalizado: norm });
    });
  });
  return segs;
}
function segmentosPublicos(segs) {
  return segs.map(
    (s) => s.tipo === "letras" ? { tipo: "letras", tamanho: s.normalizado.length } : { tipo: "fixo", texto: s.texto }
  );
}
function letrasJogaveis(segs) {
  return segs.map((s) => s.tipo === "letras" ? s.normalizado : "").join("");
}
function letrasExibicao(segs) {
  const out = [];
  for (const s of segs) {
    if (s.tipo !== "letras") continue;
    for (const ch of s.exibicao.normalize("NFC")) {
      if (soLetras(ch).length === 1) out.push(ch.toLocaleUpperCase("pt-BR"));
    }
  }
  return out;
}
function respostaExibida(exibicao) {
  return exibicao.toLocaleUpperCase("pt-BR");
}

// src/motor/servidor.ts
var MAX_TENTATIVAS = REGRAS_PADRAO.maxTentativas;
var VERSAO_REGRAS = 1;
var TOLERANCIA_MEIA_NOITE_MIN = 30;
var aceitaTudo = () => true;
function filaDoJogo(banco, jogo) {
  return montarAgenda(banco.desafios.filter((d) => d.jogo === jogo), DIAS_PUBLICADOS[jogo]).dias;
}
function numeroDoDia(lancamento, data) {
  return Math.max(0, diasEntre(lancamento, data)) + 1;
}
function desafioDoDia(banco, jogo, lancamento, data, estreia = lancamento) {
  const fila = filaDoJogo(banco, jogo);
  if (fila.length === 0) throw new Error(`sem desafios para ${jogo}`);
  const desde = diasEntre(lancamento, data) < 0 ? lancamento : data;
  const k = diasEntre(estreia, desde);
  return fila[(k % fila.length + fila.length) % fila.length];
}
function idDoDesafio(jogo, data) {
  return `${jogo}:${data}`;
}
function lerIdDoDesafio(id) {
  const m = /^(pbe|nutricao|medicina|psicologia):(\d{4}-\d{2}-\d{2})$/.exec(id);
  return m ? { jogo: m[1], data: m[2] } : null;
}
function escolherLetraRevelada(resposta, palpites, avaliacoes) {
  const verdeEm = /* @__PURE__ */ new Set();
  const conhecidas = /* @__PURE__ */ new Set();
  palpites.forEach((p, i) => {
    avaliacoes[i]?.forEach((c, j) => {
      if (c === "verde") verdeEm.add(j);
      if (c !== "vermelho") conhecidas.add(p[j]);
    });
  });
  const abertas = [...resposta].map((_, i) => i).filter((i) => !verdeEm.has(i));
  if (abertas.length === 0) return null;
  const pos = abertas.find((i) => !conhecidas.has(resposta[i])) ?? abertas[0];
  return { posicao: pos, letra: resposta[pos] };
}
function montarExplicacao(desafio, banco) {
  const ordem = [];
  const numero = (id) => {
    let i = ordem.indexOf(id);
    if (i < 0) {
      ordem.push(id);
      i = ordem.length - 1;
    }
    return i + 1;
  };
  const paragrafos = desafio.explicacao.texto.map((p) => {
    const refs = [];
    const texto = p.replace(/\s*\[ref:([a-z0-9-]+)\]/g, (_m, id) => {
      const n = numero(id);
      if (!refs.includes(n)) refs.push(n);
      return ` [${n}]`;
    });
    return { texto, refs };
  });
  desafio.referencias.forEach((id) => numero(id));
  const referencias = ordem.map((id, i) => {
    const r = banco.referencias[id];
    if (!r) throw new Error(`refer\xEAncia ${id} citada em ${desafio.id} e ausente do banco`);
    return { id, numero: i + 1, citacao: r.citacao, url: r.url, doi: r.doi, pmid: r.pmid };
  });
  return {
    resumo: desafio.explicacao.resumo,
    paragrafos,
    naPratica: desafio.explicacao.na_pratica,
    referencias
  };
}
var ServidorLocal = class {
  banco;
  lancamento;
  estreia;
  relogio;
  validador;
  regras;
  constructor(o) {
    this.banco = o.banco;
    this.lancamento = o.lancamento;
    this.estreia = o.estreia ?? o.lancamento;
    this.relogio = o.relogio ?? (() => /* @__PURE__ */ new Date());
    this.regras = o.regras ?? REGRAS_PADRAO;
    this.validador = this.regras.exigirDicionario ? o.validador ?? aceitaTudo : aceitaTudo;
  }
  hojeSync(jogo) {
    return this.publico(jogo, dataSP(this.relogio()));
  }
  /** Dias que já passaram, do mais recente (ontem) ao lançamento. */
  diasAnterioresSync(jogo) {
    const hoje = dataSP(this.relogio());
    const out = [];
    for (let d = somarDias(hoje, -1); diasEntre(this.lancamento, d) >= 0; d = somarDias(d, -1)) {
      out.push({ data: d, numero: numeroDoDia(this.lancamento, d) });
    }
    void jogo;
    return out;
  }
  async diasAnteriores(jogo) {
    return this.diasAnterioresSync(jogo);
  }
  /** Desafio de um dia que já passou, para jogar fora de hora (acervo). */
  async dia(jogo, data) {
    const hoje = dataSP(this.relogio());
    if (!/^\d{4}-\d{2}-\d{2}$/.test(data) || data > hoje || diasEntre(this.lancamento, data) < 0) {
      throw new Error("desafio_inexistente");
    }
    return this.publico(jogo, data);
  }
  publico(jogo, data) {
    const agora = this.relogio();
    const d = desafioDoDia(this.banco, jogo, this.lancamento, data, this.estreia);
    const segs = segmentarResposta(d.termo.exibicao);
    return {
      agendaId: idDoDesafio(jogo, data),
      jogo,
      numero: numeroDoDia(this.lancamento, data),
      data,
      segmentos: segmentosPublicos(segs),
      dicas: [d.dicas[0].texto],
      maxTentativas: this.regras.maxTentativas,
      versaoRegras: VERSAO_REGRAS,
      versaoDesafio: d.versao,
      proximoEm: proximaVirada(agora).toISOString()
    };
  }
  async hoje(jogo) {
    return this.hojeSync(jogo);
  }
  palpiteSync(jogo, agendaId, palpites, opcoes = {}) {
    const vazio = {
      valido: false,
      avaliacoes: [],
      verdesExibicao: [],
      dicas: [],
      letraRevelada: null,
      status: "jogando",
      resposta: null,
      explicacao: null
    };
    const id = lerIdDoDesafio(agendaId);
    const agora = this.relogio();
    const hoje = dataSP(agora);
    if (!id || id.jogo !== jogo || id.data > hoje) {
      return { ...vazio, motivo: "desafio_inexistente" };
    }
    if (id.data < hoje && opcoes.arquivo) {
      if (diasEntre(this.lancamento, id.data) < 0) return { ...vazio, motivo: "desafio_inexistente" };
    } else if (id.data < hoje) {
      const ontem = somarDias(hoje, -1);
      const dentroDaFolga = dataSP(new Date(agora.getTime() - TOLERANCIA_MEIA_NOITE_MIN * 6e4)) === ontem;
      const minimo = opcoes.reavaliar ? 1 : 2;
      if (id.data !== ontem || !dentroDaFolga || palpites.length < minimo) {
        return { ...vazio, motivo: "dia_encerrado" };
      }
    }
    const desafio = desafioDoDia(this.banco, jogo, this.lancamento, id.data, this.estreia);
    const segs = segmentarResposta(desafio.termo.exibicao);
    const resposta = letrasJogaveis(segs);
    const exib = letrasExibicao(segs);
    let motivo;
    const validos = [];
    for (let i = 0; i < palpites.length; i++) {
      const p = palpites[i];
      let erro;
      if (p === TENTATIVA_PULADA) {
        if (validos.length >= this.regras.maxTentativas - 1) erro = "sem_dica";
        if (!erro) {
          validos.push(p);
          continue;
        }
      } else if (p === TENTATIVA_DESISTENCIA) {
        if (validos.length !== this.regras.maxTentativas - 1 || i !== palpites.length - 1) erro = "sem_desistencia";
        if (!erro) {
          validos.push(p);
          continue;
        }
      } else if (!/^[A-Z]*$/.test(p)) erro = "caractere_invalido";
      else if (p.length !== resposta.length) erro = "tamanho_errado";
      else if (!parecePalavra(p, tamanhosDasPalavras(segs))) erro = "nao_parece_palavra";
      else if (!this.palavrasExistem(p, segs)) erro = "palavra_desconhecida";
      else if (this.regras.recusarPalpiteRepetido && validos.includes(p)) erro = "palpite_repetido";
      else if (i === palpites.length - 1 && !opcoes.reavaliar && validos.length < this.regras.maxTentativas && !validos.includes(resposta) && letraEliminadaEm(p, this.eliminadasAte(resposta, validos)))
        erro = "letra_eliminada";
      if (erro) {
        if (i < palpites.length - 1) return { ...vazio, motivo: erro };
        motivo = erro;
        break;
      }
      validos.push(p);
    }
    const venceuEm = validos.findIndex((p) => p === resposta);
    if (venceuEm >= 0 && venceuEm < validos.length - 1) return { ...vazio, motivo: "partida_encerrada" };
    const MAX = this.regras.maxTentativas;
    if (validos.length > MAX) return { ...vazio, motivo: "partida_encerrada" };
    const avaliacoes = validos.map(
      (p) => semLetras(p) ? Array.from({ length: resposta.length }, () => "vermelho") : avaliar(resposta, p)
    );
    const verdesExibicao = avaliacoes.map((av) => av.map((c, j) => c === "verde" ? exib[j] : null));
    const status = venceuEm >= 0 ? "ganhou" : validos.length >= MAX ? "perdeu" : "jogando";
    const fim = status !== "jogando";
    const nDicas = fim ? desafio.dicas.length : Math.min(desafio.dicas.length, 1 + validos.length);
    const dicas = desafio.dicas.slice().sort((a, b) => a.ordem - b.ordem).slice(0, nDicas).map((d) => d.texto);
    const letraRevelada = this.regras.revelarLetraAntesDaUltima && validos.length >= MAX - 1 ? escolherLetraRevelada(resposta, validos.slice(0, MAX - 1), avaliacoes.slice(0, MAX - 1)) : null;
    return {
      valido: !motivo,
      motivo,
      avaliacoes,
      verdesExibicao,
      dicas,
      letraRevelada,
      status,
      versaoDesafio: desafio.versao,
      resposta: fim ? respostaExibida(desafio.termo.exibicao) : null,
      explicacao: fim ? montarExplicacao(desafio, this.banco) : null
    };
  }
  async palpite(jogo, agendaId, palpites, opcoes) {
    return this.palpiteSync(jogo, agendaId, palpites, opcoes);
  }
  eliminadasAte(resposta, anteriores) {
    return letrasEliminadas(anteriores, anteriores.map((p) => semLetras(p) ? [] : avaliar(resposta, p)));
  }
  palavrasExistem(palpite, segs) {
    let i = 0;
    for (const s of segs) {
      if (s.tipo !== "letras") continue;
      const pedaco = palpite.slice(i, i + s.normalizado.length);
      i += s.normalizado.length;
      if (!this.validador(pedaco)) return false;
    }
    return true;
  }
};
function tamanhosDasPalavras(segs) {
  return segs.flatMap((s) => s.tipo === "letras" ? [s.normalizado.length] : []);
}

// src/servidor/http.ts
var LIMITE_ENDERECO = 2048;
var LIMITE_PALPITES = 12;
var LIMITE_LETRAS = 40;
var CABECALHOS = {
  "content-type": "application/json; charset=utf-8",
  "cache-control": "no-store",
  "x-content-type-options": "nosniff",
  "x-robots-tag": "noindex"
};
function ehJogo(x) {
  return typeof x === "string" && JOGOS.includes(x);
}
function lerPedido(q) {
  const acao = q.get("acao");
  const jogo = q.get("jogo");
  switch (acao) {
    case "hora":
      return { acao: "hora" };
    case "hoje":
    case "dias":
      return ehJogo(jogo) ? { acao, jogo } : null;
    case "dia": {
      const data = q.get("data");
      return ehJogo(jogo) && data && /^\d{4}-\d{2}-\d{2}$/.test(data) ? { acao: "dia", jogo, data } : null;
    }
    case "palpite": {
      const agendaId = q.get("agenda");
      if (!ehJogo(jogo) || !agendaId || agendaId.length > 40) return null;
      const palpites = q.getAll("p");
      if (palpites.length > LIMITE_PALPITES || palpites.some((s) => s.length > LIMITE_LETRAS)) return null;
      const opcoes = {};
      if (q.get("reavaliar") === "1") opcoes.reavaliar = true;
      if (q.get("arquivo") === "1") opcoes.arquivo = true;
      return { acao: "palpite", jogo, agendaId, palpites, opcoes };
    }
    default:
      return null;
  }
}
function criarTratador(opcoes) {
  const relogio = opcoes.relogio ?? (() => /* @__PURE__ */ new Date());
  const servidor = new ServidorLocal({ ...opcoes, relogio });
  const responder = (status, corpo) => new Response(JSON.stringify({ agora: relogio().toISOString(), ...corpo }), { status, headers: CABECALHOS });
  return async (req) => {
    if (req.method !== "GET" && req.method !== "HEAD") {
      const r = responder(405, { erro: "metodo" });
      r.headers.set("allow", "GET");
      return r;
    }
    if (req.url.length > LIMITE_ENDERECO) return responder(414, { erro: "pedido_grande" });
    let pedido;
    try {
      pedido = lerPedido(new URL(req.url).searchParams);
    } catch {
      pedido = null;
    }
    if (!pedido) return responder(400, { erro: "pedido_invalido" });
    try {
      switch (pedido.acao) {
        case "hora":
          return responder(200, { resultado: null });
        case "hoje":
          return responder(200, { resultado: await servidor.hoje(pedido.jogo) });
        case "dias":
          return responder(200, { resultado: await servidor.diasAnteriores(pedido.jogo) });
        case "dia":
          return responder(200, { resultado: await servidor.dia(pedido.jogo, pedido.data) });
        case "palpite":
          return responder(200, {
            resultado: await servidor.palpite(pedido.jogo, pedido.agendaId, pedido.palpites, pedido.opcoes)
          });
      }
    } catch (e) {
      const msg = e instanceof Error ? e.message : "";
      if (msg === "desafio_inexistente") return responder(404, { erro: msg });
      return responder(500, { erro: "falha" });
    }
  };
}

// src/servidor/jogo.ts
var LANCAMENTO = "2026-12-01";
var ESTREIA = "2026-12-15";
var BANCO_DO_JOGO = bancoParaPagina(banco_default);
function tratadorDoJogo(relogio) {
  return criarTratador({ banco: BANCO_DO_JOGO, lancamento: LANCAMENTO, estreia: ESTREIA, relogio });
}

// src/servidor/vercel.ts
var tratar = tratadorDoJogo();
var vercel_default = { fetch: tratar };
export {
  vercel_default as default,
  tratar
};
