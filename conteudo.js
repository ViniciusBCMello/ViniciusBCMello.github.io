/*
  Todo o texto do site fica aqui. Campos entre [colchetes] esperam o seu texto.

  LINHAS: as quatro frentes. Cada uma é uma linha do mapa da abertura; a ordem aqui é a ordem na página.
  PROJETOS: cada projeto é uma estação da sua linha.
    linha      id de uma linha
    status     "producao" | "encerrado" | "andamento" | "preparando"
    evidencias[].tipo
      "medido"    número de log/sistema em produção (marca-texto amarelo)
      "estimado"  calculado com premissas declaradas (sublinhado tracejado)
      "codigo"    fato verificável no repositório (testes, demo)
    links[]     { texto, url, tipo } — tipo "codigo" | "relatorio" | "site"; url null = "em breve"

  Nunca coloque aqui nome de empresa, cliente, sistema interno ou telefone.
*/

const PERFIL = {
  nome: "Vinicius Mello",
  papel: "Analista de dados e automação no Rio de Janeiro.",
  frase:
    "Construo painéis, robôs e sistemas para operações que ainda dependem de trabalho manual, " +
    "da extração dos dados até a tela de quem decide.",
  sobre: [
    "Trabalho como analista de dados e desenvolvedor de BI numa operação de atendimento de grande porte. " +
      "O dia a dia é transformar bases operacionais em indicadores: modelagem e DAX no Power BI, " +
      "procedures e views no SQL Server, cargas em Python e BigQuery.",
    "Boa parte do que construí nasceu de uma tarefa repetitiva. Relatórios baixados à mão todo dia viraram robôs; " +
      "planilhas consolidadas à mão viraram pipelines que rodam antes do expediente. Gosto desse tipo de problema " +
      "porque o resultado se mede em horas devolvidas à equipe.",
    "Fora do trabalho, desenvolvo sistemas completos em Python e Flask: uma plataforma de telemedicina com " +
      "microsserviços, um SaaS para restaurantes, lojas e sites para clientes. Estudo Engenharia de Computação " +
      "e concluo o curso em dezembro de 2026.",
    "O que junta automação, dados e desenvolvimento no meu trabalho é atuar de ponta a ponta: da extração e do " +
      "tratamento dos dados até um sistema funcionando nas mãos de quem usa. Por isso, sempre que posso, os " +
      "projetos abaixo trazem código, testes e uma demo com dados fictícios, não só a descrição.",
  ],
  fatos: [
    { rotulo: "Hoje", texto: "Analista de dados / BI developer, desde 2025" },
    { rotulo: "Formação", texto: "Engenharia de Computação, Universidade Veiga de Almeida (conclusão em dez/2026)" },
    { rotulo: "Idiomas", texto: "Inglês fluente (C1), Libras básico" },
  ],
  contatos: [
    { rotulo: "E-mail", texto: "viniciusbcmello@gmail.com", url: "mailto:viniciusbcmello@gmail.com" },
    { rotulo: "LinkedIn", texto: "in/vinicius-mello-893529256", url: "https://www.linkedin.com/in/vinicius-mello-893529256" },
    { rotulo: "GitHub", texto: "ViniciusBCMello", url: "https://github.com/ViniciusBCMello" },
  ],
};

