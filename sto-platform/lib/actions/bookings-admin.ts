"use server";

import { revalidatePath } from "next/cache";
import { hasValidAdminSession } from "@/lib/session";
import { prisma } from "@/lib/prisma";
import type { BookingStatus } from "@/lib/types";

async function requireAdmin() {
  if (!(await hasValidAdminSession())) {
    throw new Error("Доступ запрещён.");
  }
}

export interface BookingRow {
  id: string;
  confirmationCode: string;
  status: string;
  statusReason: string | null;
  notes: string | null;
  vehicleTypeId: string;
  serviceIds: string[];
  addOnIds: string[];
  date: string;
  timeSlot: string;
  name: string;
  phone: string;
  carModel: string | null;
  plateNumber: string | null;
  comment: string | null;
  priceMin: number;
  priceMax: number;
  finalPrice: number | null;
  minutes: number;
  createdAt: string;
  updatedAt: string;
}

function toRow(b: Awaited<ReturnType<typeof prisma.booking.findFirstOrThrow>>): BookingRow {
  return {
    id: b.id,
    confirmationCode: b.confirmationCode,
    status: b.status,
    statusReason: b.statusReason,
    notes: b.notes,
    vehicleTypeId: b.vehicleTypeId,
    serviceIds: b.serviceIds as string[],
    addOnIds: b.addOnIds as string[],
    date: b.date,
    timeSlot: b.timeSlot,
    name: b.name,
    phone: b.phone,
    carModel: b.carModel,
    plateNumber: b.plateNumber,
    comment: b.comment,
    priceMin: b.priceMin,
    priceMax: b.priceMax,
    finalPrice: b.finalPrice,
    minutes: b.minutes,
    createdAt: b.createdAt.toISOString(),
    updatedAt: b.updatedAt.toISOString(),
  };
}

export async function listBookings(filter?: { status?: string; date?: string }): Promise<BookingRow[]> {
  await requireAdmin();
  const bookings = await prisma.booking.findMany({
    where: {
      status: filter?.status ? filter.status : undefined,
      date: filter?.date ? filter.date : undefined,
    },
    orderBy: [{ date: "desc" }, { timeSlot: "asc" }],
  });
  return bookings.map(toRow);
}

export async function getBookingById(id: string): Promise<BookingRow | null> {
  await requireAdmin();
  const booking = await prisma.booking.findUnique({ where: { id } });
  return booking ? toRow(booking) : null;
}

export async function updateBookingStatus(
  id: string,
  input: { status: BookingStatus; statusReason?: string; notes?: string; finalPrice?: number },
): Promise<{ ok: boolean }> {
  await requireAdmin();
  await prisma.booking.update({
    where: { id },
    data: {
      status: input.status,
      statusReason: input.statusReason?.trim() || null,
      notes: input.notes?.trim() || null,
      finalPrice:
        input.finalPrice !== undefined && !Number.isNaN(input.finalPrice) ? Math.round(input.finalPrice) : undefined,
    },
  });
  revalidatePath("/admin/dashboard");
  revalidatePath(`/admin/dashboard/${id}`);
  return { ok: true };
}
