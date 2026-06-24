// Projetos web / landing pages — mesmo padrão de card dos projetos de BI,
// mas o clique abre o site ao vivo (nova aba).

export type WebProject = {
  id: string;
  title: string;
  category: string;
  summary: string;
  kpis: { label: string; value: string }[];
  stack: string[];
  accent: string; // tailwind gradient classes
  preview: string; // imagem de capa (caminho em /public)
  href: string; // site ao vivo
};

export const webProjects: WebProject[] = [
  {
    id: "andre-tenorio",
    title: "André Tenório — Landing Page",
    category: "Landing Page · Captação de Leads",
    summary:
      "Landing page de captação para a comunidade de cripto e investimentos do André Tenório. Formulário integrado ao Brevo (server-side) e rastreamento de conversão Meta Pixel + Conversions API, deduplicado por event_id e com Advanced Matching em SHA-256.",
    kpis: [
      { label: "Captura de leads", value: "Brevo" },
      { label: "Pixel + servidor", value: "Meta CAPI" },
      { label: "React 19 · zod", value: "Next 16" },
    ],
    stack: ["Next.js 16", "React 19", "TypeScript", "Tailwind", "zod", "Brevo", "Meta CAPI"],
    accent: "from-amber-500/15 to-orange-700/10",
    preview: "/web/andre-tenorio-preview.webp",
    href: "https://oandretenorio.com.br/",
  },
];
