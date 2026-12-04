"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

export function FeaturedTreatmentCarousel({ children }: { children: ReactNode }) {
  const list = useRef<HTMLUListElement>(null);
  const [edges, setEdges] = useState({ start: true, end: false });

  useEffect(() => {
    const rail = list.current;
    if (!rail) return;
    const checkEdges = () => {
      const start = rail.scrollLeft <= 2;
      const end = rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 2;
      setEdges((current) => current.start === start && current.end === end ? current : { start, end });
    };
    const observer = new ResizeObserver(checkEdges);
    observer.observe(rail);
    rail.addEventListener("scroll", checkEdges, { passive: true });
    checkEdges();
    return () => {
      observer.disconnect();
      rail.removeEventListener("scroll", checkEdges);
    };
  }, []);

  function move(direction: -1 | 1) {
    const rail = list.current;
    const first = rail?.children[0];
    const next = rail?.children[1];
    if (!rail || !(first instanceof HTMLElement) || !(next instanceof HTMLElement)) return;
    rail.scrollBy({
      left: direction * (next.offsetLeft - first.offsetLeft),
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
    });
  }

  return (
    <section aria-labelledby="featured-treatments" className="featured-treatments">
      <div className="featured-treatments-head">
        <h2 id="featured-treatments" className="display text-3xl sm:text-4xl">Tratamientos destacados</h2>
        <div className="featured-treatments-actions">
          <a href="#catalogo" className="shot-more">Explorar el catálogo ↓</a>
          <button type="button" aria-label="Tratamiento destacado anterior" aria-controls="featured-rail"
            disabled={edges.start} onClick={() => move(-1)}>‹</button>
          <button type="button" aria-label="Siguiente tratamiento destacado" aria-controls="featured-rail"
            disabled={edges.end} onClick={() => move(1)}>›</button>
        </div>
      </div>
      <ul id="featured-rail" className="featured-treatments-rail" ref={list}>{children}</ul>
    </section>
  );
}
