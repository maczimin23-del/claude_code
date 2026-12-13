"use server";

import { stoConfig } from "@/config/sto.config";
import { prisma } from "@/lib/prisma";

export interface SlotAvailability {
  timeSlot: string;
  available: boolean;
  remaining: number;
}

const ACTIVE_STATUSES_FOR_CAPACITY = ["new", "confirmed", "in_progress", "waiting_parts"];

/**
 * Занятость слотов на дату — чтобы клиент видел "занято" ещё до отправки
 * формы, а не узнавал об этом только после ошибки сервера. Финальная
 * проверка всё равно происходит атомарно в createBooking (на случай гонки
 * между несколькими клиентами).
 */
export async function getSlotAvailability(date: string): Promise<SlotAvailability[]> {
  const bookings = await prisma.booking.groupBy({
    by: ["timeSlot"],
    where: { date, status: { in: ACTIVE_STATUSES_FOR_CAPACITY } },
    _count: { _all: true },
  });
  const takenBySlot = new Map(bookings.map((b) => [b.timeSlot, b._count._all]));

  return stoConfig.booking.timeSlots.map((timeSlot) => {
    const taken = takenBySlot.get(timeSlot) ?? 0;
    const remaining = Math.max(0, stoConfig.booking.slotCapacity - taken);
    return { timeSlot, available: remaining > 0, remaining };
  });
}
