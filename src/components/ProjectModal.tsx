"use client";

import { useEffect } from "react";
import type { Project } from "@/data/projects";

export default function ProjectModal({
  project,
  onClose,
}: {
  project: Project | null;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={project.title}
    >
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="relative z-10 flex h-full max-h-[92vh] w-full max-w-6xl flex-col overflow-hidden rounded-2xl border border-[var(--border)] bg-surface shadow-2xl">
        {/* header */}
        <div className="flex items-start justify-between gap-4 border-b border-[var(--border)] px-5 py-4 sm:px-7">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
              {project.category}
            </p>
            <h3 className="mt-1 text-lg font-semibold sm:text-xl">
              {project.title}
            </h3>
            <p className="mt-2 inline-block rounded border border-accent/40 bg-accent/10 px-2 py-0.5 font-mono text-xs font-medium text-accent">
              Dados de exemplo
            </p>
          </div>
          <div className="flex items-center gap-2">
            {project.embedUrl && (
              <a
                href={project.embedUrl}
                target="_blank"
                rel="noreferrer"
                className="hidden rounded-lg border border-[var(--border)] px-3 py-1.5 text-sm text-muted transition hover:bg-white/5 sm:inline-block"
              >
                Abrir em nova aba ↗
              </a>
            )}
            <button
              onClick={onClose}
              aria-label="Fechar"
              className="rounded-lg border border-[var(--border)] p-2 text-muted transition hover:bg-white/5"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                <path
                  d="M6 6l12 12M18 6L6 18"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </div>
        </div>

        {/* embed area */}
        <div className="relative flex-1 bg-background">
          {project.embedUrl ? (
            <iframe
              title={project.title}
              src={project.embedUrl}
              className="h-full w-full"
              frameBorder={0}
              allowFullScreen
            />
          ) : (
            <Placeholder project={project} />
          )}
        </div>
      </div>
    </div>
  );
}

function Placeholder({ project }: { project: Project }) {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-5 p-8 text-center">
      <div
        className={`flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br ${project.accent} ring-1 ring-[var(--border)]`}
      >
        <svg width="34" height="34" viewBox="0 0 24 24" fill="none">
          <path
            d="M4 20V10M10 20V4M16 20v-8M22 20H2"
            stroke="var(--accent)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
      <div className="max-w-md space-y-2">
        <h4 className="text-lg font-semibold">
          Relatório pronto para embed
        </h4>
        <p className="text-sm leading-relaxed text-muted">
          {project.description}
        </p>
      </div>
      <div className="max-w-md rounded-xl border border-dashed border-[var(--border)] bg-white/[0.02] p-4 text-left text-xs leading-relaxed text-muted">
        <p className="mb-1 font-medium text-foreground">
          Como ativar o dashboard interativo:
        </p>
        <ol className="list-decimal space-y-0.5 pl-4">
          <li>Publicar o .pbix no Power BI Service.</li>
          <li>
            Arquivo → Inserir relatório → <b>Publicar na web (público)</b>.
          </li>
          <li>
            Copiar o <code className="text-accent">src</code> do iframe e colar
            em <code className="text-accent">embedUrl</code> (projects.ts).
          </li>
        </ol>
      </div>
    </div>
  );
}
