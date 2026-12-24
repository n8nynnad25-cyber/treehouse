import { MessageCircle } from "lucide-react";
import { ButtonLink } from "@/components/ButtonLink";
import { Reveal } from "@/components/Motion";
import { PageHero } from "@/components/PageHero";
import { Photo } from "@/components/Photo";
import { SectionHeading } from "@/components/SectionHeading";
import { images } from "@/data/images";
import { metadataFor, pageContext, type PageProps } from "@/lib/page";
import { whatsappLink } from "@/lib/whatsapp";

export const generateMetadata = metadataFor("events");

export default async function EventsPage({ params }: PageProps) {
  const { lang, t } = await pageContext(params);
  const e = t.events;
  const enquire = whatsappLink(e.message);

  return (
    <>
      <PageHero tall title={e.title} lead={e.lead} image={images.eventDeck} lang={lang} />

      <section className="section-y shell grid gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <SectionHeading title={e.introTitle} className="text-forest" />
            <p className="mt-8 max-w-[48ch] text-lead">{e.intro}</p>
            <ButtonLink href={enquire} variant="forest" className="mt-9">
              <MessageCircle aria-hidden size={20} /> {e.ctaButton}
            </ButtonLink>
          </div>
        </div>
        <div className="lg:col-span-7">
          <ul>
            {e.types.map((type) => (
              <li key={type.name} className="border-t border-forest/25 py-7">
                <h3 className="text-heading">{type.name}</h3>
                <p className="mt-3 max-w-[50ch]">{type.text}</p>
              </li>
            ))}
          </ul>
          <Photo image={images.eventTable} lang={lang} sizes="(min-width: 1024px) 55vw, 92vw" className="mt-8 aspect-[4/3]" />
        </div>
      </section>

      <section className="relative isolate bg-deep text-soft">
        <Photo image={images.eventFlowers} lang={lang} decorative sizes="100vw" className="absolute! inset-0 -z-20" />
        <div className="absolute inset-0 -z-10 bg-deep/70" />
        <Reveal className="shell py-32 lg:py-48">
          <SectionHeading title={e.ctaTitle} className="max-w-5xl">{e.ctaText}</SectionHeading>
          <ButtonLink href={enquire} className="mt-9">
            <MessageCircle aria-hidden size={20} /> {e.ctaButton}
          </ButtonLink>
        </Reveal>
      </section>
    </>
  );
}
