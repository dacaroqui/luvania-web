export function agendaMessage(input: { sede: string; tratamiento: string; url: string; promo?: string | null; areas?: string[]; preferencia?: { fecha: string; hora?: string } | null }) {
  const preference = input.preferencia;
  const requested = preference ? ` Fecha preferida: ${preference.fecha}${preference.hora ? ` a las ${preference.hora} (hora de Bogotá)` : ""}, por confirmar con la sede.` : "";
  const areas = input.areas?.length ? ` Áreas de interés: ${input.areas.join(", ")}.` : "";
  const offer = input.promo ? ` Quiero confirmar si mi fecha aplica para ${input.promo}.` : "";
  return `Quiero agendar una valoración en Luvania, sede ${input.sede}. Tratamiento: ${input.tratamiento}.${areas}${requested}${offer} Vi: ${input.url}`;
}
