import { mapLinks } from "@/data/restaurant";
import type { Dictionary, Locale } from "@/i18n";

export function MapEmbed({ lang, t }: { lang: Locale; t: Dictionary["contact"] }) {
  return (
    <div className="relative h-[28rem] bg-beige lg:h-[38rem]">
      <p className="absolute inset-0 grid place-items-center">{t.mapLoading}</p>
      <iframe
        src={mapLinks.embed(lang)}
        title={t.mapTitle}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
        className="relative size-full border-0"
      />
    </div>
  );
}
