export type Locale = 'ru' | 'kk'

export const locales: Locale[] = ['ru', 'kk']

export const localeLabels: Record<Locale, string> = {
  ru: 'РУС',
  kk: 'ҚАЗ',
}

export interface Dictionary {
  header: {
    subtitle: string
  }
  steps: {
    furniture: string
    condition: string
    addOns: string
  }
  quantity: {
    seats: string
    pieces: string
    decrease: string
    increase: string
  }
  summary: {
    details: string
    total: string
    minOrderLabel: string
    minOrderApplied: string
  }
  cta: {
    sendWhatsApp: string
    copyText: string
    copied: string
    missingNumber: string
  }
  whatsapp: {
    requestTitle: string
    furnitureLabel: string
    conditionLabel: string
    addOnsLabel: string
    totalLabel: string
    estimateNote: string
  }
  /** Тексты по id — ключи должны совпадать с id в config/pricing.ts. */
  furnitureTypes: Record<string, { label: string }>
  sizes: Record<string, { label: string }>
  conditions: Record<string, { label: string; description: string }>
  addOns: Record<string, { label: string; description: string }>
}

export const translations: Record<Locale, Dictionary> = {
  ru: {
    header: {
      subtitle: 'Выберите мебель и состояние — расчёт обновится сразу.',
    },
    steps: {
      furniture: 'Что чистим?',
      condition: 'Состояние мебели',
      addOns: 'Доп. услуги',
    },
    quantity: {
      seats: 'Количество мест',
      pieces: 'Количество штук',
      decrease: 'Уменьшить количество',
      increase: 'Увеличить количество',
    },
    summary: {
      details: 'Детали расчёта',
      total: 'Итого',
      minOrderLabel: 'Минимальная сумма заказа',
      minOrderApplied: 'применена',
    },
    cta: {
      sendWhatsApp: 'Отправить заявку в WhatsApp',
      copyText: 'Скопировать текст заявки',
      copied: 'Текст заявки скопирован',
      missingNumber: 'Укажите номер WhatsApp в config/pricing.ts',
    },
    whatsapp: {
      requestTitle: 'Заявка на химчистку',
      furnitureLabel: 'Мебель',
      conditionLabel: 'Состояние',
      addOnsLabel: 'Доп. услуги',
      totalLabel: 'Итого',
      estimateNote: '(ориентировочно, точная сумма уточняется мастером на месте)',
    },
    furnitureTypes: {
      sofa_straight: { label: 'Прямой диван' },
      sofa_corner: { label: 'Угловой диван' },
      armchair: { label: 'Кресло' },
      chair: { label: 'Стул / пуф' },
      mattress: { label: 'Матрас' },
    },
    sizes: {
      single: { label: 'Односпальный' },
      double: { label: 'Двуспальный' },
      king: { label: 'King-size' },
    },
    conditions: {
      normal: {
        label: 'Обычное загрязнение',
        description: 'Бытовая пыль, без видимых пятен',
      },
      heavy_stains: {
        label: 'Сильные пятна',
        description: 'Еда, напитки, въевшиеся загрязнения',
      },
      pet_hair: {
        label: 'Шерсть животных',
        description: 'Требуется дополнительная обработка от шерсти',
      },
      odor: {
        label: 'Неприятные запахи',
        description: 'Требуется дезодорация',
      },
    },
    addOns: {
      stain_protection: {
        label: 'Защитное покрытие (антипятно)',
        description: 'Пропитка, защищающая обивку от новых загрязнений',
      },
      deep_odor_removal: {
        label: 'Глубокое удаление запаха',
        description: 'Озонирование / усиленная дезодорация',
      },
      express: {
        label: 'Экспресс-сушка',
        description: 'Быстрое высыхание — мебель готова через несколько часов',
      },
    },
  },

  kk: {
    header: {
      subtitle: 'Жиһазды және күйін таңдаңыз — есеп бірден жаңарады.',
    },
    steps: {
      furniture: 'Нені тазалаймыз?',
      condition: 'Жиһаздың күйі',
      addOns: 'Қосымша қызметтер',
    },
    quantity: {
      seats: 'Орын саны',
      pieces: 'Дана саны',
      decrease: 'Санын азайту',
      increase: 'Санын көбейту',
    },
    summary: {
      details: 'Есептеу толықтай',
      total: 'Барлығы',
      minOrderLabel: 'Ең аз тапсырыс сомасы',
      minOrderApplied: 'қолданылды',
    },
    cta: {
      sendWhatsApp: 'WhatsApp-қа өтінім жіберу',
      copyText: 'Өтінім мәтінін көшіру',
      copied: 'Өтінім мәтіні көшірілді',
      missingNumber: 'config/pricing.ts файлында WhatsApp нөмірін көрсетіңіз',
    },
    whatsapp: {
      requestTitle: 'Химиялық тазалауға өтінім',
      furnitureLabel: 'Жиһаз',
      conditionLabel: 'Күйі',
      addOnsLabel: 'Қосымша қызметтер',
      totalLabel: 'Барлығы',
      estimateNote: '(болжамды сома, нақтысын шебер жерде растайды)',
    },
    furnitureTypes: {
      sofa_straight: { label: 'Түзу диван' },
      sofa_corner: { label: 'Бұрыштық диван' },
      armchair: { label: 'Кресло' },
      chair: { label: 'Орындық / пуф' },
      mattress: { label: 'Матрас' },
    },
    sizes: {
      single: { label: 'Бір орындық' },
      double: { label: 'Екі орындық' },
      king: { label: 'King-size' },
    },
    conditions: {
      normal: {
        label: 'Әдеттегі ластану',
        description: 'Тұрмыстық шаң, көрінетін дақсыз',
      },
      heavy_stains: {
        label: 'Қатты дақтар',
        description: 'Тамақ, сусын, сіңіп қалған ластар',
      },
      pet_hair: {
        label: 'Жануар жүні',
        description: 'Жүнге қарсы қосымша өңдеу қажет',
      },
      odor: {
        label: 'Жағымсыз иіс',
        description: 'Дезодорация қажет',
      },
    },
    addOns: {
      stain_protection: {
        label: 'Қорғаныс жабыны (дақтан қорғау)',
        description: 'Жиһазды жаңа ластанудан қорғайтын сіңдіру',
      },
      deep_odor_removal: {
        label: 'Иісті терең кетіру',
        description: 'Озондау / күшейтілген дезодорация',
      },
      express: {
        label: 'Жылдам кептіру',
        description: 'Тез кебеді — жиһаз бірнеше сағаттан кейін дайын',
      },
    },
  },
}
