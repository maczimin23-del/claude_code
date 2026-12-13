import { Star } from "lucide-react";
import { stoConfig } from "@/config/sto.config";

export function TrustSection() {
  const { trust, business } = stoConfig;
  return (
    <section className="mx-auto max-w-5xl px-4 py-12">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-display text-2xl font-bold">Почему выбирают нас</h2>
        {trust.mapsRating && (
          <a
            href={trust.reviewsUrl ?? business.mapsUrl}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-1.5 rounded-full bg-[var(--color-surface-muted)] px-3.5 py-1.5 text-sm font-semibold"
          >
            <Star size={14} className="fill-[var(--color-accent)] text-[var(--color-accent)]" />
            {trust.mapsRating} на 2ГИС
          </a>
        )}
      </div>
      <p className="mt-2 text-sm text-[var(--color-fg-muted)]">
        {trust.yearsExperience} лет на рынке · {trust.mastersCount} мастеров в штате
      </p>

      <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
        {trust.points.map((point) => (
          <div key={point.title} className="rounded-2xl bg-[var(--color-surface)] p-4 ring-1 ring-[var(--color-border)]">
            <p className="font-display font-semibold">{point.title}</p>
            <p className="mt-1 text-sm text-[var(--color-fg-muted)]">{point.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
