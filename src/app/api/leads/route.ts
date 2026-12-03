import { BoalahError, boalahBranch, bogotaDate, lastBookingDay, reserveBoalah } from "@/lib/agenda/boalah";
import { sedes } from "@/data/sedes";
import { z } from "zod";

const slugs = sedes.map((sede) => sede.slug) as [string, ...string[]];

const leadSchema = z.object({
  nombre: z.string().trim().min(2).max(80),
  celular: z.string().trim().regex(/^[0-9+\s()-]{7,20}$/),
  sede: z.enum(slugs),
  tratamiento: z.string().trim().max(160).optional().or(z.literal("")),
  areas: z.array(z.string().trim().min(1).max(120)).max(12).optional(),
  promo: z.string().trim().max(160).optional().or(z.literal("")),
  preferencia: z.object({ fecha: z.iso.date(), hora: z.string().regex(/^(?:[01]\d|2[0-3]):[0-5]\d$/).optional() }).optional(),
  reservar: z.boolean().optional(),
  correo: z.email().optional(),
  consentimiento: z.literal(true),
  website: z.string().max(0).optional().or(z.literal("")),
});

const hits = new Map<string, number[]>();

function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((time) => now - time < 10 * 60 * 1000);
  recent.push(now);
  hits.set(ip, recent);
  // ponytail: límite en memoria de esta instancia. Para varias réplicas, pasar a un almacén compartido.
  return recent.length > 5;
}

export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (limited(ip)) {
    return Response.json({ ok: false, error: "Demasiados envíos. Espera unos minutos." }, { status: 429 });
  }

  const body: unknown = await request.json().catch(() => null);
  const parsed = leadSchema.safeParse(body);
  if (!parsed.success) {
    return Response.json({ ok: false, error: "Revisa los datos e inténtalo de nuevo." }, { status: 400 });
  }
  if (parsed.data.website) {
    return Response.json({ ok: true, delivered: false });
  }

  if (parsed.data.reservar) {
    const { nombre, celular, sede, tratamiento, preferencia, correo } = parsed.data;
    const today = bogotaDate();
    if (!preferencia?.hora || preferencia.fecha < today || preferencia.fecha > lastBookingDay(today)) {
      return Response.json({ error: "Elige una fecha y un horario válidos." }, { status: 400 });
    }
    try {
      const branch = boalahBranch(sede);
      if (!branch) return Response.json({ error: "La reserva en línea ya no está disponible para esta sede." }, { status: 503 });
      const appointment = await reserveBoalah(branch, {
        name: nombre, phone: celular, date: preferencia.fecha, time: preferencia.hora,
        email: correo, campaign: `Landing Luvania · ${tratamiento || "Valoración"}`,
      });
      return Response.json({ ok: true, appointmentId: appointment.id });
    } catch (error) {
      if (error instanceof BoalahError && error.status === 422) {
        return Response.json({ error: "La sede no pudo reservar ese horario. Revisa los cupos y elige otra hora." }, { status: 409 });
      }
      return Response.json({ error: "No pudimos verificar la reserva. Consulta con la sede antes de enviarla de nuevo." }, { status: 502 });
    }
  }

  const payload = {
    nombre: parsed.data.nombre,
    celular: parsed.data.celular,
    sede: parsed.data.sede,
    tratamiento: parsed.data.tratamiento || "",
    promo: parsed.data.promo || "",
    ...(parsed.data.areas?.length ? { areas: parsed.data.areas } : {}),
    ...(parsed.data.preferencia ? { preferencia: parsed.data.preferencia } : {}),
    origen: request.headers.get("referer") || "",
    at: new Date().toISOString(),
  };

  const webhook = process.env.LEAD_WEBHOOK_URL;
  if (!webhook) {
    return Response.json({ ok: true, delivered: false });
  }

  const sent = await fetch(webhook, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(payload),
  }).then((response) => response.ok).catch(() => false);

  if (!sent) {
    return Response.json({ ok: false, error: "No pudimos enviar tus datos. Prueba por WhatsApp." }, { status: 502 });
  }
  return Response.json({ ok: true, delivered: true });
}
