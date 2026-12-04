"use client";

import { useId, useState } from "react";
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

export function BrandCarousel({ compact = false }: { compact?: boolean }) {
  const heading = useId();
  const [paused, setPaused] = useState(false);

  return (
    <section data-tone="cream" className={compact ? `${styles.section} ${styles.compact}` : styles.section} aria-labelledby={heading}>
      <div className={styles.header}>
        <h2 id={heading} className="display">Marcas y tecnologías de Luvania</h2>
        <button type="button" className={styles.toggle} onClick={() => setPaused(!paused)}>
          {paused ? "Reanudar" : "Pausar"}
        </button>
      </div>
      <div className={styles.viewport}>
        <div className={styles.track} data-paused={paused}>
          {[false, true].map((duplicate) => (
            <ul key={String(duplicate)} className={styles.logos} aria-hidden={duplicate || undefined}>
              {brands.map(([slug, name]) => (
                <li key={slug}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={`/brand/aliadas/${slug}.webp`} alt={duplicate ? "" : name} width={144} height={58} loading="lazy" decoding="async" />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
