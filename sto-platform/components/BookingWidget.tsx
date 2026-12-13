"use client";

import { useEffect, useMemo, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, Gauge, Settings2, Snowflake, Wrench, Zap } from "lucide-react";
import { stoConfig } from "@/config/sto.config";
import { createBooking, type CreateBookingResult } from "@/lib/actions/booking";
import { getSlotAvailability, type SlotAvailability } from "@/lib/actions/availability";
import { trackEvent } from "@/lib/actions/analytics";
import { listBookableDays } from "@/lib/booking-dates";
import { calculateEstimate, formatMinutes } from "@/lib/calculate";
import { formatPriceRange } from "@/lib/format";
import { ConfirmationCard } from "@/components/ConfirmationCard";
import { StickyEstimateBar } from "@/components/StickyEstimateBar";

const bookableDays = listBookableDays(stoConfig.booking);

const CATEGORY_ICONS: Record<string, React.ComponentType<{ size?: number }>> = {
  maintenance: Wrench,
  suspension: Settings2,
  diagnostics: Zap,
  brakes: Gauge,
  seasonal: Snowflake,
};

export function BookingWidget() {
  const { vehicleTypes, categories, addOns, booking, business } = stoConfig;

  const [vehicleTypeId, setVehicleTypeId] = useState(vehicleTypes[0].id);
  const [activeCategory, setActiveCategory] = useState(categories[0].id);
  const [selectedServiceIds, setSelectedServiceIds] = useState<string[]>([]);
  const [selectedAddOnIds, setSelectedAddOnIds] = useState<string[]>([]);

  const [date, setDate] = useState(bookableDays[0]?.iso ?? "");
  const [timeSlot, setTimeSlot] = useState(booking.timeSlots[0]);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [carModel, setCarModel] = useState("");
  const [plateNumber, setPlateNumber] = useState("");
  const [comment, setComment] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<CreateBookingResult | null>(null);
  const [dateLabel, setDateLabel] = useState("");
  const [slotAvailability, setSlotAvailability] = useState<SlotAvailability[] | null>(null);

  const estimate = useMemo(
    () => calculateEstimate(stoConfig, selectedServiceIds, vehicleTypeId, selectedAddOnIds),
    [selectedServiceIds, vehicleTypeId, selectedAddOnIds],
  );

  useEffect(() => {
    void trackEvent("page_view");
  }, []);

  useEffect(() => {
    function handleAddServices(e: Event) {
      const detail = (e as CustomEvent<{ serviceIds: string[] }>).detail;
      if (!detail?.serviceIds?.length) return;
      setSelectedServiceIds((prev) => {
        const next = [...prev];
        for (const id of detail.serviceIds) {
          if (!next.includes(id)) next.push(id);
        }
        return next;
      });
      const firstCategory = categories.find((c) => c.services.some((s) => detail.serviceIds.includes(s.id)));
      if (firstCategory) setActiveCategory(firstCategory.id);
    }
    window.addEventListener("sto:add-services", handleAddServices);
    return () => window.removeEventListener("sto:add-services", handleAddServices);
    // categories is static config, not a reactive dependency.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!date) return;
    let cancelled = false;
    getSlotAvailability(date)
      .then((availability) => {
        if (cancelled) return;
        setSlotAvailability(availability);
        const current = availability.find((s) => s.timeSlot === timeSlot);
        if (current && !current.available) {
          const firstOpen = availability.find((s) => s.available);
          if (firstOpen) setTimeSlot(firstOpen.timeSlot);
        }
      })
      .catch(() => {
        if (!cancelled) setSlotAvailability(null);
      });
    return () => {
      cancelled = true;
    };
    // timeSlot intentionally excluded: this effect should only re-run when the
    // selected date changes, not every time the user picks a different slot.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [date]);

  function toggleService(id: string) {
    setSelectedServiceIds((prev) => {
      if (!prev.includes(id) && prev.length === 0) {
        void trackEvent("calculator_started");
      }
      return prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id];
    });
  }

  function toggleAddOn(id: string) {
    setSelectedAddOnIds((prev) => (prev.includes(id) ? prev.filter((a) => a !== id) : [...prev, id]));
  }

  function scrollToForm() {
    document.getElementById("booking-form")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function validate(): string | null {
    if (selectedServiceIds.length === 0) return "Выберите хотя бы одну услугу.";
    if (!date) return "Выберите дату.";
    if (name.trim().length === 0) return "Укажите имя.";
    const digits = phone.replace(/\D/g, "");
    if (digits.length < 10) return "Укажите корректный номер телефона.";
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
    const selectedDateLabel = bookableDays.find((d) => d.iso === date)?.label ?? date;
    try {
      const response = await createBooking({
        vehicleTypeId,
        serviceIds: selectedServiceIds,
        addOnIds: selectedAddOnIds,
        date,
        timeSlot,
        name: name.trim(),
        phone: phone.trim(),
        carModel: carModel.trim() || undefined,
        plateNumber: plateNumber.trim() || undefined,
        comment: comment.trim() || undefined,
      });
      if (!response.ok) {
        setError(response.error);
        setSubmitting(false);
        return;
      }
      setDateLabel(selectedDateLabel);
      setResult(response);
      window.setTimeout(() => {
        document.getElementById("booking")?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 80);
    } catch {
      setError("Не получилось отправить заявку. Попробуйте ещё раз.");
    } finally {
      setSubmitting(false);
    }
  }

  function handleReset() {
    setResult(null);
    setSelectedServiceIds([]);
    setSelectedAddOnIds([]);
    setName("");
    setPhone("");
    setCarModel("");
    setPlateNumber("");
    setComment("");
    window.scrollTo({ top: document.getElementById("booking")?.offsetTop ?? 0, behavior: "smooth" });
  }

  if (result && result.ok) {
    return (
      <section id="booking" className="mx-auto max-w-md px-4 py-12">
        <ConfirmationCard
          confirmationCode={result.confirmationCode}
          priceMin={result.priceMin}
          priceMax={result.priceMax}
          minutes={result.minutes}
          currency={business.currency}
          dateLabel={dateLabel}
          timeSlot={timeSlot}
          whatsappLink={result.whatsappLink}
          onReset={handleReset}
        />
      </section>
    );
  }

  const activeServices = categories.find((c) => c.id === activeCategory)?.services ?? [];

  return (
    <section id="booking" className="mx-auto max-w-md px-4 py-12">
      <h2 className="font-display text-2xl font-bold">Рассчитать стоимость</h2>
      <p className="mt-1 text-sm text-[var(--color-fg-muted)]">
        Выберите тип авто и услуги — вилка цены и время пересчитаются сразу.
      </p>

      <div className="mt-5">
        <p className="mb-2 text-sm font-semibold">Тип автомобиля</p>
        <div className="grid grid-cols-3 gap-2">
          {vehicleTypes.map((v) => (
            <button
              key={v.id}
              type="button"
              onClick={() => setVehicleTypeId(v.id)}
              className={`rounded-xl p-2.5 text-center text-xs font-semibold ring-1 transition-colors ${
                vehicleTypeId === v.id
                  ? "bg-[var(--color-accent)] text-[var(--color-accent-fg)] ring-[var(--color-accent)]"
                  : "bg-[var(--color-surface)] ring-[var(--color-border)]"
              }`}
            >
              {v.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-5 flex gap-2 overflow-x-auto pb-1">
        {categories.map((category) => {
          const Icon = CATEGORY_ICONS[category.id];
          return (
            <button
              key={category.id}
              type="button"
              onClick={() => setActiveCategory(category.id)}
              className={`flex shrink-0 items-center gap-1.5 rounded-full px-3.5 py-1.5 text-sm font-semibold transition-colors ${
                activeCategory === category.id ? "bg-[var(--color-accent)] text-[var(--color-accent-fg)]" : "bg-[var(--color-surface-muted)]"
              }`}
            >
              {Icon && <Icon size={14} />}
              {category.label}
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        <motion.ul
          key={activeCategory}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.18 }}
          className="mt-3 space-y-2"
        >
          {activeServices.map((service) => {
            const checked = selectedServiceIds.includes(service.id);
            return (
              <li key={service.id}>
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.98 }}
                  onClick={() => toggleService(service.id)}
                  className={`flex w-full items-start gap-3 rounded-2xl p-3.5 text-left ring-1 transition-colors ${
                    checked ? "bg-[var(--color-accent-soft)] ring-[var(--color-accent)]" : "bg-[var(--color-surface)] ring-[var(--color-border)]"
                  }`}
                >
                  <span
                    className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md ring-1 transition-colors ${
                      checked ? "bg-[var(--color-accent)] ring-[var(--color-accent)] text-[var(--color-accent-fg)]" : "ring-[var(--color-border)]"
                    }`}
                  >
                    {checked && <Check size={13} />}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-semibold">{service.label}</span>
                    {service.description && (
                      <span className="mt-0.5 block text-xs text-[var(--color-fg-muted)]">{service.description}</span>
                    )}
                    <span className="mt-1 block text-xs text-[var(--color-fg-muted)]">
                      {formatPriceRange(service.priceMin, service.priceMax, business.currency)} · ~{formatMinutes(service.minutes)}
                    </span>
                  </span>
                </motion.button>
              </li>
            );
          })}
        </motion.ul>
      </AnimatePresence>

      <div className="mt-5">
        <p className="mb-2 text-sm font-semibold">Доп. услуги и расходники</p>
        <ul className="space-y-2">
          {addOns.map((addOn) => {
            const checked = selectedAddOnIds.includes(addOn.id);
            return (
              <li key={addOn.id}>
                <button
                  type="button"
                  onClick={() => toggleAddOn(addOn.id)}
                  className={`flex w-full items-start gap-3 rounded-2xl p-3 text-left ring-1 transition-colors ${
                    checked ? "bg-[var(--color-accent-soft)] ring-[var(--color-accent)]" : "bg-[var(--color-surface)] ring-[var(--color-border)]"
                  }`}
                >
                  <span
                    className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md ring-1 ${
                      checked ? "bg-[var(--color-accent)] ring-[var(--color-accent)] text-[var(--color-accent-fg)]" : "ring-[var(--color-border)]"
                    }`}
                  >
                    {checked && <Check size={13} />}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-semibold">{addOn.label}</span>
                    {addOn.description && <span className="mt-0.5 block text-xs text-[var(--color-fg-muted)]">{addOn.description}</span>}
                    {addOn.priceMax > 0 && (
                      <span className="mt-1 block text-xs text-[var(--color-fg-muted)]">
                        +{formatPriceRange(addOn.priceMin, addOn.priceMax, business.currency)}
                      </span>
                    )}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="mt-5">
        <StickyEstimateBar estimate={estimate} currency={business.currency} onContinue={scrollToForm} />
      </div>

      <form id="booking-form" onSubmit={handleSubmit} className="mt-8 flex flex-col gap-4">
        <h3 className="font-display text-lg font-bold">Запись на сервис</h3>

        <div>
          <p className="mb-1.5 text-sm font-semibold">Дата</p>
          <div className="flex gap-2 overflow-x-auto pb-1">
            {bookableDays.map((day) => (
              <button
                key={day.iso}
                type="button"
                onClick={() => setDate(day.iso)}
                className={`shrink-0 rounded-xl px-3 py-2 text-xs font-semibold ring-1 ${
                  date === day.iso
                    ? "bg-[var(--color-accent)] text-[var(--color-accent-fg)] ring-[var(--color-accent)]"
                    : "bg-[var(--color-surface)] ring-[var(--color-border)]"
                }`}
              >
                {day.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <p className="mb-1.5 text-sm font-semibold">Время</p>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {booking.timeSlots.map((slot) => {
              const slotInfo = slotAvailability?.find((s) => s.timeSlot === slot);
              const isFull = slotInfo ? !slotInfo.available : false;
              return (
                <button
                  key={slot}
                  type="button"
                  disabled={isFull}
                  onClick={() => setTimeSlot(slot)}
                  className={`rounded-xl p-2.5 text-center text-xs font-semibold ring-1 transition-colors ${
                    isFull
                      ? "cursor-not-allowed bg-[var(--color-surface-muted)] text-[var(--color-fg-muted)] ring-[var(--color-border)] line-through opacity-60"
                      : timeSlot === slot
                        ? "bg-[var(--color-accent)] text-[var(--color-accent-fg)] ring-[var(--color-accent)]"
                        : "bg-[var(--color-surface)] ring-[var(--color-border)]"
                  }`}
                >
                  {slot}
                  {isFull && <span className="mt-0.5 block text-[10px] no-underline">занято</span>}
                </button>
              );
            })}
          </div>
        </div>

        <label className="block">
          <span className="mb-1.5 block text-sm font-semibold">Ваше имя</span>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Как к вам обращаться"
            className="w-full rounded-xl bg-[var(--color-surface)] p-3 text-sm ring-1 ring-[var(--color-border)] outline-none focus:ring-2 focus:ring-[var(--color-accent)]"
          />
        </label>

        <label className="block">
          <span className="mb-1.5 block text-sm font-semibold">Телефон</span>
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+7 7__ ___ __ __"
            className="w-full rounded-xl bg-[var(--color-surface)] p-3 text-sm ring-1 ring-[var(--color-border)] outline-none focus:ring-2 focus:ring-[var(--color-accent)]"
          />
        </label>

        <div className="grid grid-cols-2 gap-3">
          <label className="block">
            <span className="mb-1.5 block text-sm font-semibold">
              Марка/модель <span className="font-normal text-[var(--color-fg-muted)]">(необязательно)</span>
            </span>
            <input
              type="text"
              value={carModel}
              onChange={(e) => setCarModel(e.target.value)}
              placeholder="Toyota Camry"
              className="w-full rounded-xl bg-[var(--color-surface)] p-3 text-sm ring-1 ring-[var(--color-border)] outline-none focus:ring-2 focus:ring-[var(--color-accent)]"
            />
          </label>
          <label className="block">
            <span className="mb-1.5 block text-sm font-semibold">
              Гос. номер <span className="font-normal text-[var(--color-fg-muted)]">(необязательно)</span>
            </span>
            <input
              type="text"
              value={plateNumber}
              onChange={(e) => setPlateNumber(e.target.value)}
              placeholder="123 ABC 02"
              className="w-full rounded-xl bg-[var(--color-surface)] p-3 text-sm ring-1 ring-[var(--color-border)] outline-none focus:ring-2 focus:ring-[var(--color-accent)]"
            />
          </label>
        </div>

        <label className="block">
          <span className="mb-1.5 block text-sm font-semibold">
            Комментарий <span className="font-normal text-[var(--color-fg-muted)]">(необязательно)</span>
          </span>
          <textarea
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="Опишите симптомы неисправности, если не уверены в диагнозе"
            rows={3}
            className="w-full resize-none rounded-xl bg-[var(--color-surface)] p-3 text-sm ring-1 ring-[var(--color-border)] outline-none focus:ring-2 focus:ring-[var(--color-accent)]"
          />
        </label>

        <div className="rounded-2xl bg-[var(--color-surface-muted)] p-4 text-sm">
          <div className="flex justify-between">
            <span className="text-[var(--color-fg-muted)]">Выбрано услуг</span>
            <span className="font-semibold">{selectedServiceIds.length}</span>
          </div>
          <div className="mt-1 flex justify-between">
            <span className="text-[var(--color-fg-muted)]">Ориентировочно</span>
            <span className="font-semibold tabular-nums">
              {formatPriceRange(estimate.priceMin, estimate.priceMax, business.currency)}
            </span>
          </div>
        </div>

        {error && <p className="rounded-xl bg-[var(--color-danger-soft)] p-3 text-sm text-[var(--color-danger)]">{error}</p>}

        <button
          type="submit"
          disabled={submitting}
          className="mt-1 flex w-full items-center justify-center rounded-2xl bg-[var(--color-accent)] px-5 py-3.5 font-semibold text-[var(--color-accent-fg)] disabled:opacity-60"
        >
          {submitting ? "Отправляем…" : "Отправить заявку"}
        </button>
      </form>
    </section>
  );
}
