export function agendaMessage(input: { sede: string; tratamiento: string; url: string; areas?: string[]; preferencia?: { fecha: string; hora?: string } | null }) {
  const preference = input.preferencia;
  const requested = preference ? ` Fecha preferida: ${preference.fecha}${preference.hora ? ` a las ${preference.hora} (hora de Bogotá)` : ""}, por confirmar con la sede.` : "";
  const areas = input.areas?.length ? ` Áreas de interés: ${input.areas.join(", ")}.` : "";
  return `Quiero agendar una valoración en Luvania, sede ${input.sede}. Tratamiento: ${input.tratamiento}.${areas}${requested} Vi: ${input.url}`;
}
