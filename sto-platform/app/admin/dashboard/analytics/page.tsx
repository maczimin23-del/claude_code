import { getAnalyticsSummary } from "@/lib/actions/analytics-admin";
import { statusLabel, STATUS_COLOR_VARS } from "@/lib/bookingStatus";
import { stoConfig } from "@/config/sto.config";

// Требует сессию владельца (cookies) и свежие данные из базы на каждый
// запрос — не кандидат на статический shell.
export const instant = false;

export default async function AdminAnalyticsPage() {
  const summary = await getAnalyticsSummary();
  const funnelLossCalc = summary.pageViews > 0 ? Math.round((summary.calculatorStarted / summary.pageViews) * 100) : 0;
  const funnelLossSubmit =
    summary.calculatorStarted > 0 ? Math.round((summary.bookingsSubmitted / summary.calculatorStarted) * 100) : 0;

  return (
    <div>
      <h1 className="font-display text-2xl font-bold">Аналитика</h1>

      <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
        <StatCard label="Заходов на сайт" value={summary.pageViews} />
        <StatCard label="Начали расчёт" value={summary.calculatorStarted} sub={`${funnelLossCalc}% от заходов`} />
        <StatCard label="Оставили заявку" value={summary.bookingsSubmitted} sub={`${funnelLossSubmit}% от начавших`} />
        <StatCard label="Заявок сегодня" value={summary.todayBookingsCount} />
        <StatCard label="Спросили ИИ-помощника" value={summary.aiAssistantUsed} />
      </div>

      <div className="mt-3">
        <StatCard
          label="Выручка сегодня (выполненные заявки)"
          value={`${new Intl.NumberFormat("ru-RU").format(summary.todayRevenue)} ${stoConfig.business.currency}`}
          wide
        />
      </div>

      <div className="mt-6">
        <h2 className="font-display text-lg font-bold">Заявки по статусам</h2>
        <ul className="mt-3 space-y-2">
          {summary.statusBreakdown.map((s) => {
            const colors = STATUS_COLOR_VARS[s.status as keyof typeof STATUS_COLOR_VARS] ?? STATUS_COLOR_VARS.new;
            return (
              <li
                key={s.status}
                className="flex items-center justify-between rounded-xl bg-[var(--color-surface)] p-3 text-sm ring-1 ring-[var(--color-border)]"
              >
                <span className="font-semibold" style={{ color: colors.fg }}>
                  {statusLabel(s.status)}
                </span>
                <span className="font-bold tabular-nums">{s.count}</span>
              </li>
            );
          })}
          {summary.statusBreakdown.length === 0 && <p className="text-sm text-[var(--color-fg-muted)]">Пока нет данных.</p>}
        </ul>
      </div>

      {summary.stalledReasons.length > 0 && (
        <div className="mt-6">
          <h2 className="font-display text-lg font-bold">Причины простоя/отмены</h2>
          <ul className="mt-3 space-y-2">
            {summary.stalledReasons.map((r) => (
              <li
                key={r.reason}
                className="flex items-center justify-between rounded-xl bg-[var(--color-surface)] p-3 text-sm ring-1 ring-[var(--color-border)]"
              >
                <span>{r.reason}</span>
                <span className="font-bold tabular-nums">{r.count}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

function StatCard({ label, value, sub, wide }: { label: string; value: string | number; sub?: string; wide?: boolean }) {
  return (
    <div className={`rounded-2xl bg-[var(--color-surface)] p-4 ring-1 ring-[var(--color-border)] ${wide ? "col-span-full" : ""}`}>
      <p className="text-xs font-semibold text-[var(--color-fg-muted)]">{label}</p>
      <p className="mt-1 font-display text-2xl font-bold tabular-nums">{value}</p>
      {sub && <p className="mt-0.5 text-xs text-[var(--color-fg-muted)]">{sub}</p>}
    </div>
  );
}
