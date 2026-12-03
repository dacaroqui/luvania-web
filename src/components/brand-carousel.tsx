"use client";

import { useState } from "react";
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

export function BrandCarousel() {
  const [paused, setPaused] = useState(false);

  return (
    <section data-tone="cream" className={styles.section} aria-labelledby="brand-carousel">
      <div className={styles.header}>
        <h2 id="brand-carousel" className="display">Marcas y tecnologías</h2>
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
