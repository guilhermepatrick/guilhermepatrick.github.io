export const profile = {
  name: "Guilherme Patrick",
  headline: "Engenheiro de IA Aplicada e Automação",
  subheadline: "Agentes LLM · RPA · Python",
  location: "Belo Horizonte, MG · Brasil",
  email: "guilherme.patrick.alves@gmail.com",
  phone: "+55 31 98523-0304",
  linkedin: "https://www.linkedin.com/in/guilherme-patrick",
  github: "https://github.com/guilhermepatrick",
  cv: "/Guilherme-Patrick-CV.pdf",
  avatar: "/avatar.jpg",
  currentRole: "Consultor de TI: IA, Automação e Dados @ IEBT Innovation",
  about:
    "Construo IA aplicada e automação que rodam em produção. Fui responsável por um parque de 26 robôs de RPA — fiscal, financeiro e comercial —, que segue em operação sobre o orquestrador e a biblioteca comum que desenvolvi, e criei uma esteira de agentes de IA com papéis, ADRs e gates para construir e sustentar cada robô. Também desenvolvo pipelines multi-agente com Google ADK e aplicações web. SQL e Power BI entram como apoio, para levar o dado até a decisão.",
} as const;

// Título e resumo (um parágrafo por item) do CV em PDF (scripts/gen-cv.mjs). O site usa profile.headline e profile.about.
export const cvHeadline = "Engenheiro de IA e Full Stack";
export const cvAbout = [
  "Crio soluções de IA, automação e software que entram na rotina das empresas.",
  "Já trabalhei em projetos para Bamaq, Petrobras, Vale, UFMG, DELP e AeC. Hoje também desenvolvo produtos digitais para o esporte, como o Vida Atleta, plataforma dos esportes aquáticos do Brasil, e toco a UAIMiND, minha empresa de tecnologia.",
];

export const skills: { group: string; items: string[] }[] = [
  {
    group: "Engenharia de IA / Agentes",
    items: ["Claude Code (skills, subagentes, hooks)", "Context engineering", "Google ADK", "Sistemas multi-agente", "LLMs (Claude, Gemini)", "MCP", "GraphRAG / pgvector"],
  },
  {
    group: "Automação & RPA",
    items: ["RPA em produção", "Orquestração (Celery · RabbitMQ)", "pywinauto / UIA", "Selenium", "OCR (Tesseract)", "Integração com ERPs legados"],
  },
  {
    group: "Desenvolvimento & Infra",
    items: ["Python", "Django", "FastAPI", "Next.js", "TypeScript", "Supabase", "Docker", "Ollama (LLM local)"],
  },
  {
    group: "Dados & BI (apoio)",
    items: ["SQL Server", "T-SQL", "ETL", "Python (Pandas)", "Modelagem dimensional", "Power BI", "DAX", "Power Query (M)"],
  },
];

export const education: { school: string; course: string; period: string }[] = [
  {
    school: "PUC Minas",
    course: "Bacharelado — Análise e Desenvolvimento de Sistemas",
    period: "2023 — 2026 (concluído)",
  },
  {
    school: "Trybe",
    course: "Desenvolvimento Web Full Stack",
    period: "2022 — 2023",
  },
];

export type Experience = {
  company: string;
  role: string;
  period: string;
  current?: boolean;
  description: string;
  projects?: { name: string; description: string; link?: { label: string; href: string } }[];
  link?: { label: string; href: string };
};

export const experiences: Experience[] = [
  {
    company: "IEBT Innovation",
    role: "Consultor de TI: IA, Automação e Dados",
    period: "mar 2025 — atual",
    current: true,
    description:
      "Desenvolvo automações, agentes de IA, aplicações web e camadas de dados para clientes e produtos da consultoria.",
    projects: [
      {
        name: "Grupo Bamaq",
        description:
          "Fui responsável pelo parque de RPA: 26 robôs das áreas fiscal, financeira/consórcio e comercial, que seguem em operação em ERPs desktop e web, CRM e BPM. Desenvolvi o orquestrador (Django, Celery, RabbitMQ; 18 mil+ execuções), a biblioteca comum RPAHub, o painel de sustentação e a esteira de 10 agentes de IA no Claude Code para construir e sustentar os robôs.",
      },
      {
        name: "CognitMeet (interno, time Cognit AI)",
        description:
          "Pipeline multi-agente com Google ADK que transcreve reuniões, resume e gera os documentos. Em piloto no RH.",
      },
      {
        name: "Vale e UFMG, Colab Mineração Circular",
        description:
          "Iniciei a plataforma em Next.js e Supabase: site institucional, login e observatório com gráficos.",
        link: { label: "colabmineracaocircular.org.br", href: "https://www.colabmineracaocircular.org.br/" },
      },
      {
        name: "AeC",
        description: "Automação de atendimentos do Help Desk em .NET, em desenvolvimento.",
      },
      {
        name: "Petrobras",
        description:
          "Criei o protótipo do painel de monitoramento de 18 grandes empresas de óleo e gás, base da versão final entregue pelo time em Power BI.",
      },
      {
        name: "DELP Engenharia",
        description:
          "Camada de dados em SQL Server (procedures e views) e KPIs em Power BI, de mar a dez 2025.",
      },
      {
        name: "Zing (produto do IEBT)",
        description:
          "Painéis Power BI com Row-Level Security (RLS): cada cliente enxerga apenas os próprios dados.",
        link: { label: "zing.iebtinnovation.com", href: "http://zing.iebtinnovation.com/" },
      },
    ],
    link: { label: "iebtinnovation.com", href: "https://iebtinnovation.com/" },
  },
  {
    company: "UAIMiND",
    role: "Fundador",
    period: "abr 2026 — atual",
    current: true,
    description: "Empresa de soluções de IA, dados e software sob medida.",
    projects: [
      {
        name: "UAiSTUDIO",
        description: "Plataforma de gestão de treinos de powerlifting para academias, com a marca de cada uma.",
      },
      { name: "UAiSWIM", description: "Gestão técnica de treinos de natação." },
      {
        name: "uaiagents",
        description: "Plataforma que executa e audita agentes de IA (Google ADK, FastAPI, Next.js).",
      },
      {
        name: "Projetos para clientes e infraestrutura",
        description:
          "Sites, lojas online, BI e automações, em VPS própria com Docker, publicação automática e backup diário.",
      },
    ],
    link: { label: "uaimind.com.br", href: "https://uaimind.com.br/" },
  },
  {
    company: "Bigmidia",
    role: "Engenheiro de IA e Desenvolvedor Full Stack (web e mobile)",
    period: "dez 2026 — atual",
    current: true,
    description:
      "Desenvolvo produtos digitais para o esporte, na web e no mobile, com IA aplicada ao desenvolvimento. Entre os projetos está o Vida Atleta, plataforma dos esportes aquáticos do Brasil, da Confederação Brasileira de Desportos Aquáticos.",
  },
  {
    company: "Sebrae Minas",
    role: "Analista de Dados (Estágio) — Núcleo de Estratégia",
    period: "out 2023 — mar 2025",
    description:
      "Análise de dados para relacionamento com o cliente e estratégia da unidade. Relatórios e visualizações em Power BI e Excel, automação de processos com Python e M.",
    link: {
      label: "sebrae.com.br/minas",
      href: "https://sebrae.com.br/sites/PortalSebrae/ufs/mg",
    },
  },
  {
    company: "Bigmidia",
    role: "Desenvolvedor front-end (estágio)",
    period: "jan 2023 — mar 2023",
    description:
      "Alterações de código e novos recursos em projetos para clientes, com SASS e Material UI, em rotina Kanban.",
  },
];
