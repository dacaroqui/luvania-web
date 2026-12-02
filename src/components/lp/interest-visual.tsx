"use client";

import { interestComparisons } from "@/data/landings/interest-comparisons";
import type { InterestLanding } from "@/data/landings/types";
import { useAgenda } from "../providers";
import { CompareSlider } from "./compare-slider";
import { InterestComparisonFrame } from "./interest-comparison-frame";
import { ProfileSwitch } from "./profile-switch";

export function InterestVisual({ interest }: { interest: InterestLanding }) {
  const { capillaryStyle: style, setCapillaryStyle } = useAgenda();
  const consultation = interestComparisons[interest.slug]?.sheet === "consulta";
  const caption = consultation
    ? "Antes y después de la orientación. Escena ilustrativa de una consulta."
    : interest.slug === "hiperhidrosis"
      ? "Ejemplo ilustrativo de manos húmedas y secas."
      : "Ejemplo ilustrativo, no es un resultado de tratamiento.";

  return (
    <figure id="como-te-verias" className="lp-interest-visual lp-hair-stage">
      <div className="hair-mirror-toolbar">
        <ProfileSwitch style={style} onChange={setCapillaryStyle} />
      </div>
      <CompareSlider
        before={<InterestComparisonFrame slug={interest.slug} style={style} side="antes" />}
        after={<InterestComparisonFrame slug={interest.slug} style={style} side="despues" />}
        label={`Comparar antes y después: ${interest.interest}`}
        aspectRatio={1.5}
      />
      <figcaption className="lp-hair-caption">Desliza para comparar. {caption}</figcaption>
    </figure>
  );
}
