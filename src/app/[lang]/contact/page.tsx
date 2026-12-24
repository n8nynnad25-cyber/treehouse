import { MapPin, MessageCircle } from "lucide-react";
import { ButtonLink } from "@/components/ButtonLink";
import { MapEmbed } from "@/components/MapEmbed";
import { OpeningHours } from "@/components/OpeningHours";
import { PageHero } from "@/components/PageHero";
import { images } from "@/data/images";
import { mapLinks, restaurant } from "@/data/restaurant";
import { metadataFor, pageContext, type PageProps } from "@/lib/page";
import { whatsappLink } from "@/lib/whatsapp";

export const generateMetadata = metadataFor("contact");

export default async function ContactPage({ params }: PageProps) {
  const { lang, t } = await pageContext(params);
  const c = t.contact;
  const { address, phone, instagram } = restaurant;

  return (
    <>
      <PageHero title={c.title} lead={c.lead} image={images.gardenPalms} lang={lang} />
      <section className="shell grid gap-x-10 gap-y-12 py-16 sm:grid-cols-2 lg:grid-cols-12 lg:py-24">
        <div className="lg:col-span-5">
          <h2 className="text-heading text-forest">{c.address}</h2>
          <address className="mt-4 text-lead not-italic">
            {restaurant.name}
            <br />
            {address.street}
            <br />
            {address.area}, {address.city}, {address.country[lang]}
          </address>
          <p className="mt-3">{c.pets}</p>
        </div>
        <div className="lg:col-span-4">
          <h2 className="mb-4 text-heading text-forest">{c.hours}</h2>
          <OpeningHours t={c} />
        </div>
        <div className="lg:col-span-3">
          <h2 className="text-heading text-forest">{c.phone}</h2>
          <a href={`tel:${phone.international}`} className="link-line mt-2">{phone.display}</a>
          <h2 className="mt-8 text-heading text-forest">{c.instagram}</h2>
          <a href={instagram.url} target="_blank" rel="noopener noreferrer" className="link-line mt-2">{instagram.handle}</a>
        </div>
        <div className="flex flex-wrap gap-3 sm:col-span-2 lg:col-span-12">
          <ButtonLink href={mapLinks.directions} variant="forest"><MapPin aria-hidden size={20} /> {t.common.directions}</ButtonLink>
          <ButtonLink href={whatsappLink(t.common.whatsappGreeting)}  className="hover:bg-deep hover:text-soft"><MessageCircle aria-hidden size={20} /> {t.common.whatsapp}</ButtonLink>
        </div>
      </section>
      <MapEmbed lang={lang} t={c} />
    </>
  );
}
