import type { PricingConfig } from "@/lib/types";

/**
 * Единственное место с ценами и услугами для конкретной химчистки.
 * Чтобы адаптировать приложение под нового клиента, меняют только этот
 * файл — компоненты и логика расчёта (lib/calculate.ts) ничего не знают
 * про конкретные цены и остаются общими для любого бизнеса.
 *
 * Здесь нет названий и описаний — только id, цены и количества. Тексты,
 * которые видит клиент, находятся по тем же id в lib/i18n/translations.ts
 * отдельно для каждого языка (ru/kk): так один и тот же прайс работает
 * на нескольких языках без дублирования чисел. Если добавляешь новый тип
 * мебели/состояние/услугу — добавь id и сюда, и в оба языка в translations.ts.
 *
 * Цены ниже — ориентировочные placeholder-значения для Казахстана (в ₸),
 * их нужно заменить реальным прайсом перед запуском.
 */
export const pricingConfig: PricingConfig = {
  businessName: "Чистый Дом",

  // TODO: заменить на реальный номер владельца бизнеса.
  // Формат: код страны + номер, без "+", пробелов и дефисов.
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "77001234567",

  currency: "₸",

  furnitureTypes: [
    {
      id: "sofa_straight",
      unit: "seat",
      pricePerUnit: 4000,
      minQuantity: 2,
      maxQuantity: 6,
      defaultQuantity: 3,
    },
    {
      id: "sofa_corner",
      unit: "seat",
      pricePerUnit: 4500,
      minQuantity: 4,
      maxQuantity: 9,
      defaultQuantity: 5,
    },
    {
      id: "armchair",
      unit: "piece",
      pricePerUnit: 5000,
      minQuantity: 1,
      maxQuantity: 10,
      defaultQuantity: 1,
    },
    {
      id: "chair",
      unit: "piece",
      pricePerUnit: 2500,
      minQuantity: 1,
      maxQuantity: 20,
      defaultQuantity: 4,
    },
    {
      id: "mattress",
      unit: "size",
      sizes: [
        { id: "single", price: 8000 },
        { id: "double", price: 11000 },
        { id: "king", price: 14000 },
      ],
      minQuantity: 1,
      maxQuantity: 5,
      defaultQuantity: 1,
    },
  ],

  // Один уровень выбирается всегда на позицию (по умолчанию — "normal").
  conditionLevels: [
    { id: "normal", multiplier: 1 },
    { id: "heavy_stains", multiplier: 1.3 },
    { id: "pet_hair", multiplier: 1.2 },
    { id: "odor", multiplier: 1.25 },
  ],

  // Можно выбрать несколько на позицию — доплата за единицу мебели добавляется поверх.
  addOns: [
    { id: "stain_protection", pricePerUnit: 2000 },
    { id: "deep_odor_removal", pricePerUnit: 1500 },
    { id: "express", pricePerUnit: 1000 },
  ],

  minOrderPrice: 6000,
  roundTo: 500,
};
