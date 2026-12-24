import type { SiteImage } from "@/data/images";
import type { Locale } from "@/i18n";
import { cn } from "@/lib/utils";
import { Photo } from "./Photo";

type Props = { title: string; lead: string; image: SiteImage; lang: Locale; imageClassName?: string; tall?: boolean };

/** Opening photograph and title for the inner pages. */
export function PageHero({ title, lead, image, lang, imageClassName, tall }: Props) {
  return (
    <section className={cn("relative isolate flex items-end bg-deep text-soft", tall ? "min-h-[88svh]" : "min-h-[62svh]")}>
      <Photo image={image} lang={lang} priority decorative sizes="100vw" className="absolute! inset-0 -z-10" imageClassName={imageClassName} />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,rgb(16_40_32/.88),rgb(16_40_32/.45)_60%,rgb(16_40_32/.5))]" />
      <div className="shell grid items-end gap-6 pb-14 pt-36 lg:grid-cols-12 lg:pb-20">
        <h1 className="text-title lg:col-span-7">{title}</h1>
        <p className="max-w-[40ch] text-lead lg:col-span-4 lg:col-start-9">{lead}</p>
      </div>
    </section>
  );
}
