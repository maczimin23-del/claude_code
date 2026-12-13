"use server";

import { customAlphabet } from "nanoid";
import { z } from "zod";
import { stoConfig } from "@/config/sto.config";
import { isBookableDate } from "@/lib/booking-dates";
import { buildBookingMessage } from "@/lib/bookingMessage";
import { calculateEstimate } from "@/lib/calculate";
import { sendWhatsAppBusinessNotification } from "@/lib/notify/whatsapp-business";
import { sendWebhookNotification } from "@/lib/notify/webhook";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import { prisma } from "@/lib/prisma";

const generateConfirmationCode = customAlphabet("ABCDEFGHJKLMNPQRSTUVWXYZ23456789", 6);

const bookingSchema = z.object({
  vehicleTypeId: z.string().min(1),
  serviceIds: z.array(z.string().min(1)).min(1, "Выберите хотя бы одну услугу"),
  addOnIds: z.array(z.string()),
  date: z.string().min(1),
  timeSlot: z.string().min(1),
  name: z.string().trim().min(1).max(200),
  phone: z.string().trim().min(5).max(40),
  carModel: z.string().trim().max(100).optional(),
  plateNumber: z.string().trim().max(20).optional(),
  comment: z.string().trim().max(1000).optional(),
});

export type CreateBookingInput = z.infer<typeof bookingSchema>;

export type CreateBookingResult =
  | {
      ok: true;
      confirmationCode: string;
      priceMin: number;
      priceMax: number;
      minutes: number;
      whatsappLink: string | null;
    }
  | { ok: false; error: string };

const ACTIVE_STATUSES_FOR_CAPACITY = ["new", "confirmed", "in_progress", "waiting_parts"];

/**
 * Пересчитывает стоимость на сервере из доверенного config/sto.config.ts
 * (клиентский расчёт в калькуляторе — только для предпросмотра), атомарно
 * проверяет занятость слота и сохраняет заявку в БД — это единственный
 * надёжный источник правды для CRM, независимо от того, настроены ли
 * внешние каналы уведомлений.
 */
export async function createBooking(input: CreateBookingInput): Promise<CreateBookingResult> {
  const parsed = bookingSchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false, error: "Проверьте правильность заполнения формы." };
  }
  const data = parsed.data;

  if (!stoConfig.vehicleTypes.some((v) => v.id === data.vehicleTypeId)) {
    return { ok: false, error: "Выберите тип автомобиля." };
  }
  if (!stoConfig.booking.timeSlots.includes(data.timeSlot)) {
    return { ok: false, error: "Выберите время записи." };
  }
  if (!isBookableDate(data.date, stoConfig.booking)) {
    return { ok: false, error: "Выберите дату из доступных для записи." };
  }

  const estimate = calculateEstimate(stoConfig, data.serviceIds, data.vehicleTypeId, data.addOnIds);
  if (estimate.priceMax === 0) {
    return { ok: false, error: "Выберите хотя бы одну услугу." };
  }

  const confirmationCode = generateConfirmationCode();
  const dateLabel = new Date(data.date).toLocaleDateString("ru-RU", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });

  try {
    // Атомарно: считаем занятость слота и создаём заявку в одной транзакции,
    // чтобы два одновременных запроса на последний свободный слот не прошли оба.
    await prisma.$transaction(async (tx) => {
      const takenCount = await tx.booking.count({
        where: { date: data.date, timeSlot: data.timeSlot, status: { in: ACTIVE_STATUSES_FOR_CAPACITY } },
      });
      if (takenCount >= stoConfig.booking.slotCapacity) {
        throw new SlotFullError();
      }
      await tx.booking.create({
        data: {
          confirmationCode,
          vehicleTypeId: data.vehicleTypeId,
          serviceIds: data.serviceIds,
          addOnIds: data.addOnIds,
          date: data.date,
          timeSlot: data.timeSlot,
          name: data.name,
          phone: data.phone,
          carModel: data.carModel || null,
          plateNumber: data.plateNumber || null,
          comment: data.comment || null,
          priceMin: estimate.priceMin,
          priceMax: estimate.priceMax,
          minutes: estimate.minutes,
        },
      });
      await tx.analyticsEvent.create({ data: { type: "booking_submitted" } });
    });
  } catch (err) {
    if (err instanceof SlotFullError) {
      return { ok: false, error: "Это время только что заняли — выберите другой слот." };
    }
    return { ok: false, error: "Не получилось сохранить заявку. Попробуйте ещё раз." };
  }

  const message = buildBookingMessage(stoConfig, {
    confirmationCode,
    serviceIds: data.serviceIds,
    addOnIds: data.addOnIds,
    vehicleTypeId: data.vehicleTypeId,
    carModel: data.carModel,
    plateNumber: data.plateNumber,
    dateLabel,
    timeSlot: data.timeSlot,
    name: data.name,
    phone: data.phone,
    comment: data.comment,
    estimate,
  });

  // Независимые best-effort каналы — сбой одного не должен блокировать заявку,
  // и даже если оба канала не настроены, заявка уже сохранена в БД (см. выше).
  await Promise.all([
    sendWhatsAppBusinessNotification(message),
    sendWebhookNotification({
      confirmationCode,
      ...data,
      dateLabel,
      estimate,
      createdAt: new Date().toISOString(),
    }),
  ]);

  const whatsappLink = buildWhatsAppLink(stoConfig.business.whatsappNumber, message);

  return {
    ok: true,
    confirmationCode,
    priceMin: estimate.priceMin,
    priceMax: estimate.priceMax,
    minutes: estimate.minutes,
    whatsappLink,
  };
}

class SlotFullError extends Error {}
