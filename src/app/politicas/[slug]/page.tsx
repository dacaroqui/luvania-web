import { Breadcrumbs, breadcrumbLd } from "@/components/breadcrumbs";
import { JsonLd } from "@/components/json-ld";
import { legalDocs, site } from "@/data/site";
import { clampMeta, pageMeta } from "@/lib/seo";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

const pages = {
  "datos-personales": {
    doc: legalDocs[0],
    title: "Tratamiento de datos personales | Luvania",
    description: "Copia de la política de privacidad y tratamiento de datos personales publicada anteriormente por Luvania.",
  },
  "cambios-y-devoluciones": {
    doc: legalDocs[1],
    title: "Cambios y devoluciones | Luvania",
    description: "Copia de la política de cambios y devoluciones publicada anteriormente por Luvania.",
  },
} as const;

type Params = { slug: string };

export function generateStaticParams() {
  return Object.keys(pages).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const page = pages[slug as keyof typeof pages];
  if (!page) return {};
  return pageMeta({ title: page.title, description: clampMeta(page.description), path: page.doc.href });
}

export default async function PoliticaPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const page = pages[slug as keyof typeof pages];
  if (!page) notFound();
  const crumbs = [{ name: page.doc.title, href: page.doc.href }];
  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <JsonLd data={breadcrumbLd(crumbs)} />
      <Breadcrumbs items={crumbs} />
      <h1 className="display mt-6 text-5xl">{page.doc.title}</h1>
      <p className="mt-4 leading-7">Esta copia corresponde al documento publicado anteriormente por Luvania.</p>
      <p className="mt-6">
        <a className="font-bold underline decoration-coral underline-offset-4" href={page.doc.pdf}>
          Abrir documento original (PDF)
        </a>
      </p>
      <p className="mt-6 leading-7">
        Para confirmar la vigencia del documento o resolver una duda, escribe a{" "}
        <a className="font-bold underline decoration-coral underline-offset-4" href={`mailto:${site.email}`}>
          {site.email}
        </a>
        .
      </p>
    </main>
  );
}
