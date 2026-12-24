import type { Locale } from "./config";
import { en, type Dictionary } from "./en";
import { pt } from "./pt";

const dictionaries: Record<Locale, Dictionary> = { en, pt };

export const getDictionary = (lang: Locale): Dictionary => dictionaries[lang];
export type { Dictionary };
export * from "./config";
