// Gera public/Guilherme-Patrick-CV.pdf a partir de src/data/profile.ts (Chrome headless).
// Uso: node scripts/gen-cv.mjs   (Node 22.18+; CHROME=<caminho> se o Chrome não estiver no local padrão)
import assert from "node:assert";
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { profile, cvHeadline, cvAbout, skills, experiences, education } from "../src/data/profile.ts";

const CHROME = process.env.CHROME ?? "C:/Program Files/Google/Chrome/Application/chrome.exe";
const out = fileURLToPath(new URL("../public/Guilherme-Patrick-CV.pdf", import.meta.url));
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
const a = (href, label) => `<a href="${esc(href)}">${esc(label)}</a>`;
const bare = (url) => url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

const html = `<!doctype html><html lang="pt-BR"><meta charset="utf-8"><title>${profile.name} - Currículo</title>
<style>
@page{size:A4;margin:11mm 15mm}
body{font:9.6pt/1.36 Arial,sans-serif;color:#1a1f2b;margin:0}
h1{font-size:20pt;margin:0}h2{font-size:11.5pt;color:#0e7490;border-bottom:1px solid #b8c4d0;margin:10pt 0 4pt;padding-bottom:2pt;break-after:avoid}
h3{font-size:10.5pt;margin:6pt 0 1pt;break-after:avoid}p{margin:2pt 0}ul{margin:4pt 0;padding-left:14pt}li{margin:3pt 0;break-inside:avoid}
a{color:inherit;text-decoration:none}.t{font-size:12pt;font-weight:bold;color:#0e7490}
</style>
<h1>${profile.name}</h1>
<p class="t">${esc(cvHeadline)}</p>
<p>${esc(profile.location)}<br>
E-mail: ${a(`mailto:${profile.email}`, profile.email)} | Telefone: ${profile.phone}<br>
LinkedIn: ${a(profile.linkedin, bare(profile.linkedin))} | GitHub: ${a(profile.github, bare(profile.github))}<br>
Portfólio: ${a("https://guilhermepatrick.github.io", "guilhermepatrick.github.io")}</p>
<h2>Resumo profissional</h2>${cvAbout.map((p) => `<p>${esc(p)}</p>`).join("")}
<h2>Experiência profissional</h2>
${experiences
  .map(
    (e) => `<h3>${esc(e.role)}</h3><p>${esc(e.company)} | ${e.period}</p><p>${esc(e.description)}</p>${
      e.projects
        ? `<ul>${e.projects
            .map((p) => `<li><b>${esc(p.name)}:</b> ${esc(p.description)}${p.link ? ` ${a(p.link.href, bare(p.link.href))}` : ""}</li>`)
            .join("")}</ul>`
        : ""
    }`,
  )
  .join("")}
<h2>Competências técnicas</h2>${skills.map((g) => `<p><b>${esc(g.group)}:</b> ${esc(g.items.join(", "))}</p>`).join("")}
<h2>Formação acadêmica</h2>${education.map((e) => `<p><b>${esc(e.school)}</b> | ${esc(e.course)} | ${e.period}</p>`).join("")}
</html>`;

const tmp = mkdtempSync(join(tmpdir(), "cv-"));
try {
  const src = join(tmp, "cv.html");
  writeFileSync(src, html);
  execFileSync(
    CHROME,
    ["--headless=new", `--user-data-dir=${join(tmp, "p")}`, "--no-pdf-header-footer", `--print-to-pdf=${out}`, pathToFileURL(src).href],
    { stdio: "ignore" },
  );
} finally {
  rmSync(tmp, { recursive: true, force: true, maxRetries: 10, retryDelay: 200 });
}
const pages = readFileSync(out, "latin1").match(/\/Type\s*\/Page\b/g).length;
assert(pages <= 2, `currículo com ${pages} páginas (máximo 2)`);
console.log("ok", out, `${pages} pág.`);
