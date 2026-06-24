// Engenharia de IA — projetos e competências de GenAI / agentes / LLMs.
// Conteúdo baseado em projetos reais (CognitMeet, SO Guizão, Radar de Editais, Copil, vps-apis).

export const aiIntro =
  "É aqui que o meu mundo de dados encontra a IA. Construo grafos de conhecimento (GraphRAG), pipelines multi-agente e integrações com LLMs (Claude, Gemini) que transformam dado bruto em contexto que a IA realmente entende — levando a análise muito além do dashboard.";

export const aiSkills: { group: string; items: string[] }[] = [
  {
    group: "Grafos de Conhecimento & RAG",
    items: ["GraphRAG", "Knowledge Graphs", "pgvector", "Embeddings", "Neo4j", "Detecção de comunidades"],
  },
  {
    group: "LLMs & Agentes",
    items: ["Claude API", "Gemini", "Google ADK", "Sistemas multi-agente", "MCP", "Prompt Engineering"],
  },
  {
    group: "Speech & Inferência",
    items: ["Whisper (Groq)", "faster-whisper", "Ollama", "Gemma", "FastAPI", "Inferência local em VPS"],
  },
];

export type Shot = { src: string; caption: string };

// Mesmo padrão dos cards de BI (categoria, resumo, KPIs, stack, capa) +
// galeria de telas (shots) aberta no clique.
export type AiProject = {
  id: string;
  title: string;
  category: string;
  summary: string;
  kpis: { label: string; value: string }[];
  stack: string[];
  accent: string; // tailwind gradient classes
  preview: string; // imagem de capa (caminho em /public)
  logo?: string; // optional brand logo (path in /public)
  shots: Shot[]; // galeria de telas
};

export const aiProjects: AiProject[] = [
  {
    id: "graphrag-db",
    title: "graphrag-db — Knowledge Base GraphRAG",
    category: "Knowledge Graph / RAG",
    summary:
      "Meu “segundo cérebro” técnico: documento e mapeio todos os meus repositórios num banco GraphRAG que vira contexto para LLMs. Busca híbrida (pgvector + grafo), ingestão incremental e reindexação automática por webhook do GitHub.",
    kpis: [
      { label: "Repos indexados", value: "10" },
      { label: "Embeddings", value: "768d" },
      { label: "Latência busca", value: "32ms" },
    ],
    stack: ["Python", "PostgreSQL", "pgvector", "Embeddings", "Docker", "Ollama"],
    accent: "from-violet-500/15 to-fuchsia-700/10",
    preview: "/graphrag/knowledge-graph.svg",
    shots: [
      { src: "/graphrag/como-funciona.svg", caption: "Arquitetura: do código ao grafo (graphify), do grafo ao pgvector, do pgvector à resposta da IA — consumida pelo chatbot e pelo agente no Telegram." },
      { src: "/graphrag/knowledge-graph.svg", caption: "Grafo de conhecimento (estilo Obsidian) gerado pelo graphify — nós coloridos por comunidade detectada via Louvain." },
      { src: "/graphrag/catalog-chat.png", caption: "Chatbot RAG respondendo o catálogo de repositórios mapeados — 10 projetos indexados, com contagem de nós e última indexação (32ms)." },
      { src: "/graphrag/telegram-sync.png", caption: "Agente no Telegram: reindexação automática a cada push no GitHub, reportando nós novos, alterados e removidos." },
    ],
  },
  {
    id: "uaiagents",
    title: "uaiagents",
    category: "Plataforma de Agentes",
    summary:
      "Plataforma centralizada de agentes SDK: monorepo com API REST, runner e dashboard de observabilidade que registra, executa e audita cada run. Contrato padronizado AgentInput → AgentOutput troca de LLM sem tocar no agente.",
    kpis: [
      { label: "Runs auditáveis", value: "100%" },
      { label: "LLM", value: "Gemini 2.5" },
      { label: "Observabilidade", value: "Next.js" },
    ],
    stack: ["Google ADK", "Gemini", "FastAPI", "Next.js", "PostgreSQL", "Docker"],
    accent: "from-indigo-500/15 to-blue-700/10",
    preview: "/uaiagents/overview.png",
    logo: "/uaiagents/logo.svg",
    shots: [
      { src: "/uaiagents/overview.png", caption: "Dashboard de robôs — pipeline de agentes, kanban da sprint e log de atividade em tempo real" },
      { src: "/uaiagents/card-modal.png", caption: "Detalhe do card — User Story, critérios de aceite (Gherkin) e tarefas técnicas" },
      { src: "/uaiagents/historico.png", caption: "Histórico de sprints — cada sprint arquivada com objetivo, cards e progresso" },
      { src: "/uaiagents/login.png", caption: "Acesso restrito — UAiAGENTS, agentes de IA que trabalham por você" },
    ],
  },
];
