import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { getBookingById } from "@/lib/actions/bookings-admin";
import { BookingDetailForm } from "@/components/admin/BookingDetailForm";
import { getServiceLabels, getAddOnLabels, getVehicleLabel, formatMinutes } from "@/lib/calculate";
import { formatPriceRange } from "@/lib/format";
import { stoConfig } from "@/config/sto.config";

// Требует сессию владельца (cookies) и свежие данные из базы на каждый
// запрос — не кандидат на статический shell.
export const instant = false;

export default async function AdminBookingDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const booking = await getBookingById(id);
  if (!booking) notFound();

  const services = getServiceLabels(stoConfig, booking.serviceIds);
  const addOns = getAddOnLabels(stoConfig, booking.addOnIds);
  const vehicleLabel = getVehicleLabel(stoConfig, booking.vehicleTypeId);
  const dateLabel = new Date(booking.date).toLocaleDateString("ru-RU", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });

  return (
    <div>
      <Link href="/admin/dashboard" className="flex items-center gap-1.5 text-sm font-semibold text-[var(--color-fg-muted)]">
        <ArrowLeft size={15} />
        Все заявки
      </Link>

      <div className="mt-3 flex items-center justify-between">
        <h1 className="font-display text-2xl font-bold">{booking.confirmationCode}</h1>
        <a href={`tel:${booking.phone.replace(/[^\d+]/g, "")}`} className="rounded-xl bg-[var(--color-accent-soft)] px-3 py-1.5 text-sm font-semibold text-[var(--color-accent)]">
          Позвонить
        </a>
      </div>

      <div className="mt-4 rounded-2xl bg-[var(--color-surface)] p-4 ring-1 ring-[var(--color-border)]">
        <dl className="space-y-2 text-sm">
          <Row label="Клиент" value={booking.name} />
          <Row label="Телефон" value={booking.phone} />
          <Row label="Авто" value={`${vehicleLabel}${booking.carModel ? ` · ${booking.carModel}` : ""}${booking.plateNumber ? ` · ${booking.plateNumber}` : ""}`} />
          <Row label="Дата и время" value={`${dateLabel}, ${booking.timeSlot}`} />
          <Row label="Услуги" value={services.join(", ")} />
          {addOns.length > 0 && <Row label="Доп. услуги" value={addOns.join(", ")} />}
          <Row label="Ориентировочно" value={`${formatPriceRange(booking.priceMin, booking.priceMax, stoConfig.business.currency)} · ~${formatMinutes(booking.minutes)}`} />
          {booking.comment && <Row label="Комментарий клиента" value={booking.comment} />}
          <Row label="Создана" value={new Date(booking.createdAt).toLocaleString("ru-RU")} />
        </dl>
      </div>

      <BookingDetailForm booking={booking} />
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-4">
      <dt className="shrink-0 text-[var(--color-fg-muted)]">{label}</dt>
      <dd className="text-right font-medium">{value}</dd>
    </div>
  );
}
