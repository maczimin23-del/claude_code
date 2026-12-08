/** Единица, в которой считается количество для этого типа мебели. */
export type PricingUnit = "seat" | "piece" | "size";

/**
 * Один типоразмер (используется для матрасов: односпальный/двуспальный/king).
 * Название не хранится здесь — оно находится по id в словаре переводов
 * (lib/i18n), чтобы один и тот же прайс работал на нескольких языках.
 */
export interface SizeOption {
  id: string;
  price: number;
}

export interface FurnitureType {
  id: string;
  unit: PricingUnit;
  /** Цена за единицу (seat/piece). Для unit === 'size' не используется — см. sizes. */
  pricePerUnit?: number;
  /** Варианты размера — только для unit === 'size' (например, матрасы). */
  sizes?: SizeOption[];
  /** Сколько единиц можно выбрать за один раз (например, мест в диване). */
  minQuantity: number;
  maxQuantity: number;
  /** Значение по умолчанию при добавлении в корзину. */
  defaultQuantity: number;
}

/** Уровень загрязнения — выбирается один вариант на позицию, влияет множителем. */
export interface ConditionLevel {
  id: string;
  multiplier: number;
}

/** Дополнительная услуга — можно выбрать несколько на позицию, фиксированная доплата за единицу. */
export interface AddOnOption {
  id: string;
  pricePerUnit: number;
}

export interface PricingConfig {
  businessName: string;
  /** Номер WhatsApp в международном формате без "+", пробелов и "-". */
  whatsappNumber: string;
  currency: string;
  furnitureTypes: FurnitureType[];
  conditionLevels: ConditionLevel[];
  addOns: AddOnOption[];
  /** Минимальная стоимость всего заказа (не одной позиции). */
  minOrderPrice: number;
  /** Шаг округления итоговой суммы (вверх). */
  roundTo: number;
}

/** Одна позиция корзины — конкретная мебель + состояние + доп. услуги. */
export interface CartItem {
  cartItemId: string;
  furnitureTypeId: string;
  quantity: number;
  sizeId?: string;
  conditionId: string;
  addOnIds: string[];
}

export interface AddOnBreakdownLine {
  id: string;
  pricePerUnit: number;
  total: number;
}

/** Разбивка стоимости одной позиции корзины. */
export interface ItemBreakdown {
  cartItemId: string;
  furnitureType: FurnitureType;
  quantity: number;
  size?: SizeOption;
  unitPrice: number;
  baseSubtotal: number;
  condition: ConditionLevel;
  afterConditionSubtotal: number;
  addOns: AddOnBreakdownLine[];
  addOnsSubtotal: number;
  /** afterConditionSubtotal + addOnsSubtotal, без применения минимума/округления заказа. */
  lineTotal: number;
}

/** Разбивка стоимости всей корзины — так минимум и округление считаются один раз на заказ. */
export interface CartBreakdown {
  items: ItemBreakdown[];
  /** Сумма lineTotal по всем позициям, до минимума и округления. */
  rawTotal: number;
  /** rawTotal, округлённый вверх до roundTo. */
  roundedTotal: number;
  /** true, если сработала защита минимальной суммы заказа. */
  minOrderApplied: boolean;
  /** Итоговая сумма заказа. */
  total: number;
}

export type OrderStatus = "new" | "confirmed" | "in_progress" | "done" | "cancelled";

/** Пожелание клиента по времени визита — не подтверждённое владельцем время (см. scheduledAt). */
export type PreferredTimeSlot = "morning" | "afternoon" | "evening";

/** Снимок позиции корзины, сохраняемый в заказе — цены "заморожены" на момент отправки. */
export interface OrderItemSnapshot {
  furnitureTypeId: string;
  quantity: number;
  sizeId?: string;
  conditionId: string;
  addOnIds: string[];
  unitPrice: number;
  conditionMultiplier: number;
  addOnUnitPrices: Record<string, number>;
  lineTotal: number;
}

export interface OrderItemsSnapshot {
  items: OrderItemSnapshot[];
  rawTotal: number;
  roundedTotal: number;
  minOrderApplied: boolean;
  minOrderPrice: number;
  roundTo: number;
  total: number;
  currency: string;
}
