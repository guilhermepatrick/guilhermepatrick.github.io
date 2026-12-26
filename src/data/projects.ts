export type Project = {
  id: string;
  title: string;
  category: string;
  summary: string;
  description: string;
  kpis: { label: string; value: string }[];
  stack: string[];
  accent: string; // tailwind gradient classes for the card thumbnail
  preview?: string; // imagem de preview (caminho em /public) exibida na capa do card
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
    category: "Gestão de Suprimentos",
    summary:
      "Painel de gestão completa em três níveis — diretoria, gerência e comprador — para identificar gargalos operacionais e apoiar a estratégia.",
    description:
      "Dashboard Gerencial de Suprimentos: painel de gestão completa para análise nos níveis diretoria, gerência e comprador, com o objetivo de identificar gargalos operacionais e apoiar a gestão de estratégia. Consolida ordens de compra, cotações, prazos (PME/PMP), SLA, cost saving e TCO a partir do ERP, com drill-down por área e comprador.",
    kpis: [
      { label: "Indicador de saving", value: "R$ 2,4M" },
      { label: "Tempo de atendimento", value: "13 dias" },
      { label: "Volume de compras", value: "R$ 27M" },
    ],
    stack: ["Power BI", "SQL Server", "DAX", "Power Query"],
    accent: "from-cyan-500/15 to-blue-700/10",
    preview: "/dashboards/suprimentos-preview.png",
    embedUrl: "https://app.powerbi.com/view?r=eyJrIjoiZjNkMTgxMDMtMWVlMy00ODVjLTlmMTctNWExYjNmZmYwZmEwIiwidCI6ImJlMWNiZDVkLWQyZWItNDVjZS1hOWVlLWZkMWI4N2NlODc1MCJ9",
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
      { label: "Horas apontadas", value: "48k+" },
      { label: "Variação da ociosidade", value: "-18%" },
      { label: "Turnos monitorados", value: "3" },
    ],
    stack: ["Power BI", "SQL Server", "DAX"],
    accent: "from-teal-500/15 to-emerald-700/10",
    preview: "/dashboards/carregamento-fabril-preview.png",
    embedUrl: "https://app.powerbi.com/view?r=eyJrIjoiZmVhYWYzNzUtMGNlMy00OGZjLTllZDItNWM4MDgzNDEzMWQxIiwidCI6ImJlMWNiZDVkLWQyZWItNDVjZS1hOWVlLWZkMWI4N2NlODc1MCJ9",
  },
  {
    id: "painel-nps",
    title: "Painel de NPS — Satisfação do Cliente",
    category: "Satisfação & Experiência do Cliente",
    summary:
      "Net Promoter Score de workshops de empreendedorismo: zona de classificação, distribuição por grupo e nuvem de comentários.",
    description:
      "Painel de NPS construído sobre as avaliações de conteúdos (workshops, webinars, cursos, mentorias). Calcula o índice (Promotores − Detratores) com zonas de classificação coloridas, distribuição Detratores/Neutros/Promotores e evolução mensal. Visuais HTML/SVG sob medida (anel e gauge) reagem a todos os filtros, e a nuvem de palavras dos comentários — cruzada com um slicer de grupo — revela o que elogiar e o que melhorar.",
    kpis: [
      { label: "NPS geral", value: "44" },
      { label: "Respostas", value: "142" },
      { label: "Promotores", value: "61%" },
    ],
    stack: ["Power BI", "DAX", "Power Query", "Excel"],
    accent: "from-violet-500/15 to-fuchsia-700/10",
    preview: "/dashboards/painel-nps-preview.png",
    embedUrl: "https://app.powerbi.com/view?r=eyJrIjoiMDMxY2FlMzUtNzg4Ni00NWVkLWFkYjEtMjMxZDJiYjk1YWU0IiwidCI6ImJlMWNiZDVkLWQyZWItNDVjZS1hOWVlLWZkMWI4N2NlODc1MCJ9",
  },
];
