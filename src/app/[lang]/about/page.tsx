import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { ButtonLink } from "@/components/ButtonLink";
import { Reveal } from "@/components/Motion";
import { PageHero } from "@/components/PageHero";
import { Photo } from "@/components/Photo";
import { SectionHeading } from "@/components/SectionHeading";
import { images } from "@/data/images";
import { localePath } from "@/i18n";
import { metadataFor, pageContext, type PageProps } from "@/lib/page";

export const generateMetadata = metadataFor("about");

export default async function AboutPage({ params }: PageProps) {
  const { lang, t } = await pageContext(params);
  const a = t.about;

  return (
    <>
      <PageHero tall title={a.title} lead={a.lead} image={images.gardenTree} lang={lang} imageClassName="object-[50%_20%]" />

      <section className="section-y shell grid gap-12 lg:grid-cols-12">
        <Reveal className="lg:col-span-6">
          <SectionHeading title={a.concept.title} className="text-forest" />
          <p className="mt-8 max-w-[54ch] text-lead">{a.concept.text}</p>
        </Reveal>
        <div className="lg:col-span-5 lg:col-start-8">
          <Photo image={images.gardenLantern} lang={lang} sizes="(min-width: 1024px) 38vw, 92vw" className="aspect-[4/5]" />
        </div>
        <Photo image={images.deckCovered} lang={lang} sizes="(min-width: 1024px) 46vw, 92vw" className="aspect-[4/3] lg:col-span-6 lg:-mt-40" />
        <Reveal className="lg:col-span-5 lg:col-start-8 lg:pt-6">
          <SectionHeading title={a.connection.title} size="heading" className="text-forest" />
          <p className="mt-6 max-w-[50ch]">{a.connection.text}</p>
        </Reveal>
      </section>

      <section className="grid bg-beige lg:grid-cols-2">
        <Photo image={images.gardenPalms} lang={lang} sizes="(min-width: 1024px) 50vw, 100vw" className="min-h-[70svh] lg:min-h-svh" />
        <div className="flex items-center px-[clamp(1.25rem,5vw,5.5rem)] py-20">
          <Reveal>
            <SectionHeading title={a.outdoor.title} className="text-forest" />
            <p className="mt-8 max-w-[48ch] text-lead">{a.outdoor.text}</p>
          </Reveal>
        </div>
      </section>

      <section className="relative isolate flex min-h-svh items-end bg-charcoal text-soft">
        <Photo image={images.grillEmbers} lang={lang} sizes="100vw" className="absolute! inset-0 -z-20" />
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,rgb(23_25_23/.9),transparent_75%)]" />
        <Reveal className="shell pb-20 pt-40">
          <SectionHeading title={a.brazil.title} className="max-w-3xl">{a.brazil.text}</SectionHeading>
          <ButtonLink href={localePath(lang, "/menu")} className="mt-8">{a.brazil.link}</ButtonLink>
        </Reveal>
      </section>

      <section className="section-y shell grid items-center gap-12 lg:grid-cols-12">
        <Reveal className="lg:col-span-5">
          <SectionHeading title={a.lounge.title} className="text-forest" />
          <p className="mt-8 max-w-[48ch] text-lead">{a.lounge.text}</p>
          <Link href={localePath(lang, "/reservations")} className="link-line mt-6 text-forest">
            {a.lounge.link} <ArrowRight aria-hidden size={18} />
          </Link>
        </Reveal>
        <Photo image={images.cocktailVinyl} lang={lang} sizes="(min-width: 1024px) 50vw, 92vw" className="aspect-[4/5] lg:col-span-6 lg:col-start-7" />
      </section>
    </>
  );
}
