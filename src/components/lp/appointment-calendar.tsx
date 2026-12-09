import { dateFor } from "@/lib/agenda/branch-hours";
import { flags } from "@/lib/flags";
import { useState } from "react";
import { BookingReward } from "./booking-reward";

const monthFormat = new Intl.DateTimeFormat("es-CO", { month: "long", year: "numeric", timeZone: "UTC" });
const dayFormat = new Intl.DateTimeFormat("es-CO", { dateStyle: "full", timeZone: "UTC" });
const shortDayFormat = new Intl.DateTimeFormat("es-CO", { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" });
const pesos = new Intl.NumberFormat("es-CO", { style: "currency", currency: "COP", maximumFractionDigits: 0 });
const weekdays = ["L", "M", "X", "J", "V", "S", "D"];

export function AppointmentCalendar({ view, dates, day, onDay, times, time, onTime, preferred = false, branchName, today, offerDays = [], programPrice, directBooking = false }: {
  view: "fecha" | "hora";
  dates: string[];
  day: string | null;
  onDay: (date: string) => void;
  times: { id: string; label: string }[];
  time?: string | null;
  onTime: (id: string) => void;
  preferred?: boolean;
  branchName?: string;
  today?: string;
  offerDays?: string[];
  directBooking?: boolean;
  programPrice?: { name: string; cash: number; financed?: number };
}) {
  const [visibleMonth, setVisibleMonth] = useState<string>();
  const months = [...new Set(dates.map((date) => date.slice(0, 7)))].sort();
  const month = visibleMonth && months.includes(visibleMonth)
    ? visibleMonth : day && months.includes(day.slice(0, 7)) ? day.slice(0, 7) : months[0];
  if (!month) return <p>No hay fechas publicadas en este momento.</p>;

  const monthIndex = months.indexOf(month);
  const first = dateFor(`${month}-01`);
  const days = new Date(Date.UTC(first.getUTCFullYear(), first.getUTCMonth() + 1, 0)).getUTCDate();
  const offset = (first.getUTCDay() + 6) % 7;
  const selected = day ? shortDayFormat.format(dateFor(day)) : "";
  const monthHasOffer = offerDays.some((date) => date.startsWith(month));
  const hasSelectedOffer = Boolean(day && offerDays.includes(day));

  return (
    <div className="vx-booking-calendar">
      {view === "fecha" ? (
        <fieldset className="vx-field" aria-label={preferred ? "Fecha preferida" : directBooking ? "Fecha de la cita" : "Fecha de la videollamada"}>
          {monthHasOffer && <BookingReward detail="Elige una fecha verde y recibe tu Glow facial el día de tu cita." />}
          <div className="vx-calendar">
            <div className="vx-calendar-month">
              <button type="button" aria-label="Mes anterior" disabled={monthIndex === 0}
                onClick={() => setVisibleMonth(months[monthIndex - 1])}>‹</button>
              <strong aria-live="polite">{monthFormat.format(first)}</strong>
              <button type="button" aria-label="Mes siguiente" disabled={monthIndex === months.length - 1}
                onClick={() => setVisibleMonth(months[monthIndex + 1])}>›</button>
            </div>
            <div className="vx-calendar-days">
              {weekdays.map((label, index) => <span key={index} aria-hidden="true">{label}</span>)}
              {Array.from({ length: offset }, (_, index) => <span key={`empty-${index}`} aria-hidden="true" />)}
              {Array.from({ length: days }, (_, index) => {
                const number = index + 1;
                const date = `${month}-${String(number).padStart(2, "0")}`;
                const available = dates.includes(date);
                const hasOffer = available && offerDays.includes(date);
                return (
                  <button key={date} type="button"
                    aria-label={dayFormat.format(dateFor(date)) + (hasOffer ? (flags.publicPrices ? ", 20 % de descuento más un Glow facial de regalo" : ", Glow facial de regalo") : "")}
                    disabled={!available} aria-pressed={date === day} aria-current={date === today ? "date" : undefined}
                    className={hasOffer ? "vx-calendar-offer-day" : undefined} onClick={() => onDay(date)}>
                    {number}
                    {hasOffer && <small aria-hidden="true">{flags.publicPrices ? "−20 %" : "Glow"}</small>}
                  </button>
                );
              })}
            </div>
          </div>
          {today && (
            <ul className="vx-calendar-legend" aria-label="Colores del calendario">
              {monthHasOffer && <li data-tone="offer">{flags.publicPrices ? "20 % menos + Glow facial" : "Glow facial de regalo"}</li>}
              <li data-tone="regular">{flags.publicPrices ? "Tarifa regular" : "Disponible"}</li>
              <li data-tone="unavailable">Sin horarios</li>
            </ul>
          )}
          {programPrice && (
            <details className="vx-optional">
              <summary>Ver precio de referencia del tratamiento</summary>
              <p className="vx-question-help"><strong>{programPrice.name}</strong> · {pesos.format(programPrice.cash)} de contado{programPrice.financed ? ` · ${pesos.format(programPrice.financed)} financiado` : ""}. La sede confirma el precio y las promociones aplicables.</p>
            </details>
          )}
        </fieldset>
      ) : day ? (
        <fieldset className="vx-field vx-calendar-times" aria-label={preferred ? "Hora preferida" : "Horarios disponibles"}>
          <p className="vx-booking-context">
            {branchName && <><strong>{branchName}</strong><span aria-hidden="true">·</span></>}
            <time dateTime={day}>{selected}</time>
            {!preferred && <span>· Hora de Bogotá</span>}
          </p>
          {hasSelectedOffer && <BookingReward detail={directBooking ? "Confirma tu cita y recibe tu Glow facial al llegar." : "Confirma por WhatsApp y reclama tu regalo al llegar."} />}
          {times.length ? (
            <div className="vx-time-grid">
              {times.map(({ id, label }) => (
                <button key={id} type="button" aria-pressed={id === time} onClick={() => onTime(id)}>{label}</button>
              ))}
            </div>
          ) : <p>{directBooking ? "No quedan cupos ese día. Vuelve al calendario para elegir otra fecha." : "La sede te confirmará el horario de esa fecha."}</p>}
          {preferred && times.length > 0 && !hasSelectedOffer && (
            <p className="vx-question-help">La sede confirma tu horario por WhatsApp.</p>
          )}
        </fieldset>
      ) : null}
    </div>
  );
}
