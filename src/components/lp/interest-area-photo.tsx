import type { DensityStyle } from "@/lib/simulation/provider";

const areaPhotos = {
  "lineas-de-expresion": [[0, 0], [0, 1], [1, 0], [1, 1], [2, 0], [2, 1]],
  hiperhidrosis: [[3, 0], [3, 1]],
} as const;

export function hasInterestAreaPhotos(slug: string): slug is keyof typeof areaPhotos {
  return Object.hasOwn(areaPhotos, slug);
}

export function InterestAreaPhoto({ slug, area, style }: { slug: string; area: string; style: DensityStyle }) {
  if (!hasInterestAreaPhotos(slug)) return null;
  const position = areaPhotos[slug][Number(area.slice("area-".length)) - 1];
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
