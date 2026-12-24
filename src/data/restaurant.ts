import type { StaticImageData } from "next/image";

export type Weekday =
  | "monday" | "tuesday" | "wednesday" | "thursday" | "friday" | "saturday" | "sunday";

/** 24-hour times. A closing time earlier than opening means "after midnight". */
export type DayHours = { opens: string; closes: string } | "closed" | null;

export type OpeningHours = { confirmed: boolean; days: Record<Weekday, DayHours> };

/**
 * OPENING HOURS
 * Fill in each day, then set `confirmed` to true. Until then the site shows
 * "Open Monday to Sunday" and asks guests to confirm the times.
 *
 *   monday: { opens: "12:00", closes: "22:00" },
 *   sunday: "closed",
 */
const openingHours: OpeningHours = {
  confirmed: false,
  days: {
    monday: null,
    tuesday: null,
    wednesday: null,
    thursday: null,
    friday: null,
    saturday: null,
    sunday: null,
  },
};

/** The official logo file. While null, a typographic wordmark is shown. */
const logo: StaticImageData | null = null;

/** Optional hero film, e.g. "/videos/hero.mp4". While null, the photo is used. */
const heroVideo: string | null = null;

export const restaurant = {
  name: "Tree House Maputo",
  shortName: "Tree House",
  address: {
    street: "Avenida Francisco Orlando Magumbwe",
    area: "Polana",
    city: "Maputo",
    country: { en: "Mozambique", pt: "Moçambique" },
    countryCode: "MZ",
  },
  phone: { display: "+258 84 109 9368", international: "+258841099368" },
  /** Country code and number, digits only, as WhatsApp requires. */
  whatsapp: "258841099368",
  instagram: { handle: "@treehouse_maputo", url: "https://www.instagram.com/treehouse_maputo/" },
  /** What Google Maps searches for. It resolves to the restaurant's listing. */
  mapsQuery: "TREE HOUSE - Restaurante, Avenida Francisco Orlando Magumbwe, Maputo",
  cuisines: ["Brazilian", "Grill"],
  timeZone: "Africa/Maputo",
  openingHours,
  logo,
  heroVideo,
};

const query = encodeURIComponent(restaurant.mapsQuery);

export const mapLinks = {
  directions: `https://www.google.com/maps/dir/?api=1&destination=${query}`,
  view: `https://www.google.com/maps/search/?api=1&query=${query}`,
  embed: (lang: string) => `https://www.google.com/maps?q=${query}&z=16&hl=${lang}&output=embed`,
};
