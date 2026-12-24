import Link from "next/link";
import { hasPlaceholderImages } from "@/data/images";
import { mapLinks, restaurant } from "@/data/restaurant";
import { localePath, type Dictionary, type Locale } from "@/i18n";
import { whatsappLink } from "@/lib/whatsapp";
import { Logo } from "./Logo";

export function Footer({ lang, t }: { lang: Locale; t: Dictionary }) {
  const pages = [
    [t.nav.about, "/about"],
    [t.nav.menu, "/menu"],
    [t.nav.gallery, "/gallery"],
    [t.nav.events, "/events"],
    [t.nav.contact, "/contact"],
    [t.nav.book, "/reservations"],
  ];
  const item = "inline-block py-1.5 underline-offset-4 hover:underline";
  const external = { target: "_blank", rel: "noopener noreferrer", className: item };

  return (
    <footer className="bg-charcoal text-soft">
      <div className="shell grid gap-12 pb-10 pt-20 sm:grid-cols-2 lg:grid-cols-12">
        <div className="sm:col-span-2 lg:col-span-5">
          <Logo className="text-[clamp(2.5rem,5vw,4.5rem)]!" />
          <p className="mt-6 max-w-[34ch] opacity-80">{t.footer.tagline}</p>
        </div>
        <nav aria-label={t.footer.explore} className="lg:col-span-2">
          <h2 className="mb-3 text-xl">{t.footer.explore}</h2>
          <ul>
            {pages.map(([label, href]) => (
              <li key={href}><Link href={localePath(lang, href)} className={item}>{label}</Link></li>
            ))}
          </ul>
        </nav>
        <div className="lg:col-span-3">
          <h2 className="mb-3 text-xl">{t.footer.visit}</h2>
          <address className="not-italic">
            {restaurant.address.street}
            <br />
            {restaurant.address.area}, {restaurant.address.city}
            <br />
            {restaurant.address.country[lang]}
          </address>
          <a href={mapLinks.directions} {...external}>{t.common.directions}</a>
        </div>
        <div className="lg:col-span-2">
          <h2 className="mb-3 text-xl">{t.footer.talk}</h2>
          <ul>
            <li><a href={`tel:${restaurant.phone.international}`} className={item}>{restaurant.phone.display}</a></li>
            <li><a href={whatsappLink(t.common.whatsappGreeting)} {...external}>WhatsApp</a></li>
            <li><a href={restaurant.instagram.url} {...external}>{restaurant.instagram.handle}</a></li>
          </ul>
        </div>
      </div>
      <div className="shell flex flex-col gap-2 pb-24 text-sm opacity-75 sm:pb-10 sm:pr-28 lg:flex-row lg:justify-between lg:gap-10">
        <p>© {new Date().getFullYear()} {restaurant.name}. {t.footer.rights}</p>
        {hasPlaceholderImages && <p>{t.common.illustrative}</p>}
      </div>
    </footer>
  );
}
