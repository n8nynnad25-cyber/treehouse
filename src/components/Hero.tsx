import { images } from "@/data/images";
import { restaurant } from "@/data/restaurant";
import { localePath, type Dictionary, type Locale } from "@/i18n";
import { ButtonLink } from "./ButtonLink";
import { Photo } from "./Photo";

export function Hero({ lang, t }: { lang: Locale; t: Dictionary["home"]["hero"] }) {
  return (
    <section className="relative isolate flex min-h-svh items-end overflow-hidden bg-deep text-soft">
      <Photo
        image={images.gardenDusk}
        lang={lang}
        priority
        sizes="100vw"
        className="absolute! inset-0 -z-20"
        imageClassName="animate-settle object-[50%_42%]"
      />
      {restaurant.heroVideo && (
        <video className="absolute inset-0 -z-20 size-full object-cover motion-reduce:hidden" src={restaurant.heroVideo} autoPlay muted loop playsInline aria-hidden="true" />
      )}
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,rgb(16_40_32/.92),rgb(16_40_32/.42)_55%,rgb(16_40_32/.5))]" />
      <div className="shell grid items-end gap-x-10 gap-y-8 pb-12 pt-32 lg:grid-cols-12 lg:pb-32">
        <h1 className="text-hero lg:col-span-8">{t.title}</h1>
        <div className="lg:col-span-4">
          <p className="max-w-[38ch] text-lead">{t.text}</p>
          <div className="mt-7 flex flex-col gap-3 min-[420px]:flex-row lg:flex-col xl:flex-row">
            <ButtonLink href={localePath(lang, "/menu")}>{t.menu}</ButtonLink>
            <ButtonLink href={localePath(lang, "/reservations")} variant="outline">{t.book}</ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
