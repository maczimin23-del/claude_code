"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { Lock } from "lucide-react";
import { loginAdmin } from "@/lib/actions/auth";
import { useLocale } from "@/lib/i18n/LocaleContext";

export default function AdminLoginPage() {
  const { t } = useLocale();
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    const result = await loginAdmin(password);
    if (!result.ok) {
      setError(t.admin.loginError);
      setSubmitting(false);
      return;
    }
    router.push("/admin/dashboard");
    router.refresh();
  }

  return (
    <div className="mx-auto flex min-h-screen w-full max-w-sm flex-1 flex-col items-center justify-center px-4">
      <span className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[var(--color-accent-soft)] text-[var(--color-accent)]">
        <Lock size={22} />
      </span>
      <h1 className="font-display text-xl font-bold">{t.admin.loginTitle}</h1>
      <p className="mt-1 text-center text-sm text-[var(--color-fg-muted)]">{t.admin.loginSubtitle}</p>

      <form onSubmit={handleSubmit} className="mt-6 w-full space-y-3">
        <label className="block">
          <span className="mb-1.5 block text-sm font-semibold">{t.admin.passwordLabel}</span>
          <input
            type="password"
            autoFocus
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder={t.admin.passwordPlaceholder}
            className="w-full rounded-xl bg-[var(--color-surface)] p-3 text-sm ring-1 ring-[var(--color-border)] outline-none focus:ring-2 focus:ring-[var(--color-accent)]"
          />
        </label>
        {error && <p className="rounded-xl bg-[var(--color-danger-soft)] p-3 text-sm text-[var(--color-danger)]">{error}</p>}
        <button
          type="submit"
          disabled={submitting}
          className="flex w-full items-center justify-center rounded-2xl bg-[var(--color-accent)] px-5 py-3.5 font-semibold text-[var(--color-accent-fg)] disabled:opacity-60"
        >
          {t.admin.loginButton}
        </button>
      </form>
    </div>
  );
}
