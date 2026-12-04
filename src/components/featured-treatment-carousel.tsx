"use client";

import { useRef, useState, type ReactNode } from "react";

type FeaturedTreatment = { slug: string; name: string; card: ReactNode };

export function FeaturedTreatmentCarousel({ items }: { items: FeaturedTreatment[] }) {
  const [active, setActive] = useState(0);
  const pointer = useRef<{ x: number; y: number } | null>(null);
  const suppressClickUntil = useRef(0);
  const count = items.length;
  const canMove = count > 1;

  function move(direction: -1 | 1) {
    setActive((current) => (current + direction + count) % count);
  }

  return (
    <section aria-labelledby="featured-treatments" className="featured-treatments">
      <div className="featured-treatments-head">
        <h2 id="featured-treatments" className="display text-3xl sm:text-4xl">Tratamientos destacados</h2>
        <div className="featured-treatments-actions">
          <a href="#catalogo" className="featured-treatments-catalog">Explorar el catálogo</a>
          {canMove && (
            <div className="featured-treatments-controls">
              <button type="button" aria-label="Tratamiento destacado anterior" aria-controls="featured-rail" onClick={() => move(-1)}>
                <span aria-hidden="true" />
              </button>
              <button type="button" aria-label="Siguiente tratamiento destacado" aria-controls="featured-rail" onClick={() => move(1)}>
                <span aria-hidden="true" />
              </button>
            </div>
          )}
        </div>
      </div>
      <ul
        id="featured-rail"
        className="featured-treatments-rail"
        onPointerDown={(event) => {
          suppressClickUntil.current = 0;
          if (event.pointerType === "touch") pointer.current = { x: event.clientX, y: event.clientY };
        }}
        onPointerCancel={() => { pointer.current = null; }}
        onPointerUp={(event) => {
          const start = pointer.current;
          pointer.current = null;
          if (!start || !canMove) return;
          const delta = event.clientX - start.x;
          if (Math.abs(delta) < 36 || Math.abs(delta) <= Math.abs(event.clientY - start.y)) return;
          suppressClickUntil.current = performance.now() + 450;
          move(delta < 0 ? 1 : -1);
        }}
        onClickCapture={(event) => {
          if (event.detail && performance.now() < suppressClickUntil.current) {
            event.preventDefault();
            event.stopPropagation();
          }
        }}
      >
        {items.map((item, index) => {
          const offset = (index - active + count) % count;
          const position = offset > Math.floor((count - 1) / 2) ? offset - count : offset;
          return (
            <li key={item.slug} data-position={position}>
              <div className="featured-treatments-card" inert={position !== 0}>{item.card}</div>
              {position !== 0 && Math.abs(position) <= 2 && (
                <button type="button" className="featured-treatments-select" tabIndex={-1}
                  aria-label={`Traer al frente ${item.name}`} onClick={() => setActive(index)} />
              )}
            </li>
          );
        })}
      </ul>
      <p className="sr-only" aria-live="polite">{items[active]?.name}</p>
    </section>
  );
}
