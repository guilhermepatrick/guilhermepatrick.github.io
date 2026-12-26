# Currículo BI — Guilherme Patrick

Landing page / portfólio de IA Aplicada e Automação. Next.js 16 + Tailwind v4.
Galeria de projetos Power BI → clique no card → modal abre o relatório
embeddado (iframe "Publicar na web" do Power BI Service).

## Rodar local

```bash
npm install
npm run dev      # http://localhost:3000
```

## Editar conteúdo

- **Perfil / skills / experiência** → `src/data/profile.ts`
- **Projetos (cards + embed)** → `src/data/projects.ts`
- **Projetos de IA (cards + galeria)** → `src/data/ai.ts` (capas SVG em `public/<projeto>/`)
- **CV PDF** → `node scripts/gen-cv.mjs` (gera `public/Guilherme-Patrick-CV.pdf` a partir de `profile.ts`)

## Plugar dashboards do Power BI (o ponto principal)

Os cards já existem. Pra cada um abrir o relatório de verdade no modal:

1. Rodar o script no SQL Server que troca os dados reais por fictícios.
2. Publicar o `.pbix` no **Power BI Service** (app.powerbi.com).
3. No relatório: **Arquivo → Inserir relatório → Publicar na web (público)**.
4. Copiar a URL do campo `src` do iframe gerado.
5. Colar essa URL em `embedUrl` do projeto correspondente em
   `src/data/projects.ts`.

Card sem `embedUrl` mostra um placeholder elegante no modal (não quebra).
Com `embedUrl` preenchido, o badge do card vira "● ao vivo" e o modal
renderiza o dashboard interativo.

> ⚠️ "Publicar na web" deixa o relatório **público**. Só publique com dados
> fictícios — nunca com dados reais de cliente.

## Deploy na VPS

### Opção A — Node (recomendado, `next start` + PM2)

```bash
# na VPS, dentro do projeto:
npm ci
npm run build
npx pm2 start "npm run start" --name curriculo-bi   # serve na porta 3000
npx pm2 save
```

Nginx como reverse proxy (ex.: `seudominio.com` → `localhost:3000`):

```nginx
server {
    listen 80;
    server_name seudominio.com;
    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

Depois HTTPS com `sudo certbot --nginx -d seudominio.com`.

### Opção B — Estático (Nginx serve arquivos)

Se não quiser Node rodando, exporta HTML estático. Em `next.config.ts`
adicione `output: "export"`, então:

```bash
npm run build      # gera ./out
# copie ./out pro diretório servido pelo Nginx (ex.: /var/www/curriculo)
```

Funciona porque o iframe do Power BI é client-side — não precisa de servidor.
