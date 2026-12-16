export type AgendaMessageInput = {
  sede: string;
  tratamiento: string;
  nombre?: string;
  url: string;
  promo?: string | null;
  areas?: string[];
  preferencia?: { fecha: string; hora?: string } | null;
};

const appointmentDate = new Intl.DateTimeFormat("es-CO", { dateStyle: "long", timeZone: "UTC" });

export function agendaMessage(input: AgendaMessageInput) {
  const preference = input.preferencia;
  if (input.nombre && input.promo) {
    return `Hola, soy ${input.nombre}. Quiero confirmar mi cita de valoración en Luvania.\nQuiero reclamar mi regalo! y aprovechar mi descuento del 20% ¡Gracias!`;
  }

  if (input.nombre) {
    const date = preference && appointmentDate.format(new Date(`${preference.fecha}T12:00:00Z`));
    const when = date && preference?.hora ? `${date}, ${preference.hora} (hora de Bogotá)` : date;
    return [
      `Hola, soy ${input.nombre}. Quiero confirmar mi cita de valoración en Luvania.`,
      "",
      `Sede: ${input.sede}`,
      `Valoración: ${input.tratamiento}`,
      ...(when ? [`Fecha y hora solicitadas: ${when}`] : []),
      ...(input.areas?.length ? [`Áreas de interés: ${input.areas.join(", ")}`] : []),
      ...(input.promo ? [`Promoción: ${input.promo}`] : []),
      "",
      "¿Me confirman si puedo asistir en ese horario? ¡Gracias!",
    ].join("\n");
  }

  const requested = preference ? ` Fecha preferida: ${preference.fecha}${preference.hora ? ` a las ${preference.hora} (hora de Bogotá)` : ""}, por confirmar con la sede.` : "";
  const areas = input.areas?.length ? ` Áreas de interés: ${input.areas.join(", ")}.` : "";
  const offer = input.promo ? ` Quiero confirmar si mi fecha aplica para ${input.promo}.` : "";
  return `Quiero agendar una valoración en Luvania, sede ${input.sede}. Tratamiento: ${input.tratamiento}.${areas}${requested}${offer} Vi: ${input.url}`;
}
