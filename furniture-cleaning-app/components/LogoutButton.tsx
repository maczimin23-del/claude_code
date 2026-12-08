"use client";

import { useRouter } from "next/navigation";
import { LogOut } from "lucide-react";
import { logoutAdmin } from "@/lib/actions/auth";
import { useLocale } from "@/lib/i18n/LocaleContext";

export function LogoutButton() {
  const { t } = useLocale();
  const router = useRouter();

  async function handleLogout() {
    await logoutAdmin();
    router.push("/admin/login");
    router.refresh();
  }

  return (
    <button
      type="button"
      onClick={handleLogout}
      className="flex items-center gap-1.5 rounded-full bg-[var(--color-surface-muted)] px-3.5 py-2 text-sm font-semibold"
    >
      <LogOut size={14} />
      {t.admin.logout}
    </button>
  );
}
