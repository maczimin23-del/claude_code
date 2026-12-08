"use server";

import { nanoid } from "nanoid";
import { z } from "zod";
import { pricingConfig } from "@/config/pricing";
import { calculateCart, snapshotCart } from "@/lib/calculate";
import { prisma } from "@/lib/prisma";
import type { CartItem, OrderItemsSnapshot, OrderStatus, PreferredTimeSlot } from "@/lib/types";
import { hasValidAdminSession } from "@/lib/session";

const cartItemSchema = z.object({
  cartItemId: z.string().min(1),
  furnitureTypeId: z.string().min(1),
  quantity: z.number().finite(),
  sizeId: z.string().optional(),
  conditionId: z.string().min(1),
  addOnIds: z.array(z.string()),
});

const createOrderSchema = z.object({
  clientRequestId: z.string().min(8).max(100),
  items: z.array(cartItemSchema).min(1),
  contactName: z.string().trim().min(1).max(200),
  contactPhone: z.string().trim().min(5).max(40),
  address: z.string().trim().max(500).optional(),
  comment: z.string().trim().max(2000).optional(),
  photos: z.array(z.string().startsWith("data:image/")).max(8),
  preferredDate: z.string().trim().min(1).max(10).optional(),
  preferredTimeSlot: z.enum(["morning", "afternoon", "evening"]).optional(),
});

export type CreateOrderInput = z.infer<typeof createOrderSchema>;
export type CreateOrderResult = { ok: true; publicToken: string } | { ok: false; error: string };

/**
 * Создаёт заказ, пересчитывая сумму на сервере из доверенного
 * config/pricing.ts — клиентский breakdown используется только для
 * предварительного отображения, никогда не принимается как есть.
 *
 * Идемпотентно по clientRequestId: повторный вызов с тем же id (двойной
 * клик, обрыв сети и повтор формы) не создаёт дубль заказа, а возвращает
 * уже созданный.
 */
export async function createOrder(input: CreateOrderInput): Promise<CreateOrderResult> {
  const parsed = createOrderSchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false, error: "Проверьте правильность заполнения формы." };
  }
  const data = parsed.data;

  const existing = await prisma.order.findUnique({
    where: { clientRequestId: data.clientRequestId },
    select: { publicToken: true },
  });
  if (existing) {
    return { ok: true, publicToken: existing.publicToken };
  }

  const breakdown = calculateCart(data.items as CartItem[], pricingConfig);
  if (breakdown.items.length === 0) {
    return { ok: false, error: "Корзина пуста." };
  }
  const snapshot = snapshotCart(breakdown, pricingConfig);
  const publicToken = nanoid(24);

  try {
    await prisma.order.create({
      data: {
        publicToken,
        clientRequestId: data.clientRequestId,
        status: "new",
        items: snapshot as unknown as object,
        estimateTotal: snapshot.total,
        contactName: data.contactName,
        contactPhone: data.contactPhone,
        address: data.address || null,
        comment: data.comment || null,
        preferredDate: data.preferredDate ? new Date(data.preferredDate) : null,
        preferredTimeSlot: data.preferredTimeSlot || null,
        photos: {
          create: data.photos.map((dataUrl) => ({ dataUrl })),
        },
      },
    });
  } catch {
    return { ok: false, error: "Не получилось сохранить заявку. Попробуйте ещё раз." };
  }

  return { ok: true, publicToken };
}

export interface OrderView {
  publicToken: string;
  status: OrderStatus;
  items: OrderItemsSnapshot;
  estimateTotal: number;
  finalPrice: number | null;
  scheduledAt: string | null;
  preferredDate: string | null;
  preferredTimeSlot: PreferredTimeSlot | null;
  contactName: string;
  contactPhone: string;
  address: string | null;
  comment: string | null;
  createdAt: string;
  photoCount: number;
}

