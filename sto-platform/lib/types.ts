/** Тип кузова — влияет на итоговую цену через priceMultiplier. */
export interface VehicleType {
  id: string;
  label: string;
  priceMultiplier: number;
}

/** Одна услуга внутри категории — хранит вилку цены и ориентировочное время. */
export interface ServiceItem {
  id: string;
  label: string;
  description?: string;
  /** Нижняя и верхняя граница вилки цены в ₸ при priceMultiplier = 1. */
  priceMin: number;
  priceMax: number;
  /** Ориентировочное время работ в минутах. */
  minutes: number;
}

export interface ServiceCategory {
  id: string;
  label: string;
  services: ServiceItem[];
}

/** Доп. работа / расходник — выбирается отдельно от основных услуг, своя вилка цены. */
export interface AddOnItem {
  id: string;
  label: string;
  description?: string;
  priceMin: number;
  priceMax: number;
}

export interface BookingRules {
  /** Дни недели, когда СТО принимает записи: 0 = вс ... 6 = сб. */
  workDays: number[];
  /** Временные слоты записи, в порядке отображения. */
  timeSlots: string[];
  /** На сколько дней вперёд можно записаться. */
  daysAhead: number;
  /** Сколько машин одновременно может принять СТО на один слот (число постов/подъёмников). */
  slotCapacity: number;
}

export type BookingStatus = "new" | "confirmed" | "in_progress" | "waiting_parts" | "done" | "cancelled";

export interface TrustPoint {
  title: string;
  description: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface BusinessInfo {
  name: string;
  city: string;
  address: string;
  mapsUrl: string;
  phone: string;
  /** Номер WhatsApp в международном формате без "+", пробелов и "-". */
  whatsappNumber: string;
  workHours: string;
  currency: string;
}

export interface StoConfig {
  business: BusinessInfo;
  vehicleTypes: VehicleType[];
  categories: ServiceCategory[];
  addOns: AddOnItem[];
  booking: BookingRules;
  trust: {
    points: TrustPoint[];
    yearsExperience: number;
    mastersCount: number;
    mapsRating?: string;
    reviewsUrl?: string;
  };
  faq: FaqItem[];
}

/** Итоговая вилка стоимости + время, посчитанные для текущего выбора клиента. */
export interface PriceEstimate {
  priceMin: number;
  priceMax: number;
  minutes: number;
}
