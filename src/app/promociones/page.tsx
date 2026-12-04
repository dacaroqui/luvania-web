import { CommercialCalendar } from "@/components/commercial-calendar";
import { BookButton } from "@/components/book-button";
import { Breadcrumbs, breadcrumbLd } from "@/components/breadcrumbs";
import { JsonLd } from "@/components/json-ld";
import { PromosBrowser } from "@/components/promos-browser";
import { clampMeta, pageMeta } from "@/lib/seo";
import Image from "next/image";
import Link from "next/link";

export const metadata = pageMeta({
  title: "Promociones de tratamientos estéticos | Luvania",
  description:
    clampMeta("Ofertas de tratamientos en Luvania, con el precio de referencia y el precio actual. Sujetas a valoración y vigencia."),
  path: "/promociones",
});

export default function PromocionesPage() {
  const crumbs = [{ name: "Promociones", href: "/promociones" }];
  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      <JsonLd data={breadcrumbLd(crumbs)} />
      <Breadcrumbs items={crumbs} />
      <h1 className="display mt-6 text-5xl sm:text-6xl">Promociones</h1>
      <p className="mt-4 max-w-2xl text-lg leading-8 text-mute">
        Precios de referencia del 17 de noviembre de 2026. Elige la sede, agrega al carrito y cierra el pedido por WhatsApp.
      </p>
      <a className="commercial-event-back mt-3 inline-block" href="#calendario-comercial">Ver calendario comercial</a>
      <Link href="/regala-luvania" className="gift-promotion">
        <span className="gift-promotion-copy">
          <strong className="display">Regala Luvania</strong>
          <span>Bono de regalo de Navidad</span>
          <span className="commercial-event-link">Solicitar bono <span aria-hidden="true">↗</span></span>
        </span>
        <span className="gift-promotion-photo">
          <Image src="/images/eventos/regala-luvania.webp" alt="" fill sizes="(max-width: 639px) 45vw, 420px" />
        </span>
      </Link>
      <div className="mt-8">
        <PromosBrowser />
      </div>
      <CommercialCalendar />
      <BookButton className="mt-10 min-h-12 rounded-full bg-coral px-5 text-sm font-bold">
        Agendar valoración
      </BookButton>
    </main>
  );
}
