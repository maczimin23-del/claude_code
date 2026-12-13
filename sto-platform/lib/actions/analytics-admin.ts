"use server";

import { hasValidAdminSession } from "@/lib/session";
import { prisma } from "@/lib/prisma";

async function requireAdmin() {
  if (!(await hasValidAdminSession())) {
    throw new Error("Доступ запрещён.");
  }
}

function startOfTodayUtc(): Date {
  const now = new Date();
  return new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()));
}

export interface AnalyticsSummary {
  pageViews: number;
  calculatorStarted: number;
  aiAssistantUsed: number;
  bookingsSubmitted: number;
  todayBookingsCount: number;
  todayRevenue: number;
  statusBreakdown: { status: string; count: number }[];
  stalledReasons: { reason: string; count: number }[];
}

export async function getAnalyticsSummary(): Promise<AnalyticsSummary> {
  await requireAdmin();
  const todayStart = startOfTodayUtc();
  const todayIso = todayStart.toISOString().slice(0, 10);

  const [
    pageViews,
    calculatorStarted,
    aiAssistantUsed,
    bookingsSubmitted,
    todayBookingsCount,
    statusGroups,
    doneTodayBookings,
    stalled,
  ] = await Promise.all([
    prisma.analyticsEvent.count({ where: { type: "page_view" } }),
    prisma.analyticsEvent.count({ where: { type: "calculator_started" } }),
    prisma.analyticsEvent.count({ where: { type: "ai_assistant_used" } }),
    prisma.analyticsEvent.count({ where: { type: "booking_submitted" } }),
    prisma.booking.count({ where: { date: todayIso } }),
    prisma.booking.groupBy({ by: ["status"], _count: { _all: true } }),
    prisma.booking.findMany({
      where: { status: "done", updatedAt: { gte: todayStart } },
      select: { finalPrice: true, priceMin: true, priceMax: true },
    }),
    prisma.booking.groupBy({
      by: ["statusReason"],
      where: { status: { in: ["waiting_parts", "cancelled"] }, statusReason: { not: null } },
      _count: { _all: true },
    }),
  ]);

  const todayRevenue = doneTodayBookings.reduce((sum, b) => sum + (b.finalPrice ?? b.priceMin), 0);

  return {
    pageViews,
    calculatorStarted,
    aiAssistantUsed,
    bookingsSubmitted,
    todayBookingsCount,
    todayRevenue,
    statusBreakdown: statusGroups.map((g) => ({ status: g.status, count: g._count._all })),
    stalledReasons: stalled
      .filter((s) => s.statusReason)
      .map((s) => ({ reason: s.statusReason as string, count: s._count._all })),
  };
}
