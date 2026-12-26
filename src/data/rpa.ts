// Parque de RPA em produção — mesmo card/galeria dos projetos de IA (badge "RPA").
// Cliente anonimizado de propósito: sem marca, IP, VM ou pessoa. Capas geradas por scripts/gen-covers.py.
import type { AiProject } from "./ai";

export const rpaProjects: AiProject[] = [
  {
    id: "orquestrador",
    badge: "RPA",
    title: "Orquestrador de RPA",
    category: "Plataforma de Automação",
    summary:
      "Desenvolvi a plataforma que agenda, dispara e acompanha todos os robôs do parque: Celery Beat e RabbitMQ na fila, Django com o estado de cada execução e VMs Windows em nuvem rodando os robôs. Um painel de sustentação lê o log direto da VM, agrupa os erros por tipo e prepara o dossiê do chamado.",
    kpis: [
      { label: "Execuções", value: "18 mil+" },
      { label: "Robôs", value: "26" },
      { label: "VMs (prod + homolog)", value: "4 + 1" },
    ],
    stack: ["Django", "Celery", "RabbitMQ", "SQL Server", "Docker", "GCP", "PowerShell"],
    accent: "from-amber-500/15 to-orange-700/10",
    preview: "/rpa/orquestrador-cover.svg",
    shots: [
      { src: "/rpa/orquestrador.svg", caption: "Agendar (Celery Beat + RabbitMQ) → controlar (Django + API de status) → executar (VMs Windows, .ps1 com git pull) → sustentar (painel que lê o app.log da VM)." },
    ],
  },
  {
    id: "rpahub",
    badge: "RPA",
    title: "RPAHub — biblioteca comum",
    category: "Framework de RPA",
    summary:
      "Desenvolvi a biblioteca que todos os robôs importam: automação web (Selenium), desktop nativo (pywinauto/UIA), imagem + OCR onde não há seletor, @Retry, logger padrão e o contrato de status com o orquestrador. O robô só escreve a regra de negócio.",
    kpis: [
      { label: "Módulos", value: "6" },
      { label: "Desktop", value: "UIA + OCR" },
      { label: "Resiliência", value: "@Retry" },
    ],
    stack: ["Python", "Selenium", "pywinauto", "Tesseract OCR", "pip via git"],
    accent: "from-rose-500/15 to-pink-700/10",
    preview: "/rpa/rpahub-cover.svg",
    shots: [
      { src: "/rpa/rpahub.svg", caption: "Robô → módulos de automação (web, Windows, desktop/OCR) → contrato com o orquestrador (status, @Retry, logger) → sistemas alvo." },
    ],
  },
  {
    id: "rpa-fiscal",
    badge: "RPA",
    title: "Robôs Fiscais & Contábeis",
    category: "Automação em Produção",
    summary:
      "Fui responsável por 8 robôs, que seguem em operação: lançamento de notas fiscais em ERP desktop (Delphi, via UIA) e web, importação de XML, cadastro de CT-e e faturas de frete a partir de uma fila de aprovação no BPM, e emissão de guias em portais fiscais (Dootax, GNRE, SEFAZ) com upload no Drive.",
    kpis: [
      { label: "Robôs", value: "8" },
      { label: "ERPs e BPM", value: "4" },
      { label: "Portais fiscais", value: "4" },
    ],
    stack: ["Python", "RPAHub", "NBS", "DealerNet", "NewCon", "Sydle API"],
    accent: "from-emerald-500/15 to-teal-700/10",
    preview: "/rpa/fiscal-cover.svg",
    shots: [
      { src: "/rpa/fiscal.svg", caption: "8 robôs agrupados pelo sistema onde lançam: NBS (desktop), DealerNet (web), NewCon e Sydle." },
    ],
  },
  {
    id: "rpa-financeiro",
    badge: "RPA",
    title: "Robôs Financeiros & Consórcio",
    category: "Automação em Produção",
    summary:
      "Fui responsável por 12 robôs, que seguem em operação: baixa de cotas de consórcio por parceiro, Pix e cartão, devolução de recursos, cancelamento de propostas não pagas, conciliação de depósitos e baixa de títulos cedidos a fundo. Leem planilhas de e-mail, banco e APIs e registram nos ERPs.",
    kpis: [
      { label: "Robôs", value: "12" },
      { label: "ERPs", value: "3" },
      { label: "Entrada", value: "e-mail · SQL" },
    ],
    stack: ["Python", "RPAHub", "pywinauto", "Selenium", "Pandas", "SQL Server"],
    accent: "from-sky-500/15 to-blue-700/10",
    preview: "/rpa/financeiro-cover.svg",
    shots: [
      { src: "/rpa/financeiro.svg", caption: "12 robôs: consórcio no NewCon, títulos e depósitos no DealerNet e no NBS." },
    ],
  },
  {
    id: "rpa-comercial",
    badge: "RPA",
    title: "Robôs Comerciais & Operação",
    category: "Automação em Produção",
    summary:
      "Fui responsável por 6 robôs, que seguem em operação: leads do portal da montadora viram cliente e oportunidade no CRM, filas do plantão SDR se ajustam sozinhas no fim de semana, propostas de veículos e ordens de serviço são abertas no ERP e acessos de desligados são removidos em vários sistemas.",
    kpis: [
      { label: "Robôs", value: "6" },
      { label: "Sistemas", value: "CRM + ERPs" },
      { label: "Web e desktop", value: "ambos" },
    ],
    stack: ["Python", "RPAHub", "Syonet", "NBS", "DealerNet", "SQL"],
    accent: "from-violet-500/15 to-purple-700/10",
    preview: "/rpa/comercial-cover.svg",
    shots: [
      { src: "/rpa/comercial.svg", caption: "6 robôs: CRM (leads, filas SDR, entrega de documentos), propostas no NBS, OS no DealerNet e inativação multi-sistema." },
    ],
  },
];