const LINHAS = [
  {
    id: "automacao", nome: "Automação", cor: "#0b6b6d",
    titulo: "RPA, automação e pipelines",
    contexto: "Para tirar da rotina o que é repetitivo: baixar, tratar, carregar e enviar, sem ninguém no teclado.",
    ferramentas: [
      { nome: "Python", icone: "simple-icons:python" },
      { nome: "Selenium", icone: "simple-icons:selenium" },
      { nome: "PyAutoGUI", icone: "mdi:cursor-default-click-outline" },
      { nome: "Power Automate", icone: "mdi:robot-outline" },
      { nome: "n8n", icone: "simple-icons:n8n" },
      { nome: "BigQuery", icone: "simple-icons:googlebigquery" },
      { nome: "AppSheet", icone: "mdi:cellphone-cog" },
    ],
  },
  {
    id: "bi", nome: "BI", cor: "#2952c8",
    titulo: "Business Intelligence",
    contexto: "Para transformar bases operacionais em indicadores que a gestão acompanha toda semana.",
    ferramentas: [
      { nome: "Power BI", icone: "mdi:chart-box-outline" },
      { nome: "DAX", icone: "mdi:function-variant" },
      { nome: "Power Query", icone: "mdi:table-cog" },
      { nome: "SQL Server", icone: "mdi:database-outline" },
      { nome: "Looker Studio", icone: "simple-icons:looker" },
      { nome: "Excel avançado", icone: "mdi:microsoft-excel" },
    ],
  },
  {
    id: "dev", nome: "Desenvolvimento", cor: "#b23a6e",
    titulo: "Sistemas e aplicações web",
    contexto: "Para levar uma ideia até produção: back-end, banco, autenticação, painel administrativo e deploy.",
    ferramentas: [
      { nome: "Flask", icone: "simple-icons:flask" },
      { nome: "REST API", icone: "mdi:api" },
      { nome: "SQLAlchemy", icone: "simple-icons:sqlalchemy" },
      { nome: "PostgreSQL", icone: "simple-icons:postgresql" },
      { nome: "MySQL", icone: "simple-icons:mysql" },
      { nome: "Docker", icone: "simple-icons:docker" },
      { nome: "HTML, CSS e JS", icone: "simple-icons:javascript" },
    ],
  },
  {
    id: "ia", nome: "IA", cor: "#6a4bc4",
    titulo: "Machine learning e agentes",
    contexto: "Para prever e classificar, sempre com a métrica do modelo à vista e revisão humana onde ele erra.",
    ferramentas: [
      { nome: "pandas", icone: "simple-icons:pandas" },
      { nome: "NumPy", icone: "simple-icons:numpy" },
      { nome: "scikit-learn", icone: "simple-icons:scikitlearn" },
      { nome: "Matplotlib e Seaborn", icone: "mdi:chart-scatter-plot" },
      { nome: "Plotly", icone: "simple-icons:plotly" },
    ],
  },
];

const GH = "https://github.com/ViniciusBCMello/";

