export const locales = ["en", "pt"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

/** Text that exists in every language the site supports. */
export type Localized = Record<Locale, string>;

export const localeMeta: Record<Locale, { label: string; short: string; htmlLang: string; og: string }> = {
  en: { label: "English", short: "EN", htmlLang: "en", og: "en_GB" },
  pt: { label: "Português", short: "PT", htmlLang: "pt-PT", og: "pt_PT" },
};

export const isLocale = (value: string): value is Locale =>
  (locales as readonly string[]).includes(value);

/** Turns "/menu" into the address for a language: "/menu" or "/pt/menu". */
export function localePath(lang: Locale, path: string): string {
  if (lang === defaultLocale) return path;
  return path === "/" ? `/${lang}` : `/${lang}${path}`;
}

/** Removes a language prefix and trailing slash, so "/pt/menu/" becomes "/menu". */
export function stripLocale(pathname: string): string {
  const parts = pathname.split("/").filter(Boolean);
  return `/${(isLocale(parts[0] ?? "") ? parts.slice(1) : parts).join("/")}`;
}
