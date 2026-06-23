"use client";

import { useState } from "react";
import { profile, skills, experiences, education } from "@/data/profile";
import { projects, type Project } from "@/data/projects";
import { processSteps, docContents } from "@/data/engineering";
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
      <Process />
      <Divider />
      <Dashboards onOpen={setActive} />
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
          <span className="hidden font-mono text-sm tracking-wide sm:inline">
            guilherme.patrick
          </span>
        </a>
        <nav className="hidden items-center gap-8 font-mono text-sm text-muted md:flex">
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
      id="sobre"
      className="mx-auto grid max-w-6xl items-center gap-12 px-6 pb-16 pt-20 sm:pt-28 md:grid-cols-[1fr_auto]"
    >
      <div className="animate-fade-up">
        <p className="font-mono text-sm text-accent">
          {"// SELECT * FROM analista WHERE foco = 'dados';"}
        </p>
        <h1 className="mt-6 text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
          Guilherme
          <br />
          Patrick
          <span className="cursor-blink ml-2 text-accent">_</span>
        </h1>
        <p className="mt-5 font-mono text-lg text-accent-soft">
          Analista de Dados · Power BI · SQL Server · Python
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
  { name: "Power BI", logo: "/logos/powerbi.svg" },
  { name: "SQL Server", logo: "/logos/sqlserver.svg" },
  { name: "Python", logo: "/logos/python.svg" },
  { name: "Pandas", logo: "/logos/pandas.svg" },
  { name: "Azure", logo: "/logos/azure.svg" },
  { name: "TypeScript", logo: "/logos/typescript.svg" },
  { name: "React", logo: "/logos/react.svg" },
  { name: "Next.js", logo: "/logos/nextjs.svg" },
  { name: "JavaScript", logo: "/logos/javascript.svg" },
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
            className="group flex items-center gap-3 rounded-xl border border-[var(--border)] bg-surface px-4 py-3.5 transition hover:-translate-y-0.5 hover:border-accent/40"
          >
            <img
              src={t.logo}
              alt={t.name}
              width={28}
              height={28}
              className="h-7 w-7 shrink-0 object-contain transition group-hover:scale-110"
            />
            <span className="font-mono text-sm text-foreground">{t.name}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ---------------- About / Expertise ---------------- */
