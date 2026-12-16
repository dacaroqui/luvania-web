import { resolveSedes } from "@/data/sedes";
import { site } from "@/data/site";
import { issueVoucher, staffCanIssue } from "@/lib/gift-voucher";
import { z } from "zod";

const form = z.object({
  sede: z.string().max(32),
  referencia: z.string().trim().min(4).max(80),
  regalo: z.string().trim().min(3).max(75),
  verificado: z.literal("si"),
});

const headers = {
  "Cache-Control": "no-store",
  "X-Robots-Tag": "noindex, nofollow",
  "Referrer-Policy": "no-referrer",
  "Content-Security-Policy": "default-src 'none'; style-src 'unsafe-inline'; form-action 'self'; frame-ancestors 'none'; base-uri 'none'",
};

function render(content: string, status = 200) {
  return new Response(`<!doctype html><html lang="es-CO"><meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1"><title>Emisión de bonos | Luvania</title>
  <style>body{background:#faf1e5;color:#3e2921;font:1rem system-ui,sans-serif;padding:1rem}
  main{max-width:36rem;margin:3vh auto;padding:clamp(1rem,4vw,2.4rem);border:1px solid #e5cdbb;background:#fffaf2;border-radius:1rem}
  h1{font:2.4rem Georgia,serif;margin:0}p{line-height:1.55}label{display:block;margin:1rem 0}
  input:not([type=checkbox]),select{display:block;padding:.65rem;margin-top:.35rem;width:100%;box-sizing:border-box;font:inherit;border:1px solid #a88674;border-radius:.5rem}
  button{display:inline-block;margin-top:.5rem;padding:.8rem 1rem;border:0;border-radius:2rem;background:#743e2e;color:white;font:inherit;font-weight:700;cursor:pointer}
  a{color:#743e2e}</style><main><h1>Emisión de bonos</h1>${content}</main></html>`, {
    status, headers: { ...headers, "Content-Type": "text/html; charset=utf-8" },
  });
}

function authorize(request: Request) {
  const password = process.env.LUVANIA_GIFT_STAFF_PASSWORD;
  const secret = process.env.LUVANIA_GIFT_SIGNING_SECRET;
  if (!password || !secret) return new Response("Emisión temporalmente no disponible.", { status: 503, headers });
  if (!staffCanIssue(request.headers.get("authorization"), password)) {
    return new Response("Acceso del equipo Luvania.", {
      status: 401, headers: { ...headers, "WWW-Authenticate": 'Basic realm="Bonos Luvania", charset="UTF-8"' },
    });
  }
  return secret;
}

export function GET(request: Request) {
  const auth = authorize(request);
  if (auth instanceof Response) return auth;
  const options = resolveSedes().map(({ slug, name }) => `<option value="${slug}">${name}</option>`).join("");
  return render(`<p>Verifica el pago con la sede antes de emitir el enlace que enviarás al comprador por WhatsApp.</p>
    <form method="post"><label>Sede<select name="sede" required>${options}</select></label>
      <label>Referencia del pago<input name="referencia" minlength="4" maxlength="80" required autocomplete="off"></label>
      <label>Qué incluye el bono<input name="regalo" minlength="3" maxlength="75" required autocomplete="off"></label>
      <label><input type="checkbox" name="verificado" value="si" required> Confirmé el pago en el registro de la sede.</label>
      <button>Emitir enlace privado</button>
    </form>`);
}

export async function POST(request: Request) {
  const auth = authorize(request);
  if (auth instanceof Response) return auth;
  const origin = request.headers.get("origin");
  const host = request.headers.get("host");
  const expectedOrigin = `${process.env.NODE_ENV === "production" ? "https" : "http"}://${host}`;
  if (!origin || !host || (origin !== expectedOrigin && origin !== site.url)) {
    return new Response("Abre el formulario de emisión en Luvania.", { status: 403, headers });
  }

  const raw = await request.formData().catch(() => null);
  const values = form.safeParse(raw ? Object.fromEntries(raw) : null);
  const branch = values.success && resolveSedes().find(({ slug }) => slug === values.data.sede);
  if (!values.success || !branch) {
    return render('<p>Completa la sede, la referencia, el contenido del bono y la verificación de pago.</p><a href="./emitir">Volver al formulario</a>', 400);
  }

  const token = issueVoucher(values.data.referencia, values.data.regalo, branch.name, auth);
  const link = new URL(`/regala-luvania/personalizar/${token}`, site.url).href;
  return render(`<p>Bono habilitado. Copia el enlace y compártelo en la conversación de WhatsApp donde confirmaste el pago.</p>
    <label>Enlace para el comprador<input readonly value="${link}"></label>
    <a href="${link}">Abrir la tarjeta</a> · <a href="./emitir">Emitir otro bono</a>`);
}
