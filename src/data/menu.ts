import type { Localized } from "@/i18n/config";
import { images, type SiteImage } from "./images";

export type MenuItem = {
  name: Localized;
  description: Localized;
  /** Price in meticais, numbers only (850, not "850 MT"). null shows a dash. */
  price: number | null;
  image?: SiteImage;
  /** Optional short tag, e.g. { en: "Vegetarian", pt: "Vegetariano" }. */
  label?: Localized;
  /** Set to true to feature the dish on the home page. */
  signature?: boolean;
  /** True for the demonstration entries. Leave it out on real dishes. */
  placeholder?: boolean;
};

export type MenuCategory = {
  /** Used in links such as /menu#grilled-meats. */
  id: string;
  title: Localized;
  image: SiteImage;
  items: MenuItem[];
};

/** Demonstration entry. Replace every sample(...) with a real dish. */
const sample = (en: string, pt: string): MenuItem => ({
  name: { en, pt },
  description: {
    en: "Placeholder. The restaurant's description goes here.",
    pt: "Exemplo. A descrição do restaurante entra aqui.",
  },
  price: null,
  placeholder: true,
});

/**
 * A dish named by the restaurant in its own Facebook posts (2025 and 2026).
 * Prices stay empty until the restaurant confirms the current ones.
 */
const dish = (en: string, pt: string, enText: string, ptText: string, image?: SiteImage): MenuItem => ({
  name: { en, pt },
  description: { en: enText, pt: ptText },
  price: null,
  image,
});

/**
 * THE MENU
 * A real dish looks like this:
 *
 *   {
 *     name: { en: "Dish name", pt: "Nome do prato" },
 *     description: { en: "What is in it", pt: "O que leva" },
 *     price: 850,
 *     signature: true,
 *   },
 *
 * The "sample menu" notice disappears once no sample(...) entries remain.
 */
export const menu: MenuCategory[] = [
  {
    id: "starters",
    title: { en: "Starters", pt: "Entradas" },
    image: images.picaPau,
    items: [
      dish("Pica-pau", "Pica-pau", "Strips of beef in sauce with fresh herbs.", "Tiras de carne em molho com ervas frescas.", images.picaPau),
      dish("Lagostim com balacate", "Lagostim com balacate", "Crayfish served with toasted bread.", "Lagostim servido com pão torrado.", images.lagostim),
      dish("Garlic bread with cheese", "Pão de alho com queijo", "Warm garlic bread filled with cheese.", "Pão de alho quente recheado com queijo."),
    ],
  },
  {
    id: "main-courses",
    title: { en: "Main Courses", pt: "Pratos Principais" },
    image: images.bitoque,
    items: [
      dish("Bitoque à Tree House", "Bitoque à Tree House", "Steak with a fried egg, chips and salad.", "Bife com ovo, batata frita e salada.", images.bitoque),
      dish("Frango à zambeziana", "Frango à zambeziana", "Zambezia-style chicken with rice or chips, and salad.", "Servido com arroz ou batata frita e salada."),
      dish("Galinha caipira", "Galinha caipira", "Free-range chicken with rice and salad.", "Servida com arroz e salada."),
      dish("Carne de porco à alentejana", "Carne de porco à alentejana", "Alentejo-style pork.", "Carne de porco à moda do Alentejo."),
    ],
  },
  {
    id: "brazilian-cuisine",
    title: { en: "Brazilian Cuisine", pt: "Cozinha Brasileira" },
    image: images.picanha,
    items: [
      dish("Picanha with full accompaniments", "Picanha com acompanhamento completo", "Served with black beans, farofa and greens.", "Servida com feijão preto, farofa e couve.", images.picanha),
    ],
  },
  {
    id: "grilled-meats",
    title: { en: "Grilled Meats", pt: "Carnes Grelhadas" },
    image: images.grillRibs,
    items: [
      dish("Grilled pork belly", "Barriga na grelha", "With arroz malandro, black beans and greens.", "Servida com arroz malandro, feijão preto e hortaliça."),
      dish("Grilled quarter chicken", "Frango grelhado ¼", "Quarter chicken from the grill.", "Um quarto de frango na grelha."),
    ],
  },
  {
    id: "seafood",
    title: { en: "Seafood", pt: "Marisco e Peixe" },
    image: images.lobsterGrill,
    items: [
      dish("Matapa with grilled prawns", "Matapa com camarão grelhado", "Mozambican matapa served with grilled prawns.", "Matapa moçambicana com camarão grelhado."),
      dish("Prawn curry", "Caril de camarão", "Prawns in curry sauce.", "Camarão em molho de caril."),
      dish("Seafood pasta", "Pasta de marisco", "Pasta with seafood.", "Massa com marisco."),
      dish("Fish fillet", "Filete de peixe", "Fillet of fish.", "Filete de peixe."),
    ],
  },
  {
    id: "side-dishes",
    title: { en: "Side Dishes", pt: "Acompanhamentos" },
    image: images.gratin,
    items: [sample("Sample side dish 1", "Acompanhamento de exemplo 1"), sample("Sample side dish 2", "Acompanhamento de exemplo 2")],
  },
  {
    id: "desserts",
    title: { en: "Desserts", pt: "Sobremesas" },
    image: images.fruit,
    items: [sample("Sample dessert 1", "Sobremesa de exemplo 1"), sample("Sample dessert 2", "Sobremesa de exemplo 2")],
  },
  {
    id: "cocktails",
    title: { en: "Cocktails", pt: "Cocktails" },
    image: images.cocktailVinyl,
    items: [sample("Sample cocktail 1", "Cocktail de exemplo 1"), sample("Sample cocktail 2", "Cocktail de exemplo 2"), sample("Sample cocktail 3", "Cocktail de exemplo 3")],
  },
  {
    id: "wines-and-drinks",
    title: { en: "Wines and Drinks", pt: "Vinhos e Bebidas" },
    image: images.cocktailPour,
    items: [sample("Sample wine 1", "Vinho de exemplo 1"), sample("Sample drink 2", "Bebida de exemplo 2")],
  },
];

export const menuHasPlaceholders = menu.some((c) => c.items.some((i) => i.placeholder));

/** Real dishes marked `signature`, shown on the home page once they exist. */
export const signatureDishes = menu.flatMap((c) =>
  c.items.filter((i) => i.signature && !i.placeholder).map((item) => ({ item, category: c })),
);
