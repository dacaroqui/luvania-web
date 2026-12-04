import { Breadcrumbs, breadcrumbLd } from "@/components/breadcrumbs";
import { CommercialEventDates } from "@/components/commercial-calendar";
import { JsonLd } from "@/components/json-ld";
import { commercialEventPath, commercialEvents } from "@/data/commercial-events";
import { site } from "@/data/site";
import { clampMeta, pageMeta } from "@/lib/seo";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

type PageProps = { params: Promise<{ slug: string }> };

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
            <Link className="commercial-event-cta" href="/sedes">Consultar con una sede</Link>
          </div>
          <div className="commercial-event-hero-image">
            <Image src={event.image} alt={event.imageAlt} fill priority sizes="(max-width: 767px) 92vw, 550px" />
          </div>
        </header>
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
          <Link className="commercial-event-back" href="/promociones#calendario-comercial">Ver todas las actividades</Link>
        </div>
      </article>
    </main>
  );
}
