import { useId } from "react";
import type { DensityStyle } from "@/lib/simulation/provider";

export function BruxismComparisonArt({ style, relaxed }: { style: DensityStyle; relaxed: boolean }) {
  const id = useId();
  const feminine = style === "femenino";
  const lowerFace = relaxed
    ? "396 233c8 1 12 4 11 8-1 4-7 5-7 9 6 6 7 11 3 17-7 12-20 15-37 14l-18-2"
    : "396 229c8 0 12 3 11 7-1 3-7 4-7 9 6 5 7 12 3 17-7 12-20 15-37 14l-18-2";

  return (
    <svg className="lp-interest-frame" viewBox="0 0 600 400" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
      <defs>
        <radialGradient id={id + "paper"} cx="58%" cy="40%" r="75%">
          <stop stopColor="#fff8ed" /><stop offset="1" stopColor="#e5cbbb" />
        </radialGradient>
        <linearGradient id={id + "skin"} x2="87%" y2="73%">
          <stop stopColor="#d8ab94" /><stop offset=".57" stopColor="#f0c9b0" /><stop offset="1" stopColor="#c78e75" />
        </linearGradient>
        <linearGradient id={id + "masseter"} x2="100%" y2="100%">
          <stop stopColor={relaxed ? "#e9ad96" : "#f88a70"} />
          <stop offset="1" stopColor={relaxed ? "#ba7969" : "#a8312b"} />
        </linearGradient>
      </defs>
      <rect width="600" height="400" fill={`url(#${id}paper)`} />
      <circle cx="304" cy="196" r="155" fill="none" stroke="#fff7ee" strokeWidth="1.4" />
      <circle cx="304" cy="196" r="136" fill="none" stroke="#b9715c" strokeOpacity=".18" strokeDasharray="2 7" />
      <path d="M151 400c10-37 57-58 93-70 30-10 44-21 51-37l47 3c8 16 22 27 49 38 27 12 54 30 65 66Z"
        fill="#b79b8d" />
      {feminine ? <path d="M252 114c-46-20-67 7-63 35 2 27 26 41 58 16" fill="#4f3832" stroke="#6d4d41" strokeWidth="2" /> : null}
      <path d={`M254 285c-4-32-29-57-39-89-23-75 28-132 87-142 47-9 90 17 99 59 3 13 0 33 2 47 1 12 12 26 18 38 3 7-7 11-20 13q-3 7-1 14L${lowerFace}c-7 14-7 39 9 54-3 18-21 30-44 30-26 0-53-12-65-28 7-18 9-33 6-45Z`}
        fill={`url(#${id}skin)`} stroke="#985f50" strokeWidth="1.5" />
      <path d={feminine
        ? "M255 285c-8-30-35-57-46-92-20-60 9-126 64-145 51-17 102 4 124 39-27-13-45-9-64 14-19 22-29 36-58 48 9 18 7 32-7 54-6 16-4 45-13 82Z"
        : "M250 270c-7-22-25-48-35-77-14-42-4-88 21-113 18-18 41-31 80-30 32 1 60 13 75 37l4 8c-29-13-54-9-72 3-20 13-29 29-36 52l-9 30c-11-12-22-5-29 7-11 20-2 44 1 83Z"}
        fill={feminine ? "#4f3832" : "#59443a"} stroke="#654739" strokeWidth="1.5" />
      <path d={feminine ? "M214 165c-2-51 32-105 86-113m-78 128c0-46 30-103 100-125m-93 139c3-44 20-83 63-111" :
        "M226 150c7-40 36-73 74-82m-65 93c9-39 29-66 67-82m-52 89c5-31 21-53 39-64"}
        fill="none" stroke="#bc8e78" strokeOpacity=".55" strokeWidth="1.25" />
      <path d="M366 158q14-7 25 1m-23 9q9 6 19 0m12 41 9-2m-91-16c-9-22-35-12-33 6 1 11 9 22 19 24m-10-26q2-9 12-6m-11 11 8 9"
        fill="none" stroke="#8f594c" strokeWidth="2" strokeLinecap="round" />
      <path d="M304 193c18-13 40-20 65-14 14 5 20 20 16 44-4 27-23 49-40 50-19-4-37-20-44-39-5-15-5-29 3-41Z"
        fill="#fffaf2" fillOpacity=".42" stroke="#fff7ef" strokeOpacity=".9" strokeWidth="1.2" />
      <path d="M309 202c14-10 34-15 54-14m-51 34 9 26q5 18 23 18l20-8" fill="none" stroke="#fcdfc9" strokeWidth="6" strokeLinecap="round" />
      <path d={relaxed ? "M328 198q10-6 26-6c-5 18-9 46-11 64l-13 3c-4-20-4-42-2-61Z"
        : "M323 198q15-9 33-7c4 15 1 40-8 64l-22 4c-9-18-10-41-3-61Z"}
        fill={`url(#${id}masseter)`} fillOpacity=".92" stroke={relaxed ? "#a66859" : "#a83c32"} strokeWidth="1.2" />
      <path d={relaxed ? "M331 204q-3 22 1 48m6-52q-4 22-3 52m9-54-6 53m12-55-9 53"
        : "M326 205q-9 24 1 47m6-50q-10 26-1 50m8-54q-8 26-3 53m10-54q-4 27-6 53m13-52q0 24-10 49"}
        fill="none" stroke="#ffe0ca" strokeOpacity={relaxed ? ".53" : ".74"} strokeLinecap="round" strokeWidth="1.4" />
      {relaxed ? null : <path d="m312 225-10 2m12 10-9 5m17 3-3 11m42-29 9-3m-11 16 9 4"
        fill="none" stroke="#a83c32" strokeWidth="1.8" strokeLinecap="round" />}
      <path d={relaxed ? "M401 232q-9 0-18 1 8 6 17 6" : "M401 230q-9 2-17 1"} fill="none" stroke="#97614d" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}
