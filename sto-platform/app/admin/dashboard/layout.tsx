import Link from "next/link";
import { LayoutDashboard, LogOut, Wrench } from "lucide-react";
import { logoutAdmin } from "@/lib/actions/auth";
import { stoConfig } from "@/config/sto.config";

export default function AdminDashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-20 border-b border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-3">
        <div className="mx-auto flex max-w-5xl items-center justify-between">
          <div className="flex items-center gap-2">
            <Wrench size={18} className="text-[var(--color-accent)]" />
            <span className="font-display text-sm font-bold">{stoConfig.business.name} · ЛК</span>
          </div>
          <nav className="flex items-center gap-1 text-sm font-semibold">
            <Link href="/admin/dashboard" className="flex items-center gap-1.5 rounded-xl px-3 py-1.5 hover:bg-[var(--color-surface-muted)]">
              <LayoutDashboard size={15} />
              Заявки
            </Link>
            <Link
              href="/admin/dashboard/analytics"
              className="flex items-center gap-1.5 rounded-xl px-3 py-1.5 hover:bg-[var(--color-surface-muted)]"
            >
              Аналитика
            </Link>
            <form
              action={async () => {
                "use server";
                await logoutAdmin();
                const { redirect } = await import("next/navigation");
                redirect("/admin/login");
              }}
            >
              <button
                type="submit"
                className="flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-[var(--color-danger)] hover:bg-[var(--color-danger-soft)]"
              >
                <LogOut size={15} />
                Выйти
              </button>
            </form>
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-5xl px-4 py-6">{children}</main>
    </div>
  );
}
