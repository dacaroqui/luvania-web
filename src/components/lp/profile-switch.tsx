import type { DensityStyle } from "@/lib/simulation/provider";

const profiles = [
  { style: "masculino", label: "Soy hombre", path: "M5 13c-1-6 2-9 7-9s8 3 7 9M7 12q1 7 5 7t5-7M6 11l4-3 7 3" },
  { style: "femenino", label: "Soy mujer", path: "M8 12q0 7 4 7t4-7M6 18c0-6-1-14 6-14s6 8 6 14M7 11q3-1 5-4 2 3 5 4" },
] as const;

export function ProfileSwitch({ style, onChange, disabled }: {
  style: DensityStyle;
  onChange: (style: DensityStyle) => void;
  disabled?: boolean;
}) {
  return (
    <div className="hair-style-picker" role="group" aria-label="Perfil para comparar">
      {profiles.map((profile) => (
        <button key={profile.style} type="button" disabled={disabled} aria-pressed={style === profile.style}
          onClick={() => onChange(profile.style)}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d={profile.path} /></svg>
          {profile.label}
        </button>
      ))}
    </div>
  );
}
