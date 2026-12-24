import Link from "next/link";
import { menu, signatureDishes } from "@/data/menu";
import { localePath, type Locale } from "@/i18n";
import { formatPrice } from "@/lib/utils";
import { Reveal } from "./Motion";
import { Photo } from "./Photo";

const featuredCategories = ["grilled-meats", "brazilian-cuisine", "seafood"];

/**
 * Shows up to three real dishes marked `signature` in data/menu.ts.
 * Until there are any, it introduces three menu categories instead.
 */
export function SignatureDishes({ lang }: { lang: Locale }) {
  const cards = signatureDishes.length
    ? signatureDishes.slice(0, 3).map(({ item, category }) => ({
        id: category.id,
        title: item.name[lang],
        note: item.price === null ? null : formatPrice(item.price, lang),
        image: item.image ?? category.image,
      }))
    : featuredCategories.flatMap((id) => {
        const category = menu.find((c) => c.id === id);
        return category ? [{ id, title: category.title[lang], note: null, image: category.image }] : [];
      });

  const layout = [
    { cell: "md:col-span-7", frame: "aspect-[4/3]" },
    { cell: "md:col-span-5 md:pt-32", frame: "aspect-[4/5]" },
    { cell: "md:col-span-6 md:col-start-2 md:-mt-24", frame: "aspect-[5/4]" },
  ];

  return (
    <ul className="grid gap-x-8 gap-y-14 md:grid-cols-12 lg:gap-x-14">
      {cards.map((card, i) => (
        <li key={card.title} className={layout[i].cell}>
          <Reveal>
            <Link href={`${localePath(lang, "/menu")}#${card.id}`} className="group block">
              <Photo image={card.image} lang={lang} decorative sizes="(min-width: 768px) 55vw, 92vw" className={layout[i].frame} imageClassName="transition-transform duration-1000 ease-leaf group-hover:scale-[1.03]" />
              <div className="mt-5 flex items-baseline justify-between gap-6">
                <h3 className="text-heading underline decoration-transparent decoration-1 underline-offset-8 transition-colors duration-500 group-hover:decoration-gold">{card.title}</h3>
                {card.note && <span className="whitespace-nowrap">{card.note}</span>}
              </div>
            </Link>
          </Reveal>
        </li>
      ))}
    </ul>
  );
}
