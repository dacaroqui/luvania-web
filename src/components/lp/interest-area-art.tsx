const face = "M32 8c-13 0-19 9-19 20 0 15 8 26 19 29 11-3 19-14 19-29 0-11-6-20-19-20ZM19 28q4-3 9 0m8 0q5-3 9 0M32 30l-2 9h4m-8 6q6 4 12 0";
const profile = "M16 55c5-8 6-15 3-23C14 17 23 8 34 8c10 0 15 6 15 16l6 9-5 2v5l-4 1c0 8-4 10-11 9l-4 6";
const neck = "M20 9q4 9 12 11 8-2 12-11M24 18l-1 15c-3 5-12 8-17 10m34-25 1 15c3 5 12 8 17 10M17 44q8-4 15 1 7-5 15-1M32 46v10";
const torso = "M20 9c2 12 2 19-1 28-2 7-5 12-5 18M44 9c-2 12-2 19 1 28 2 7 5 12 5 18M32 30v2";
const back = "M22 9v7L11 21l-5 13m36-25v7l11 5 5 13M17 27c2 8 2 13 0 22m30-22c-2 8-2 13 0 22m-15-30v33";
const legs = "M17 9c-4 12-5 27 1 45m29-45c4 12 5 27-1 45M20 16q12 5 24 0m-12 8-4 11-2 19m6-30 4 11 2 19";
const arm = "M19 11c10-4 17 0 19 13l4 11 8 15-8 5-12-17-6-13-3 7-7-2c0-8 1-15 5-19Z";
const hand = "M25 55v-9L14 31c-2-4 2-7 5-4l5 5-3-19c0-3 4-4 5-1l4 16-1-19c0-3 4-3 5 0l2 19 2-16c1-3 5-2 5 1l-1 17 4-10c1-3 5-2 4 2l-4 18-5 8v7";
const lips = "M10 33c7-1 13-12 20-7l2 2 2-2c7-5 13 6 20 7-6 5-13 11-22 11s-16-6-22-11Zm0 0q12 3 22 1 10 2 22-1";
const waist = "M18 9q0 10-4 18-7 18 2 24 7 4 16-3 9 7 16 3 9-6 2-24-4-8-4-18M32 24v24";
const all = "M14 20v-6h6m24 0h6v6m0 24v6h-6m-24 0h-6v-6";
const eyes = "M16 33q7 5 13 2m6 0q6 3 13-2";
const chin = "M43 44q3 3 0 6";
const drop = "M32 15c-4 10-10 15-10 22a10 10 0 0 0 20 0c0-7-6-12-10-22Z";

const artwork: Record<string, { outline?: string; marks: string[] }> = {
  "lineas-de-expresion": { outline: face, marks: [
    "M24 17q8-3 16 0m-16 4q8-3 16 0",
    "M17 27l-4-3m4 6-5 1m35-4 4-3m-4 6 5 1", eyes,
    "M29 22v5m6-5v5", "M29 33q-3 3-2 6m8-6q3 3 2 6", all,
  ] },
  bruxismo: { outline: profile, marks: ["M22 36q2 9 12 11"] },
  hiperhidrosis: { marks: [hand + "M52 35q-3 4 0 6 3-2 0-6", "M13 49c4-9 10-18 25-29l9-8m-19 39c2-6 9-15 20-25M28 33q-5 7 0 9 5-2 0-9"] },
  "perfilamiento-mandibular": { outline: profile, marks: [chin, "M21 37q6 11 17 12", all] },
  papada: { outline: profile, marks: ["M34 50q-9 2-13-4"] },
  "arrugas-y-flacidez-en-el-cuello": { outline: neck, marks: ["M25 26q7 4 14 0m-14 5q7 4 14 0", "M29 25v13m6-13v13", all] },
  ojeras: { outline: face, marks: [eyes] },
  "definicion-de-labios": { outline: lips, marks: ["M17 30q9-8 13-4l2 2 2-2q4-4 13 4", "M22 38q10 5 20 0", "M25 18v4m7-5v5m7-4v4"] },
  "flacidez-facial": { outline: face, marks: ["M18 31l8 2m12 0 8-2", "M20 38q2 3 6 4m12 0q4-1 6-4", "M19 44q2 5 6 7m14 0q4-2 6-7", all] },
  escote: { outline: neck, marks: ["M22 48q4 2 6 6m14-6q-4 2-6 6"] },
  "proyeccion-de-menton": { outline: profile, marks: [chin, "M46 41h5", all] },
  "flacidez-y-reduccion-de-grasa-en-brazos": { outline: arm, marks: ["M26 30l7 13", "M34 16l4 12", "M18 26l5-5", all] },
  "grasa-abdominal": { outline: torso, marks: ["M24 22q8-3 16 0", "M24 40q8 4 16 0", "M21 29l-3 7m25-7 3 7", all] },
  manos: { outline: hand, marks: ["M29 37l2 10m6-10v10"] },
  "rejuvenecimiento-intimo": { marks: ["M18 23q14 22 28 0m-28 8q14 22 28 0", drop, "M32 13v38M20 19l3 4m21-4-3 4M19 36l5-2m21 2-5-2", "M21 20v24m22-24v24m-14-12h6", drop + "M21 50h22", all] },
  "grasa-en-espalda": { outline: back, marks: ["M19 23l8 3m10 0 8-3", "M19 33h26", "M20 43l7 2m10 0 7-2", all] },
  "flacidez-y-levantamiento-de-gluteos": { outline: waist, marks: ["M18 41q5 9 11 4m6 0q6 5 11-4", "M22 39v-8m-3 3 3-3 3 3m17 5v-8m-3 3 3-3 3 3", "M21 34h.1m5 4h.1m-4 5h.1m20-9h.1m-5 4h.1m4 5h.1", all] },
  "flacidez-y-reduccion-de-grasa-en-piernas": { outline: legs, marks: ["M28 29l-4 12m12-12 4 12", "M21 31v12m22-12v12", "M18 28l1 12m27-12-1 12", "M18 24q4 3 9 1m10 0q5 2 9-1", all] },
  detoxificacion: { marks: [
    "M12 32c3-12 17-16 40-13-1 8-10 14-22 14-5 0-8 6-15 8l-3-9Z",
    "M13 36c7-15 22-9 36-11l-3 7c-11 5-21 1-28 9l-5-5Z",
    "M25 49h-4c-5 0-7-3-7-7V24c0-4 3-7 7-7h22c4 0 7 3 7 7v11c0 6-6 7-10 7s-8 2-8 7v4",
    "M32 15v34m-13-28 13 9 13-9M19 43l13-9 13 9m-26-22h.1m26 0h.1M19 43h.1m26 0h.1",
  ] },
};

export function InterestAreaArt({ slug, area }: { slug: string; area: string }) {
  const shape = artwork[slug];
  const mark = shape?.marks[Number(area.slice("area-".length)) - 1];
  if (!mark) return null;

  return (
    <svg className="vx-zone-art" viewBox="0 0 64 64" aria-hidden="true" fill="none"
      strokeLinecap="round" strokeLinejoin="round">
      {shape.outline ? <path d={shape.outline} stroke="#8c7368" strokeWidth="1.45" /> : null}
      <path d={mark} stroke="#a74632" strokeWidth="2.55" />
    </svg>
  );
}
