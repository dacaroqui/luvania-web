import { flags } from "@/lib/flags";

export function BookingReward({ detail }: { detail: string }) {
  return (
    <div className="vx-booking-reward">
      <svg viewBox="0 0 56 56" width="52" height="52" fill="none" aria-hidden="true">
        <path d="M13 28h30v19a3 3 0 0 1-3 3H16a3 3 0 0 1-3-3V28Z" fill="#F9E0AA" stroke="#713922" strokeWidth="1.6" />
        <rect x="10" y="22" width="36" height="9" rx="2" fill="#FFEBC0" stroke="#713922" strokeWidth="1.6" />
        <path d="M25 22h6v28h-6z" fill="#B65642" />
        <path d="M28 22c-2-7-4-10-8-10-6 0-6 10 8 10Zm0 0c2-7 4-10 8-10 6 0 6 10-8 10Z" stroke="#873D2C" strokeWidth="2" strokeLinejoin="round" />
        <path d="M9 9v8m-4-4h8m34-8v8m-4-4h8m-2 26v6m-3-3h6" stroke="#A4562C" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
      <p><strong>Glow facial de regalo{flags.publicPrices ? " + 20 % de descuento" : ""}</strong><span>{detail}</span></p>
    </div>
  );
}
