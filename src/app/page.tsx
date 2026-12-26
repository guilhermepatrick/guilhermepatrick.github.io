"use client";

import { useState, useEffect, useCallback } from "react";
import { profile, skills, experiences, education } from "@/data/profile";
import { projects, type Project } from "@/data/projects";
import {
  processSteps,
  docContents,
  sqlTables,
  sqlProcedures,
} from "@/data/engineering";
import { aiProjects, type Shot } from "@/data/ai";
import { rpaProjects } from "@/data/rpa";
import { webProjects } from "@/data/web";
import ProjectModal from "@/components/ProjectModal";
import ThemeToggle from "@/components/ThemeToggle";

export default function Page() {
  const [active, setActive] = useState<Project | null>(null);

  return (
    <main className="relative min-h-screen">
      <div className="bg-vignette pointer-events-none absolute inset-x-0 top-0 -z-10 h-[700px]" />

      <Nav />
      <Hero />
      <TechStack />
      <Divider />
      <About />
      <Divider />
      <Projects onOpen={setActive} />
      <Divider />
      <Process />
      <Divider />
      <ExperienceSection />
      <Divider />
      <Contact />
      <Footer />

      <ProjectModal project={active} onClose={() => setActive(null)} />
    </main>
  );
}

function Divider() {
  return (
    <div className="mx-auto max-w-6xl px-6">
      <div className="hairline" />
    </div>
  );
}

