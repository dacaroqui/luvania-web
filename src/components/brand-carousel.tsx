"use client";

import { useEffect, useId, useRef, useState } from "react";
import styles from "./brand-carousel.module.css";

const brands = [
  ["restylane", "Restylane"],
  ["tentrek", "Tentrek Lasers"],
  ["toskani", "Toskani"],
  ["fixer", "Fixer DV9"],
  ["ultherapy", "Ultherapy"],
  ["iblaze", "iBlaze"],
  ["hydrafacial", "HydraFacial"],
  ["sculptra", "Sculptra"],
  ["galderma", "Galderma"],
  ["merz", "Merz"],
  ["mesoject", "Mesoject"],
];

function step(index: number, direction: number) {
  return (index + direction + brands.length) % brands.length;
}

export function BrandCarousel({ compact = false }: { compact?: boolean }) {
  return compact ? <BrandStrip /> : <BrandSpotlight />;
}

function BrandStrip() {
  const [paused, setPaused] = useState(false);

  return (
    <section data-tone="cream" className={styles.strip} aria-label="Marcas y tecnologías de Luvania">
      <button
        type="button"
        className={styles.stripToggle}
        aria-label={paused ? "Reanudar desfile de marcas" : "Pausar desfile de marcas"}
        onClick={() => setPaused((value) => !value)}
      />
      <div className={styles.stripViewport}>
        <div className={styles.stripTrack} data-paused={paused}>
          {[false, true].map((duplicate) => (
            <ul key={String(duplicate)} className={styles.stripGroup} aria-hidden={duplicate || undefined}>
              {brands.map(([slug, name]) => (
                <li key={slug} className={styles.stripCard}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={`/brand/aliadas/${slug}.webp`} alt={duplicate ? "" : name}
                    width={144} height={58} loading="lazy" decoding="async" />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}

function BrandSpotlight() {
  const heading = useId();
  const rail = useRef<HTMLUListElement>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const ignoreClick = useRef(false);
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!rail.current) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.45 });
    observer.observe(rail.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!visible || hovered || paused) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let timer: number;
    function synchronize() {
      window.clearInterval(timer);
      if (!motion.matches && !document.hidden) {
        timer = window.setInterval(() => setCurrent((index) => step(index, 1)), 3200);
      }
    }
    synchronize();
    motion.addEventListener("change", synchronize);
    document.addEventListener("visibilitychange", synchronize);
    return () => {
      window.clearInterval(timer);
      motion.removeEventListener("change", synchronize);
      document.removeEventListener("visibilitychange", synchronize);
    };
  }, [visible, hovered, paused]);

  function move(direction: -1 | 1) {
    setPaused(true);
    setCurrent((index) => step(index, direction));
  }

  return (
    <section
      data-tone="cream"
      className={styles.section}
      aria-labelledby={heading}
      onKeyDown={(event) => {
        if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
        event.preventDefault();
        move(event.key === "ArrowRight" ? 1 : -1);
      }}
    >
      <div className={styles.header}>
        <h2 id={heading} className="display">Marcas y tecnologías de Luvania</h2>
        <div className={styles.controls}>
          <button type="button" className={styles.toggle} aria-label={paused ? "Reanudar rotación" : "Pausar rotación"}
            onClick={() => setPaused(!paused)}>
            <span aria-hidden="true" className={paused ? styles.play : styles.pause} />
          </button>
          <button type="button" aria-label="Marca anterior" onClick={() => move(-1)}>
            <span aria-hidden="true" className={`${styles.chevron} ${styles.previous}`} />
          </button>
          <button type="button" aria-label="Siguiente marca" onClick={() => move(1)}>
            <span aria-hidden="true" className={styles.chevron} />
          </button>
        </div>
      </div>
      <ul
        ref={rail}
        className={styles.rail}
        onPointerEnter={(event) => { if (event.pointerType === "mouse") setHovered(true); }}
        onPointerLeave={(event) => { if (event.pointerType === "mouse") setHovered(false); }}
        onPointerDown={(event) => {
          ignoreClick.current = false;
          if (event.pointerType === "touch") touch.current = { x: event.clientX, y: event.clientY };
        }}
        onPointerCancel={() => { touch.current = null; }}
        onPointerUp={(event) => {
          const start = touch.current;
          touch.current = null;
          if (!start) return;
          const delta = event.clientX - start.x;
          if (Math.abs(delta) < 36 || Math.abs(delta) <= Math.abs(event.clientY - start.y)) return;
          ignoreClick.current = true;
          move(delta < 0 ? 1 : -1);
        }}
      >
        {brands.map(([slug, name], index) => {
          const offset = step(index, -current);
          const position = offset > 5 ? offset - brands.length : offset;
          return (
            <li key={slug} className={styles.card} data-position={position}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`/brand/aliadas/${slug}.webp`} alt={name} width={144} height={58} loading="lazy" decoding="async" />
              {Math.abs(position) > 0 && Math.abs(position) <= 2 && (
                <button type="button" className={styles.select} tabIndex={-1}
                  aria-label={`Mostrar ${name}`} onClick={() => {
                    if (ignoreClick.current) return;
                    setPaused(true);
                    setCurrent(index);
                  }} />
              )}
            </li>
          );
        })}
      </ul>
      <p className="sr-only" aria-live={paused ? "polite" : "off"}>{brands[current][1]}</p>
    </section>
  );
}
