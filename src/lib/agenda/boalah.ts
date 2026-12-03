import { z } from "zod";
import { dateFor } from "./branch-hours";

const base = "https://boalah.com/api/v1";
export const boalahTime = /^(?:[01]\d|2[0-3]):[0-5]\d$/;
const envelope = z.object({ success: z.literal(true), data: z.unknown() });
const locations = z.record(z.string(), z.number().int().positive());
const dayRows = z.array(z.object({ date: z.iso.date(), available_slots: z.number().int().nonnegative() }));
const timeRows = z.array(z.object({ shifts: z.array(z.object({ times: z.array(z.string()) })) }));
const receipt = z.object({ appointment: z.object({ id: z.union([z.number(), z.string().min(1)]) }) });

export function boalahBranch(slug: string) {
  const token = process.env.BOALAH_API_TOKEN?.trim();
  if (!token || !process.env.BOALAH_HEADQUARTER_IDS) return null;
  try {
    const ids = locations.parse(JSON.parse(process.env.BOALAH_HEADQUARTER_IDS));
    return Object.hasOwn(ids, slug) ? { token, id: ids[slug] } : null;
  } catch {
    throw new Error("Invalid Boalah branch mapping");
  }
}

export class BoalahError extends Error {
  constructor(readonly status: number) {
    super("Boalah request failed");
  }
}

async function call(branch: NonNullable<ReturnType<typeof boalahBranch>>, path: string, body?: object) {
  const response = await fetch(base + path, {
    method: body ? "POST" : "GET",
    headers: {
      Authorization: `Bearer ${branch.token}`,
      Accept: "application/json",
      ...(body ? { "Content-Type": "application/json" } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
    signal: AbortSignal.timeout(8000),
    redirect: "error",
    cache: "no-store",
  });
  if (!response.ok) throw new BoalahError(response.status);
  return envelope.parse(await response.json()).data;
}

export function bogotaDate() {
  return new Intl.DateTimeFormat("sv-SE", { timeZone: "America/Bogota" }).format(new Date());
}

export function lastBookingDay(today: string) {
  const date = dateFor(today);
  date.setUTCDate(date.getUTCDate() + 30);
  return date.toISOString().slice(0, 10);
}

type Branch = NonNullable<ReturnType<typeof boalahBranch>>;

export async function boalahDates(branch: Branch, today: string, last: string) {
  const months: string[] = [];
  const cursor = dateFor(today.slice(0, 7) + "-01");
  while (cursor.toISOString().slice(0, 7) <= last.slice(0, 7)) {
    months.push(cursor.toISOString().slice(0, 7));
    cursor.setUTCMonth(cursor.getUTCMonth() + 1);
  }
  const rows = await Promise.all(months.map(async (month) => dayRows.parse(await call(branch,
    `/headquarters/${branch.id}/availability/days?month=${month}`))));
  return [...new Set(rows.flat().filter(({ date, available_slots }) =>
    available_slots > 0 && date >= today && date <= last).map(({ date }) => date))].sort();
}

export async function boalahTimes(branch: Branch, date: string) {
  const rows = timeRows.parse(await call(branch, `/headquarters/${branch.id}/availability?date=${date}`));
  const now = new Intl.DateTimeFormat("en-GB", { timeZone: "America/Bogota", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).format(new Date());
  const times = rows.flatMap(({ shifts }) => shifts.flatMap(({ times }) => times));
  return [...new Set(times.map((time) => time.replace(/^(\d{2}:\d{2}):\d{2}$/, "$1"))
    .filter((time) => boalahTime.test(time) && (date !== bogotaDate() || time > now)))].sort();
}

export async function reserveBoalah(branch: Branch, input: { name: string; phone: string; date: string; time: string; email?: string; campaign: string }) {
  return receipt.parse(await call(branch, "/crm/appointments", { ...input, headquarter_id: branch.id })).appointment;
}
