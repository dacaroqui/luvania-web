"use client";

import Image from "next/image";
import { useState } from "react";
import type { InterestLanding } from "@/data/landings/types";
import { CompareSlider } from "./compare-slider";

export function InterestVisual({ interest }: { interest: InterestLanding }) {
  const [area, setArea] = useState(interest.areas[0]);
  const photo = (className = "") => (
    <Image src={interest.image} alt="" fill sizes="(max-width: 879px) 95vw, 55vw"
      priority className={`lp-interest-image ${className}`} />
  );

  return (
    <figure id="como-te-verias" className="lp-interest-visual">
      <div className="lp-interest-selector" role="group" aria-label="Áreas de interés">
        {interest.areas.map((item) => (
          <button key={item} type="button" aria-pressed={area === item} onClick={() => setArea(item)}>{item}</button>
        ))}
      </div>
      <CompareSlider
        before={photo()}
        after={<>{photo("is-labeled")}<span className="lp-interest-area-label">{area}</span></>}
        label={`Desliza para ver la zona o inquietud seleccionada: ${area}`}
        beforeLabel="Referencia"
        afterLabel="Área de interés"
        aspectRatio={1.55}
      />
      <figcaption className="lp-hair-caption">Desliza para ver la referencia y el área que seleccionaste. Imagen ilustrativa.</figcaption>
    </figure>
  );
}
