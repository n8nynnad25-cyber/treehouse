import { instagramPosts, postUrl } from "@/data/instagram";
import type { Dictionary } from "@/i18n";

function Post({ code, t, newTab }: { code: string; t: Dictionary["home"]["instagram"]; newTab: string }) {
  return (
    <li className="@container w-[min(86vw,25rem)] shrink-0 snap-center lg:w-auto">
      {/* Photos are 3:4; the rest is Instagram's own header and footer. */}
      <div className="relative h-[calc(133.4cqw+14.5rem)] bg-beige">
        <p className="absolute inset-0 grid place-items-center opacity-70">{t.loading}</p>
        <iframe
          src={`${postUrl(code)}embed/`}
          title={`Instagram ${code}`}
          loading="lazy"
          scrolling="no"
          className="relative size-full border-0"
        />
      </div>
      <a href={postUrl(code)} target="_blank" rel="noopener noreferrer" aria-label={`${t.view} (${newTab})`} className="link-line mt-3 text-sm">
        {t.view}
      </a>
    </li>
  );
}

export function InstagramFeed({ t, newTab }: { t: Dictionary["home"]["instagram"]; newTab: string }) {
  return (
    <ul className="scrollbar-none -mx-[clamp(1.25rem,5vw,5.5rem)] flex snap-x snap-mandatory gap-5 overflow-x-auto px-[clamp(1.25rem,5vw,5.5rem)] lg:mx-0 lg:grid lg:grid-cols-3 lg:gap-8 lg:overflow-visible lg:px-0">
      {instagramPosts.map((code) => (
        <Post key={code} code={code} t={t} newTab={newTab} />
      ))}
    </ul>
  );
}
