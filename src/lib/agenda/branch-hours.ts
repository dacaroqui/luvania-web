export type BranchHours = Partial<Record<number, { open: number; close: number } | "closed">>;

const weekdays = ["domingo", "lunes", "martes", "miercoles", "jueves", "viernes", "sabado"];

export function branchHours(rows: { days: string; hours: string }[]): BranchHours {
  const result: BranchHours = {};
  for (const row of rows) {
    const days = row.days.toLowerCase().normalize("NFD").replace(/\p{Diacritic}/gu, "");
    const indexes = weekdays.flatMap((name, index) => days.includes(name) ? [index] : []);
    if (days.includes("lunes a viernes")) indexes.push(2, 3, 4);
    const range = /^(\d{1,2}):(\d{2})\s*([ap])\.\s*m\.\s*[-–]\s*(\d{1,2}):(\d{2})\s*([ap])\.\s*m\.$/i.exec(row.hours);
    const minutes = (hour: string, minute: string, meridian: string) => (Number(hour) % 12 + (meridian.toLowerCase() === "p" ? 12 : 0)) * 60 + Number(minute);
    if (range) {
      const open = minutes(range[1], range[2], range[3]);
      const close = minutes(range[4], range[5], range[6]);
      if (close > open) for (const index of indexes) result[index] = { open, close };
    } else if (/^cerrado$/i.test(row.hours.trim())) {
      for (const index of indexes) result[index] = "closed";
    }
  }
  return result;
}

export const dateFor = (day: string) => new Date(`${day}T12:00:00Z`);

export function branchDay(hours: BranchHours, date: string) {
  return hours[dateFor(date).getUTCDay()];
}

const bogotaClock = new Intl.DateTimeFormat("en-CA", {
  year: "numeric", month: "2-digit", day: "2-digit",
  hour: "2-digit", minute: "2-digit", hourCycle: "h23", timeZone: "America/Bogota",
});

function localTime(at: Date) {
  const parts = Object.fromEntries(bogotaClock.formatToParts(at).map(({ type, value }) => [type, value]));
  return { date: [parts.year, parts.month, parts.day].join("-"), minute: Number(parts.hour) * 60 + Number(parts.minute) };
}

export function bogotaDay(at = new Date()): string {
  return localTime(at).date;
}

export function nextTwoBogotaDays(at = new Date()): string[] {
  const start = dateFor(localTime(at).date).getTime();
  return [1, 2].map((offset) => new Date(start + offset * 86_400_000).toISOString().slice(0, 10));
}

export function preferredHours(hours: BranchHours, date: string, at = new Date()): string[] {
  const range = branchDay(hours, date);
  if (!range || range === "closed") return [];
  const now = localTime(at);
  if (date < now.date) return [];
  return Array.from({ length: Math.floor((range.close - range.open) / 30) }, (_, index) => range.open + index * 30)
    .filter((time) => date !== now.date || time > now.minute)
    .map((time) => `${String(Math.floor(time / 60)).padStart(2, "0")}:${String(time % 60).padStart(2, "0")}`);
}

export function upcomingBranchDays(hours: BranchHours, includeToday = false, at = new Date()): string[] {
  const { date: today } = localTime(at);
  const start = dateFor(today).getTime();
  const offset = includeToday ? 0 : 1;
  return Array.from({ length: 31 - offset }, (_, index) => new Date(start + (index + offset) * 86_400_000).toISOString().slice(0, 10))
    .filter((day) => day === today ? preferredHours(hours, day, at).length > 0 : branchDay(hours, day) !== "closed");
}
