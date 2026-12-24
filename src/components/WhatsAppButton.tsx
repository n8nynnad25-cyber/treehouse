import { MessageCircle } from "lucide-react";
import type { Dictionary } from "@/i18n";
import { whatsappLink } from "@/lib/whatsapp";

/** Floating shortcut shown on every page. */
export function WhatsAppButton({ t }: { t: Dictionary["common"] }) {
  return (
    <a
      href={whatsappLink(t.whatsappGreeting)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${t.whatsapp} (${t.newTab})`}
      className="fixed bottom-5 right-5 z-40 grid size-14 place-items-center rounded-full bg-forest text-soft shadow-lg ring-1 ring-soft/25 transition-colors duration-300 hover:bg-gold hover:text-deep"
    >
      <MessageCircle aria-hidden size={24} strokeWidth={1.75} />
    </a>
  );
}