/* ---------------- Nav ---------------- */
function Nav() {
  const links = [
    ["Início", "top"],
    ["Sobre", "sobre"],
    ["Projetos", "projetos"],
    ["Experiência", "experiencia"],
    ["Contato", "contato"],
  ];
  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border)] bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#top" className="flex items-center gap-2.5">
          <span className="grid h-9 w-9 place-items-center rounded-md border border-accent/40 bg-accent/10 font-mono text-sm font-bold text-accent">
            GP
          </span>
          <span className="hidden font-mono text-sm tracking-wide sm:inline md:hidden lg:inline">
            guilherme.patrick
          </span>
        </a>
        <nav className="hidden items-center gap-4 font-mono text-xs text-muted md:flex lg:gap-8 lg:text-sm">
          {links.map(([label, id]) => (
            <a
              key={id}
              href={`#${id}`}
              className="transition-colors hover:text-accent"
            >
              {label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2.5">
          <ThemeToggle />
          <a
            href={profile.cv}
            download
            className="rounded-md border border-accent/50 px-4 py-1.5 font-mono text-sm font-medium text-accent transition hover:bg-accent hover:text-on-accent"
          >
            ./curriculo.pdf
          </a>
        </div>
      </div>
    </header>
  );
}

/* ---------------- Hero ---------------- */
function Hero() {
  return (
    <section
      className="mx-auto grid max-w-6xl items-center gap-12 px-6 pb-16 pt-20 sm:pt-28 md:grid-cols-[1fr_auto]"
    >
      <div className="animate-fade-up">
        <p className="font-mono text-sm text-accent">
          {"// SELECT * FROM"}
        </p>
        <h1 className="mt-6 text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
          Guilherme
          <br />
          Patrick
          <span className="cursor-blink ml-2 text-accent">_</span>
        </h1>
        <p className="mt-5 font-mono text-lg text-accent-soft">
          {profile.headline} · {profile.subheadline}
        </p>
        <p className="mt-6 max-w-xl leading-relaxed text-muted">
          {profile.about}
        </p>

        <div className="mt-9 flex flex-wrap items-center gap-3">
          <a
            href="#projetos"
            className="rounded-md bg-accent px-6 py-3 font-mono text-sm font-semibold text-on-accent transition hover:bg-accent-soft"
          >
            {"> ver_projetos"}
          </a>
          <a
            href={`mailto:${profile.email}`}
            className="rounded-md border border-[var(--border)] px-6 py-3 font-mono text-sm font-medium text-foreground transition hover:border-accent/50 hover:text-accent"
          >
            enviar_email
          </a>
        </div>

        <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-sm text-muted">
          <span className="text-accent-2">●</span>
          <span>{profile.location}</span>
        </div>
      </div>

      {/* portrait */}
      <div className="animate-fade-up justify-self-center md:justify-self-end">
        <div className="relative w-56 sm:w-72">
          <div className="absolute -inset-3 -z-10 rounded-2xl bg-gradient-to-br from-accent/20 to-transparent blur-2xl" />
          <img
            src={profile.avatar}
            alt={profile.name}
            width={288}
            height={288}
            className="h-56 w-56 rounded-2xl border border-accent/30 object-cover shadow-2xl sm:h-72 sm:w-72"
          />
          <div className="mt-3 rounded-xl border border-[var(--border)] bg-surface px-4 py-3">
            <p className="font-mono text-sm font-medium text-accent">
              {profile.name}
            </p>
            <p className="mt-0.5 text-[11px] leading-tight text-muted">
              {profile.currentRole}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Tech Stack ---------------- */
const TECH: { name: string; logo: string }[] = [
  { name: "Python", logo: "/logos/python.svg" },
  { name: "Google ADK", logo: "/logos/google-adk.svg" },
  { name: "Pandas", logo: "/logos/pandas.svg" },
  { name: "Azure", logo: "/logos/azure.svg" },
  { name: "TypeScript", logo: "/logos/typescript.svg" },
  { name: "React", logo: "/logos/react.svg" },
  { name: "Next.js", logo: "/logos/nextjs.svg" },
  { name: "JavaScript", logo: "/logos/javascript.svg" },
  { name: "Power BI", logo: "/logos/powerbi.svg" },
  { name: "SQL Server", logo: "/logos/sqlserver.svg" },
  { name: "Git", logo: "/logos/git.svg" },
  { name: "Figma", logo: "/logos/figma.svg" },
];

function TechStack() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-12">
      <p className="font-mono text-sm text-muted">{"// stack_tecnológica"}</p>
      <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
        {TECH.map((t) => (
          <div
            key={t.name}
            className="group flex items-center gap-2 rounded-xl border border-[var(--border)] bg-surface px-3 py-3.5 sm:gap-3 sm:px-4 transition hover:-translate-y-0.5 hover:border-accent/40"
          >
            <img
              src={t.logo}
              alt={t.name}
              width={28}
              height={28}
              className="h-6 w-6 shrink-0 object-contain transition group-hover:scale-110 sm:h-7 sm:w-7"
            />
            <span className="font-mono text-xs text-foreground sm:text-sm">{t.name}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ---------------- About / Expertise ---------------- */
function About() {
  return (
    <section id="sobre" className="mx-auto max-w-6xl px-6 py-20">
      <SectionTitle
        num="01"
        comment="// quem_sou"
        title="Sobre & Expertise"
      />
      <div className="mt-12 grid gap-10 md:grid-cols-[1.1fr_1fr]">
        <div>
          <p className="leading-relaxed text-muted">{profile.about}</p>
          <div className="mt-8 space-y-5">
            {skills.map((g) => (
              <div key={g.group}>
                <p className="eyebrow">{g.group}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {g.items.map((i) => (
                    <span
                      key={i}
                      className="rounded-md border border-[var(--border)] bg-surface px-3 py-1.5 font-mono text-sm text-foreground"
                    >
                      {i}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-[var(--border)] bg-surface p-7">
          <p className="font-mono text-sm text-accent">{"// formação"}</p>
          <div className="mt-5 space-y-5">
            {education.map((e) => (
              <div
                key={e.school}
                className="border-l-2 border-accent/40 pl-4"
              >
                <p className="font-medium">{e.school}</p>
                <p className="mt-0.5 text-sm text-muted">{e.course}</p>
                <p className="mt-1 font-mono text-xs text-accent-2">
                  {e.period}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Process & Documentation ---------------- */
function Process() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-20">
      <SectionTitle
        num="03"
        comment="// processo_&_documentação"
        title="Do dado bruto à decisão"
        desc="Organizo o dado de ponta a ponta e documento cada etapa — a engenharia e a documentação técnica fazem parte da entrega, não são um extra."
      />

      {/* storytelling do processo */}
      <div className="mt-10 grid gap-px overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--border)] sm:grid-cols-2 lg:grid-cols-3">
        {processSteps.map((s) => (
          <div key={s.n} className="bg-surface p-5">
            <div className="flex items-baseline gap-3">
              <span className="font-mono text-sm text-accent">{s.n}</span>
              <span className="h-px flex-1 bg-accent/20" />
            </div>
            <h3 className="mt-2.5 font-semibold">{s.name}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-muted">{s.desc}</p>
          </div>
        ))}
      </div>

      {/* entregáveis técnicos — compacto (detalhe no hover de cada chip) */}
      <div className="mt-6 rounded-2xl border border-[var(--border)] bg-surface p-6 sm:p-8">
        <p className="eyebrow">{"// entregáveis_técnicos"}</p>
        <h3 className="mt-3 text-2xl font-bold tracking-tight">
          A engenharia por trás do painel
        </h3>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted">
          Estruturo a camada de dados no SQL Server (do bruto ao modelo
          dimensional) com{" "}
          <span className="text-foreground">procedures</span> que deixam o ETL
          repetível e auditável — e entrego cada painel com{" "}
          <span className="text-foreground">documentação técnica</span> completa,
          dando rastreabilidade e autonomia ao time.
        </p>

        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* camada de dados (SQL) */}
          <div>
            <p className="break-words font-mono text-sm text-accent">
              {"// camada_de_dados_·_sql_server"}
            </p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {sqlTables.map((t) => (
                <span
                  key={t.name}
                  title={t.desc}
                  className="cursor-default rounded-md border border-[var(--border)] bg-background px-2.5 py-1 font-mono text-xs"
                >
                  <span className="text-accent-soft">{t.name}</span>
                  <span className="text-muted"> · {t.layer}</span>
                </span>
              ))}
              {sqlProcedures.map((p) => (
                <span
                  key={p.name}
                  title={p.desc}
                  className="cursor-default rounded-md border border-[var(--border)] px-2.5 py-1 font-mono text-xs text-muted"
                >
                  <span className="text-accent-2">▸</span> {p.name}
                </span>
              ))}
            </div>
          </div>

          {/* documentação técnica (chips) */}
          <div>
            <p className="font-mono text-sm text-accent">
              {"// documentação_técnica"}
            </p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {docContents.map((d) => (
                <span
                  key={d.title}
                  title={d.desc}
                  className="cursor-default rounded-md border border-[var(--border)] px-2.5 py-1 font-mono text-xs text-foreground"
                >
                  {d.title}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Projetos (IA + RPA + Web + Power BI) ---------------- */
const cardClass =
  "group flex flex-col overflow-hidden rounded-xl border border-[var(--border)] bg-surface text-left transition hover:-translate-y-1 hover:border-accent/40";

function CardCover({
  preview,
  accent,
  badge,
  logo,
}: {
  preview: string;
  accent: string;
  badge: string;
  logo?: string;
}) {
  return (
    <div
      className={`relative flex h-40 items-center justify-center overflow-hidden bg-gradient-to-br ${accent}`}
    >
      <img
        src={preview}
        alt={`${badge} — preview`}
        className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-105"
      />
      {logo && (
        <img
          src={logo}
          alt=""
          className="absolute bottom-3 left-4 h-6 drop-shadow-lg"
        />
      )}
      <span className="absolute right-3 top-3 rounded-full border border-accent/30 bg-background/70 px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider text-accent-soft">
        {badge}
      </span>
    </div>
  );
}

function CardBody({
  category,
  title,
  summary,
  kpis,
  stack,
  cta,
  sampleData,
}: {
  category: string;
  title: string;
  summary: string;
  kpis: { label: string; value: string }[];
  stack: string[];
  cta: string;
  sampleData?: boolean;
}) {
  return (
    <div className="flex flex-1 flex-col p-5">
      <p className="eyebrow">{category}</p>
      <h3 className="mt-2 text-xl font-semibold">{title}</h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{summary}</p>
      {sampleData && (
        <p className="mt-4 self-start rounded border border-accent/40 bg-accent/10 px-2 py-0.5 font-mono text-xs font-medium text-accent">
          Dados de exemplo
        </p>
      )}
      <div className="mt-4 grid grid-cols-3 gap-px overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--border)]">
        {kpis.map((k) => (
          <div key={k.label} className="hyphens-auto break-words bg-surface p-2 sm:p-2.5">
            <p className="font-mono text-xs font-semibold text-foreground sm:text-sm">
              {k.value}
            </p>
            <p className="mt-0.5 text-[10px] leading-tight text-muted">
              {k.label}
            </p>
          </div>
        ))}
      </div>
      <div className="mt-4 flex flex-wrap gap-1.5">
        {stack.map((s) => (
          <span
            key={s}
            className="rounded border border-[var(--border)] px-2 py-0.5 font-mono text-[11px] text-muted"
          >
            {s}
          </span>
        ))}
      </div>
      <span className="mt-5 inline-flex items-center gap-1.5 font-mono text-sm font-medium text-accent">
        {cta}
        <span className="transition group-hover:translate-x-1">→</span>
      </span>
    </div>
  );
}

function Projects({ onOpen }: { onOpen: (p: Project) => void }) {
  // carrossel de telas dos projetos de IA (null = fechado)
  const [gallery, setGallery] = useState<{ shots: Shot[]; index: number } | null>(null);

  const close = useCallback(() => setGallery(null), []);
  const go = useCallback(
    (dir: number) =>
      setGallery((g) =>
        g ? { ...g, index: (g.index + dir + g.shots.length) % g.shots.length } : g,
      ),
    [],
  );

  useEffect(() => {
    if (!gallery) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      else if (e.key === "ArrowRight") go(1);
      else if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [gallery, close, go]);

  return (
    <section id="projetos" className="mx-auto max-w-6xl px-6 py-20">
      <SectionTitle
        num="02"
        comment="// projetos"
        title="Projetos"
        desc="Agentes de IA, robôs de RPA em operação, aplicações web e dashboards de Power BI com dados de exemplo. Clique para ver a arquitetura, acessar o site ou abrir o relatório."
      />
      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {/* IA e RPA — abre a galeria de telas, ou a página ao vivo quando há href */}
        {[...aiProjects, ...rpaProjects].map((p) => {
          const content = (
            <>
              <CardCover preview={p.preview} accent={p.accent} badge={p.badge ?? "IA"} logo={p.logo} />
              <CardBody
                category={p.category}
                title={p.title}
                summary={p.summary}
                kpis={p.kpis}
                stack={p.stack}
                cta={p.href ? "> abrir_workshop" : "> ver_detalhes"}
              />
            </>
          );
          return p.href ? (
            <a key={p.id} href={p.href} target="_blank" rel="noreferrer" className={cardClass}>
              {content}
            </a>
          ) : (
            <button
              key={p.id}
              onClick={() => setGallery({ shots: p.shots, index: 0 })}
              className={cardClass}
            >
              {content}
            </button>
          );
        })}

        {/* Web — abre o site ao vivo */}
        {webProjects.map((p) => (
          <a key={p.id} href={p.href} target="_blank" rel="noreferrer" className={cardClass}>
            <CardCover preview={p.preview} accent={p.accent} badge="Web" />
            <CardBody
              category={p.category}
              title={p.title}
              summary={p.summary}
              kpis={p.kpis}
              stack={p.stack}
              cta="> abrir_site"
            />
          </a>
        ))}

        {/* Power BI — abre o relatório no modal */}
        {projects.map((p) => (
          <button key={p.id} onClick={() => onOpen(p)} className={cardClass}>
            <CardCover preview={p.preview ?? "/dashboards/suprimentos-preview.png"} accent={p.accent} badge="Power BI" />
            <CardBody
              category={p.category}
              title={p.title}
              summary={p.summary}
              kpis={p.kpis}
              stack={p.stack}
              cta="> abrir_dashboard"
              sampleData
            />
          </button>
        ))}
      </div>

      {/* carrossel de screenshots (projetos de IA) */}
      {gallery && (
        <div
          onClick={close}
          className="fixed inset-0 z-[60] flex flex-col items-center justify-center gap-4 bg-black/85 p-6 backdrop-blur-sm sm:p-10"
        >
          <button
            type="button"
            onClick={close}
            aria-label="Fechar"
            className="absolute right-5 top-5 grid h-9 w-9 place-items-center rounded-full border border-[var(--border)] bg-surface text-muted transition hover:text-accent"
          >
            ✕
          </button>

          {/* setas */}
          <button
            type="button"
            onClick={(e) => { e.stopPropagation(); go(-1); }}
            aria-label="Anterior"
            className="absolute left-3 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-[var(--border)] bg-surface/90 text-lg text-foreground transition hover:border-accent/50 hover:text-accent sm:left-6"
          >
            ‹
          </button>
          <button
            type="button"
            onClick={(e) => { e.stopPropagation(); go(1); }}
            aria-label="Próxima"
            className="absolute right-3 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-[var(--border)] bg-surface/90 text-lg text-foreground transition hover:border-accent/50 hover:text-accent sm:right-6"
          >
            ›
          </button>

          <img
            src={gallery.shots[gallery.index].src}
            alt={gallery.shots[gallery.index].caption}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[74vh] w-auto max-w-full rounded-lg border border-[var(--border)] shadow-2xl"
          />

          <div
            onClick={(e) => e.stopPropagation()}
            className="flex flex-col items-center gap-3"
          >
            <p className="max-w-2xl text-center text-sm text-muted">
              {gallery.shots[gallery.index].caption}
            </p>
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs text-muted">
                {gallery.index + 1} / {gallery.shots.length}
              </span>
              <div className="flex gap-1.5">
                {gallery.shots.map((s, i) => (
                  <button
                    key={s.src}
                    type="button"
                    aria-label={`Ir para tela ${i + 1}`}
                    onClick={() => setGallery((g) => (g ? { ...g, index: i } : g))}
                    className={`h-2 w-2 rounded-full transition ${
                      i === gallery.index ? "bg-accent" : "bg-[var(--border)] hover:bg-muted"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

/* ---------------- Experience ---------------- */
function ExperienceSection() {
  return (
    <section id="experiencia" className="mx-auto max-w-6xl px-6 py-20">
      <SectionTitle
        num="04"
        comment="// trajetória"
        title="Experiência profissional"
        desc="IA aplicada e automação na frente; SQL e BI como apoio."
      />
      <div className="mt-12 space-y-px overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--border)]">
        {experiences.map((e) => (
          <div key={e.company + e.period} className="bg-surface p-7">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-xl font-semibold">
                {e.role} <span className="text-muted">· {e.company}</span>
              </h3>
              <span className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-muted">
                {e.current && (
                  <span className="h-1.5 w-1.5 rounded-full bg-accent-2" />
                )}
                {e.period}
              </span>
            </div>
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted">
              {e.description}
            </p>
            {e.projects && (
              <ul className="mt-5 grid gap-x-8 gap-y-5 md:grid-cols-2">
                {e.projects.map((p) => (
                  <li key={p.name} className="border-l-2 border-accent/40 pl-4">
                    <h4 className="font-medium">{p.name}</h4>
                    <p className="mt-1 text-sm leading-relaxed text-muted">
                      {p.description}
                    </p>
                    {p.link && (
                      <a
                        href={p.link.href}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-1.5 inline-block break-all font-mono text-xs text-accent transition hover:text-accent-soft"
                      >
                        {p.link.label} ↗
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            )}
            {e.link && (
              <a
                href={e.link.href}
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-flex items-center gap-1.5 font-mono text-sm font-medium text-accent transition hover:text-accent-soft"
              >
                {e.link.label}
                <span className="transition group-hover:translate-x-1">↗</span>
              </a>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

/* ---------------- Contact ---------------- */
function Contact() {
  const items = [
    { label: "LinkedIn", href: profile.linkedin, value: "/guilherme-patrick" },
    { label: "GitHub", href: profile.github, value: "/guilhermepatrick" },
    { label: "Email", href: `mailto:${profile.email}`, value: profile.email },
    { label: "Telefone", href: `tel:${profile.phone}`, value: profile.phone },
  ];
  return (
    <section id="contato" className="mx-auto max-w-6xl px-6 py-20">
      <div className="rounded-2xl border border-[var(--border)] bg-surface p-8 sm:p-12">
        <SectionTitle
          num="05"
          comment="// contato"
          title="Vamos conversar"
          desc="Aberto a novos desafios em Engenharia de IA Aplicada e Automação."
        />
        <div className="mt-10 grid gap-px overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--border)] lg:grid-cols-2">
          {items.map((i) => (
            <a
              key={i.label}
              href={i.href}
              target="_blank"
              rel="noreferrer"
              className="group flex items-center justify-between gap-3 bg-surface px-5 py-5 sm:px-6 transition hover:bg-accent/5"
            >
              <div className="min-w-0">
                <p className="eyebrow">{i.label}</p>
                <p className="mt-1 break-all font-mono text-sm font-medium">{i.value}</p>
              </div>
              <span className="text-accent transition group-hover:translate-x-1">
                ↗
              </span>
            </a>
          ))}
        </div>
        <a
          href={profile.cv}
          download
          className="mt-8 inline-flex rounded-md bg-accent px-6 py-3 font-mono text-sm font-semibold text-on-accent transition hover:bg-accent-soft"
        >
          {"> baixar_curriculo.pdf"}
        </a>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-[var(--border)] py-8 text-center font-mono text-xs text-muted">
      {"// "} © {new Date().getFullYear()} {profile.name} · Engenheiro de IA Aplicada e Automação
    </footer>
  );
}

/* ---------------- shared ---------------- */
function SectionTitle({
  num,
  comment,
  title,
  desc,
}: {
  num: string;
  comment: string;
  title: string;
  desc?: string;
}) {
  return (
    <div className="max-w-2xl">
      <div className="flex items-center gap-3 font-mono text-sm">
        <span className="text-accent">{num}</span>
        <span className="h-px w-8 bg-accent/50" />
        <span className="text-muted">{comment}</span>
      </div>
      <h2 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
        {title}
      </h2>
      {desc && <p className="mt-4 leading-relaxed text-muted">{desc}</p>}
    </div>
  );
}
