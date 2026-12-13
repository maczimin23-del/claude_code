import type { StoConfig, ServiceItem } from "@/lib/types";

export interface AssistantMatch {
  service: ServiceItem;
  categoryLabel: string;
}

export interface AssistantReply {
  text: string;
  matches: AssistantMatch[];
  faqAnswer?: string;
}

/**
 * Симптом → id услуг, которые чаще всего решают проблему. Формальные названия
 * услуг ("Замена тормозных колодок") не совпадают со словами, которыми реально
 * описывают поломку ("скрипит", "стучит") — этот словарь закрывает разрыв без
 * обращения к внешнему LLM.
 */
const SYMPTOM_MAP: { keywords: string[]; serviceIds: string[]; note?: string }[] = [
  { keywords: ["скрип", "визж", "свист тормоз"], serviceIds: ["brake_pads_front", "brake_pads_rear"] },
  { keywords: ["стук", "гремит", "брякает"], serviceIds: ["suspension_diagnostics", "ball_joints"] },
  { keywords: ["вибрац", "трясёт", "трясет", "колотит руль"], serviceIds: ["wheel_alignment", "suspension_diagnostics"] },
  { keywords: ["тянет в сторону", "уводит", "увод"], serviceIds: ["wheel_alignment"] },
  { keywords: ["не заводится", "не завод", "не крутит стартер", "щёлкает", "щелкает"], serviceIds: ["battery_check", "electrical_fault"] },
  { keywords: ["сел аккумулятор", "акб", "аккумулятор разряд"], serviceIds: ["battery_check"] },
  { keywords: ["греется", "перегрев", "кипит", "температура"], serviceIds: ["coolant_change", "computer_diagnostics"] },
  { keywords: ["дым", "гарь", "запах гари"], serviceIds: ["computer_diagnostics", "electrical_fault"] },
  { keywords: ["чек энджин", "check engine", "горит лампочка", "лампочка на панели", "ошибка на панели"], serviceIds: ["computer_diagnostics"] },
  { keywords: ["плохо тормозит", "тормоза слаб", "педаль тормоза", "провал педали"], serviceIds: ["brake_fluid", "brake_pads_front"] },
  { keywords: ["кондиционер", "не дует холод", "плохо дует"], serviceIds: ["ac_service"] },
  { keywords: ["шумит подвеска", "подвеска стучит", "яма", "просел"], serviceIds: ["suspension_diagnostics", "shock_absorbers"] },
  { keywords: ["масло", "сервис интервал", "межсервисный"], serviceIds: ["oil_change", "full_maintenance"] },
  { keywords: ["шины", "резина", "сезонная замена", "переобувка", "переобуть"], serviceIds: ["tire_change"] },
  { keywords: ["зима", "подготовка к зиме", "перед зимой"], serviceIds: ["pre_winter_check", "tire_change"] },
  { keywords: ["не включается свет", "фары", "лампочка перегорела", "электрика"], serviceIds: ["electrical_fault"] },
];

const GREETING_KEYWORDS = ["привет", "здравств", "добрый день", "добрый вечер", "здрасьте"];
const THANKS_KEYWORDS = ["спасибо", "благодар", "отлично", "супер", "круто"];

function normalize(text: string): string {
  return text.toLowerCase().replace(/ё/g, "е").trim();
}

function findServiceById(config: StoConfig, id: string): AssistantMatch | null {
  for (const category of config.categories) {
    const service = category.services.find((s) => s.id === id);
    if (service) return { service, categoryLabel: category.label };
  }
  return null;
}

function scoreServiceAgainstText(service: ServiceItem, normalizedText: string): number {
  const haystack = normalize(`${service.label} ${service.description ?? ""}`);
  const words = normalizedText.split(/\s+/).filter((w) => w.length > 3);
  let score = 0;
  for (const word of words) {
    if (haystack.includes(word)) score += 1;
  }
  return score;
}

export function getAssistantReply(input: string, config: StoConfig): AssistantReply {
  const normalized = normalize(input);

  if (GREETING_KEYWORDS.some((k) => normalized.includes(k))) {
    return {
      text: "Здравствуйте! Опишите, что беспокоит в машине (например: «скрипят тормоза» или «не заводится»), и я подберу подходящие услуги и примерную цену.",
      matches: [],
    };
  }
  if (THANKS_KEYWORDS.some((k) => normalized.includes(k)) && normalized.length < 40) {
    return { text: "Рад помочь! Если нужно что-то ещё — просто напишите.", matches: [] };
  }

  // 1. Прямое совпадение по словарю симптомов — самый надёжный путь.
  const symptomHit = SYMPTOM_MAP.find((entry) => entry.keywords.some((k) => normalized.includes(k)));
  if (symptomHit) {
    const matches = symptomHit.serviceIds
      .map((id) => findServiceById(config, id))
      .filter((m): m is AssistantMatch => m !== null);
    if (matches.length > 0) {
      return {
        text: `Похоже на это — вот что обычно нужно в таком случае. Точную причину назовёт мастер после осмотра:`,
        matches,
      };
    }
  }

  // 2. Похожий вопрос уже есть в FAQ.
  const faqHit = config.faq.find((item) => {
    const qWords = normalize(item.question).split(/\s+/).filter((w) => w.length > 3);
    return qWords.some((w) => normalized.includes(w));
  });

  // 3. Текстовый поиск по всем услугам — если конкретный симптом не распознан.
  const allServices = config.categories.flatMap((cat) =>
    cat.services.map((s) => ({ service: s, categoryLabel: cat.label })),
  );
  const scored = allServices
    .map((m) => ({ ...m, score: scoreServiceAgainstText(m.service, normalized) }))
    .filter((m) => m.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);

  if (scored.length > 0) {
    return {
      text: "Вот что нашлось по вашему описанию:",
      matches: scored.map(({ service, categoryLabel }) => ({ service, categoryLabel })),
      faqAnswer: faqHit?.answer,
    };
  }

  if (faqHit) {
    return { text: faqHit.answer, matches: [] };
  }

  return {
    text: "Не совсем понял — опишите, пожалуйста, подробнее (симптом, звук, когда проявляется) или выберите услугу вручную в калькуляторе ниже. Если не уверены в диагнозе — отметьте «Диагностика и автоэлектрика», мастер определит причину на месте.",
    matches: [],
  };
}