export async function getOrderByToken(publicToken: string): Promise<OrderView | null> {
  const order = await prisma.order.findUnique({
    where: { publicToken },
    include: { _count: { select: { photos: true } } },
  });
  if (!order) return null;

  return {
    publicToken: order.publicToken,
    status: order.status as OrderStatus,
    items: order.items as unknown as OrderItemsSnapshot,
    estimateTotal: order.estimateTotal,
    finalPrice: order.finalPrice,
    scheduledAt: order.scheduledAt ? order.scheduledAt.toISOString() : null,
    preferredDate: order.preferredDate ? order.preferredDate.toISOString() : null,
    preferredTimeSlot: order.preferredTimeSlot as PreferredTimeSlot | null,
    contactName: order.contactName,
    contactPhone: order.contactPhone,
    address: order.address,
    comment: order.comment,
    createdAt: order.createdAt.toISOString(),
    photoCount: order._count.photos,
  };
}

export interface AdminOrderListItem {
  publicToken: string;
  status: OrderStatus;
  estimateTotal: number;
  finalPrice: number | null;
  preferredDate: string | null;
  preferredTimeSlot: PreferredTimeSlot | null;
  contactName: string;
  contactPhone: string;
  createdAt: string;
  itemsSummaryCount: number;
}

async function requireAdmin() {
  const ok = await hasValidAdminSession();
  if (!ok) throw new Error("Unauthorized");
}

export async function listOrdersForAdmin(): Promise<AdminOrderListItem[]> {
  await requireAdmin();
  const orders = await prisma.order.findMany({
    orderBy: { createdAt: "desc" },
    take: 200,
  });
  return orders.map((order) => {
    const snapshot = order.items as unknown as OrderItemsSnapshot;
    return {
      publicToken: order.publicToken,
      status: order.status as OrderStatus,
      estimateTotal: order.estimateTotal,
      finalPrice: order.finalPrice,
      preferredDate: order.preferredDate ? order.preferredDate.toISOString() : null,
      preferredTimeSlot: order.preferredTimeSlot as PreferredTimeSlot | null,
      contactName: order.contactName,
      contactPhone: order.contactPhone,
      createdAt: order.createdAt.toISOString(),
      itemsSummaryCount: snapshot?.items?.length ?? 0,
    };
  });
}

export interface AdminOrderDetail extends OrderView {
  photos: string[];
}

export async function getOrderForAdmin(publicToken: string): Promise<AdminOrderDetail | null> {
  await requireAdmin();
  const order = await prisma.order.findUnique({
    where: { publicToken },
    include: { photos: true },
  });
  if (!order) return null;

  return {
    publicToken: order.publicToken,
    status: order.status as OrderStatus,
    items: order.items as unknown as OrderItemsSnapshot,
    estimateTotal: order.estimateTotal,
    finalPrice: order.finalPrice,
    scheduledAt: order.scheduledAt ? order.scheduledAt.toISOString() : null,
    preferredDate: order.preferredDate ? order.preferredDate.toISOString() : null,
    preferredTimeSlot: order.preferredTimeSlot as PreferredTimeSlot | null,
    contactName: order.contactName,
    contactPhone: order.contactPhone,
    address: order.address,
    comment: order.comment,
    createdAt: order.createdAt.toISOString(),
    photoCount: order.photos.length,
    photos: order.photos.map((p) => p.dataUrl),
  };
}

const updateOrderSchema = z.object({
  publicToken: z.string().min(1),
  status: z.enum(["new", "confirmed", "in_progress", "done", "cancelled"]),
  finalPrice: z.number().int().positive().nullable(),
  scheduledAt: z.string().datetime().nullable().or(z.literal("").transform(() => null)),
});

export type UpdateOrderInput = z.infer<typeof updateOrderSchema>;

export async function updateOrderAdmin(input: UpdateOrderInput): Promise<{ ok: true } | { ok: false; error: string }> {
  await requireAdmin();
  const parsed = updateOrderSchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false, error: "Проверьте введённые значения." };
  }
  const data = parsed.data;

  try {
    await prisma.order.update({
      where: { publicToken: data.publicToken },
      data: {
        status: data.status,
        finalPrice: data.finalPrice,
        scheduledAt: data.scheduledAt ? new Date(data.scheduledAt) : null,
      },
    });
    return { ok: true };
  } catch {
    return { ok: false, error: "Не получилось сохранить изменения." };
  }
}
