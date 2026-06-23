// Processo de trabalho descrito de forma abstrata — sem expor projeto/cliente.

export const processSteps: { n: string; name: string; desc: string }[] = [
  {
    n: "01",
    name: "Extração",
    desc: "Coleto os dados nas fontes — ERPs e bancos relacionais — com consultas SQL pensadas para performance.",
  },
  {
    n: "02",
    name: "Entendimento",
    desc: "Exploro os dados e valido as regras de negócio junto às áreas, mapeando o significado de cada informação.",
  },
  {
    n: "03",
    name: "Tratamento & Modelagem",
    desc: "Transformo o dado bruto em tabelas tratadas e organizo um modelo dimensional pronto para análise.",
  },
  {
    n: "04",
    name: "Documentação",
    desc: "Produzo a documentação técnica do dado: cada tabela, campo, regra e indicador fica registrado e rastreável.",
  },
  {
    n: "05",
    name: "Visualização",
    desc: "Construo o painel interativo no Power BI — KPIs, drill-down e leitura rápida para a tomada de decisão.",
  },
  {
    n: "06",
    name: "Entrega & Handoff",
    desc: "Entrego o dashboard acompanhado da documentação, garantindo continuidade e autonomia para o time.",
  },
];

// O que toda documentação técnica que entrego contém (estrutura, não projeto).
export const docContents: { title: string; desc: string }[] = [
  {
    title: "Objetivo & contexto",
    desc: "Para que serve o painel e qual decisão ele apoia.",
  },
  {
    title: "Fluxo de dados",
    desc: "Da origem ao painel: como o dado é coletado e armazenado.",
  },
  {
    title: "Dicionário de dados",
    desc: "Cada tabela e campo descrito, um a um.",
  },
  {
    title: "Modelo relacional",
    desc: "A modelagem dimensional e as chaves de relacionamento.",
  },
  {
    title: "Memória de cálculo",
    desc: "A fórmula e a lógica por trás de cada indicador.",
  },
  {
    title: "Telas & funcionalidades",
    desc: "Como navegar e o que cada visual entrega.",
  },
];
