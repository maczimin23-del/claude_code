import type {
  AddOnBreakdownLine,
  CalculatorSelection,
  ConditionLevel,
  FurnitureType,
  OrderBreakdown,
  PricingConfig,
  SizeOption,
} from '../types'

/**
 * Округляет сумму вверх до шага roundTo (например, до 500 ₸), чтобы итог
 * выглядел как аккуратная цена, а не "7123 ₸" из-за множителей.
 */
function roundUpTo(value: number, step: number): number {
  if (step <= 0) return Math.ceil(value)
  return Math.ceil(value / step) * step
}

/** Зажимает количество в допустимый для типа мебели диапазон. */
function clampQuantity(furnitureType: FurnitureType, quantity: number): number {
  if (!Number.isFinite(quantity)) return furnitureType.defaultQuantity
  const rounded = Math.round(quantity)
  return Math.min(furnitureType.maxQuantity, Math.max(furnitureType.minQuantity, rounded))
}

/**
 * Находит тип мебели по id; если id неизвестен (битые данные, устаревшая
 * ссылка в localStorage и т.п.), откатывается на первый доступный тип —
 * калькулятор никогда не должен падать из-за плохого ввода.
 */
function resolveFurnitureType(config: PricingConfig, furnitureTypeId: string): FurnitureType {
  return (
    config.furnitureTypes.find((type) => type.id === furnitureTypeId) ??
    config.furnitureTypes[0]
  )
}

function resolveCondition(config: PricingConfig, conditionId: string): ConditionLevel {
  return (
    config.conditionLevels.find((condition) => condition.id === conditionId) ??
    config.conditionLevels[0]
  )
}

/** Для типов с unit === 'size' выбирает размер по id, иначе — первый из списка. */
function resolveSize(furnitureType: FurnitureType, sizeId: string | undefined): SizeOption {
  const sizes = furnitureType.sizes ?? []
  return sizes.find((size) => size.id === sizeId) ?? sizes[0]
}

/**
 * Считает полную разбивку стоимости по текущему выбору пользователя.
 *
 * Всегда возвращает корректный результат, даже если selection содержит
 * невалидные id или количество вне диапазона — сломанный ввод (например,
 * из URL-параметров или старого состояния в localStorage) тихо
 * приводится к ближайшему валидному значению, а не кидает ошибку.
 */
export function calculateOrder(
  selection: CalculatorSelection,
  config: PricingConfig,
): OrderBreakdown {
  const furnitureType = resolveFurnitureType(config, selection.furnitureTypeId)
  const condition = resolveCondition(config, selection.conditionId)

  let quantity: number
  let unitPrice: number
  let size: SizeOption | undefined

  if (furnitureType.unit === 'size') {
    size = resolveSize(furnitureType, selection.sizeId)
    quantity = 1
    unitPrice = size?.price ?? 0
  } else {
    quantity = clampQuantity(furnitureType, selection.quantity)
    unitPrice = furnitureType.pricePerUnit ?? 0
  }

  const baseSubtotal = unitPrice * quantity
  const afterConditionSubtotal = baseSubtotal * condition.multiplier

  // Доплата за доп. услугу считается на то же количество мебели, что и
  // основная цена (например, антипятно на 3 места дивана — это 3 единицы).
  const addOnQuantity = quantity
  const selectedAddOnIds = new Set(selection.addOnIds)
  const addOns: AddOnBreakdownLine[] = config.addOns
    .filter((addOn) => selectedAddOnIds.has(addOn.id))
    .map((addOn) => ({
      id: addOn.id,
      label: addOn.label,
      pricePerUnit: addOn.pricePerUnit,
      total: addOn.pricePerUnit * addOnQuantity,
    }))

  const addOnsSubtotal = addOns.reduce((sum, addOn) => sum + addOn.total, 0)
  const rawTotal = afterConditionSubtotal + addOnsSubtotal

  const roundedTotal = roundUpTo(rawTotal, config.roundTo)
  const minOrderApplied = roundedTotal < config.minOrderPrice
  const total = minOrderApplied ? config.minOrderPrice : roundedTotal

  return {
    furnitureType,
    quantity,
    size,
    unitPrice,
    baseSubtotal,
    condition,
    afterConditionSubtotal,
    addOns,
    addOnsSubtotal,
    rawTotal,
    total,
    minOrderApplied,
  }
}

/** Безопасное начальное состояние калькулятора — первый тип мебели и "обычное" состояние. */
export function createDefaultSelection(config: PricingConfig): CalculatorSelection {
  const furnitureType = config.furnitureTypes[0]
  return {
    furnitureTypeId: furnitureType?.id ?? '',
    quantity: furnitureType?.defaultQuantity ?? 1,
    sizeId: furnitureType?.sizes?.[0]?.id,
    conditionId: config.conditionLevels[0]?.id ?? '',
    addOnIds: [],
  }
}
