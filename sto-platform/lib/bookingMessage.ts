import { formatMinutes, getAddOnLabels, getServiceLabels, getVehicleLabel } from "./calculate";
import { formatPriceRange } from "./format";
import type { PriceEstimate, StoConfig } from "./types";

export interface BookingMessageInput {
  confirmationCode: string;
  serviceIds: string[];
  addOnIds: string[];
  vehicleTypeId: string;
  carModel?: string;
  plateNumber?: string;
  dateLabel: string;
  timeSlot: string;
  name: string;
  phone: string;
  comment?: string;
  estimate: PriceEstimate;
}

/** Собирает одинаковый текст заявки для Telegram, WhatsApp и webhook — единый формат карточки. */
export function buildBookingMessage(config: StoConfig, input: BookingMessageInput): string {
  const serviceLabels = getServiceLabels(config, input.serviceIds);
  const addOnLabels = getAddOnLabels(config, input.addOnIds);
  const vehicleLabel = getVehicleLabel(config, input.vehicleTypeId);
  const priceRange = formatPriceRange(input.estimate.priceMin, input.estimate.priceMax, config.business.currency);

  const lines = [
    `Новая заявка #${input.confirmationCode} — ${config.business.name}`,
    "",
    `Клиент: ${input.name}`,
    `Телефон: ${input.phone}`,
    input.carModel ? `Авто: ${input.carModel}` : null,
    input.plateNumber ? `Гос. номер: ${input.plateNumber}` : null,
    `Тип кузова: ${vehicleLabel}`,
    "",
    "Услуги:",
    ...serviceLabels.map((label) => `• ${label}`),
    addOnLabels.length > 0 ? "" : null,
    addOnLabels.length > 0 ? "Доп. услуги:" : null,
    ...addOnLabels.map((label) => `• ${label}`),
    "",
    `Желаемая дата: ${input.dateLabel}, ${input.timeSlot}`,
    `Ориентировочно: ${priceRange}, ~${formatMinutes(input.estimate.minutes)}`,
    input.comment ? "" : null,
    input.comment ? `Комментарий: ${input.comment}` : null,
  ];

  return lines.filter((line): line is string => line !== null).join("\n");
}
