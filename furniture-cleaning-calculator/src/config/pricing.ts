import type { PricingConfig } from '../types'

/**
 * Единственное место с ценами и услугами для конкретной химчистки.
 * Чтобы адаптировать калькулятор под нового клиента, меняют только этот
 * файл — компоненты и логика расчёта (lib/calculate.ts) ничего не знают
 * про конкретные цены и остаются общими для любого бизнеса.
 *
 * Цены ниже — ориентировочные placeholder-значения для Казахстана (в ₸),
 * их нужно заменить реальным прайсом перед запуском.
 */
export const pricingConfig: PricingConfig = {
  businessName: 'Чистый Дом — химчистка мягкой мебели',

  // TODO: заменить на реальный номер владельца бизнеса.
  // Формат: код страны + номер, без "+", пробелов и дефисов.
  whatsappNumber: '77001234567',

  currency: '₸',

  furnitureTypes: [
    {
      id: 'sofa_straight',
      label: 'Прямой диван',
      unit: 'seat',
      pricePerUnit: 4000,
      minQuantity: 2,
      maxQuantity: 6,
      defaultQuantity: 3,
    },
    {
      id: 'sofa_corner',
      label: 'Угловой диван',
      unit: 'seat',
      pricePerUnit: 4500,
      minQuantity: 4,
      maxQuantity: 9,
      defaultQuantity: 5,
    },
    {
      id: 'armchair',
      label: 'Кресло',
      unit: 'piece',
      pricePerUnit: 5000,
      minQuantity: 1,
      maxQuantity: 10,
      defaultQuantity: 1,
    },
    {
      id: 'chair',
      label: 'Стул / пуф',
      unit: 'piece',
      pricePerUnit: 2500,
      minQuantity: 1,
      maxQuantity: 20,
      defaultQuantity: 4,
    },
    {
      id: 'mattress',
      label: 'Матрас',
      unit: 'size',
      sizes: [
        { id: 'single', label: 'Односпальный', price: 8000 },
        { id: 'double', label: 'Двуспальный', price: 11000 },
        { id: 'king', label: 'King-size', price: 14000 },
      ],
      minQuantity: 1,
      maxQuantity: 5,
      defaultQuantity: 1,
    },
  ],

  // Один уровень выбирается всегда (по умолчанию — "normal").
  conditionLevels: [
    {
      id: 'normal',
      label: 'Обычное загрязнение',
      description: 'Бытовая пыль, без видимых пятен',
      multiplier: 1,
    },
    {
      id: 'heavy_stains',
      label: 'Сильные пятна',
      description: 'Еда, напитки, въевшиеся загрязнения',
      multiplier: 1.3,
    },
    {
      id: 'pet_hair',
      label: 'Шерсть животных',
      description: 'Требуется дополнительная обработка от шерсти',
      multiplier: 1.2,
    },
    {
      id: 'odor',
      label: 'Неприятные запахи',
      description: 'Требуется дезодорация',
      multiplier: 1.25,
    },
  ],

  // Можно выбрать несколько — доплата за единицу мебели добавляется поверх.
  addOns: [
    {
      id: 'stain_protection',
      label: 'Защитное покрытие (антипятно)',
      description: 'Пропитка, защищающая обивку от новых загрязнений',
      pricePerUnit: 2000,
    },
    {
      id: 'deep_odor_removal',
      label: 'Глубокое удаление запаха',
      description: 'Озонирование / усиленная дезодорация',
      pricePerUnit: 1500,
    },
    {
      id: 'express',
      label: 'Экспресс-сушка',
      description: 'Быстрое высыхание — мебель готова через несколько часов',
      pricePerUnit: 1000,
    },
  ],

  minOrderPrice: 6000,
  roundTo: 500,
}
