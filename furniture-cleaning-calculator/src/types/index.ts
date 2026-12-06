/** Единица, в которой считается количество для этого типа мебели. */
export type PricingUnit = 'seat' | 'piece' | 'size'

/** Один типоразмер (используется для матрасов: односпальный/двуспальный/king). */
export interface SizeOption {
  id: string
  label: string
  price: number
}

export interface FurnitureType {
  id: string
  label: string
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
  label: string
  description: string
  /** Множитель к стоимости мебели+доплат за грязь (1 = без доплаты). */
  multiplier: number
}

/** Дополнительная услуга — можно выбрать несколько, добавляется фиксированной суммой. */
export interface AddOnOption {
  id: string
  label: string
  description: string
  /** Фиксированная доплата в тенге за одну единицу мебели. */
  pricePerUnit: number
}

export interface PricingConfig {
  /** Название бизнеса — для шапки и текста заявки. */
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
