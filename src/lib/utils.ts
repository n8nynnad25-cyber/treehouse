import { restaurant, type OpeningHours, type Weekday } from "@/data/restaurant";
import { localeMeta, type Locale } from "@/i18n/config";

export const cn = (...classes: (string | false | null | undefined)[]) =>
  classes.filter(Boolean).join(" ");

export function formatPrice(price: number | null, lang: Locale): string {
  if (price === null) return "MZN —";
  return `MZN ${new Intl.NumberFormat(lang === "pt" ? "pt-PT" : "en-GB").format(price)}`;
}

/** Public site address, without a trailing slash. */
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000")
).replace(/\/$/, "");

const weekdays: Weekday[] = ["sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday"];

/** Weekday of a "YYYY-MM-DD" date. */
export const weekdayOf = (date: string): Weekday => weekdays[new Date(`${date}T12:00:00Z`).getUTCDay()];

/** Current date and time in Maputo, wherever the visitor is. */
export function maputoNow(now = new Date()): { date: string; time: string } {
  const text = new Intl.DateTimeFormat("sv-SE", {
    timeZone: restaurant.timeZone,
    dateStyle: "short",
    timeStyle: "short",
  }).format(now);
  const [date, time] = text.split(" ");
  return { date, time };
}

export type HoursCheck = "ok" | "closed" | "outside";

/** Checks a requested time against confirmed hours. Unconfirmed hours pass. */
export function checkHours(date: string, time: string, hours: OpeningHours): HoursCheck {
  if (!hours.confirmed) return "ok";
  const day = hours.days[weekdayOf(date)];
  if (day === null) return "ok";
  if (day === "closed") return "closed";
  const { opens, closes } = day;
  const open = closes > opens ? time >= opens && time <= closes : time >= opens || time <= closes;
  return open ? "ok" : "outside";
}

export const formatDate = (date: string, lang: Locale) =>
  new Intl.DateTimeFormat(lang === "pt" ? "pt-PT" : localeMeta[lang].og.replace("_", "-"), {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${date}T12:00:00Z`));
