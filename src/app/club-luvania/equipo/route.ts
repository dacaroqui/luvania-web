import { createHash, timingSafeEqual } from "node:crypto";
import { z } from "zod";

const base = "https://boalah.com/api/v1";
const headers = {
  "Cache-Control": "no-store",
  "X-Robots-Tag": "noindex, nofollow, noarchive",
  "Referrer-Policy": "same-origin",
  "Content-Security-Policy": "default-src 'none'; style-src 'unsafe-inline'; form-action 'self'; frame-ancestors 'none'; base-uri 'none'",
};
const staffForm = `<form method="post"><label>Celular colombiano <input name="phone" type="tel" inputmode="numeric" autocomplete="off" maxlength="24" required></label>
  <button name="action" value="lookup">Consultar en Boalah</button></form>
  <form method="post"><button class="secondary" name="action" value="check">Comprobar permisos con un número de prueba</button></form>`;

const client = z.object({
  id: z.union([z.number(), z.string()]),
  name: z.string().optional().nullable(),
  first_name: z.string().optional().nullable(),
});
const exportRows = z.array(z.object({
  client_id: z.union([z.number(), z.string()]),
  citas_asistidas: z.number().int().nonnegative(),
}));
const envelope = z.object({ success: z.literal(true), data: z.unknown() });

function safe(value: string) {
  return value.replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  })[char] ?? char);
}

function render(content: string, status = 200) {
  return new Response(`<!doctype html><html lang="es-CO"><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1"><title>Recepción | Club Luvania</title>
<style>
*{box-sizing:border-box}body{margin:0;background:#f7ede4;color:#432b24;font:1rem/1.5 system-ui,sans-serif;padding:1rem}
main{max-width:39rem;margin:4vh auto;padding:clamp(1.1rem,4vw,2.4rem);border:1px solid #ead3c3;background:#fffaf4;border-radius:1rem}
h1{font:clamp(2rem,5vw,3rem)/1.1 Georgia,serif;margin:.4rem 0}h2{font:1.4rem Georgia,serif;margin:.15rem 0 .45rem}
label{display:block;font-weight:700}input{display:block;width:100%;margin:.35rem 0 .65rem;padding:.72rem;border:1px solid #c3a698;border-radius:.55rem;font:inherit}
button{font:inherit;font-weight:700;padding:.6rem .9rem;color:white;background:#843e2c;border:1px solid #843e2c;border-radius:2rem;cursor:pointer}
form+form{margin-top:.7rem}.secondary{background:#fff5ea;color:#713e31;border-color:#d2b09c}.result{padding:1rem;margin:1rem 0;background:#f8ebe0;border:1px solid #ead3c3;border-radius:.7rem}
:focus-visible{outline:2px solid #783e2d;outline-offset:3px}
</style><main><h1>Recepción del Club</h1><p>Consulta de clientes y asistencias en Boalah para uso del equipo. Confirma la identidad de la persona presente antes de usar el resultado.</p>${content}${staffForm}</main></html>`, {
    status, headers: { ...headers, "Content-Type": "text/html; charset=utf-8" },
  });
}

function staffAccess(request: Request) {
  const password = process.env.LUVANIA_CLUB_STAFF_PASSWORD;
  if (!password || !process.env.BOALAH_API_TOKEN?.trim()) {
    return new Response("Consulta temporalmente no disponible.", { status: 503, headers });
  }
  const auth = request.headers.get("authorization") ?? "";
  const hash = (value: string) => createHash("sha256").update(value).digest();
  const provided = auth.startsWith("Basic ") ? Buffer.from(auth.slice(6), "base64").toString() : "";
  if (!timingSafeEqual(hash(provided), hash(`recepcion:${password}`))) {
    return new Response("Acceso de recepción.", { status: 401, headers: {
      ...headers, "WWW-Authenticate": 'Basic realm="Recepcion Club Luvania", charset="UTF-8"',
    } });
  }
  return null;
}

function boalah(path: string) {
  return fetch(base + path, {
    headers: { Accept: "application/json", Authorization: `Bearer ${process.env.BOALAH_API_TOKEN?.trim()}` },
    cache: "no-store",
    redirect: "error",
    signal: AbortSignal.timeout(6500),
  });
}

