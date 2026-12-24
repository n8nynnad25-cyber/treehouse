import { images } from "@/data/images";
import { localePath, type Dictionary, type Locale } from "@/i18n";
import { ButtonLink } from "./ButtonLink";
import { Photo } from "./Photo";
import { SectionHeading } from "./SectionHeading";

export function ReservationCta({ lang, t }: { lang: Locale; t: Dictionary["home"]["reserve"] }) {
  return (
    <section className="grid bg-forest text-soft md:grid-cols-2">
      <Photo image={images.gardenLongTable} lang={lang} decorative sizes="(min-width: 768px) 50vw, 100vw" className="min-h-[20rem] md:min-h-[38rem]" />
      <div className="flex flex-col items-start justify-center px-[clamp(1.25rem,5vw,5.5rem)] py-16">
        <SectionHeading title={t.title}>{t.text}</SectionHeading>
        <ButtonLink href={localePath(lang, "/reservations")} className="mt-9">{t.button}</ButtonLink>
      </div>
    </section>
  );
}
