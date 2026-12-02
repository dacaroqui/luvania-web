import { BruxismComparisonArt } from "./bruxism-comparison-art";
import { interestComparisons } from "@/data/landings/interest-comparisons";
import type { DensityStyle } from "@/lib/simulation/provider";

export function InterestComparisonFrame({ slug, style, side }: {
  slug: string;
  style: DensityStyle;
  side: "antes" | "despues";
}) {
  if (slug === "bruxismo") return <BruxismComparisonArt style={style} relaxed={side === "despues"} />;

  const comparison = interestComparisons[slug];
  if (!comparison) return null;

  const column = (style === "femenino" ? 2 : 0) + (side === "despues" ? 1 : 0);
  return (
    <svg className="lp-interest-frame" aria-hidden="true"
      viewBox={`${column * 384} ${comparison.row * 256} 384 256`} preserveAspectRatio="xMidYMid slice">
      <image href={`/landings/comparaciones/${comparison.sheet}.webp`}
        width={1536} height={comparison.height} preserveAspectRatio="none" />
    </svg>
  );
}
