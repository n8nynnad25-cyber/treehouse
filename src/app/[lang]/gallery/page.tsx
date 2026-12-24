import { Gallery } from "@/components/Gallery";
import { InstagramIcon } from "@/components/InstagramIcon";
import { PageHero } from "@/components/PageHero";
import { hasPlaceholderImages, images } from "@/data/images";
import { restaurant } from "@/data/restaurant";
import { metadataFor, pageContext, type PageProps } from "@/lib/page";

export const generateMetadata = metadataFor("gallery");

export default async function GalleryPage({ params }: PageProps) {
  const { lang, t } = await pageContext(params);

  return (
    <>
      <PageHero title={t.gallery.title} lead={t.gallery.lead} image={images.palmsEvening} lang={lang} imageClassName="object-[50%_40%]" />
      <Gallery lang={lang} t={t.gallery} />
      <div className="shell flex flex-wrap items-center justify-between gap-6 pb-24">
        {hasPlaceholderImages && <p className="max-w-[60ch]">{t.common.illustrative}</p>}
        <a href={restaurant.instagram.url} target="_blank" rel="noopener noreferrer" className="link-line text-forest">
          <InstagramIcon /> {t.home.instagram.follow}
        </a>
      </div>
    </>
  );
}
