export const profile = {
  name: "Guilherme Patrick",
  headline: "Analista de Dados & Engenheiro de IA",
  subheadline: "Power BI · SQL Server · Python · IA / LLMs",
  location: "Belo Horizonte, MG · Brasil",
  email: "guilherme.patrick.alves@gmail.com",
  phone: "+55 31 98523-0304",
  linkedin: "https://www.linkedin.com/in/guilherme-patrick",
  github: "https://github.com/guilhermepatrick",
  cv: "/Guilherme-Patrick-CV.pdf",
  avatar: "/avatar.jpg",
  currentRole: "Consultor de TI · Business Intelligence @ IEBT Innovation",
  about:
    "Analista de Dados focado em transformar dados brutos em decisões de negócio. Atuo em projetos de Business Intelligence e Engenharia de Dados, traduzindo desafios operacionais em arquiteturas de dados sólidas: modelagem, KPIs e dashboards interativos que apoiam a gestão na tomada de decisão baseada em evidências. Também construo soluções de IA generativa — pipelines multi-agente, integração com LLMs e automações que levam o dado além do dashboard.",
} as const;

export const skills: { group: string; items: string[] }[] = [
  {
    group: "Business Intelligence",
    items: ["Power BI", "DAX", "Power Query (M)", "Modelagem de Dados", "KPIs"],
  },
  {
    group: "Dados & Banco",
    items: ["SQL Server", "T-SQL", "Python (Pandas)", "Excel Avançado", "ETL"],
  },
  {
    group: "Engenharia de IA / GenAI",
    items: ["GraphRAG", "Knowledge Graphs", "LLMs (Claude, Gemini)", "Google ADK", "Sistemas multi-agente", "Whisper / Speech-to-Text"],
  },
  {
    group: "Desenvolvimento",
    items: ["React", "Next.js", "TypeScript", "JavaScript", "APIs REST"],
  },
];

export const education: { school: string; course: string; period: string }[] = [
  {
    school: "PUC Minas",
    course: "Bacharelado — Análise e Desenvolvimento de Sistemas",
    period: "2023 — 2026",
  },
  {
    school: "Trybe",
    course: "Desenvolvimento Web Full Stack",
    period: "2022",
  },
];

export type Experience = {
  company: string;
  role: string;
  period: string;
  current?: boolean;
  description: string;
  link?: { label: string; href: string };
};

export const experiences: Experience[] = [
  {
    company: "Zing · IEBT Innovation",
    role: "Responsável de BI — Power BI & Modelagem de Dados",
    period: "mar 2025 — atual",
    current: true,
    description:
      "Responsável pelos painéis de Power BI da plataforma Zing, que consolidam dados de múltiplas fontes em uma visão única, com Row-Level Security (RLS) garantindo que cada cliente enxergue apenas os próprios dados. Atuo na modelagem de dados de ponta a ponta — modelo dimensional, KPIs e métricas em DAX — e na estruturação da camada de dados que alimenta os relatórios.",
    link: { label: "zing.iebtinnovation.com", href: "http://zing.iebtinnovation.com/" },
  },
  {
    company: "IEBT Innovation",
    role: "Consultor de TI",
    period: "mar 2025 — atual",
    current: true,
    description:
      "Projetos de Business Intelligence e Engenharia de Dados com foco em transformação digital e eficiência operacional. Traduzo desafios de negócio em arquiteturas de dados sólidas para decisões baseadas em evidências.",
    link: { label: "iebtinnovation.com", href: "https://iebtinnovation.com/" },
  },
  {
    company: "DELP Engenharia Mecânica",
    role: "Analista de Dados",
    period: "mar 2025 — dez 2025",
    description:
      "Desenvolvimento de soluções analíticas: modelagem de dados, criação de procedures e views no SQL Server para estruturar a camada de dados, KPIs e integração de informações corporativas com Power BI, apoiando a gestão e a melhoria contínua de processos.",
    link: { label: "delp.com.br", href: "https://www.delp.com.br/" },
  },
  {
    company: "Sebrae Minas",
    role: "Analista de Dados — Núcleo de Estratégia",
    period: "out 2023 — mar 2025",
    description:
      "Análise de dados para relacionamento com o cliente e estratégia da unidade. Relatórios e visualizações em Power BI e Excel, automação de processos com Python e M.",
    link: {
      label: "sebrae.com.br/minas",
      href: "https://sebrae.com.br/sites/PortalSebrae/ufs/mg",
    },
  },
];
