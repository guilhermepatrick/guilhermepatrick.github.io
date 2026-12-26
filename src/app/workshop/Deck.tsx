"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import s from "./workshop.module.css";

const slides = (root: HTMLElement | null) =>
  Array.from(root?.querySelectorAll<HTMLElement>("section[data-contexto]") ?? []);

// Barra fixa (medidor e navegação) em volta dos slides. Os slides são <section data-contexto> vindos da page.
export default function Deck({ children }: { children: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const atual = useRef(0);
  const [slide, setSlide] = useState({ index: 0, total: 0, contexto: "3" });

  const go = useCallback((dir: number) => {
    const todos = slides(root.current);
    const alvo = Math.max(0, Math.min(todos.length - 1, atual.current + dir));
    atual.current = alvo;
    todos[alvo]?.scrollIntoView({ behavior: "instant" });
  }, []);

  useEffect(() => {
    const todos = slides(root.current);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const el = e.target as HTMLElement;
          const index = todos.indexOf(el);
          atual.current = index;
          setSlide({ index, total: todos.length, contexto: el.dataset.contexto ?? "" });
          history.replaceState(null, "", `#${el.id}`);
        }
      },
      { rootMargin: "-40% 0px -60% 0px" }, // slide que cruza a linha a 40% da tela
    );
    todos.forEach((el) => observer.observe(el));

    const onKey = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.altKey || e.metaKey) return;
      const dir = { ArrowRight: 1, PageDown: 1, ArrowLeft: -1, PageUp: -1 }[e.key];
      if (!dir) return;
      e.preventDefault();
      go(dir);
    };
    let x = 0;
    let y = 0;
    const onStart = (e: TouchEvent) => {
      x = e.changedTouches[0].clientX;
      y = e.changedTouches[0].clientY;
    };
    const onEnd = (e: TouchEvent) => {
      const dx = e.changedTouches[0].clientX - x;
      const dy = e.changedTouches[0].clientY - y;
      // só arrasto claramente horizontal troca de slide; o vertical continua rolando a página
      if (Math.abs(dx) > 60 && Math.abs(dx) > 2 * Math.abs(dy)) go(dx < 0 ? 1 : -1);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("touchstart", onStart, { passive: true });
    window.addEventListener("touchend", onEnd, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("touchstart", onStart);
      window.removeEventListener("touchend", onEnd);
    };
  }, [go]);

  return (
    <div ref={root} className={s.deck}>
      <header className={s.barra}>
        <img className={s.logo} src="/workshop/logo-uaimind.png" alt="UAIMiND" width={480} height={290} />
        <div className={s.medidor}>
          <span>
            <span className={s.rotulo}>Contexto </span>
            {slide.contexto}%
          </span>
          <i style={{ "--v": `${slide.contexto}%` } as React.CSSProperties} />
        </div>
        <nav className={s.nav} aria-label="Slides">
          <button type="button" onClick={() => go(-1)} disabled={slide.index === 0} aria-label="Slide anterior">
            <Seta d="M12.5 4 6.5 10l6 6" />
          </button>
          <span aria-live="polite">
            {slide.index + 1}/{slide.total || 12}
          </span>
          <button
            type="button"
            onClick={() => go(1)}
            disabled={slide.index + 1 === slide.total}
            aria-label="Próximo slide"
          >
            <Seta d="m7.5 4 6 6-6 6" />
          </button>
        </nav>
      </header>
      <main>{children}</main>
    </div>
  );
}

function Seta({ d }: { d: string }) {
  return (
    <svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}
