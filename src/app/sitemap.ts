import { commercialEventPath, commercialEvents } from "@/data/commercial-events";
import { blogArticles } from "@/data/blog-articles";
import { catalog } from "@/data/catalog";
import { allGuides } from "@/data/guides";
import { resolveSedes } from "@/data/sedes";
import { legalDocs, site } from "@/data/site";
import { especialidades } from "@/data/taxonomy";
import { needPages, zonePages } from "@/lib/hubs";
import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "",
    "/sobre-luvania",
    "/tratamientos",
    "/blog",
    "/promociones",
    "/sedes",
    "/franquicias",
    "/pqrs",
    "/experiencias",
    "/recorridos/caida-del-cabello",
    "/recorridos/abdomen",
    ...resolveSedes().map((sede) => `/sedes/${sede.slug}`),
    ...especialidades.map((item) => `/especialidades/${item.slug}`),
    ...zonePages.map((zone) => `/zonas/${zone.slug}`),
    ...needPages.map((need) => `/necesidades/${need.slug}`),
    ...catalog.filter((item) => item.status === "VERIFIED").map((item) => `/tratamientos/${item.slug}`),
    ...legalDocs.map((doc) => doc.href),
  ];
  const guides = allGuides()
    .filter((guide) => guide.medicalReview === "aprobado")
    .map((guide) => ({
      url: `${site.url}/tratamientos/${guide.slug}/guia`,
      ...(guide.cover ? { images: [new URL(guide.cover.src, site.url).href] } : {}),
    }));
  const editorial = blogArticles.map((article) => ({
    url: `${site.url}/blog/${article.slug}`,
    images: [new URL(article.image.src, site.url).href],
  }));
  const activities = commercialEvents.map((event) => ({
    url: new URL(commercialEventPath(event.slug), site.url).href,
    images: [new URL(event.image, site.url).href],
  }));
  const gift = {
    url: `${site.url}/regala-luvania`,
    images: [new URL("/images/eventos/regala-luvania.webp", site.url).href],
  };
  return [...paths.map((path) => ({ url: `${site.url}${path}` })), ...editorial, ...guides, ...activities, gift];
}
