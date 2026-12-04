const commercialEvents = [
  { name: "Madrugón", start: "2026-12-07", end: "2026-12-08" },
  { name: "Fuerzas Militares", start: "2026-12-12" },
  { name: "Novenas / Primatón", start: "2026-12-14", end: "2026-12-25" },
];

const monthFormat = new Intl.DateTimeFormat("es-CO", {
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

export function CommercialCalendar() {
  return (
    <section className="commercial-calendar" id="calendario-comercial" aria-labelledby="commercial-calendar-title">
      <h2 id="commercial-calendar-title" className="display">Calendario comercial</h2>
      <p>{monthFormat.format(new Date(commercialEvents[0].start))}</p>
      <ul>
        {commercialEvents.map(({ name, start, end }) => (
          <li key={name}>
            <span className="commercial-calendar-date" aria-label={end ? `Del ${Number(start.slice(-2))} al ${Number(end.slice(-2))}` : `Día ${Number(start.slice(-2))}`}>
              <time dateTime={start}>{Number(start.slice(-2))}</time>
              {end && <><span aria-hidden="true">–</span><time dateTime={end}>{Number(end.slice(-2))}</time></>}
            </span>
            <h3>{name}</h3>
          </li>
        ))}
      </ul>
    </section>
  );
}
