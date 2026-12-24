"use client";

import { useEffect, useRef, useSyncExternalStore, type KeyboardEvent } from "react";
import { menu } from "@/data/menu";
import type { Dictionary, Locale } from "@/i18n";
import { cn, formatPrice } from "@/lib/utils";
import { Photo } from "./Photo";

const subscribe = (notify: () => void) => {
  window.addEventListener("hashchange", notify);
  return () => window.removeEventListener("hashchange", notify);
};

export function MenuSection({ lang, t }: { lang: Locale; t: Dictionary["menu"] }) {
  // The open category lives in the address (/menu#desserts), so it can be shared.
  const hash = useSyncExternalStore(subscribe, () => window.location.hash.slice(1), () => "");
  const active = Math.max(0, menu.findIndex((c) => c.id === hash));
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const section = useRef<HTMLDivElement>(null);

  // Links to a category from other pages land on the menu, not the page top.
  useEffect(() => {
    if (menu.some((c) => c.id === window.location.hash.slice(1))) section.current?.scrollIntoView();
  }, []);

  const select = (index: number) => {
    window.history.replaceState(window.history.state, "", `#${menu[index].id}`);
    window.dispatchEvent(new Event("hashchange"));
    // Deep in a long list, return to the start of the new category.
    if (section.current && section.current.getBoundingClientRect().top < 0) section.current.scrollIntoView();
    const tab = tabs.current[index];
    const list = tab?.parentElement;
    if (tab && list) list.scrollTo({ left: tab.offsetLeft - (list.clientWidth - tab.clientWidth) / 2, behavior: "smooth" });
  };

  const onKeyDown = (event: KeyboardEvent) => {
    const last = menu.length - 1;
    const next = {
      ArrowRight: active === last ? 0 : active + 1,
      ArrowLeft: active === 0 ? last : active - 1,
      Home: 0,
      End: last,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    select(next);
    tabs.current[next]?.focus({ preventScroll: true });
  };

  return (
    <div ref={section} className="-scroll-mt-7">
      <div className="sticky top-17 z-30 border-b border-forest/20 bg-soft">
        <div role="tablist" aria-label={t.categories} onKeyDown={onKeyDown} className="shell scrollbar-none relative flex gap-7 overflow-x-auto lg:gap-9 2xl:justify-between">
          {menu.map((category, i) => (
            <button
              key={category.id}
              ref={(el) => { tabs.current[i] = el; }}
              type="button"
              role="tab"
              id={`tab-${category.id}`}
              aria-selected={i === active}
              aria-controls={`panel-${category.id}`}
              tabIndex={i === active ? 0 : -1}
              onClick={() => select(i)}
              className={cn(
                "shrink-0 whitespace-nowrap border-b-2 py-5 font-semibold -outline-offset-4 transition-colors duration-300",
                i === active ? "border-forest text-forest" : "border-transparent text-charcoal/75 hover:text-forest",
              )}
            >
              {category.title[lang]}
            </button>
          ))}
        </div>
      </div>

      {menu.map((category, i) => (
        <div
          key={category.id}
          role="tabpanel"
          id={`panel-${category.id}`}
          aria-labelledby={`tab-${category.id}`}
          hidden={i !== active}
          className="shell py-14 lg:py-20"
        >
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <Photo image={category.image} lang={lang} sizes="(min-width: 1024px) 40vw, 92vw" className="aspect-[4/3] lg:col-span-5 lg:aspect-[4/5]" />
            <div className="min-w-0 lg:col-span-7">
              <h2 className="text-title text-forest">{category.title[lang]}</h2>
              <ul className="mt-8 lg:mt-12">
                {category.items.map((item) => (
                  <li key={item.name.en} className="flex gap-5 border-t border-forest/20 py-6">
                    {item.image && <Photo image={item.image} lang={lang} sizes="112px" className="size-24 shrink-0 sm:size-28" />}
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                        <h3 className="min-w-0 text-2xl leading-snug sm:flex-1">{item.name[lang]}</h3>
                        <span className="whitespace-nowrap font-semibold tabular-nums text-forest">
                          {item.price === null ? (
                            <>
                              <span aria-hidden="true">{formatPrice(null, lang)}</span>
                              <span className="sr-only">{t.noPrice}</span>
                            </>
                          ) : (
                            formatPrice(item.price, lang)
                          )}
                        </span>
                      </div>
                      <p className="mt-1.5 max-w-[52ch] text-charcoal/80">{item.description[lang]}</p>
                      {item.label && <p className="mt-2 text-sm font-semibold text-forest">{item.label[lang]}</p>}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
