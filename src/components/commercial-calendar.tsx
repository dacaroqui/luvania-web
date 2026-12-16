import { commercialEventPath, commercialEvents, type CommercialEvent } from "@/data/commercial-events";
import Image from "next/image";
import Link from "next/link";

const fullDate = new Intl.DateTimeFormat("es-CO", {
  day: "numeric", month: "long", year: "numeric", timeZone: "UTC",
});
const shortDate = new Intl.DateTimeFormat("es-CO", {
  day: "numeric", month: "long", timeZone: "UTC",
});

export function CommercialEventDates({ event }: { event: Pick<CommercialEvent, "start" | "end"> }) {
  const start = new Date(event.start);
  return event.end ? (
    <span>Del <time dateTime={event.start}>{shortDate.format(start)}</time> al <time dateTime={event.end}>{fullDate.format(new Date(event.end))}</time></span>
  ) : <time dateTime={event.start}>{fullDate.format(start)}</time>;
}

export function CommercialCalendar() {
  return (
    <section className="commercial-calendar" id="calendario-comercial" aria-labelledby="commercial-calendar-title">
      <h2 id="commercial-calendar-title" className="display">Calendario comercial</h2>
      <ul className="commercial-calendar-list">
        {commercialEvents.map((event) => (
          <li key={event.slug}>
            <Link className="commercial-event-card" href={commercialEventPath(event.slug)}>
              <div className="commercial-event-image">
                <Image src={event.image} alt="" fill sizes="(max-width: 639px) 90vw, (max-width: 1024px) 33vw, 365px" />
              </div>
              <div className="commercial-event-copy">
                <p className="commercial-event-date"><CommercialEventDates event={event} /></p>
                <h3 className="display">{event.name}</h3>
                <p>{event.summary}</p>
                <span className="commercial-event-link" aria-hidden="true">Ver actividad <span>↗</span></span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
