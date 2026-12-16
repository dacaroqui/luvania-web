import { sedes } from "@/data/sedes";
import { boalahBranch, boalahDates, boalahTimes, bogotaDate, lastBookingDay } from "@/lib/agenda/boalah";
import { z } from "zod";

export async function GET(request: Request) {
  const params = new URL(request.url).searchParams;
  const slug = params.get("sede") ?? "";
  const date = params.get("date");
  if (!sedes.some((sede) => sede.slug === slug)) return Response.json({ ok: false }, { status: 400 });

  const today = bogotaDate();
  const last = lastBookingDay(today);
  if (date !== null && (!z.iso.date().safeParse(date).success || date < today || date > last)) {
    return Response.json({ ok: false }, { status: 400 });
  }

  try {
    const branch = boalahBranch(slug);
    if (!branch) return Response.json({ enabled: false });
    return Response.json(date
      ? { enabled: true, values: await boalahTimes(branch, date) }
      : { enabled: true, values: await boalahDates(branch, today, last) });
  } catch {
    return Response.json({ error: "No pudimos consultar los cupos de esta sede." }, { status: 502 });
  }
}
