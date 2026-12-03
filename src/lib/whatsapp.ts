import { site } from "@/data/site";
import { agendaMessage, type AgendaMessageInput } from "./agenda-message";
import { waLink } from "./format";

export function agendaLink(input: AgendaMessageInput & { whatsapp: string }) {
  return waLink(input.whatsapp, agendaMessage(input));
}

export function franchiseLink() {
  return waLink(
    site.franchiseWhatsapp,
    "Hola, quiero información sobre franquicias Luvania. ¿Me cuentan requisitos y sedes disponibles?",
  );
}
