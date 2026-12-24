import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { Footer } from "@/components/Footer";
import { MotionProvider } from "@/components/Motion";
import { Navbar } from "@/components/Navbar";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { restaurant } from "@/data/restaurant";
import { getDictionary, isLocale, localeMeta, locales } from "@/i18n";
import { fontClasses } from "@/lib/fonts";
import { restaurantJsonLd } from "@/lib/seo";
import { siteUrl } from "@/lib/utils";
import "../globals.css";

export const dynamicParams = false;
export const generateStaticParams = () => locales.map((lang) => ({ lang }));

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: restaurant.name, template: `%s | ${restaurant.name}` },
  applicationName: restaurant.name,
};

export const viewport: Viewport = { themeColor: "#102820" };

type Props = { children: ReactNode; params: Promise<{ lang: string }> };

export default async function RootLayout({ children, params }: Props) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = getDictionary(lang);

  return (
    <html lang={localeMeta[lang].htmlLang} className={fontClasses} data-scroll-behavior="smooth">
      <body>
        <noscript>
          <style>{"[data-reveal]{opacity:1!important;transform:none!important}"}</style>
        </noscript>
        <a href="#content" className="fixed left-4 top-4 z-60 -translate-y-24 bg-gold px-5 py-3 font-semibold text-deep focus:translate-y-0">
          {t.nav.skip}
        </a>
        <MotionProvider>
          <Navbar lang={lang} t={t.nav} />
          <main id="content" tabIndex={-1} className="outline-none">{children}</main>
        </MotionProvider>
        <Footer lang={lang} t={t} />
        <WhatsAppButton t={t.common} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(restaurantJsonLd(lang)).replace(/</g, "\\u003c") }}
        />
      </body>
    </html>
  );
}
