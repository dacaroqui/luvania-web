import { offerExclusiveSedes, offerIsExpired, offerMatchesSede, offers, resolvedPrice } from "./offers";
import { flags } from "@/lib/flags";
import { getTreatment } from "./index";
import { purchaseTerms, type TipoPrecio } from "./purchase";

export type ShopProduct = {
  id: string;
  nombre: string;
  slug: string;
  imagen?: string;
  precio: number | null;
  precioAntes: number | null;
  descuento: number | null;
  disponibleOnline: boolean;
  requiereValoracion: boolean;
  tipoPrecio: TipoPrecio;
  moneda: "COP";
  vencida: boolean;
  soloEn: string[];
};

export function shopProducts(sede?: string | null): ShopProduct[] {
  return offers.filter((offer) => offerMatchesSede(offer, sede ?? null)).map((offer) => {
    const terms = purchaseTerms(offer.treatmentSlug);
    const money = flags.publicPrices ? resolvedPrice(offer, sede) : null;
    const vencida = offerIsExpired(offer);
    const precioAntes = !money || money.suspicious || money.priceBefore <= money.priceNow ? null : money.priceBefore;
    return {
      id: offer.treatmentSlug,
      nombre: offer.name,
      slug: offer.treatmentSlug,
      imagen: getTreatment(offer.treatmentSlug)?.image,
      precio: money?.priceNow ?? null,
      precioAntes,
      descuento: money && precioAntes ? Math.round((1 - money.priceNow / precioAntes) * 100) : null,
      disponibleOnline: terms.disponibleOnline && !vencida,
      requiereValoracion: terms.requiereValoracion,
      tipoPrecio: terms.tipoPrecio,
      moneda: "COP",
      vencida,
      soloEn: offerExclusiveSedes(offer),
    };
  });
}

export function canPurchase(product: ShopProduct) {
  return product.disponibleOnline && !product.vencida;
}

export function shopProduct(slug: string, sede?: string | null) {
  return shopProducts(sede).find((item) => item.slug === slug);
}
