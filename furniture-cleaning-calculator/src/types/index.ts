/** Единица, в которой считается количество для этого типа мебели. */
export type PricingUnit = 'seat' | 'piece' | 'size'

/**
 * Один типоразмер (используется для матрасов: односпальный/двуспальный/king).
 * Название не хранится здесь — оно находится по id в словаре переводов
 * (src/i18n), чтобы один и тот же прайс работал на нескольких языках.
 */
export interface SizeOption {
  id: string
  price: number
}

export interface FurnitureType {
  id: string
  unit: PricingUnit
  /** Цена за единицу (seat/piece). Для unit === 'size' не используется — см. sizes. */
  pricePerUnit?: number
  /** Варианты размера — только для unit === 'size' (например, матрасы). */
  sizes?: SizeOption[]
  /** Сколько единиц можно выбрать за один раз (например, мест в диване). */
  minQuantity: number
  maxQuantity: number
  /** Значение по умолчанию при открытии калькулятора. */
  defaultQuantity: number
}

/** Уровень загрязнения — выбирается один вариант, влияет на итог множителем. */
export interface ConditionLevel {
  id: string
  /** Множитель к стоимости мебели+доплат за грязь (1 = без доплаты). */
  multiplier: number
}

/** Дополнительная услуга — можно выбрать несколько, добавляется фиксированной суммой. */
export interface AddOnOption {
  id: string
  /** Фиксированная доплата в тенге за одну единицу мебели. */
  pricePerUnit: number
}

export interface PricingConfig {
  /** Название бизнеса — для шапки и текста заявки (одинаковое на всех языках). */
  businessName: string
  /** Номер WhatsApp в международном формате без "+", "пробелов" и "-" (например "77051234567"). */
  whatsappNumber: string
  currency: string
  furnitureTypes: FurnitureType[]
  conditionLevels: ConditionLevel[]
  addOns: AddOnOption[]
  /** Минимальная стоимость заказа — защита от слишком маленьких расчётов (например 1 стул). */
  minOrderPrice: number
  /** Шаг округления итоговой суммы (вверх), чтобы цена выглядела аккуратно. */
  roundTo: number
}

/** Текущий выбор пользователя в калькуляторе — всё, что приходит из UI. */
export interface CalculatorSelection {
  furnitureTypeId: string
  /** Количество мест/штук — используется для unit 'seat' | 'piece'. */
  quantity: number
  /** Выбранный размер — используется для unit 'size' (матрасы). */
  sizeId?: string
  conditionId: string
  addOnIds: string[]
}

/** Одна строка доп. услуги в разбивке расчёта — уже с посчитанной суммой. */
export interface AddOnBreakdownLine {
  id: string
  pricePerUnit: number
  total: number
}

/**
 * Полная и уже провалидированная разбивка стоимости — используется и для
 * отображения сметы в UI, и для сборки текста заявки в WhatsApp, чтобы
 * цифры в обоих местах не могли разойтись.
 */
export interface OrderBreakdown {
  furnitureType: FurnitureType
  quantity: number
  size?: SizeOption
  /** Цена за единицу/размер до учёта состояния и доп. услуг. */
  unitPrice: number
  /** unitPrice * quantity (для size — просто price, quantity всегда 1). */
  baseSubtotal: number
  condition: ConditionLevel
  /** baseSubtotal * condition.multiplier. */
  afterConditionSubtotal: number
  addOns: AddOnBreakdownLine[]
  addOnsSubtotal: number
  /** afterConditionSubtotal + addOnsSubtotal, до применения минимума и округления. */
  rawTotal: number
  /** Итоговая сумма — с учётом minOrderPrice и округления вверх до roundTo. */
  total: number
  /** true, если сработала защита минимальной суммы заказа. */
  minOrderApplied: boolean
}
