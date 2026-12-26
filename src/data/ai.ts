// Engenharia de IA — projetos e competências de GenAI / agentes / LLMs.
// Conteúdo baseado em projetos reais (CognitMeet, esteira de RPA, graphrag-db, uaiagents, vps-apis).
// Cliente de RPA anonimizado de propósito.

export const aiIntro =
  "É aqui que o meu mundo de dados encontra a IA. Coloco agentes de LLM em produção: pipelines multi-agente com Google ADK, times de agentes com papéis e gates de qualidade, automação de sistemas legados, GraphRAG e inferência self-hosted — sempre ligados a dado e sistema real.";

export const aiSkills: { group: string; items: string[] }[] = [
  {
    group: "Grafos de Conhecimento & RAG",
    items: ["GraphRAG", "Knowledge Graphs", "pgvector", "Embeddings", "Neo4j", "Detecção de comunidades"],
  },
  {
    group: "LLMs & Agentes",
    items: ["Claude API", "Gemini", "Google ADK", "Sistemas multi-agente", "MCP", "Tool calling", "Context engineering"],
  },
  {
    group: "Automação & Integração",
    items: ["RPA em produção", "pywinauto / UIA", "Selenium", "Integração com ERPs legados", "Chrome Extension MV3"],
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
  badge?: string; // selo da capa (padrão "IA")
  href?: string; // se definido, o card abre esta página em vez da galeria
};

export const aiProjects: AiProject[] = [
  {
    id: "cognitmeet",
    title: "CognitMeet — Reuniões viram documentos",
    category: "Pipeline Multi-agente",
    summary:
      "Extensão Chrome grava o Google Meet, um SequentialAgent do Google ADK transcreve (Whisper), resume (Gemini ou Claude) e gera DOCX + PDF. LLM, storage e store plugáveis por .env; trocar o tipo de reunião troca só o agente final. Piloto no RH da IEBT.",
    kpis: [
      { label: "Agentes no pipeline", value: "4" },
      { label: "Presets de LLM", value: "3" },
      { label: "Saída", value: "DOCX+PDF" },
    ],
    stack: ["Google ADK", "Gemini", "Claude", "Groq Whisper", "FastAPI", "Supabase", "Chrome MV3"],
    accent: "from-violet-500/15 to-purple-700/10",
    preview: "/cognitmeet/cover.svg",
    shots: [
      { src: "/cognitmeet/pipeline.svg", caption: "Arquitetura: extensão Chrome (MV3) → FastAPI → SequentialAgent ADK (Transcription → Summarization → Suggestion → Document) → Supabase." },
    ],
  },
  {
    id: "rpa-esteira",
    title: "Esteira de RPA com agentes",
    category: "Automação em Produção",
    summary:
      "Criei um time de 10 agentes que levava cada robô da demanda à produção: briefing, discovery com evidência, ADR antes do código, mapeamento de tela (UIA), dev, revisão adversarial, deploy e sustentação, com memória entre sessões (next-session.md + grafo do código). Mais 3 agentes especialistas por ERP. Foi como mantive os 26 robôs do parque.",
    kpis: [
      { label: "Agentes", value: "10 + 3" },
      { label: "Robôs mantidos", value: "26" },
      { label: "Gates", value: "ADR · PR" },
    ],
    stack: ["Python", "Claude Code", "Subagentes", "pywinauto / UIA", "Selenium", "PowerShell"],
    accent: "from-amber-500/15 to-orange-700/10",
    preview: "/rpa/cover.svg",
    shots: [
      { src: "/rpa/esteira.svg", caption: "Esteira: Intake → Discovery → Arquiteto → Planner → Mapper → Dev/Test/Revisor → Deploy → Suporte/Document, com gate de ADR e revisão antes do PR." },
    ],
  },
  {
    id: "workshop-claude-code",
    title: "Workshop — Skills, Context & Code",
    category: "Context Engineering",
    summary:
      "Workshop que criei e apresentei ao time de automação: para onde vai o token, regra de corte de contexto por tipo de tarefa (50% código, 70% estudo), next-session.md + /clear para a sessão não começar do zero, grafo do código no lugar de ler arquivo e como escrever skills com o /skill-creator.",
    kpis: [
      { label: "Skills próprias", value: "17" },
      { label: "Corte de contexto", value: "50/70%" },
      { label: "Agentes demo", value: "10" },
    ],
    stack: ["Claude Code", "Skills", "Subagentes", "Hooks", "graphify", "MCP"],
    accent: "from-teal-500/15 to-cyan-700/10",
    preview: "/workshop/capa.webp",
    href: "/workshop/",
    shots: [],
  },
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
  {
    id: "vps-apis",
    title: "IA self-hosted na VPS",
    category: "Infra & Inferência",
    summary:
      "API FastAPI com LLM (Ollama/Gemma) e transcrição (faster-whisper) rodando na minha própria VPS, com autenticação Bearer e métricas de latência e throughput em cada resposta. Caddy, Docker Compose e Cloudflare servem os demais produtos e agentes.",
    kpis: [
      { label: "Modelos locais", value: "2" },
      { label: "Métricas", value: "por req" },
      { label: "TLS", value: "Caddy" },
    ],
    stack: ["FastAPI", "Ollama", "Gemma", "faster-whisper", "Docker Compose", "Caddy", "Cloudflare"],
    accent: "from-blue-500/15 to-indigo-700/10",
    preview: "/vps/cover.svg",
    shots: [
      { src: "/vps/arquitetura.svg", caption: "Cloudflare → Caddy → vps-apis (FastAPI) → Ollama/Gemma e faster-whisper, ao lado do Postgres/pgvector e dos produtos hospedados." },
    ],
  },
];
