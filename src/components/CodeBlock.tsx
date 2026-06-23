import type { Snippet } from "@/data/snippets";

function escapeHtml(s: string) {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function highlight(code: string) {
  const escaped = escapeHtml(code);
  // single-pass tokenizer: comments | strings | keywords | numbers
  const token =
    /(--[^\n]*|#[^\n]*|\/\/[^\n]*)|('[^']*'|"[^"]*")|(\b(?:SELECT|FROM|WHERE|INNER|LEFT|RIGHT|JOIN|ON|GROUP|BY|ORDER|OVER|PARTITION|ROW_NUMBER|RANK|SUM|COUNT|AVG|MAX|MIN|MERGE|USING|MATCHED|WHEN|NOT|THEN|INSERT|UPDATE|SET|INTO|VALUES|AS|AND|OR|NULL|CASE|ELSE|END|DESC|ASC|DISTINCT|HAVING|import|from|def|return|for|in|if|else|None|True|False|print|VAR|RETURN|CALCULATE|FILTER|DIVIDE|ALL)\b)|(\b\d+\.?\d*\b)/g;

  return escaped.replace(
    token,
    (m, comment, str, keyword, num) => {
      if (comment) return `<span class="tok-comment">${comment}</span>`;
      if (str) return `<span class="tok-string">${str}</span>`;
      if (keyword) return `<span class="tok-keyword">${keyword}</span>`;
      if (num) return `<span class="tok-number">${num}</span>`;
      return m;
    },
  );
}

const LANG_LABEL: Record<Snippet["lang"], string> = {
  sql: "T-SQL",
  python: "Python",
  dax: "DAX",
};

export default function CodeBlock({ snippet }: { snippet: Snippet }) {
  return (
    <div className="flex flex-col overflow-hidden rounded-xl border border-[#1e2740] bg-[#0b1020] shadow-lg">
      <div className="flex items-center justify-between border-b border-[#1e2740] px-4 py-2.5">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f56]/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#ffbd2e]/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#27c93f]/70" />
          <span className="ml-2 font-mono text-xs text-[#8b97ad]">
            {snippet.title}
          </span>
        </div>
        <span className="rounded border border-[#38e1d6]/40 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#38e1d6]">
          {LANG_LABEL[snippet.lang]}
        </span>
      </div>
      <pre className="overflow-x-auto p-4 text-[13px] leading-relaxed">
        <code
          className="font-mono"
          dangerouslySetInnerHTML={{ __html: highlight(snippet.code) }}
        />
      </pre>
    </div>
  );
}
