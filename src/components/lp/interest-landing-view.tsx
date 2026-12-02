import { BookButton } from "@/components/book-button";
import { LogoLockup } from "@/components/logo-lockup";
import { OfferCard, isPublishedOffer } from "@/components/offer-card";
import { capillaryOverview } from "@/data/landings/caida-del-cabello";
import type { InterestLanding } from "@/data/landings/types";
import { offerIsExpired, offers } from "@/data/offers";
import type { Treatment } from "@/data/types";
import Link from "next/link";
import { InterestVisual } from "./interest-visual";

const sharedFaq = {
  q: "¿Puedo elegir más de un área al agendar?",
  a: "Sí. Marca las áreas que quieras conversar. Luego elige entre valoración presencial y virtual. Para la presencial puedes indicar tu sede, fecha y hora preferidas, y la sede confirmará la cita.",
};

export function InterestLandingView({ interest, treatment }: { interest: InterestLanding; treatment?: Treatment }) {
  const booking = { tratamiento: interest.interest, tratamientoId: treatment?.slug, necesidad: interest.slug };
  const faqs = [...interest.faqs, sharedFaq];
  const relevant = new Set(treatment ? [treatment.slug, ...treatment.related] : []);
  const promos = offers.filter((offer) => relevant.has(offer.treatmentSlug) && isPublishedOffer(offer) && !offerIsExpired(offer));
  const cards = [
    { ...capillaryOverview[0], text: interest.review },
    { ...capillaryOverview[1], text: interest.benefit },
    { ...capillaryOverview[2], title: "Áreas de interés", text: new Intl.ListFormat("es-CO").format(
      interest.areas.filter((area) => !area.startsWith("Todas "))
    ) + "." },
  ];

  return (
    <main className="ficha lp-ficha lp-capilar lp-interest">
      <section className="ficha-hero lp-capillary-hero" data-tone="cream">
        <div className="ficha-hero-grid">
          <div className="ficha-hero-copy">
            <div className="lp-capillary-brand" role="img" aria-label="Luvania"><LogoLockup /></div>
            <p className="ficha-kicker">{interest.interest} · Bogotá</p>
            <h1 className="display">{interest.heroTitle}</h1>
            <p className="ficha-summary">{interest.intro}</p>
            <div className="ficha-hero-actions"><BookButton {...booking}>Agendar valoración</BookButton></div>
          </div>
          <InterestVisual interest={interest} />
        </div>
      </section>

      <section className="lp-hair-overview lp-capillary-overview" aria-labelledby="valoracion-detalle">
        <h2 id="valoracion-detalle" className="display">Así es tu valoración</h2>
        <div className="lp-capillary-cards">
          {cards.map(({ id, title, text, icon }) => (
            <section key={id} id={id} className="lp-capillary-card">
              <span className="lp-capillary-card-icon"><svg viewBox="0 0 24 24" aria-hidden="true"><path d={icon} /></svg></span>
              <h3 className="display">{title}</h3>
              <p>{text}</p>
            </section>
          ))}
        </div>
        <div className="lp-capillary-overview-cta"><BookButton {...booking}>Agendar valoración</BookButton></div>
      </section>

      <div className="lp-detail">
        <section id="preguntas" className="ficha-block lp-capillary-faq">
          <h2 className="display">Preguntas frecuentes</h2>
          <div className="ficha-faqs">
            {faqs.map(({ q, a }) => (
              <details key={q} className="ficha-faq"><summary>{q}</summary><p>{a}</p></details>
            ))}
          </div>
          {interest.source ? <p className="lp-capillary-faq-source"><a href={interest.source}>Consultar fuente clínica</a></p> : null}
        </section>
        {treatment ? <p className="lp-ficha-link"><Link href={`/tratamientos/${treatment.slug}`}>Ver la ficha de {treatment.name}</Link></p> : null}
      </div>

      {promos.length ? (
        <section className="lp-split is-promos" aria-labelledby="promos">
          <div className="lp-split-copy">
            <h2 id="promos" className="display">Promociones vigentes</h2>
            <p>Consulta el precio publicado y las condiciones de la oferta en tu sede.</p>
          </div>
          <ul className="lp-promos">{promos.map((offer) => <OfferCard key={offer.slug} offer={offer} />)}</ul>
        </section>
      ) : null}
    </main>
  );
}
