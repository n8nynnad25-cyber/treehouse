"use client";

import { AnimatePresence, m } from "framer-motion";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { localeMeta, localePath, locales, stripLocale, type Dictionary, type Locale } from "@/i18n";
import { cn } from "@/lib/utils";
import { Logo } from "./Logo";

const links = [
  ["home", "/"],
  ["about", "/about"],
  ["menu", "/menu"],
  ["gallery", "/gallery"],
  ["events", "/events"],
  ["contact", "/contact"],
] as const;

export function Navbar({ lang, t }: { lang: Locale; t: Dictionary["nav"] }) {
  const path = stripLocale(usePathname());
  const [compact, setCompact] = useState(false);
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => setCompact(window.scrollY > 48);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // While the menu is open: lock scrolling, keep focus inside, close on Escape
  // and when the window grows to the desktop layout.
  useEffect(() => {
    if (!open) return;
    const desktop = window.matchMedia("(min-width: 80rem)");
    const close = () => setOpen(false);
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        close();
        toggle.current?.focus();
      }
      if (event.key !== "Tab" || !header.current) return;
      const items = [...header.current.querySelectorAll<HTMLElement>("a, button")].filter((el) => el.offsetParent);
      const edge = event.shiftKey ? items[0] : items[items.length - 1];
      if (document.activeElement === edge) {
        event.preventDefault();
        (event.shiftKey ? items[items.length - 1] : items[0]).focus();
      }
    };
    document.documentElement.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    desktop.addEventListener("change", close);
    return () => {
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", close);
    };
  }, [open]);

  const languages = (
    <div role="group" aria-label={t.language} className="flex items-center text-sm font-semibold">
      {locales.map((locale) => (
        <Link
          key={locale}
          href={localePath(locale, path)}
          hrefLang={localeMeta[locale].htmlLang}
          lang={localeMeta[locale].htmlLang}
          aria-label={localeMeta[locale].label}
          aria-current={locale === lang ? "true" : undefined}
          onClick={() => setOpen(false)}
          className={cn("grid h-11 min-w-10 place-items-center transition-opacity", locale === lang ? "underline underline-offset-4" : "opacity-70 hover:opacity-100")}
        >
          {localeMeta[locale].short}
        </Link>
      ))}
    </div>
  );

  return (
    <header
      ref={header}
      className={cn(
        "fixed inset-x-0 top-0 z-50 text-soft transition-[background-color] duration-500",
        compact || open ? "bg-deep" : "bg-transparent",
      )}
    >
      <div className={cn("shell relative z-10 flex items-center justify-between gap-3 transition-[height] duration-500", compact ? "h-17" : "h-20 lg:h-28")}>
        <Link href={localePath(lang, "/")} onClick={() => setOpen(false)}>
          <Logo className={cn("origin-left transition-transform duration-500", !compact && "lg:scale-125")} />
        </Link>

        <nav aria-label={t.label} className="hidden items-center gap-8 xl:flex">
          {links.map(([key, href]) => (
            <Link
              key={key}
              href={localePath(lang, href)}
              aria-current={path === href ? "page" : undefined}
              className={cn(
                "relative py-3 text-sm font-semibold uppercase tracking-[0.06em] after:absolute after:inset-x-0 after:bottom-2 after:h-px after:origin-left after:bg-gold after:transition-transform after:duration-400",
                path === href ? "after:scale-x-100" : "after:scale-x-0 hover:after:scale-x-100",
              )}
            >
              {t[key]}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-0.5 sm:gap-4">
          <div className="hidden xl:block">{languages}</div>
          <Link
            href={localePath(lang, "/reservations")}
            onClick={() => setOpen(false)}
            className="inline-flex min-h-11 items-center whitespace-nowrap bg-gold px-3 text-sm font-semibold text-deep transition-colors duration-300 hover:bg-beige sm:px-6"
          >
            {t.book}
          </Link>
          <button
            ref={toggle}
            type="button"
            className="-mr-3 grid size-12 place-items-center xl:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t.close : t.open}
            onClick={() => setOpen(!open)}
          >
            {open ? <X aria-hidden /> : <Menu aria-hidden />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <m.div
            id="mobile-menu"
            className="fixed inset-0 overflow-y-auto bg-deep pt-24 xl:hidden"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.5, ease: [0.22, 0.8, 0.24, 1] }}
          >
            <nav aria-label={t.label} className="shell flex min-h-full flex-col justify-between gap-8 pb-10">
              <ul>
                {links.map(([key, href]) => (
                  <li key={key}>
                    <Link
                      href={localePath(lang, href)}
                      aria-current={path === href ? "page" : undefined}
                      onClick={() => setOpen(false)}
                      className={cn("block py-2.5 font-display text-[2.5rem] leading-tight", path === href && "text-gold")}
                    >
                      {t[key]}
                    </Link>
                  </li>
                ))}
              </ul>
              {languages}
            </nav>
          </m.div>
        )}
      </AnimatePresence>
    </header>
  );
}
