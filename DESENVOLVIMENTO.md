# Documentação de desenvolvimento — Currículo BI

Handoff para continuar o projeto no **Windows**, com foco em gerar os **iframes
do Power BI** e plugá-los na landing page.

---

## 1. O que é o projeto

Landing page / portfólio de Engenheiro de IA Aplicada e Automação (Guilherme Patrick).
Galeria de projetos Power BI → clica no card → **modal abre o relatório
embeddado** (iframe "Publicar na web" do Power BI Service).

**Stack:** Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS v4.
Sem backend — site estático/SSR, os dashboards entram via iframe (client-side).

---

## 2. Rodar no Windows

Pré-requisitos: **Node.js 20+** (recomendado 22 LTS) e **Git**.

```powershell
# clonar / copiar o projeto, entrar na pasta
cd curriculo-bi

npm install      # instala dependências
npm run dev      # sobe em http://localhost:3000
```

Outros comandos:

```powershell
npm run build    # build de produção (valida tudo)
npm run start    # roda o build (porta 3000)
npm run lint     # checagem de lint
```

> No Linux a porta 3000 estava ocupada e subiu na 3001. No Windows deve subir
> direto na **3000**.

---

## 3. Estrutura de arquivos

```
src/
  app/
    layout.tsx        # metadata, fontes, script no-flash do tema
    page.tsx          # PÁGINA INTEIRA (todas as seções estão aqui)
    globals.css       # paleta (dark/light), tokens de cor, animações
  components/
    ProjectModal.tsx  # modal que renderiza o iframe do Power BI
    ThemeToggle.tsx   # seletor de tema claro/escuro
    CodeBlock.tsx     # (órfão — não usado, pode apagar)
  data/
    profile.ts        # nome, headline, sobre, skills, experiência, formação, contato
    projects.ts       # << OS DASHBOARDS (título, KPIs, stack, embedUrl) >>
    engineering.ts    # textos do bloco 02 (processo + documentação)
    snippets.ts       # (órfão — não usado, pode apagar)
public/
  avatar.jpg          # foto (vinda do GitHub)
  Guilherme-Patrick-CV.pdf
  logos/              # logos das tecnologias (SVG)
```

Conteúdo textual fica em `src/data/*` — editar lá, não no `page.tsx`.

**Órfãos** (sobraram de uma versão anterior, sem uso): `CodeBlock.tsx` e
`snippets.ts`. Pode deletar à vontade.

---

## 4. ⭐ Plugar os dashboards do Power BI (tarefa principal no Windows)

O modal já está pronto. Falta só colar a URL do iframe de cada projeto.

### Passo a passo

1. Abrir o `.pbix` no **Power BI Desktop** (Windows).
2. **(Confidencialidade)** Rodar o script no SQL Server que troca os dados
   reais por **dados fictícios** — "Publicar na web" deixa o relatório
   **público** na internet. Nunca publicar dado real de cliente.
3. **Publicar** o relatório no Power BI Service: aba **Página Inicial →
   Publicar** (precisa de conta Power BI; login com email corporativo).
4. No navegador, abrir o relatório em **app.powerbi.com**.
5. Menu **Arquivo → Inserir relatório → Publicar na Web (público)**.
6. O Power BI gera um trecho `<iframe ...>`. Copiar **só o valor do `src`**
   (a URL que começa com `https://app.powerbi.com/view?r=...`).
7. Colar essa URL no campo `embedUrl` do projeto em
   **`src/data/projects.ts`**.

### Exemplo

```ts
// src/data/projects.ts
{
  id: "suprimentos",
  title: "Gerência de Suprimentos",
  // ...
  embedUrl: "https://app.powerbi.com/view?r=eyJrIjoiXXXXXXXX...",
}
```

### Comportamento

- `embedUrl: ""` (vazio) → modal mostra um placeholder com instruções
  (não quebra). Badge do card = **"preview"**.
- `embedUrl` preenchido → modal renderiza o dashboard interativo. Badge do
  card vira **"● ao vivo"**.

São **3 projetos** em `projects.ts`: `suprimentos`, `carregamento-fabril`,
`super-adm`. Cada um tem seu próprio `embedUrl`.

> Dica: depois de colar cada URL, rode `npm run dev` e clique no card para
> conferir se o relatório abre certo no modal.

---

## 5. Editar o resto do conteúdo

- **Foto:** trocar `public/avatar.jpg` (mesma proporção quadrada).
- **CV:** trocar `public/Guilherme-Patrick-CV.pdf`.
- **Perfil / skills / experiência / formação:** `src/data/profile.ts`.
- **Textos do bloco "processo & documentação":** `src/data/engineering.ts`.
- **Lista de tecnologias (logos):** array `TECH` no topo de `src/app/page.tsx`
  (logos em `public/logos/`).
- **Cores / tema:** `src/app/globals.css` (blocos `:root` = dark e
  `html.light` = claro).

---

## 6. Deploy na VPS

Ver o **`README.md`** (seção "Deploy na VPS") — duas opções:

- **Node + PM2 + Nginx** (recomendado): `npm run build` → `pm2 start`.
- **Estático:** adicionar `output: "export"` no `next.config.ts` →
  `npm run build` gera `./out` → servir com Nginx.

O iframe do Power BI funciona nos dois modos (é client-side).

---

## 7. Estado atual / pendências

- [x] Landing completa: Hero, Stack, Sobre & Expertise, Processo &
      Documentação, Projetos (com modal), Experiência, Contato.
- [x] Tema claro/escuro com seletor + persistência.
- [x] Foto, CV e logos locais.
- [ ] **Colar os 3 `embedUrl`** do Power BI (este handoff).
- [ ] Deploy na VPS + domínio + HTTPS.
- [ ] (Opcional) Apagar órfãos `CodeBlock.tsx` e `snippets.ts`.
