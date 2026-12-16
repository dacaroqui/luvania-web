"use client";

import type { CommercialEvent } from "@/data/commercial-events";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import styles from "./campaign-month-calendar.module.css";

type Schedule = NonNullable<CommercialEvent["schedule"]>;

const monthFormat = new Intl.DateTimeFormat("es-CO", { month: "long", year: "numeric", timeZone: "UTC" });
const dayFormat = new Intl.DateTimeFormat("es-CO", {
  weekday: "long", day: "numeric", month: "long", timeZone: "UTC",
});

export function CampaignMonthCalendar({
  start,
  schedule,
  contactHref,
}: {
  start: string;
  schedule: Schedule;
  contactHref: string;
}) {
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [hasEntered, setHasEntered] = useState(false);
  const daysRef = useRef<HTMLDivElement>(null);
  const month = start.slice(0, 7);
  const first = new Date(`${month}-01`);
  const dayCount = new Date(Date.UTC(first.getUTCFullYear(), first.getUTCMonth() + 1, 0)).getUTCDate();
  const selectedPeriod = selectedDate
    ? schedule.findIndex(({ start, end }) => start <= selectedDate && end >= selectedDate)
    : -1;
  const benefit = schedule[selectedPeriod];
  const doors = Array.from({ length: dayCount }, (_, index) => {
    const day = index + 1;
    const date = `${month}-${String(day).padStart(2, "0")}`;
    return { day, date, period: schedule.findIndex(({ start, end }) => start <= date && end >= date) };
  }).filter(({ period }) => period >= 0);

  useEffect(() => {
    if (!daysRef.current || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio < .25) return;
      setHasEntered(true);
      observer.disconnect();
    }, { threshold: 0.25 });
    observer.observe(daysRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className={styles.calendar} aria-labelledby="campaign-calendar-title">
      <div className={styles.heading}>
        <div>
          <p className={styles.eyebrow}>Programación navideña</p>
          <h2 className="display" id="campaign-calendar-title">Calendario de beneficios</h2>
          <p>Abre el regalo de cada fecha para descubrir el beneficio del día.</p>
        </div>
        <span className={styles.star} aria-hidden="true">✧</span>
      </div>
      <div className={styles.layout}>
        <div className={styles.month}>
          <h3 className="display">{monthFormat.format(first)}</h3>
          <div
            aria-label="Regalos de las fechas de la Primatón"
            className={styles.doors}
            data-entered={hasEntered}
            ref={daysRef}
            role="group"
          >
            {doors.map(({ day, date, period }) => (
              <button
                aria-controls="campaign-door-detail"
                aria-label={`Abrir regalo del ${dayFormat.format(new Date(date))}`}
                aria-pressed={selectedDate === date}
                className={styles.door}
                data-tone={period % 3}
                key={date}
                onClick={() => setSelectedDate(date)}
                type="button"
              >
                <span aria-hidden="true" className={styles.doorOpening}>✧</span>
                <span aria-hidden="true" className={styles.doorFace} />
                <span aria-hidden="true" className={styles.doorMark}>✦</span>
                <span className={styles.doorNumber}>{day}</span>
                <span className={styles.doorAction}>{selectedDate === date ? "Abierto" : "Abrir"}</span>
                {selectedDate === date && (
                  <span aria-hidden="true" className={styles.burst}>
                    <span /><span /><span /><span />
                  </span>
                )}
              </button>
            ))}
          </div>
          <ul className={styles.legend} aria-label="Tipos de beneficios">
            {schedule.map((period, index) => (
              <li key={period.start} data-tone={index % 3}>{period.title}</li>
            ))}
          </ul>
        </div>
        <section
          aria-label="Beneficio del día"
          className={styles.detail}
          data-tone={selectedPeriod >= 0 ? selectedPeriod % 3 : undefined}
          id="campaign-door-detail"
        >
          <div className={styles.detailMain}>
            {benefit?.image ? (
              <div aria-hidden="true" className={styles.detailMedia} key={benefit.image}>
                <Image src={benefit.image} alt="" fill sizes="(max-width: 739px) 90vw, 430px" />
              </div>
            ) : null}
            <div aria-live="polite" aria-atomic="true">
              <div className={styles.detailContent} key={selectedDate ?? "closed"}>
                <p className={styles.eyebrow}>Beneficio del día</p>
                {selectedDate && benefit ? (
                  <>
                    <time className={styles.date} dateTime={selectedDate}>{dayFormat.format(new Date(selectedDate))}</time>
                    <h3 className="display">{benefit.title}</h3>
                    <p>{benefit.detail}</p>
                  </>
                ) : (
                  <div className={styles.detailIntro}>
                    <span aria-hidden="true" className={styles.detailMark}>✧</span>
                    <h3 className="display">Un regalo por descubrir</h3>
                    <p>Elige una fecha del calendario para revelar la promoción disponible.</p>
                  </div>
                )}
              </div>
            </div>
          </div>
          <a className={styles.contact} href={contactHref}>Consultar por WhatsApp <span aria-hidden="true">↗</span></a>
        </section>
      </div>
      <noscript>
        <ul className={styles.fallback}>
          {schedule.map((period) => (
            <li key={period.start}>
              <strong>{dayFormat.format(new Date(period.start))} al {dayFormat.format(new Date(period.end))}: </strong>
              {period.detail}
            </li>
          ))}
        </ul>
      </noscript>
    </section>
  );
}
