export type Project = {
  id: string;
  title: string;
  category: string;
  summary: string;
  description: string;
  kpis: { label: string; value: string }[];
  stack: string[];
  accent: string; // tailwind gradient classes for the card thumbnail
  /**
   * URL de "Publicar na web" do Power BI Service.
   * Vazio = modal mostra placeholder com instruções.
   * Para preencher: Power BI Service > Arquivo > Inserir relatório > Publicar na web (público)
   * > copie o link do iframe (campo src) e cole aqui.
   */
  embedUrl: string;
};

export const projects: Project[] = [
  {
    id: "suprimentos",
    title: "Gerência de Suprimentos",
    category: "Procurement & Compras",
    summary:
      "Painel de gestão de suprimentos: economia em compras, performance de fornecedores e prazos de atendimento.",
    description:
      "Dashboard de Business Intelligence para a área de Suprimentos, consolidando dados de compras, fornecedores e contratos a partir do SQL Server. Acompanha economia gerada, lead time de atendimento, aderência a prazos e ranking de fornecedores — apoiando negociações e decisões de sourcing.",
    kpis: [
      { label: "Economia em compras", value: "R$ 1,2M" },
      { label: "Fornecedores ativos", value: "180+" },
      { label: "Lead time médio", value: "-23%" },
    ],
    stack: ["Power BI", "SQL Server", "DAX", "Power Query"],
    accent: "from-cyan-500/15 to-blue-700/10",
    embedUrl: "",
  },
  {
    id: "carregamento-fabril",
    title: "Horas de Carregamento Fabril",
    category: "Operações & Produção",
    summary:
      "Eficiência operacional do carregamento fabril: horas trabalhadas, ociosidade e produtividade por turno.",
    description:
      "Análise operacional das horas de carregamento na fábrica, integrando apontamentos de produção. Identifica gargalos por turno, ociosidade de equipamentos e produtividade — base para otimização da capacidade e redução de tempo improdutivo.",
    kpis: [
      { label: "Horas analisadas", value: "48k+" },
      { label: "Redução ociosidade", value: "-18%" },
      { label: "Turnos monitorados", value: "3" },
    ],
    stack: ["Power BI", "SQL Server", "DAX"],
    accent: "from-teal-500/15 to-emerald-700/10",
    embedUrl: "",
  },
  {
    id: "super-adm",
    title: "Super Adm — Visão Executiva",
    category: "Gestão & Estratégia",
    summary:
      "Painel administrativo executivo consolidando indicadores de múltiplas áreas em uma visão única.",
    description:
      "Dashboard executivo que consolida KPIs administrativos e financeiros de diferentes áreas em uma visão única para a gestão. Permite drill-down por área, acompanhamento de metas e leitura rápida do status geral do negócio.",
    kpis: [
      { label: "Áreas integradas", value: "6" },
      { label: "KPIs monitorados", value: "30+" },
      { label: "Atualização", value: "Diária" },
    ],
    stack: ["Power BI", "SQL Server", "Power Query", "DAX"],
    accent: "from-sky-500/15 to-indigo-700/10",
    embedUrl: "",
  },
];
