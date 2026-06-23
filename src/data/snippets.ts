export type Snippet = {
  tag: string;
  title: string;
  lang: "sql" | "python" | "dax";
  code: string;
};

export const snippets: Snippet[] = [
  {
    tag: "Extração",
    title: "Consulta com regra de negócio",
    lang: "sql",
    code: `-- Coleta e tratamento direto na origem
SELECT
    pedido_id,
    cliente_id,
    SUM(valor_liquido) AS total,
    CASE
        WHEN SUM(valor_liquido) > 10000 THEN 'A'
        WHEN SUM(valor_liquido) > 1000  THEN 'B'
        ELSE 'C'
    END AS faixa
FROM pedidos
WHERE data_pedido >= '2025-01-01'
GROUP BY pedido_id, cliente_id;`,
  },
  {
    tag: "Tratamento",
    title: "ETL e limpeza com Pandas",
    lang: "python",
    code: `import pandas as pd
from sqlalchemy import create_engine

# Lê a tabela tratada do banco
engine = create_engine(CONN_STRING)
df = pd.read_sql("SELECT * FROM fato_pedidos", engine)

# Calcula o lead time em dias por pedido
df["lead_time"] = (
    pd.to_datetime(df["data_entrega"])
    - pd.to_datetime(df["data_pedido"])
).dt.days`,
  },
  {
    tag: "Indicador",
    title: "Medida de variação (DAX)",
    lang: "dax",
    code: `Variação % =
VAR Atual    = SUM( fato[valor] )
VAR Anterior = CALCULATE( SUM( fato[valor] ), ALL( calendario ) )
RETURN
    DIVIDE( Atual - Anterior, Anterior, 0 )`,
  },
];
