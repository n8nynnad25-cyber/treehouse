import { restaurant } from "@/data/restaurant";
import type { Dictionary, Locale } from "@/i18n";
import { formatDate } from "./utils";

export const whatsappLink = (message: string) =>
  `https://wa.me/${restaurant.whatsapp}?text=${encodeURIComponent(message)}`;

export type Reservation = {
  name: string;
  phone: string;
  email: string;
  date: string;
  time: string;
  guests: string;
  requests: string;
};

export function reservationMessage(r: Reservation, t: Dictionary["reservations"], lang: Locale): string {
  const lines = [
    t.message.greeting,
    "",
    `*${t.fields.name}:* ${r.name}`,
    `*${t.fields.phone}:* ${r.phone}`,
    r.email ? `*${t.fields.email}:* ${r.email}` : null,
    `*${t.fields.date}:* ${formatDate(r.date, lang)}`,
    `*${t.fields.time}:* ${r.time}`,
    `*${t.fields.guests}:* ${r.guests}`,
    r.requests ? `*${t.fields.requests}:* ${r.requests}` : null,
    "",
    t.message.closing,
  ];
  return lines.filter((line) => line !== null).join("\n");
}
