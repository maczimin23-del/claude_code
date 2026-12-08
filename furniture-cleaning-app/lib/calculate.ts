import type {
  AddOnBreakdownLine,
  CartBreakdown,
  CartItem,
  ConditionLevel,
  FurnitureType,
  ItemBreakdown,
  OrderItemSnapshot,
  OrderItemsSnapshot,
  PricingConfig,
  SizeOption,
} from "./types";

/**
 * Округляет сумму вверх до шага roundTo (например, до 500 ₸), чтобы итог
 * выглядел как аккуратная цена, а не "7123 ₸" из-за множителей.
 */
function roundUpTo(value: number, step: number): number {
  if (step <= 0) return Math.ceil(value);
  return Math.ceil(value / step) * step;
}

/** Зажимает количество в допустимый для типа мебели диапазон. */
function clampQuantity(furnitureType: FurnitureType, quantity: number): number {
  if (!Number.isFinite(quantity)) return furnitureType.defaultQuantity;
  const rounded = Math.round(quantity);
  return Math.min(furnitureType.maxQuantity, Math.max(furnitureType.minQuantity, rounded));
}

/**
 * Находит тип мебели по id; если id неизвестен (битые данные, устаревшая
 * ссылка в localStorage и т.п.), откатывается на первый доступный тип —
 * приложение никогда не должно падать из-за плохого ввода.
 */
function resolveFurnitureType(config: PricingConfig, furnitureTypeId: string): FurnitureType {
  return config.furnitureTypes.find((type) => type.id === furnitureTypeId) ?? config.furnitureTypes[0];
}

function resolveCondition(config: PricingConfig, conditionId: string): ConditionLevel {
  return config.conditionLevels.find((c) => c.id === conditionId) ?? config.conditionLevels[0];
}

/** Для типов с unit === 'size' выбирает размер по id, иначе — первый из списка. */
function resolveSize(furnitureType: FurnitureType, sizeId: string | undefined): SizeOption {
  const sizes = furnitureType.sizes ?? [];
  return sizes.find((size) => size.id === sizeId) ?? sizes[0];
}

/** Считает разбивку стоимости одной позиции корзины — без учёта минимума/округления заказа. */
export function calculateItem(item: CartItem, config: PricingConfig): ItemBreakdown {
  const furnitureType = resolveFurnitureType(config, item.furnitureTypeId);
  const condition = resolveCondition(config, item.conditionId);

  let quantity: number;
  let unitPrice: number;
  let size: SizeOption | undefined;

  if (furnitureType.unit === "size") {
    size = resolveSize(furnitureType, item.sizeId);
    quantity = 1;
    unitPrice = size?.price ?? 0;
  } else {
    quantity = clampQuantity(furnitureType, item.quantity);
    unitPrice = furnitureType.pricePerUnit ?? 0;
  }

  const baseSubtotal = unitPrice * quantity;
  const afterConditionSubtotal = baseSubtotal * condition.multiplier;

  // Доплата за доп. услугу считается на то же количество мебели, что и
  // основная цена (например, антипятно на 3 места дивана — это 3 единицы).
  const addOnQuantity = quantity;
  const selectedAddOnIds = new Set(item.addOnIds);
  const addOns: AddOnBreakdownLine[] = config.addOns
    .filter((addOn) => selectedAddOnIds.has(addOn.id))
    .map((addOn) => ({
      id: addOn.id,
      pricePerUnit: addOn.pricePerUnit,
      total: addOn.pricePerUnit * addOnQuantity,
    }));

  const addOnsSubtotal = addOns.reduce((sum, a) => sum + a.total, 0);
  const lineTotal = afterConditionSubtotal + addOnsSubtotal;

  return {
    cartItemId: item.cartItemId,
    furnitureType,
    quantity,
    size,
    unitPrice,
    baseSubtotal,
    condition,
    afterConditionSubtotal,
    addOns,
    addOnsSubtotal,
    lineTotal,
  };
}

/**
 * Считает полную разбивку стоимости корзины. Минимальная сумма заказа и
 * округление применяются один раз ко всей корзине, а не к каждой позиции.
 *
 * Пустая корзина возвращает нулевую разбивку — компоненты должны сами
 * решать, показывать ли итог/кнопку отправки при пустой корзине.
 */
export function calculateCart(items: CartItem[], config: PricingConfig): CartBreakdown {
  const breakdowns = items.map((item) => calculateItem(item, config));
  const rawTotal = breakdowns.reduce((sum, b) => sum + b.lineTotal, 0);

  if (breakdowns.length === 0) {
    return { items: breakdowns, rawTotal: 0, roundedTotal: 0, minOrderApplied: false, total: 0 };
  }

  const roundedTotal = roundUpTo(rawTotal, config.roundTo);
  const minOrderApplied = roundedTotal < config.minOrderPrice;
  const total = minOrderApplied ? config.minOrderPrice : roundedTotal;

  return { items: breakdowns, rawTotal, roundedTotal, minOrderApplied, total };
}

/** Безопасное начальное состояние новой позиции корзины — для добавляемого типа мебели. */
export function createCartItem(furnitureType: FurnitureType, config: PricingConfig, cartItemId: string): CartItem {
  return {
    cartItemId,
    furnitureTypeId: furnitureType.id,
    quantity: furnitureType.defaultQuantity,
    sizeId: furnitureType.sizes?.[0]?.id,
    conditionId: config.conditionLevels[0]?.id ?? "",
    addOnIds: [],
  };
}

/**
 * Замораживает разбивку корзины в "снимок" для хранения в заказе: только
 * числа, которые были в силе на момент отправки — последующее изменение
 * config/pricing.ts не повлияет на уже отправленные заказы.
 */
export function snapshotCart(breakdown: CartBreakdown, config: PricingConfig): OrderItemsSnapshot {
  const items: OrderItemSnapshot[] = breakdown.items.map((b) => ({
    furnitureTypeId: b.furnitureType.id,
    quantity: b.quantity,
    sizeId: b.size?.id,
    conditionId: b.condition.id,
    addOnIds: b.addOns.map((a) => a.id),
    unitPrice: b.unitPrice,
    conditionMultiplier: b.condition.multiplier,
    addOnUnitPrices: Object.fromEntries(b.addOns.map((a) => [a.id, a.pricePerUnit])),
    lineTotal: b.lineTotal,
  }));

  return {
    items,
    rawTotal: breakdown.rawTotal,
    roundedTotal: breakdown.roundedTotal,
    minOrderApplied: breakdown.minOrderApplied,
    minOrderPrice: config.minOrderPrice,
    roundTo: config.roundTo,
    total: breakdown.total,
    currency: config.currency,
  };
}

/**
 * Восстанавливает редактируемые позиции корзины из замороженного снимка заказа —
 * для "повторить заказ": цены пересчитаются заново по актуальному прайсу,
 * берётся только состав (мебель/размер/состояние/доп. услуги).
 */
export function snapshotToCartItems(items: OrderItemSnapshot[]): CartItem[] {
  return items.map((item) => ({
    cartItemId: crypto.randomUUID(),
    furnitureTypeId: item.furnitureTypeId,
    quantity: item.quantity,
    sizeId: item.sizeId,
    conditionId: item.conditionId,
    addOnIds: item.addOnIds,
  }));
}
