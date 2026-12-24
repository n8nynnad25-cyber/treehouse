"use client";

import { useParams } from "next/navigation";
import { buttonClass } from "@/components/ButtonLink";
import { getDictionary, isLocale } from "@/i18n";
import { whatsappLink } from "@/lib/whatsapp";

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  const { lang } = useParams<{ lang: string }>();
  const t = getDictionary(isLocale(lang) ? lang : "en");
  return (
    <section className="flex min-h-svh items-center bg-deep text-soft">
      <div className="shell py-32">
        <h1 className="text-title">{t.error.title}</h1>
        <p className="mt-6 max-w-[48ch] text-lead">{t.error.text}</p>
        <div className="mt-9 flex flex-wrap gap-3">
          <button type="button" onClick={reset} className={buttonClass()}>{t.error.retry}</button>
          <a href={whatsappLink(t.common.whatsappGreeting)} target="_blank" rel="noopener noreferrer" className={buttonClass("outline")}>{t.common.whatsapp}</a>
        </div>
      </div>
    </section>
  );
}
