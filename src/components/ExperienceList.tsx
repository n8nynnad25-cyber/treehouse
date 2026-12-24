"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import type { SiteImage } from "@/data/images";
import type { Locale } from "@/i18n";
import { cn } from "@/lib/utils";
import { Photo } from "./Photo";

export type Experience = { name: string; text: string; link: string; href: string; image: SiteImage };

/** Large index of what the restaurant offers. Pointing at a line changes the photo. */
export function ExperienceList({ items, lang }: { items: Experience[]; lang: Locale }) {
  const [active, setActive] = useState(0);

  return (
    <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
      <div className="relative hidden lg:col-span-5 lg:block">
        <div className="sticky top-28 h-[min(78svh,44rem)]">
          {items.map((item, i) => (
            <Photo
              key={item.name}
              image={item.image}
              lang={lang}
              decorative
              sizes="(min-width: 1024px) 40vw, 1px"
              className={cn("absolute! inset-0 transition-opacity duration-700 ease-leaf", i === active ? "opacity-100" : "opacity-0")}
            />
          ))}
        </div>
      </div>
      <ul className="lg:col-span-7">
        {items.map((item, i) => (
          <li key={item.name} className="border-t border-forest/25 last:border-b">
            <Link
              href={item.href}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              className="group block py-8 lg:py-10"
            >
              <Photo image={item.image} lang={lang} decorative sizes="(min-width: 1024px) 1px, 92vw" className="mb-6 aspect-[3/2] lg:hidden" />
              <h3 className={cn("text-title transition-[color,transform] duration-500 ease-leaf", i === active ? "lg:translate-x-4 lg:text-forest" : "lg:text-charcoal/75")}>
                {item.name}
              </h3>
              <div className="mt-4 flex flex-wrap items-end justify-between gap-x-10 gap-y-3">
                <p className="max-w-[44ch]">{item.text}</p>
                <span className="inline-flex items-center gap-2 font-semibold text-forest">
                  {item.link}
                  <ArrowRight aria-hidden size={18} className="transition-transform duration-300 group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
