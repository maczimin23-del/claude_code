import { MapPin, Phone, Send } from "lucide-react";
import { stoConfig } from "@/config/sto.config";

export function Footer() {
  const { business } = stoConfig;
  return (
    <footer className="bg-[var(--color-ink)] px-4 py-10 text-white/80">
      <div className="mx-auto max-w-5xl">
        <p className="font-display text-lg font-bold text-white">{business.name}</p>
        <div className="mt-4 space-y-2 text-sm">
          <a href={business.mapsUrl} target="_blank" rel="noreferrer" className="flex items-center gap-2">
            <MapPin size={16} className="shrink-0 text-[var(--color-accent)]" />
            {business.address}, {business.city}
          </a>
          <a href={`tel:${business.phone.replace(/[^\d+]/g, "")}`} className="flex items-center gap-2">
            <Phone size={16} className="shrink-0 text-[var(--color-accent)]" />
            {business.phone}
          </a>
          {business.telegramUsername && (
            <a
              href={`https://t.me/${business.telegramUsername}`}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2"
            >
              <Send size={16} className="shrink-0 text-[var(--color-accent)]" />@{business.telegramUsername}
            </a>
          )}
        </div>
        <p className="mt-4 text-sm text-white/60">{business.workHours}</p>
      </div>
    </footer>
  );
}
