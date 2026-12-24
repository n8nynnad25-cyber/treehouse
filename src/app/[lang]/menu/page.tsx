import { ButtonLink } from "@/components/ButtonLink";
import { MenuSection } from "@/components/MenuSection";
import { PageHero } from "@/components/PageHero";
import { images } from "@/data/images";
import { menuHasPlaceholders } from "@/data/menu";
import { metadataFor, pageContext, type PageProps } from "@/lib/page";
import { whatsappLink } from "@/lib/whatsapp";

export const generateMetadata = metadataFor("menu");

export default async function MenuPage({ params }: PageProps) {
  const { lang, t } = await pageContext(params);

  return (
    <>
      <PageHero title={t.menu.title} lead={t.menu.lead} image={images.grillSmoke} lang={lang} />
      {menuHasPlaceholders && (
        <div className="bg-beige">
          <div className="shell flex flex-wrap items-center justify-between gap-x-10 gap-y-4 py-6">
            <p><strong>{t.menu.sampleTitle}</strong> {t.menu.sampleText}</p>
            <ButtonLink href={whatsappLink(t.menu.askMessage)} variant="forest">{t.menu.askToday}</ButtonLink>
          </div>
        </div>
      )}
      <MenuSection lang={lang} t={t.menu} />
      <p className="shell pb-24">{t.menu.priceNote}</p>
    </>
  );
}
