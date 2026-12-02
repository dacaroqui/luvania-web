import { interestComparisons } from "@/data/landings/interest-comparisons";
import type { DensityStyle } from "@/lib/simulation/provider";

export function InterestComparisonFrame({ slug, style, side }: {
  slug: string;
  style: DensityStyle;
  side: "antes" | "despues";
}) {
  const comparison = interestComparisons[slug];
  if (!comparison) return null;

  const { sheet, row, tileWidth, tileHeight, height } = comparison;

  const column = (style === "femenino" ? 2 : 0) + (side === "despues" ? 1 : 0);
  return (
    <svg className="lp-interest-frame" aria-hidden="true"
      viewBox={`${column * tileWidth} ${row * tileHeight} ${tileWidth} ${tileHeight}`} preserveAspectRatio="xMidYMid slice">
      <image href={`/landings/comparaciones/${sheet}.webp`}
        width={4 * tileWidth} height={height} preserveAspectRatio="none" />
    </svg>
  );
}
