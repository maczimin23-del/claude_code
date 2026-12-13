import Link from "next/link";
import { listBookings } from "@/lib/actions/bookings-admin";
import { STATUS_ORDER, STATUS_COLOR_VARS, statusLabel } from "@/lib/bookingStatus";
import { formatPriceRange } from "@/lib/format";
import { stoConfig } from "@/config/sto.config";

// Требует сессию владельца (cookies) и свежие данные из базы на каждый
// запрос — не кандидат на статический shell.
export const instant = false;

export default async function AdminDashboardPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string }>;
}) {
  const { status } = await searchParams;
  const bookings = await listBookings(status ? { status } : undefined);

  return (
    <div>
      <h1 className="font-display text-2xl font-bold">Заявки</h1>
      <div className="mt-4 flex flex-wrap gap-2">
        <Link
          href="/admin/dashboard"
          className={`rounded-full px-3.5 py-1.5 text-sm font-semibold ${
            !status ? "bg-[var(--color-accent)] text-[var(--color-accent-fg)]" : "bg-[var(--color-surface-muted)]"
          }`}
        >
          Все
        </Link>
        {STATUS_ORDER.map((s) => (
          <Link
            key={s}
            href={`/admin/dashboard?status=${s}`}
            className={`rounded-full px-3.5 py-1.5 text-sm font-semibold ${
              status === s ? "bg-[var(--color-accent)] text-[var(--color-accent-fg)]" : "bg-[var(--color-surface-muted)]"
            }`}
          >
            {statusLabel(s)}
          </Link>
        ))}
      </div>

      {bookings.length === 0 ? (
        <p className="mt-8 text-sm text-[var(--color-fg-muted)]">Заявок пока нет.</p>
      ) : (
        <ul className="mt-5 space-y-2">
          {bookings.map((b) => {
            const colors = STATUS_COLOR_VARS[b.status as keyof typeof STATUS_COLOR_VARS] ?? STATUS_COLOR_VARS.new;
            return (
              <li key={b.id}>
                <Link
                  href={`/admin/dashboard/${b.id}`}
                  className="flex items-center justify-between gap-3 rounded-2xl bg-[var(--color-surface)] p-4 ring-1 ring-[var(--color-border)] transition-colors hover:ring-[var(--color-accent)]"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-bold text-[var(--color-fg-muted)]">{b.confirmationCode}</span>
                      <span
                        className="rounded-full px-2 py-0.5 text-[11px] font-semibold"
                        style={{ background: colors.bg, color: colors.fg }}
                      >
                        {statusLabel(b.status)}
                      </span>
                    </div>
                    <p className="mt-1 truncate text-sm font-semibold">{b.name}</p>
                    <p className="truncate text-xs text-[var(--color-fg-muted)]">
                      {b.date} · {b.timeSlot} · {b.phone}
                    </p>
                  </div>
                  <div className="shrink-0 text-right text-sm font-semibold tabular-nums">
                    {b.finalPrice != null
                      ? `${new Intl.NumberFormat("ru-RU").format(b.finalPrice)} ${stoConfig.business.currency}`
                      : formatPriceRange(b.priceMin, b.priceMax, stoConfig.business.currency)}
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
