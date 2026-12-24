import { restaurant, type Weekday } from "@/data/restaurant";
import type { Dictionary } from "@/i18n";
import { whatsappLink } from "@/lib/whatsapp";

const week: Weekday[] = ["monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday"];

/** Shows confirmed hours from data/restaurant.ts, or an honest prompt to ask. */
export function OpeningHours({ t }: { t: Dictionary["contact"] }) {
  const { confirmed, days } = restaurant.openingHours;
  if (!confirmed) {
    return (
      <>
        <p>{t.hoursPending}</p>
        <p>{t.hoursAsk}</p>
        <a href={whatsappLink(t.hoursMessage)} target="_blank" rel="noopener noreferrer" className="link-line text-forest">{t.hoursLink}</a>
      </>
    );
  }
  return (
    <dl className="max-w-sm">
      {week.map((day) => {
        const hours = days[day];
        if (!hours) return null;
        return (
          <div key={day} className="flex justify-between gap-6 py-1">
            <dt>{t.days[day]}</dt>
            <dd className="tabular-nums">{hours === "closed" ? t.closed : `${hours.opens} – ${hours.closes}`}</dd>
          </div>
        );
      })}
    </dl>
  );
}
