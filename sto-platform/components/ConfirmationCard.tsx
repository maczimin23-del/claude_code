import { Check, MessageCircle } from "lucide-react";
import { formatMinutes } from "@/lib/calculate";
import { formatPriceRange } from "@/lib/format";

export function ConfirmationCard({
  confirmationCode,
  priceMin,
  priceMax,
  minutes,
  currency,
  dateLabel,
  timeSlot,
  whatsappLink,
  onReset,
}: {
  confirmationCode: string;
  priceMin: number;
  priceMax: number;
  minutes: number;
  currency: string;
  dateLabel: string;
  timeSlot: string;
  whatsappLink: string | null;
  onReset: () => void;
}) {
  return (
    <div className="rounded-3xl bg-[var(--color-surface)] p-5 ring-1 ring-[var(--color-border)]">
      <div className="flex items-center gap-2 text-[var(--color-success)]">
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--color-success-soft)]">
          <Check size={18} />
        </span>
        <p className="font-display text-lg font-bold">Заявка принята</p>
      </div>
      <p className="mt-3 text-sm text-[var(--color-fg-muted)]">Номер заявки</p>
      <p className="font-display text-2xl font-bold tracking-wide">#{confirmationCode}</p>

      <dl className="mt-4 space-y-2 text-sm">
        <div className="flex justify-between">
          <dt className="text-[var(--color-fg-muted)]">Дата и время</dt>
          <dd className="text-right font-semibold">
            {dateLabel}, {timeSlot}
          </dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-[var(--color-fg-muted)]">Ориентировочно</dt>
          <dd className="font-semibold tabular-nums">{formatPriceRange(priceMin, priceMax, currency)}</dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-[var(--color-fg-muted)]">Время работ</dt>
          <dd className="font-semibold">~{formatMinutes(minutes)}</dd>
        </div>
      </dl>

      <p className="mt-4 rounded-2xl bg-[var(--color-warning-soft)] p-3 text-sm text-[var(--color-warning)]">
        Администратор свяжется с вами, чтобы подтвердить точное время. Точная стоимость определяется после осмотра
        на подъёмнике.
      </p>

      <div className="mt-4 space-y-2">
        {whatsappLink && (
          <a
            href={whatsappLink}
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-center gap-2 rounded-2xl bg-[#25D366] px-5 py-3 font-semibold text-white"
          >
            <MessageCircle size={18} />
            Продублировать в WhatsApp
          </a>
        )}
        <button
          type="button"
          onClick={onReset}
          className="flex w-full items-center justify-center rounded-2xl bg-[var(--color-surface-muted)] px-5 py-3 text-sm font-semibold"
        >
          Оформить ещё одну заявку
        </button>
      </div>
    </div>
  );
}
