import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { ReservationForm } from "@/components/ReservationForm";
import { images } from "@/data/images";
import { restaurant } from "@/data/restaurant";
import { localePath } from "@/i18n";
import { metadataFor, pageContext, type PageProps } from "@/lib/page";
import { whatsappLink } from "@/lib/whatsapp";

export const generateMetadata = metadataFor("reservations");

export default async function ReservationsPage({ params }: PageProps) {
  const { lang, t } = await pageContext(params);
  const r = t.reservations;

  return (
    <>
      <PageHero title={r.title} lead={r.lead} image={images.cocktailLamp} lang={lang} imageClassName="object-[50%_38%]" />
      <section className="shell grid gap-16 py-16 lg:grid-cols-12 lg:py-24">
        <div className="lg:col-span-7"><ReservationForm lang={lang} t={r} /></div>
        <aside className="lg:col-span-4 lg:col-start-9">
          <h2 className="text-heading">{r.aside.title}</h2>
          <p className="mt-4 max-w-[40ch]">{r.aside.text}</p>
          <ul className="mt-4">
            <li><a href={`tel:${restaurant.phone.international}`} className="link-line text-forest">{restaurant.phone.display}</a></li>
            <li><a href={whatsappLink(t.common.whatsappGreeting)} target="_blank" rel="noopener noreferrer" className="link-line text-forest">{t.common.whatsapp}</a></li>
          </ul>
          <h2 className="mt-12 text-2xl">{r.aside.groups}</h2>
          <Link href={localePath(lang, "/events")} className="link-line mt-1 text-forest">{r.aside.groupsLink}</Link>
        </aside>
      </section>
    </>
  );
}
