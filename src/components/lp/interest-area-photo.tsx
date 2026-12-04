import type { DensityStyle } from "@/lib/simulation/provider";

const areaPhotos = {
  "lineas-de-expresion": [[0, 0], [0, 1], [1, 0], [1, 1], [2, 0], [2, 1]],
  hiperhidrosis: [[3, 0], [3, 1]],
} as const;

export function hasInterestAreaPhotos(slug: string): slug is keyof typeof areaPhotos | "definicion-de-labios" {
  return slug === "definicion-de-labios" || Object.hasOwn(areaPhotos, slug);
}

export function InterestAreaPhoto({ slug, area, style }: { slug: string; area: string; style: DensityStyle }) {
  if (!hasInterestAreaPhotos(slug)) return null;
  const index = Number(area.slice("area-".length)) - 1;
  if (slug === "definicion-de-labios") {
    if (!Number.isInteger(index) || index < 0 || index > 2) return null;
    const row = style === "femenino" ? 1 : 0;
    return (
      <svg className="vx-area-photo vx-lip-photo" viewBox={`${index * 384 + 2} ${row * 384 + 2} 380 380`}
        aria-hidden="true" preserveAspectRatio="xMidYMid slice">
        <image href="/landings/comparaciones/zonas-labios.webp" width="1152" height="768" />
      </svg>
    );
  }
  const position = areaPhotos[slug][index];
  if (!position) return null;
  const [row, pairColumn] = position;
  const column = pairColumn + (style === "femenino" ? 2 : 0);

  return (
    <svg className="vx-area-photo" viewBox={`${column * 384} ${row * 256} 384 256`} aria-hidden="true"
      preserveAspectRatio="xMidYMid slice">
      <image href="/landings/comparaciones/zonas.webp" width="1536" height="1024" />
    </svg>
  );
}
