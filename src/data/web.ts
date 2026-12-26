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
    id: "colab-mineracao-circular",
    title: "Colab Mineração Circular",
    category: "Plataforma Web · Vale e UFMG",
    summary:
      "Plataforma do Colab Mineração Circular, realização da Vale e da UFMG. Iniciei o projeto pelo IEBT: site institucional, login e observatório com gráficos.",
    kpis: [
      { label: "Site institucional", value: "Next.js" },
      { label: "Plataforma", value: "Supabase" },
      { label: "Observatório", value: "Gráficos" },
    ],
    stack: ["Next.js", "Supabase"],
    accent: "from-teal-500/15 to-emerald-700/10",
    preview: "/web/colab-mineracao-circular-preview.webp",
    href: "https://www.colabmineracaocircular.org.br/",
  },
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
  {
    id: "quimera-tattoo",
    title: "Quimera Tattoo — Loja Online",
    category: "E-commerce · Estúdio de Tatuagem",
    summary:
      "Site e loja do Quimera Tattoo Estúdio (Savassi, BH): catálogo, orçamentos e agendamento, checkout transparente no Mercado Pago (Pix, cartão e boleto) com webhook anti-replay, frete e etiqueta pelo Melhor Envio e painel único de pedidos com notificações de venda.",
    kpis: [
      { label: "Pagamento", value: "Mercado Pago" },
      { label: "Frete + etiqueta", value: "Melhor Envio" },
      { label: "Postgres · NextAuth", value: "Prisma" },
    ],
    stack: ["Next.js 16", "React 19", "TypeScript", "Prisma", "PostgreSQL", "NextAuth", "Docker"],
    accent: "from-red-500/15 to-rose-800/10",
    preview: "/web/quimera-tattoo-preview.webp",
    href: "https://quimera.uaimind.com.br/",
  },
];
