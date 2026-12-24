import type { Metadata } from "next";
import { restaurant, mapLinks, type Weekday } from "@/data/restaurant";
import { defaultLocale, getDictionary, localeMeta, localePath, locales, type Dictionary, type Locale } from "@/i18n";
import { siteUrl } from "./utils";

export const pagePaths = {
  home: "/",
  about: "/about",
  menu: "/menu",
  gallery: "/gallery",
  events: "/events",
  reservations: "/reservations",
  contact: "/contact",
} satisfies Record<keyof Dictionary["seo"], string>;

export type PageKey = keyof typeof pagePaths;

export function languageAlternates(path: string, base = ""): Record<string, string> {
  return {
    ...Object.fromEntries(locales.map((l) => [localeMeta[l].htmlLang, base + localePath(l, path)])),
    "x-default": base + localePath(defaultLocale, path),
  };
}

export function pageMetadata(lang: Locale, page: PageKey): Metadata {
  const { title, description } = getDictionary(lang).seo[page];
  const path = pagePaths[page];
  const url = localePath(lang, path);
  const image = { url: "/images/og.jpg", width: 1200, height: 630, alt: restaurant.name };
  return {
    title: page === "home" ? { absolute: title } : title,
    description,
    alternates: { canonical: url, languages: languageAlternates(path) },
    openGraph: {
      type: "website",
      siteName: restaurant.name,
      title,
      description,
      url,
      locale: localeMeta[lang].og,
      alternateLocale: locales.filter((l) => l !== lang).map((l) => localeMeta[l].og),
      images: [image],
    },
    twitter: { card: "summary_large_image", title, description, images: [image.url] },
  };
}

/** Schema.org data. Opening hours are only published once confirmed. */
export function restaurantJsonLd(lang: Locale) {
  const { address, phone, instagram, openingHours } = restaurant;
  const hours = openingHours.confirmed
    ? (Object.entries(openingHours.days) as [Weekday, (typeof openingHours.days)[Weekday]][]).flatMap(([day, h]) =>
        h && h !== "closed"
          ? [{
              "@type": "OpeningHoursSpecification",
              dayOfWeek: `https://schema.org/${day[0].toUpperCase()}${day.slice(1)}`,
              opens: h.opens,
              closes: h.closes,
            }]
          : [],
      )
    : [];

  return {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    "@id": `${siteUrl}/#restaurant`,
    name: restaurant.name,
    description: getDictionary(lang).seo.home.description,
    url: siteUrl + localePath(lang, "/"),
    telephone: phone.international,
    servesCuisine: restaurant.cuisines,
    address: {
      "@type": "PostalAddress",
      streetAddress: `${address.street}, ${address.area}`,
      addressLocality: address.city,
      addressCountry: address.countryCode,
    },
    hasMap: mapLinks.view,
    menu: siteUrl + localePath(lang, "/menu"),
    acceptsReservations: siteUrl + localePath(lang, "/reservations"),
    sameAs: [instagram.url],
    ...(hours.length > 0 && { openingHoursSpecification: hours }),
  };
}
