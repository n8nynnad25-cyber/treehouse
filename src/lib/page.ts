import type { Metadata } from "next";
import { getDictionary, type Locale } from "@/i18n";
import { pageMetadata, type PageKey } from "./seo";

export type PageProps = { params: Promise<{ lang: string }> };

/** The layout has already rejected unknown languages, so the cast is safe. */
export async function pageContext(params: PageProps["params"]) {
  const lang = (await params).lang as Locale;
  return { lang, t: getDictionary(lang) };
}

export const metadataFor =
  (page: PageKey) =>
  async ({ params }: PageProps): Promise<Metadata> =>
    pageMetadata((await params).lang as Locale, page);
