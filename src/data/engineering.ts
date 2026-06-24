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

// Camada de dados no SQL Server: como as tabelas são organizadas por camada.
export const sqlTables: { name: string; layer: string; desc: string }[] = [
  {
    name: "stg_*",
    layer: "Staging",
    desc: "Cópia bruta da origem, sem transformação — ponto de entrada e auditoria da carga.",
  },
  {
    name: "dim_*",
    layer: "Dimensão",
    desc: "Tabelas descritivas (cliente, produto, calendário) com chave substituta para o modelo estrela.",
  },
  {
    name: "fato_*",
    layer: "Fato",
    desc: "Métricas e eventos do negócio no grão correto, ligados às dimensões por chave.",
  },
  {
    name: "vw_*",
    layer: "View",
    desc: "Camada de consumo que entrega o dado já tratado e nomeado para o Power BI.",
  },
];

// Stored procedures que orquestram a carga (ETL) de ponta a ponta.
export const sqlProcedures: { name: string; desc: string }[] = [
  {
    name: "usp_load_staging",
    desc: "Carrega as tabelas de staging a partir das fontes, registrando volume e horário da execução.",
  },
  {
    name: "usp_build_dim",
    desc: "Atualiza as dimensões com tratamento de chaves e controle de histórico.",
  },
  {
    name: "usp_build_fato",
    desc: "Recalcula a tabela fato com carga incremental por período.",
  },
  {
    name: "usp_run_etl",
    desc: "Orquestra a pipeline ponta a ponta dentro de transação, com tratamento de erros.",
  },
];
