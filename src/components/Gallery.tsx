"use client";

import { ChevronLeft, ChevronRight, X } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { gallery, galleryCategories, type GalleryCategory } from "@/data/gallery";
import type { Dictionary, Locale } from "@/i18n";
import { cn } from "@/lib/utils";

export function Gallery({ lang, t }: { lang: Locale; t: Dictionary["gallery"] }) {
  const [filter, setFilter] = useState<GalleryCategory | "all">("all");
  const [index, setIndex] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const touchX = useRef(0);

  const items = filter === "all" ? gallery : gallery.filter((item) => item.category === filter);
  const current = index === null ? null : items[index];
  const step = (by: number) => setIndex((i) => (i === null ? i : (i + by + items.length) % items.length));

  const isOpen = index !== null;
  useEffect(() => {
    if (!isOpen) return;
    dialog.current?.showModal();
    document.documentElement.style.overflow = "hidden";
    return () => { document.documentElement.style.overflow = ""; };
  }, [isOpen]);

  const filters: [GalleryCategory | "all", string][] = [
    ["all", t.all],
    ...(Object.keys(galleryCategories) as GalleryCategory[]).map((key): [GalleryCategory, string] => [key, galleryCategories[key][lang]]),
  ];
  const control = "grid size-13 place-items-center bg-deep/70 text-soft transition-colors hover:bg-gold hover:text-deep";

  return (
    <div className="shell py-14 lg:py-20">
      <div role="group" aria-label={t.filter} className="mb-10 flex flex-wrap gap-x-8 gap-y-1">
        {filters.map(([key, label]) => (
          <button
            key={key}
            type="button"
            aria-pressed={filter === key}
            onClick={() => setFilter(key)}
            className={cn("min-h-11 border-b-2 font-semibold transition-colors", filter === key ? "border-forest text-forest" : "border-transparent text-charcoal/75 hover:text-forest")}
          >
            {label}
          </button>
        ))}
      </div>

      <ul className="columns-1 gap-4 min-[480px]:columns-2 lg:columns-3 lg:gap-6">
        {items.map(({ image }, i) => (
          <li key={image.src.src} className="mb-4 break-inside-avoid lg:mb-6">
            <button type="button" onClick={() => setIndex(i)} aria-label={`${t.enlarge}: ${image.alt[lang]}`} className="group block w-full overflow-hidden bg-deep">
              <Image
                src={image.src}
                alt=""
                placeholder="blur"
                sizes="(min-width: 1024px) 32vw, (min-width: 480px) 46vw, 92vw"
                className="h-auto w-full transition-transform duration-1000 ease-leaf group-hover:scale-[1.03]"
              />
            </button>
          </li>
        ))}
      </ul>

      {current && index !== null && (
        <dialog
          ref={dialog}
          aria-label={t.dialog}
          onClose={() => setIndex(null)}
          onKeyDown={(event) => {
            if (event.key === "ArrowRight") step(1);
            if (event.key === "ArrowLeft") step(-1);
          }}
          onTouchStart={(event) => { touchX.current = event.touches[0].clientX; }}
          onTouchEnd={(event) => {
            const moved = event.changedTouches[0].clientX - touchX.current;
            if (Math.abs(moved) > 50) step(moved < 0 ? 1 : -1);
          }}
          className="m-0 h-dvh max-h-none w-screen max-w-none bg-charcoal text-soft backdrop:bg-charcoal"
        >
          <figure className="flex h-full flex-col">
            <div className="relative min-h-0 flex-1" onClick={(event) => { if (event.target === event.currentTarget) dialog.current?.close(); }}>
              <Image key={current.image.src.src} src={current.image.src} alt={current.image.alt[lang]} fill sizes="100vw" placeholder="blur" className="pointer-events-none object-contain" />
            </div>
            <figcaption className="flex min-h-20 items-center gap-6 px-5 py-4 sm:px-8" aria-live="polite">
              <span className="tabular-nums opacity-75">{index + 1} / {items.length}</span>
              <span>{current.image.alt[lang]}</span>
            </figcaption>
          </figure>
          <button type="button" aria-label={t.close} onClick={() => dialog.current?.close()} className={cn(control, "absolute right-3 top-3 sm:right-6 sm:top-6")}><X aria-hidden /></button>
          <button type="button" aria-label={t.previous} onClick={() => step(-1)} className={cn(control, "absolute left-3 top-1/2 -translate-y-1/2 sm:left-6")}><ChevronLeft aria-hidden /></button>
          <button type="button" aria-label={t.next} onClick={() => step(1)} className={cn(control, "absolute right-3 top-1/2 -translate-y-1/2 sm:right-6")}><ChevronRight aria-hidden /></button>
        </dialog>
      )}
    </div>
  );
}
