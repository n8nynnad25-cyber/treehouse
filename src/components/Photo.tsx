import Image from "next/image";
import type { SiteImage } from "@/data/images";
import type { Locale } from "@/i18n";
import { cn } from "@/lib/utils";

type Props = {
  image: SiteImage;
  lang: Locale;
  /** Sets the frame's size, e.g. "aspect-[4/5]". */
  className?: string;
  imageClassName?: string;
  sizes: string;
  priority?: boolean;
  /** Decorative photos repeat nearby text and are hidden from screen readers. */
  decorative?: boolean;
};

/** A photo that fills its frame. */
export function Photo({ image, lang, className, imageClassName, sizes, priority, decorative }: Props) {
  return (
    <div className={cn("relative overflow-hidden bg-deep", className)}>
      <Image
        src={image.src}
        alt={decorative ? "" : image.alt[lang]}
        fill
        sizes={sizes}
        placeholder="blur"
        preload={priority}
        fetchPriority={priority ? "high" : undefined}
        className={cn("object-cover", imageClassName)}
      />
    </div>
  );
}
