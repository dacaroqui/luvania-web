import { Breadcrumbs, breadcrumbLd } from "@/components/breadcrumbs";
import { CampaignMonthCalendar } from "@/components/campaign-month-calendar";
import { CommercialEventDates } from "@/components/commercial-calendar";
import { JsonLd } from "@/components/json-ld";
import { commercialEventPath, commercialEvents } from "@/data/commercial-events";
import { resolveSedes } from "@/data/sedes";
import { site } from "@/data/site";
import { waLink } from "@/lib/format";
import { clampMeta, pageMeta } from "@/lib/seo";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

type PageProps = { params: Promise<{ slug: string }> };

const shortDate = new Intl.DateTimeFormat("es-CO", { day: "numeric", month: "short", timeZone: "UTC" });

export function generateStaticParams() {
  return commercialEvents.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const event = commercialEvents.find((item) => item.slug === slug);
  if (!event) notFound();

  return pageMeta({
    title: `${event.name} en Bogotá | Luvania`,
    description: clampMeta(event.summary),
    path: commercialEventPath(event.slug),
    image: event.image,
    imageAlt: event.imageAlt,
  });
}

export default async function CommercialEventPage({ params }: PageProps) {
  const { slug } = await params;
  const event = commercialEvents.find((item) => item.slug === slug);
  if (!event) notFound();

  const path = commercialEventPath(event.slug);
  const whatsappKeyword = event.whatsappKeyword;
  const featuredOffers = event.schedule?.flatMap((period) => (
    period.image ? [{ ...period, image: period.image }] : []
  )) ?? [];
  const crumbs = [
    { name: "Promociones", href: "/promociones" },
    { name: event.name, href: path },
  ];

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:py-10">
      <Breadcrumbs items={crumbs} />
      <JsonLd data={breadcrumbLd(crumbs)} />
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "WebPage",
        name: event.name,
        description: event.summary,
        url: new URL(path, site.url).href,
        image: new URL(event.image, site.url).href,
        inLanguage: "es-CO",
      }} />
      <article className="commercial-event-detail">
        <header className="commercial-event-hero">
          <div>
            <p className="commercial-event-date"><CommercialEventDates event={event} /> · Bogotá</p>
            <h1 className="display">{event.name}</h1>
            <p className="commercial-event-intro">{event.summary}</p>
            {event.hours && <p className="commercial-event-hours">{event.hours}</p>}
            <Link className="commercial-event-cta" href={whatsappKeyword ? "#consultar-con-tu-sede" : "/sedes"}>
              {whatsappKeyword ? "Consultar por WhatsApp" : "Consultar con una sede"}
            </Link>
          </div>
          {featuredOffers.length ? (
            <div className="commercial-event-featured">
              <ul aria-label="Promociones por fecha">
                {featuredOffers.map((period) => (
                  <li className="commercial-event-feature" key={period.start}>
                    <div className="commercial-event-feature-image">
                      <Image
                        src={period.image}
                        alt={period.imageAlt ?? ""}
                        fill
                        loading="eager"
                        sizes="(max-width: 767px) 29vw, 175px"
                      />
                    </div>
                    <p className="commercial-event-feature-date">{shortDate.formatRange(new Date(period.start), new Date(period.end))}</p>
                    <p className="commercial-event-feature-title">{period.title}</p>
                  </li>
                ))}
              </ul>
              <p className="commercial-event-feature-note">Imágenes ilustrativas. Consulta los tratamientos participantes con tu sede.</p>
            </div>
          ) : (
            <div className="commercial-event-hero-image">
              <Image src={event.image} alt={event.imageAlt} fill priority sizes="(max-width: 767px) 92vw, 550px" />
            </div>
          )}
        </header>
        {event.purchaseBenefit && (
          <aside aria-labelledby="campaign-purchase-benefit" className="mt-5 rounded-2xl border border-line bg-cream px-5 py-4">
            <h2 id="campaign-purchase-benefit" className="display text-2xl">Obsequio sorpresa</h2>
            <p className="mt-1 text-sm leading-6 text-mute">{event.purchaseBenefit}</p>
          </aside>
        )}
        {event.schedule?.length ? (
          <CampaignMonthCalendar
            start={event.start}
            schedule={event.schedule}
            contactHref={whatsappKeyword ? "#consultar-con-tu-sede" : "/sedes"}
          />
        ) : null}
        <div className="commercial-event-body">
          <section>
            <h2 className="display">En qué consiste</h2>
            <p>{event.description}</p>
          </section>
          <section>
            <h2 className="display">Cómo participar</h2>
            <ol>{event.participation.map((step) => <li key={step}>{step}</li>)}</ol>
          </section>
          <section>
            <h2 className="display">{event.question.title}</h2>
            <p>{event.question.answer}</p>
          </section>
          {whatsappKeyword && (
            <section id="consultar-con-tu-sede" className="scroll-mt-24">
              <h2 className="display">Consulta con tu sede</h2>
              <p>Elige una sede. El mensaje de WhatsApp incluye el código <strong>{whatsappKeyword}</strong>.</p>
              <ul className="commercial-event-branches">
                {resolveSedes().map((sede) => (
                  <li key={sede.slug}>
                    <a
                      className="commercial-event-branch"
                      href={waLink(sede.whatsapp, `Hola, quiero consultar por la actividad "${event.name}" en la sede ${sede.name}. Código: ${whatsappKeyword}.`)}
                      aria-label={`Consultar con la sede ${sede.name} por WhatsApp`}
                    >
                      <span className="commercial-event-branch-photo">
                        <Image src={sede.photo} alt="" fill sizes="(max-width: 639px) 44vw, 180px" />
                      </span>
                      <span className="commercial-event-branch-copy">
                        <strong>{sede.name}</strong>
                        <span>WhatsApp <span aria-hidden="true">↗</span></span>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          )}
          <Link className="commercial-event-back" href="/promociones#calendario-comercial">Ver todas las actividades</Link>
        </div>
      </article>
    </main>
  );
}
