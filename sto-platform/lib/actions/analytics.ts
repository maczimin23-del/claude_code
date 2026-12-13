"use server";

import { prisma } from "@/lib/prisma";

export type TrackableEventType = "page_view" | "calculator_started" | "ai_assistant_used";

/** Лёгкий трекинг воронки "зашли -> начали считать -> отправили заявку" (последний шаг пишется в createBooking). */
export async function trackEvent(type: TrackableEventType): Promise<void> {
  try {
    await prisma.analyticsEvent.create({ data: { type } });
  } catch {
    // Аналитика не должна ломать пользовательский сценарий.
  }
}