function visitsLabel(count: number | null) {
  return count === null ? "Boalah no devolvió un total verificable de asistencias para este registro." :
    `Citas asistidas reportadas por Boalah: ${count}. Comercial define cuáles cuentan para el premio.`;
}

async function checkPermission(path: string, acceptNotFound = false) {
  try {
    const response = await boalah(path);
    if (response.ok) {
      const payload = envelope.safeParse(await response.json());
      return payload.success ? "Disponible" : "Respuesta sin confirmar";
    }
    if (response.status === 404 && acceptNotFound) {
      const payload: unknown = await response.json().catch(() => null);
      const error = z.object({ success: z.literal(false), message: z.string() }).safeParse(payload);
      return error.success ? "Disponible · sin coincidencia de prueba" : "Respuesta 404 sin confirmar";
    }
    await response.body?.cancel();
    if (response.status === 401 || response.status === 403) return "Acceso denegado";
    return `Respuesta ${response.status} sin confirmar`;
  } catch {
    return "Servicio no disponible";
  }
}

export function GET(request: Request) {
  return staffAccess(request) ?? render("");
}

export async function POST(request: Request) {
  const access = staffAccess(request);
  if (access) return access;
  const origin = request.headers.get("origin");
  const host = request.headers.get("host");
  const expected = `${process.env.NODE_ENV === "production" ? "https" : "http"}://${host}`;
  if (!origin || !host || origin !== expected) return new Response("Abre el formulario en el sitio de Luvania.", { status: 403, headers });

  const form = await request.formData().catch(() => null);
  if (form?.get("action") === "check") {
    const [clients, exports] = await Promise.all([
      checkPermission("/client/phone/0000000000", true),
      checkPermission("/erp/exports/clients?phone=0000000000&limit=1"),
    ]);
    return render(`<section class="result"><h2>Diagnóstico de Boalah</h2><ul><li>Clientes: ${clients}</li><li>Reporte de asistencias: ${exports}</li></ul></section>`);
  }

  const raw = form?.get("phone");
  const phone = typeof raw === "string" ? raw.replace(/\D/g, "").replace(/^57(?=3\d{9}$)/, "") : "";
  if (form?.get("action") !== "lookup" || !/^3\d{9}$/.test(phone)) {
    return render('<section class="result"><h2>Revisa el celular</h2><p>Ingresa un número colombiano de diez dígitos.</p></section>', 400);
  }

  try {
    const response = await boalah(`/client/phone/${phone}`);
    if (response.status === 404) return render('<section class="result"><h2>Boalah no encontró el celular</h2><p>Revisa el número con la persona antes de crear un registro.</p></section>');
    if (response.status === 409) return render('<section class="result"><h2>El registro requiere revisión</h2><p>Comprueba la coincidencia dentro de Boalah.</p></section>');
    if (!response.ok) return render('<section class="result"><h2>Consulta no disponible</h2><p>Revisa el acceso de la credencial al módulo de clientes.</p></section>', 502);
    const person = client.parse(envelope.parse(await response.json()).data);
    let count: number | null = null;
    try {
      const history = await boalah(`/erp/exports/clients?phone=${phone}&limit=2`);
      if (history.ok) {
        const rows = exportRows.parse(envelope.parse(await history.json()).data);
        if (rows.length === 1 && String(rows[0].client_id) === String(person.id)) count = rows[0].citas_asistidas;
      }
    } catch {
      // A client match is still useful when the attendance report is unavailable.
    }
    const displayName = safe(person.name?.trim() || person.first_name?.trim() || "Cliente registrado");
    return render(`<section class="result"><h2>Registro encontrado</h2><p><strong>${displayName}</strong> · Celular terminado en ${phone.slice(-4)}</p><p>${visitsLabel(count)}</p></section>`);
  } catch {
    return render('<section class="result"><h2>No se pudo completar la consulta</h2><p>Intenta nuevamente antes de registrar una afiliación.</p></section>', 502);
  }
}
