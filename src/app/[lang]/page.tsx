import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { ButtonLink } from "@/components/ButtonLink";
import { ExperienceList } from "@/components/ExperienceList";
import { Hero } from "@/components/Hero";
import { InstagramFeed } from "@/components/InstagramFeed";
import { InstagramIcon } from "@/components/InstagramIcon";
import { Reveal } from "@/components/Motion";
import { Photo } from "@/components/Photo";
import { ReservationCta } from "@/components/ReservationCta";
import { SectionHeading } from "@/components/SectionHeading";
import { SignatureDishes } from "@/components/SignatureDishes";
import { images } from "@/data/images";
import { restaurant } from "@/data/restaurant";
import { localePath } from "@/i18n";
import { metadataFor, pageContext, type PageProps } from "@/lib/page";

export const generateMetadata = metadataFor("home");

export default async function HomePage({ params }: PageProps) {
  const { lang, t } = await pageContext(params);
  const h = t.home;
  const href = (path: string) => localePath(lang, path);
  const experiences = [
    { href: href("/menu"), image: images.gardenPalms },
    { href: `${href("/menu")}#main-courses`, image: images.deckCovered },
    { href: href("/gallery"), image: images.cocktailVinyl },
    { href: href("/events"), image: images.eventDeck },
  ].map((item, i) => ({ ...item, ...h.experience.items[i] }));

  return (
    <>
      <Hero lang={lang} t={h.hero} />

      {/* The photo rises out of this section into the hero, like the tree through the deck. */}
      <section className="bg-beige">
        <div className="shell grid gap-12 pb-24 pt-20 lg:grid-cols-12 lg:pb-36 lg:pt-32">
          <Reveal className="lg:col-span-6">
            <h2 className="text-title text-forest">{h.intro.title}</h2>
            <p className="mt-8 max-w-[50ch] text-lead">{h.intro.text}</p>
            <Link href={href("/about")} className="link-line mt-6 text-forest">
              {h.intro.link} <ArrowRight aria-hidden size={18} />
            </Link>
          </Reveal>
          <div className="relative z-10 lg:col-span-5 lg:col-start-8 lg:-mt-48">
            <Photo image={images.gardenTree} lang={lang} sizes="(min-width: 1024px) 38vw, 92vw" className="aspect-[4/5] lg:aspect-[3/4]" />
          </div>
        </div>
      </section>

      <section className="section-y shell">
        <SectionHeading title={h.experience.title} className="mb-14 max-w-4xl text-forest lg:mb-20" />
        <ExperienceList items={experiences} lang={lang} />
      </section>

      <section className="bg-charcoal text-soft">
        <div className="relative isolate flex min-h-[80svh] items-end">
          <Photo image={images.grillFlames} lang={lang} sizes="100vw" className="absolute! inset-0 -z-20" imageClassName="object-[50%_35%]" />
          <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,var(--color-charcoal),rgb(23_25_23/.35)_70%,rgb(23_25_23/.2))]" />
          <div className="shell pb-16 pt-40">
            <SectionHeading title={h.dishes.title}>{h.dishes.text}</SectionHeading>
          </div>
        </div>
        <div className="shell pb-24 pt-10 lg:pb-36">
          <SignatureDishes lang={lang} />
          <ButtonLink href={href("/menu")} className="mt-16">{h.dishes.link}</ButtonLink>
        </div>
      </section>

      <section className="section-y overflow-hidden bg-forest text-soft">
        <div className="shell grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="grid grid-cols-12 items-end gap-4 lg:col-span-7 lg:gap-6">
            <Photo image={images.cocktailLamp} lang={lang} sizes="(min-width: 1024px) 34vw, 58vw" className="col-span-7 aspect-[3/4]" />
            <Photo image={images.cocktailPour} lang={lang} sizes="(min-width: 1024px) 22vw, 38vw" className="col-span-5 mb-[-12%] aspect-[3/4]" />
          </div>
          <Reveal className="pt-8 lg:col-span-5 lg:pt-0">
            <SectionHeading title={h.cocktails.title}>{h.cocktails.text}</SectionHeading>
            <Link href={`${href("/menu")}#cocktails`} className="link-line mt-6">
              {h.cocktails.link} <ArrowRight aria-hidden size={18} />
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="relative isolate flex min-h-svh items-center bg-deep text-soft">
        <Photo image={images.gardenLights} lang={lang} sizes="100vw" className="absolute! inset-0 -z-20" imageClassName="object-[50%_70%]" />
        <div className="absolute inset-0 -z-10 bg-deep/55" />
        <Reveal className="shell py-28">
          <SectionHeading title={h.atmosphere.title} className="max-w-4xl">{h.atmosphere.text}</SectionHeading>
          <ButtonLink href={href("/gallery")} variant="outline" className="mt-9">{h.atmosphere.link}</ButtonLink>
        </Reveal>
      </section>

      <section className="section-y shell">
        <div className="grid items-end gap-10 lg:grid-cols-12 lg:gap-16">
          <Photo image={images.eventTable} lang={lang} sizes="(min-width: 1024px) 62vw, 92vw" className="aspect-[3/2] lg:col-span-8" />
          <Reveal className="lg:col-span-4">
            <SectionHeading title={h.events.title} size="heading" className="text-forest">{h.events.text}</SectionHeading>
            <ButtonLink href={href("/events")} variant="forest" className="mt-8">{h.events.link}</ButtonLink>
          </Reveal>
        </div>
      </section>

      <section className="shell pb-24 lg:pb-36">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
          <SectionHeading title={h.instagram.title} size="heading" className="text-forest">{h.instagram.text}</SectionHeading>
          <a href={restaurant.instagram.url} target="_blank" rel="noopener noreferrer" className="link-line text-forest">
            <InstagramIcon /> {h.instagram.follow}
          </a>
        </div>
        <InstagramFeed t={h.instagram} newTab={t.common.newTab} />
      </section>

      <ReservationCta lang={lang} t={h.reserve} />
    </>
  );
}
