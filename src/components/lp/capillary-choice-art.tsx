export type CapillaryProfile = "mujer" | "hombre" | "neutral";

export const capillaryProfiles = [
  { id: "mujer", label: "Mujer", image: "/images/capilar-raya-antes.webp" },
  { id: "hombre", label: "Hombre", image: "/images/capilar-ejemplo-antes.webp" },
] as const;

const zoneMarks: Record<string, string> = {
  entradas: "M43 41q7-10 17-9M77 41q-7-10-17-9",
  coronilla: "M52 68a8 8 0 1 1 16 0 8 8 0 0 1-16 0",
  raya: "M60 34v22",
  parches: "M52 48h1M69 58h1M54 69h1",
  todo: "M60 29c-13 0-21 13-21 26s8 29 21 29 21-16 21-29-8-26-21-26Z",
};

export function CapillaryZoneArt({ zone, profile }: { zone: string; profile: CapillaryProfile | null }) {
  const silhouette = profile === "mujer"
    ? "M35 54c-3 14-8 28-11 33h72c-3-5-8-19-11-33"
    : profile === "hombre" ? "M43 41q17-14 34 0" : undefined;

  return (
    <svg className="vx-zone-art" viewBox="0 0 120 110" aria-hidden="true">
      <path d={silhouette} stroke="#806259" fill="none" strokeWidth="1.5" />
      <path d="M60 27c-14 0-25 11-25 28 0 18 11 32 25 32s25-14 25-32c0-17-11-28-25-28Z" fill="#ead6c9" stroke="#806259" strokeWidth="1.5" />
      <path d="M56 27l4-6 4 6M34 48q-5 2-3 10l4 4M86 48q5 2 3 10l-4 4" stroke="#806259" fill="none" strokeWidth="1.5" strokeLinecap="round" />
      <path d={zoneMarks[zone]} stroke="#aa4d38" fill="none" strokeWidth={zone === "parches" ? 8 : 4.5} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
