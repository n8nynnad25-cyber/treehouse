import type { Localized } from "@/i18n/config";
import { images, type SiteImage } from "./images";

export const galleryCategories = {
  garden: { en: "Garden and trees", pt: "Jardim e árvores" },
  interior: { en: "Interior and lounge", pt: "Interior e lounge" },
  food: { en: "Food", pt: "Comida" },
  cocktails: { en: "Cocktails", pt: "Cocktails" },
  events: { en: "Events", pt: "Eventos" },
} satisfies Record<string, Localized>;

export type GalleryCategory = keyof typeof galleryCategories;
export type GalleryItem = { image: SiteImage; category: GalleryCategory };

/** Photos appear in this order. Add, remove or reorder lines freely. */
export const gallery: GalleryItem[] = [
  { image: images.gardenDusk, category: "garden" },
  { image: images.grillFlames, category: "food" },
  { image: images.gardenTree, category: "garden" },
  { image: images.cocktailLamp, category: "cocktails" },
  { image: images.eventTable, category: "events" },
  { image: images.lobsterEmbers, category: "food" },
  { image: images.gardenLongTable, category: "interior" },
  { image: images.cocktailRow, category: "cocktails" },
  { image: images.picanha, category: "food" },
  { image: images.gardenLights, category: "garden" },
  { image: images.eventDisco, category: "events" },
  { image: images.deckCovered, category: "interior" },
  { image: images.grillHanging, category: "food" },
  { image: images.cocktailVinyl, category: "cocktails" },
  { image: images.gardenLantern, category: "garden" },
  { image: images.bitoque, category: "food" },
  { image: images.eventFlowers, category: "events" },
  { image: images.gardenTerrace, category: "garden" },
  { image: images.lagostim, category: "food" },
  { image: images.cocktailPour, category: "cocktails" },
  { image: images.gardenPalms, category: "garden" },
  { image: images.picaPau, category: "food" },
  { image: images.eventDeck, category: "events" },
  { image: images.tacos, category: "food" },
  { image: images.palmsEvening, category: "interior" },
  { image: images.skewers, category: "food" },
  { image: images.braisedBeef, category: "food" },
  { image: images.samosas, category: "food" },
  { image: images.grillTongs, category: "food" },
  { image: images.pineapples, category: "food" },
];
