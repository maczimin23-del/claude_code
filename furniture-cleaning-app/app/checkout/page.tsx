"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { motion } from "motion/react";
import { ChevronLeft, ImagePlus, X } from "lucide-react";
import { pricingConfig } from "@/config/pricing";
import { calculateCart } from "@/lib/calculate";
import { useCart } from "@/lib/cart";
import { formatPrice } from "@/lib/format";
import { compressImageToDataUrl } from "@/lib/image";
import {
  clearPendingClientRequestId,
  getOrCreatePendingClientRequestId,
  readLastOrderToken,
  rememberLastOrderToken,
} from "@/lib/clientRequest";
import { createOrder, getOrderByToken } from "@/lib/actions/orders";
import { useLocale } from "@/lib/i18n/LocaleContext";
import type { PreferredTimeSlot } from "@/lib/types";

const MAX_PHOTOS = 6;
const PREFERRED_SLOTS: PreferredTimeSlot[] = ["morning", "afternoon", "evening"];

function todayIsoDate(): string {
  return new Date().toISOString().slice(0, 10);
}

export default function CheckoutPage() {
  const { t } = useLocale();
  const router = useRouter();
  const { items, clearCart } = useCart();
  const breakdown = useMemo(() => calculateCart(items, pricingConfig), [items]);

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [comment, setComment] = useState("");
  const [preferredDate, setPreferredDate] = useState("");
  const [preferredTimeSlot, setPreferredTimeSlot] = useState<PreferredTimeSlot | null>(null);
  const [photos, setPhotos] = useState<string[]>([]);
  const [photosBusy, setPhotosBusy] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [existingActiveToken, setExistingActiveToken] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const token = readLastOrderToken();
    if (!token) return;
    getOrderByToken(token).then((order) => {
      if (order && order.status !== "done" && order.status !== "cancelled") {
        setExistingActiveToken(token);
      }
    });
  }, []);

  async function handleFiles(fileList: FileList | null) {
    if (!fileList || fileList.length === 0) return;
    setPhotosBusy(true);
    try {
      const files = Array.from(fileList).slice(0, Math.max(0, MAX_PHOTOS - photos.length));
      const compressed = await Promise.all(files.map((file) => compressImageToDataUrl(file)));
      setPhotos((prev) => [...prev, ...compressed]);
    } catch {
      setError(t.checkout.errorGeneric);
    } finally {
      setPhotosBusy(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  }

  function validate(): string | null {
    if (name.trim().length === 0) return t.checkout.errorName;
    const digits = phone.replace(/\D/g, "");
    if (digits.length < 10) return t.checkout.errorPhone;
    return null;
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const validationError = validate();
    if (validationError) {
      setError(validationError);
      return;
    }
    setError(null);
    setSubmitting(true);
    try {
      const clientRequestId = getOrCreatePendingClientRequestId();
      const result = await createOrder({
        clientRequestId,
        items,
        contactName: name.trim(),
        contactPhone: phone.trim(),
        address: address.trim() || undefined,
        comment: comment.trim() || undefined,
        photos,
        preferredDate: preferredDate || undefined,
        preferredTimeSlot: preferredTimeSlot ?? undefined,
      });
      if (!result.ok) {
        setError(result.error);
        setSubmitting(false);
        return;
      }
      clearPendingClientRequestId();
      rememberLastOrderToken(result.publicToken);
      clearCart();
      router.push(`/zayavka/${result.publicToken}`);
    } catch {
      setError(t.checkout.errorGeneric);
      setSubmitting(false);
    }
  }

  if (items.length === 0 && !submitting) {
    return (
      <div className="mx-auto flex min-h-screen w-full max-w-md flex-1 flex-col items-center justify-center gap-4 px-4 text-center">
        <p className="font-display text-lg font-semibold">{t.cart.empty}</p>
        <Link href="/" className="rounded-full bg-[var(--color-accent)] px-5 py-2.5 text-sm font-semibold text-[var(--color-accent-fg)]">
          {t.cart.continueShopping}
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto flex min-h-screen w-full max-w-md flex-1 flex-col px-4 pt-[max(1.5rem,env(safe-area-inset-top,0px))] pb-6">
      <div className="flex items-center gap-3 pb-4">
        <Link href="/cart" className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--color-surface-muted)]">
          <ChevronLeft size={18} />
        </Link>
        <h1 className="font-display text-xl font-bold">{t.checkout.title}</h1>
      </div>

      {existingActiveToken && (
        <div className="mb-4 rounded-2xl bg-[var(--color-warning-soft)] p-4 text-sm">
          <p className="font-semibold text-[var(--color-warning)]">{t.checkout.alreadySubmittedTitle}</p>
          <p className="mt-1 text-[var(--color-fg-muted)]">{t.checkout.alreadySubmittedHint}</p>
          <div className="mt-3 flex gap-2">
            <Link
              href={`/zayavka/${existingActiveToken}`}
              className="rounded-full bg-[var(--color-accent)] px-4 py-2 text-xs font-semibold text-[var(--color-accent-fg)]"
            >
              {t.checkout.viewExistingOrder}
            </Link>
            <button
              type="button"
              onClick={() => setExistingActiveToken(null)}
              className="rounded-full bg-[var(--color-surface)] px-4 py-2 text-xs font-semibold"
            >
              {t.checkout.startNewOrder}
            </button>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} className="flex flex-1 flex-col gap-4">
        <div className="rounded-2xl bg-[var(--color-surface)] p-4 ring-1 ring-[var(--color-border)]">
          <div className="flex justify-between text-sm">
            <span className="text-[var(--color-fg-muted)]">{t.cart.itemsCount(breakdown.items.length)}</span>
            <span className="font-semibold tabular-nums">{formatPrice(breakdown.total, pricingConfig.currency)}</span>
          </div>
        </div>

        <label className="block">
          <span className="mb-1.5 block text-sm font-semibold">{t.checkout.contactName}</span>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={t.checkout.contactNamePlaceholder}
            className="w-full rounded-xl bg-[var(--color-surface)] p-3 text-sm ring-1 ring-[var(--color-border)] outline-none focus:ring-2 focus:ring-[var(--color-accent)]"
          />
        </label>

        <label className="block">
          <span className="mb-1.5 block text-sm font-semibold">{t.checkout.contactPhone}</span>
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder={t.checkout.contactPhonePlaceholder}
            className="w-full rounded-xl bg-[var(--color-surface)] p-3 text-sm ring-1 ring-[var(--color-border)] outline-none focus:ring-2 focus:ring-[var(--color-accent)]"
          />
        </label>

        <label className="block">
          <span className="mb-1.5 block text-sm font-semibold">
            {t.checkout.address} <span className="font-normal text-[var(--color-fg-muted)]">({t.checkout.addressOptional})</span>
          </span>
          <input
            type="text"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            placeholder={t.checkout.addressPlaceholder}
            className="w-full rounded-xl bg-[var(--color-surface)] p-3 text-sm ring-1 ring-[var(--color-border)] outline-none focus:ring-2 focus:ring-[var(--color-accent)]"
          />
        </label>

        <label className="block">
          <span className="mb-1.5 block text-sm font-semibold">
            {t.checkout.comment} <span className="font-normal text-[var(--color-fg-muted)]">({t.checkout.commentOptional})</span>
          </span>
          <textarea
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder={t.checkout.commentPlaceholder}
            rows={3}
            className="w-full resize-none rounded-xl bg-[var(--color-surface)] p-3 text-sm ring-1 ring-[var(--color-border)] outline-none focus:ring-2 focus:ring-[var(--color-accent)]"
          />
        </label>

        <div>
          <span className="mb-1.5 block text-sm font-semibold">
            {t.checkout.preferredTimeTitle}{" "}
            <span className="font-normal text-[var(--color-fg-muted)]">({t.checkout.preferredTimeOptional})</span>
          </span>
          <p className="mb-2 text-xs text-[var(--color-fg-muted)]">{t.checkout.preferredTimeHint}</p>
          <label className="mb-2 block">
            <span className="mb-1 block text-xs text-[var(--color-fg-muted)]">{t.checkout.preferredDateLabel}</span>
            <input
              type="date"
              value={preferredDate}
              min={todayIsoDate()}
              onChange={(e) => setPreferredDate(e.target.value)}
              className="w-full rounded-xl bg-[var(--color-surface)] p-3 text-sm ring-1 ring-[var(--color-border)] outline-none focus:ring-2 focus:ring-[var(--color-accent)]"
            />
          </label>
          <div className="flex gap-2">
            {PREFERRED_SLOTS.map((slot) => (
              <button
                key={slot}
                type="button"
                onClick={() => setPreferredTimeSlot((prev) => (prev === slot ? null : slot))}
                className={`flex-1 rounded-xl p-2.5 text-center text-xs font-semibold ring-1 transition-colors ${
                  preferredTimeSlot === slot
                    ? "bg-[var(--color-accent)] text-[var(--color-accent-fg)] ring-[var(--color-accent)]"
                    : "bg-[var(--color-surface)] ring-[var(--color-border)]"
                }`}
              >
                <span className="block">{t.checkout.preferredSlotLabels[slot]}</span>
                <span className="block font-normal opacity-80">{t.checkout.preferredSlotHours[slot]}</span>
              </button>
            ))}
          </div>
        </div>

        <div>
          <span className="mb-1.5 block text-sm font-semibold">{t.checkout.photosTitle}</span>
          <p className="mb-2 text-xs text-[var(--color-fg-muted)]">{t.checkout.photosHint}</p>
          <div className="flex flex-wrap gap-2">
            {photos.map((photo, index) => (
              <motion.div
                key={photo.slice(-24) + index}
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="relative h-20 w-20 overflow-hidden rounded-xl ring-1 ring-[var(--color-border)]"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={photo} alt="" className="h-full w-full object-cover" />
                <button
                  type="button"
                  onClick={() => setPhotos((prev) => prev.filter((_, i) => i !== index))}
                  aria-label={t.checkout.removePhoto}
                  className="absolute top-1 right-1 flex h-5 w-5 items-center justify-center rounded-full bg-black/60 text-white"
                >
                  <X size={12} />
                </button>
              </motion.div>
            ))}
            {photos.length < MAX_PHOTOS && (
              <button
                type="button"
                disabled={photosBusy}
                onClick={() => fileInputRef.current?.click()}
                className="flex h-20 w-20 flex-col items-center justify-center gap-1 rounded-xl bg-[var(--color-surface-muted)] text-[var(--color-fg-muted)] disabled:opacity-50"
              >
                <ImagePlus size={20} />
                <span className="text-[10px] font-medium">{t.checkout.addPhoto}</span>
              </button>
            )}
          </div>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            multiple
            capture="environment"
            className="hidden"
            onChange={(e) => handleFiles(e.target.files)}
          />
        </div>

        {error && <p className="rounded-xl bg-[var(--color-danger-soft)] p-3 text-sm text-[var(--color-danger)]">{error}</p>}

        <button
          type="submit"
          disabled={submitting}
          className="mt-2 flex w-full items-center justify-center rounded-2xl bg-[var(--color-accent)] px-5 py-3.5 font-semibold text-[var(--color-accent-fg)] disabled:opacity-60"
        >
          {submitting ? t.checkout.submitting : t.checkout.submit}
        </button>
      </form>
    </div>
  );
}