function About() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-20">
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
        num="02"
        comment="// processo_&_documentação"
        title="Do dado bruto à decisão"
        desc="Mais do que montar dashboards, eu organizo o dado de ponta a ponta — e documento cada etapa. A documentação técnica do dado é parte da minha entrega, não um extra."
      />

      {/* storytelling do processo */}
      <div className="mt-12 grid gap-px overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--border)] sm:grid-cols-2 lg:grid-cols-3">
        {processSteps.map((s) => (
          <div key={s.n} className="group bg-surface p-6">
            <div className="flex items-baseline gap-3">
              <span className="font-mono text-sm text-accent">{s.n}</span>
              <span className="h-px flex-1 bg-accent/20" />
            </div>
            <h3 className="mt-3 text-lg font-semibold">{s.name}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">{s.desc}</p>
          </div>
        ))}
      </div>

      {/* destaque: documentação como entregável */}
      <div className="mt-8 grid items-start gap-8 rounded-2xl border border-[var(--border)] bg-surface p-7 sm:p-9 lg:grid-cols-[1fr_1.1fr]">
        <div>
          <p className="eyebrow">{"// entregável"}</p>
          <h3 className="mt-3 text-2xl font-bold tracking-tight">
            Documentação técnica do dado
          </h3>
          <p className="mt-4 leading-relaxed text-muted">
            Todo painel que entrego vem com um documento que conta a história
            completa dos dados: de onde vêm, o que significam, como foram
            modelados e como cada indicador é calculado. Isso dá{" "}
            <span className="text-foreground">rastreabilidade</span>,{" "}
            <span className="text-foreground">confiança no número</span> e{" "}
            <span className="text-foreground">autonomia</span> para quem usa o
            painel depois.
          </p>
        </div>

        <div className="grid gap-px overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--border)] sm:grid-cols-2">
          {docContents.map((d) => (
            <div key={d.title} className="bg-surface p-4">
              <div className="flex items-start gap-2.5">
                <span className="mt-0.5 text-accent-2">▹</span>
                <div>
                  <p className="text-sm font-medium">{d.title}</p>
                  <p className="mt-0.5 text-xs leading-relaxed text-muted">
                    {d.desc}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Dashboards ---------------- */
function Dashboards({ onOpen }: { onOpen: (p: Project) => void }) {
  return (
    <section id="projetos" className="mx-auto max-w-6xl px-6 py-20">
      <SectionTitle
        num="03"
        comment="// dashboards"
        title="Projetos Power BI"
        desc="Dashboards interativos sobre SQL Server. Clique para abrir o relatório."
      />
      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((p, i) => (
          <button
            key={p.id}
            onClick={() => onOpen(p)}
            className="group flex flex-col overflow-hidden rounded-xl border border-[var(--border)] bg-surface text-left transition hover:-translate-y-1 hover:border-accent/40"
          >
            <div
              className={`relative flex h-32 items-center justify-center bg-gradient-to-br ${p.accent}`}
            >
              <span className="font-mono text-5xl font-bold text-foreground/15">
                0{i + 1}
              </span>
              <svg
                className="absolute"
                width="40"
                height="40"
                viewBox="0 0 24 24"
                fill="none"
              >
                <path
                  d="M4 20V10M10 20V4M16 20v-8M22 20H2"
                  stroke="var(--accent)"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span className="absolute right-3 top-3 rounded-full border border-[var(--border)] bg-background/60 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-muted">
                {p.embedUrl ? "● ao vivo" : "preview"}
              </span>
            </div>
            <div className="flex flex-1 flex-col p-5">
              <p className="eyebrow">{p.category}</p>
              <h3 className="mt-2 text-xl font-semibold">{p.title}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
                {p.summary}
              </p>
              <div className="mt-4 grid grid-cols-3 gap-px overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--border)]">
                {p.kpis.map((k) => (
                  <div key={k.label} className="bg-surface p-2.5">
                    <p className="font-mono text-sm font-semibold text-foreground">
                      {k.value}
                    </p>
                    <p className="mt-0.5 text-[10px] leading-tight text-muted">
                      {k.label}
                    </p>
                  </div>
                ))}
              </div>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {p.stack.map((s) => (
                  <span
                    key={s}
                    className="rounded border border-[var(--border)] px-2 py-0.5 font-mono text-[11px] text-muted"
                  >
                    {s}
                  </span>
                ))}
              </div>
              <span className="mt-5 inline-flex items-center gap-1.5 font-mono text-sm font-medium text-accent">
                {"> abrir_dashboard"}
                <span className="transition group-hover:translate-x-1">→</span>
              </span>
            </div>
          </button>
        ))}
      </div>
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
        desc="Foco em Business Intelligence e Engenharia de Dados."
      />
      <div className="mt-12 space-y-px overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--border)]">
        {experiences.map((e) => (
          <div key={e.company} className="bg-surface p-7">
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
          desc="Aberto a novos desafios em Análise de Dados e BI."
        />
        <div className="mt-10 grid gap-px overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--border)] sm:grid-cols-2">
          {items.map((i) => (
            <a
              key={i.label}
              href={i.href}
              target="_blank"
              rel="noreferrer"
              className="group flex items-center justify-between bg-surface px-6 py-5 transition hover:bg-accent/5"
            >
              <div>
                <p className="eyebrow">{i.label}</p>
                <p className="mt-1 font-mono text-sm font-medium">{i.value}</p>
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
      {"// "} © {new Date().getFullYear()} {profile.name} · Analista de Dados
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
