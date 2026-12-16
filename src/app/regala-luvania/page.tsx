import { Breadcrumbs, breadcrumbLd } from "@/components/breadcrumbs";
import { JsonLd } from "@/components/json-ld";
import { resolveSedes } from "@/data/sedes";
import { waLink } from "@/lib/format";
import { pageMeta } from "@/lib/seo";
import Image from "next/image";
import Link from "next/link";

export const metadata = pageMeta({
  title: "Regala Luvania | Bono de regalo de Navidad en Bogotá",
  description: "Solicita un bono de regalo de Navidad de Luvania. Elige tu sede en Bogotá y consulta por WhatsApp el valor, los tratamientos y la entrega.",
  path: "/regala-luvania",
  image: "/images/eventos/regala-luvania.webp",
  imageAlt: "Un regalo de Navidad en tonos coral y marfil",
});

export default function RegalaLuvaniaPage() {
  const branches = resolveSedes();
  const crumbs = [
    { name: "Promociones", href: "/promociones" },
    { name: "Regala Luvania", href: "/regala-luvania" },
  ];

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:py-10">
      <Breadcrumbs items={crumbs} />
      <JsonLd data={breadcrumbLd(crumbs)} />
      <div className="gift-voucher-hero">
        <div className="gift-voucher-copy">
          <h1 className="display">Regala Luvania</h1>
          <p className="gift-voucher-intro">Un bono de regalo de Navidad para alguien especial.</p>
          <p>Acuerda el bono con tu sede por WhatsApp. Cuando el equipo confirme el pago, recibirás un enlace para escribir el nombre de quien lo recibe y descargar o compartir tu tarjeta.</p>
          <a className="commercial-event-cta" href="#solicitar-bono">Solicitar bono de regalo</a>
        </div>
        <div className="gift-voucher-art">
          <Image src="/images/eventos/regala-luvania.webp" alt="" fill priority sizes="(max-width: 767px) 90vw, 560px" />
          <div className="gift-voucher-card" aria-hidden="true">
            <Image src="/brand/luvania-logo.png" alt="" width={600} height={247} />
            <span className="display">Bono de regalo</span>
            <span>Navidad</span>
          </div>
        </div>
      </div>
      <section id="solicitar-bono" className="gift-voucher-request" aria-labelledby="gift-request-title">
        <h2 className="display" id="gift-request-title">Elige tu sede</h2>
        <p>Escríbenos por WhatsApp para consultar el valor, las opciones y la entrega del bono.</p>
        <ul>
          {branches.flatMap((branch) => branch.whatsapp ? (
            <li key={branch.slug}>
              <a href={waLink(branch.whatsapp, `Hola, Luvania ${branch.name}. Quiero solicitar un bono de regalo de Navidad de Regala Luvania. ¿Me cuentan qué opciones y valores tienen y cómo puedo recibirlo? Gracias.`)}
                target="_blank" rel="noopener noreferrer" aria-label={`Solicitar bono por WhatsApp en ${branch.name}`}>
                <strong>{branch.name}</strong>
                <span>Solicitar por WhatsApp <span aria-hidden="true">↗</span></span>
              </a>
            </li>
          ) : [])}
        </ul>
        <Link className="commercial-event-back" href="/promociones">Ver promociones y actividades</Link>
      </section>
    </main>
  );
}
