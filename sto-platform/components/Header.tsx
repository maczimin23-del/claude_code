import { Phone, Wrench } from "lucide-react";
import { stoConfig } from "@/config/sto.config";

export function Header() {
  const { business } = stoConfig;
  return (
    <header className="sticky top-0 z-40 border-b border-[var(--color-border)] bg-[var(--color-surface)]/90 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 py-3">
        <div className="flex min-w-0 items-center gap-2.5">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[var(--color-accent-soft)] text-[var(--color-accent)]">
            <Wrench size={16} />
          </span>
          <div className="min-w-0">
            <p className="truncate font-display text-base font-bold leading-tight">{business.name}</p>
            <p className="truncate text-xs text-[var(--color-fg-muted)]">{business.city}</p>
          </div>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <a
            href={`tel:${business.phone.replace(/[^\d+]/g, "")}`}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--color-surface-muted)] text-[var(--color-fg)]"
            aria-label="Позвонить"
          >
            <Phone size={16} />
          </a>
          <a
            href="#booking"
            className="rounded-full bg-[var(--color-accent)] px-4 py-2 text-sm font-semibold text-[var(--color-accent-fg)] transition-transform hover:scale-[1.03] active:scale-[0.98]"
          >
            Записаться
          </a>
        </div>
      </div>
    </header>
  );
}
