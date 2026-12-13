import type { AddOnItem, PriceEstimate, ServiceItem, StoConfig } from "./types";

function roundDownTo(value: number, step: number): number {
  if (step <= 0) return Math.floor(value);
  return Math.floor(value / step) * step;
}

function roundUpTo(value: number, step: number): number {
  if (step <= 0) return Math.ceil(value);
  return Math.ceil(value / step) * step;
}

function flattenServices(config: StoConfig): ServiceItem[] {
  return config.categories.flatMap((category) => category.services);
}

function resolveServices(config: StoConfig, serviceIds: string[]): ServiceItem[] {
  const all = flattenServices(config);
  const byId = new Map(all.map((s) => [s.id, s]));
  return serviceIds.map((id) => byId.get(id)).filter((s): s is ServiceItem => Boolean(s));
}

function resolveAddOns(config: StoConfig, addOnIds: string[]): AddOnItem[] {
  const byId = new Map(config.addOns.map((a) => [a.id, a]));
  return addOnIds.map((id) => byId.get(id)).filter((a): a is AddOnItem => Boolean(a));
}

function resolveVehicleMultiplier(config: StoConfig, vehicleTypeId: string): number {
  return config.vehicleTypes.find((v) => v.id === vehicleTypeId)?.priceMultiplier ?? 1;
}

/**
 * Считает итоговую вилку стоимости и суммарное время работ для текущего
 * выбора клиента. Коэффициент типа авто применяется к ценам основных услуг
 * (разный расход материалов/времени на крупный кузов); доп. работы и
 * расходники в addOns — фиксированная доплата независимо от типа кузова.
 */
export function calculateEstimate(config: StoConfig, serviceIds: string[], vehicleTypeId: string, addOnIds: string[]): PriceEstimate {
  const services = resolveServices(config, serviceIds);
  const addOns = resolveAddOns(config, addOnIds);
  const multiplier = resolveVehicleMultiplier(config, vehicleTypeId);

  if (services.length === 0) {
    return { priceMin: 0, priceMax: 0, minutes: 0 };
  }

  const servicesMin = services.reduce((sum, s) => sum + s.priceMin, 0) * multiplier;
  const servicesMax = services.reduce((sum, s) => sum + s.priceMax, 0) * multiplier;
  const addOnsMin = addOns.reduce((sum, a) => sum + a.priceMin, 0);
  const addOnsMax = addOns.reduce((sum, a) => sum + a.priceMax, 0);
  const minutes = services.reduce((sum, s) => sum + s.minutes, 0);

  return {
    priceMin: roundDownTo(servicesMin + addOnsMin, 500),
    priceMax: roundUpTo(servicesMax + addOnsMax, 500),
    minutes,
  };
}

export function getServiceLabels(config: StoConfig, serviceIds: string[]): string[] {
  return resolveServices(config, serviceIds).map((s) => s.label);
}

export function getAddOnLabels(config: StoConfig, addOnIds: string[]): string[] {
  return resolveAddOns(config, addOnIds).map((a) => a.label);
}

export function getVehicleLabel(config: StoConfig, vehicleTypeId: string): string {
  return config.vehicleTypes.find((v) => v.id === vehicleTypeId)?.label ?? vehicleTypeId;
}

/** Переводит суммарные минуты в человекочитаемую строку вида "1 ч 30 мин". */
export function formatMinutes(minutes: number): string {
  if (minutes <= 0) return "—";
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  if (hours === 0) return `${rest} мин`;
  if (rest === 0) return `${hours} ч`;
  return `${hours} ч ${rest} мин`;
}