const PROJETOS = [
  // ---------------- Automação ----------------
  {
    id: "robos-relatorio", linha: "automacao", status: "producao",
    titulo: "Robôs de relatório com um núcleo só",
    problema:
      "Relatórios que só existiam em portais web eram baixados à mão todo dia útil. Três robôs passaram a fazer isso " +
      "antes do expediente. Na versão pública, cada robô novo é só um arquivo de configuração.",
    evidencias: [
      { valor: "660", texto: "dias com relatório entregue", tipo: "medido" },
      { valor: "16,8 h", texto: "economizadas por mês", tipo: "estimado" },
      { valor: "2,4 meses", texto: "para pagar a construção", tipo: "estimado" },
    ],
    stack: ["Python", "Selenium", "SMTP", "Agendador do Windows"],
    links: [
      { texto: "Código", url: GH + "framework-rpa-relatorios", tipo: "codigo" },
      { texto: "Análise de ganhos", url: GH + "framework-rpa-relatorios/blob/main/ANALISE_GANHOS.md", tipo: "relatorio" },
    ],
  },
  {
    id: "cargas-mysql", linha: "automacao", status: "producao",
    titulo: "Cargas para MySQL com controle de lote",
    problema:
      "Dados da operação espalhados em SQL Server, planilhas e arquivos passaram a ir todo dia para um MySQL " +
      "consumido pelo portal corporativo, onde cada operador vê os próprios dados. Cada execução fica registrada " +
      "num lote, e erro transitório é repetido sozinho.",
    evidencias: [
      { valor: "96,7%", texto: "das execuções com sucesso em novembro", tipo: "medido" },
      { valor: "2,85 mi", texto: "linhas aceitas em novembro", tipo: "medido" },
      { valor: "10 de 10", texto: "erros plantados detectados pelos testes", tipo: "codigo" },
    ],
    stack: ["Python", "SQLAlchemy", "MySQL", "SQL Server", "Docker"],
    links: [
      { texto: "Código", url: GH + "cargas-mysql-controle-lote", tipo: "codigo" },
      { texto: "Análise de ganhos", url: GH + "cargas-mysql-controle-lote/blob/main/ANALISE_GANHOS.md", tipo: "relatorio" },
    ],
  },
  {
    id: "carga-idempotente", linha: "automacao", status: "producao",
    titulo: "Carga idempotente de relatórios de telefonia",
    problema:
      "O sistema de telefonia só exportava pela tela. Um robô extrai os relatórios de desempenho e os carrega " +
      "no SQL Server sem duplicar linhas quando a carga é refeita.",
    evidencias: [],
    stack: ["Python", "Selenium", "SQL Server", "T-SQL"],
    links: [
      { texto: "Código", url: GH + "pipeline-carga-idempotente", tipo: "codigo" },
      { texto: "Estudo de caso", url: GH + "pipeline-carga-idempotente#readme", tipo: "relatorio" },
    ],
  },
  {
    id: "multifonte", linha: "automacao", status: "producao",
    titulo: "Consolidação multifonte em BigQuery e SQL Server",
    problema: "Cinco bases de atendimento de dois sistemas cruzadas numa base única, pronta para os painéis.",
    evidencias: [{ valor: "52", texto: "testes automatizados", tipo: "codigo" }],
    stack: ["Python", "BigQuery", "SQL Server"],
    links: [{ texto: "Código", url: GH + "pipeline_multifonte", tipo: "codigo" }],
  },
  {
    id: "api-rest", linha: "automacao", status: "producao",
    titulo: "Extração resiliente de API REST",
    problema: "Duas bases diárias de um provedor externo, com retentativa, validação e carga sem duplicar.",
    evidencias: [{ valor: "22", texto: "testes automatizados", tipo: "codigo" }],
    stack: ["Python", "API REST"],
    links: [{ texto: "Código", url: GH + "extracao-api-rest-resiliente", tipo: "codigo" }],
  },
  {
    id: "appsheet", linha: "automacao", status: "producao",
    titulo: "App de controle da equipe de BI",
    problema:
      "Inventário de infraestrutura e acompanhamento da execução diária num app com acesso por perfil, " +
      "mais um bot que gera o relatório de pendências.",
    evidencias: [],
    stack: ["AppSheet", "bots de automação"],
    links: [{ texto: "Estudo de caso", url: null, tipo: "relatorio" }],
  },

  // ---------------- BI ----------------
  {
    id: "forecast-sql", linha: "bi", status: "producao",
    titulo: "Métricas de forecast em SQL Server",
    problema:
      "Correção e otimização das procedures e views que calculam o forecast, consolidando a base de vários " +
      "clientes numa só, com deduplicação.",
    evidencias: [],
    stack: ["SQL Server", "T-SQL", "Power BI", "DAX"],
    links: [{ texto: "Estudo de caso", url: null, tipo: "relatorio" }],
  },
  {
    id: "paineis", linha: "bi", status: "preparando",
    titulo: "Painéis de KPIs operacionais",
    problema:
      "Dashboards em Power BI com modelagem de dados e medidas DAX para acompanhar os indicadores da operação. " +
      "A versão pública, com dados fictícios, está em preparação.",
    evidencias: [],
    stack: ["Power BI", "DAX", "Power Query"],
    links: [{ texto: "Ver painel", url: null, tipo: "site" }],
  },

  // ---------------- Desenvolvimento ----------------
  {
    id: "zentrafood", linha: "dev", status: "andamento",
    titulo: "Zentrafood, SaaS para restaurantes",
    problema:
      "Plataforma white-label que junta num painel só os pedidos dos marketplaces de delivery e do canal próprio " +
      "do restaurante, com relatórios financeiros consolidados.",
    evidencias: [],
    stack: ["Python", "Flask", "REST API"],
    links: [{ texto: "Ver projeto", url: null, tipo: "site" }],
  },
  {
    id: "telecomuni", linha: "dev", status: "encerrado",
    titulo: "TeleComuni, telemedicina comunitária",
    problema:
      "Sistema distribuído de projeto de extensão: cadastro de pacientes e médicos, triagem, agendamento e " +
      "videochamada, em microsserviços com autenticação JWT.",
    evidencias: [],
    stack: ["Flask", "microsserviços", "Docker", "PostgreSQL", "JWT", "CI/CD"],
    links: [{ texto: "Código", url: GH + "telemedicina", tipo: "codigo" }],
  },
  {
    id: "croche", linha: "dev", status: "producao",
    titulo: "Croche by Ju, loja virtual",
    problema: "E-commerce de produtos artesanais com catálogo, carrinho, painel administrativo e pagamento integrado.",
    evidencias: [],
    stack: ["Flask", "Mercado Pago Checkout Pro", "Render"],
    links: [{ texto: "Código", url: GH + "croche_by_ju", tipo: "codigo" }],
  },
  {
    id: "tatuagem", linha: "dev", status: "producao",
    titulo: "Site de estúdio de tatuagem",
    problema: "Site institucional com portfólio de trabalhos, apresentação do artista e área administrativa.",
    evidencias: [],
    stack: ["Flask", "HTML, CSS e JS", "Vercel"],
    links: [
      { texto: "Ver site", url: "https://dan-tattoo.vercel.app", tipo: "site" },
      { texto: "Código", url: GH + "dan-tattoo", tipo: "codigo" },
    ],
  },
  {
    id: "perto", linha: "dev", status: "andamento",
    titulo: "Perto, app de encontros por geolocalização",
    problema: "Check-in em eventos, sinal de interesse anônimo e match em tempo real entre quem está no mesmo lugar.",
    evidencias: [],
    stack: ["Flask", "SQLAlchemy"],
    links: [{ texto: "Ver projeto", url: null, tipo: "site" }],
  },

  // ---------------- IA ----------------
  {
    id: "sentimento", linha: "ia", status: "producao",
    titulo: "Sentimento em pesquisa de desligamento",
    problema:
      "Comentários livres de quem pede demissão são classificados todos os dias. Respostas de baixa confiança " +
      "vão para revisão humana em vez de entrar como certas.",
    evidencias: [],
    stack: ["Python", "scikit-learn", "TF-IDF", "SQL Server"],
    links: [{ texto: "Código", url: GH + "analise-sentimento-desligamento", tipo: "codigo" }],
  },
  {
    id: "preco-diaria", linha: "ia", status: "encerrado",
    titulo: "Previsão de preço de diárias",
    problema:
      "Quanto cobrar por noite num imóvel de aluguel por temporada: exploração, limpeza, features e comparação " +
      "entre regressão linear, Random Forest e Extra Trees por R² e RMSE.",
    evidencias: [],
    stack: ["pandas", "scikit-learn", "Plotly"],
    links: [{ texto: "Notebook", url: GH + "Projeto-AIRBNB", tipo: "codigo" }],
  },
  {
    id: "agente-delivery", linha: "ia", status: "andamento",
    titulo: "Agente com ferramentas para um delivery",
    problema:
      "Um agente que consulta e altera pedidos chamando funções de negócio validadas sobre um banco relacional. " +
      "As ferramentas estão prontas; falta ligar o modelo ao chat.",
    evidencias: [],
    stack: ["Python", "Flask", "MySQL", "tool calling"],
    links: [{ texto: "Código", url: GH + "petdelivery-agente", tipo: "codigo" }],
  },
];
