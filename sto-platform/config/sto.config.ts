import type { StoConfig } from "@/lib/types";

/**
 * Вся специфика конкретного СТО собрана в этом файле — чтобы адаптировать
 * платформу под другого клиента, достаточно поменять значения здесь,
 * ничего не трогая в компонентах и логике расчёта.
 */
export const stoConfig: StoConfig = {
  business: {
    name: "АвтоСервис Drive",
    city: "Алматы",
    address: "ул. Саина, 15а",
    mapsUrl: "https://2gis.kz/almaty",
    phone: "+7 (727) 123-45-67",
    whatsappNumber: "77001234567",
    workHours: "Пн–Сб 9:00–20:00, Вс — выходной",
    currency: "₸",
  },

  vehicleTypes: [
    { id: "sedan", label: "Седан / хэтчбек", priceMultiplier: 1 },
    { id: "suv", label: "Кроссовер / внедорожник", priceMultiplier: 1.15 },
    { id: "van", label: "Минивэн / лёгкий коммерческий", priceMultiplier: 1.3 },
  ],

  categories: [
    {
      id: "maintenance",
      label: "ТО и замена масла",
      services: [
        {
          id: "oil_change",
          label: "Замена моторного масла и фильтра",
          description: "Включая работу, без стоимости самого масла (можно со своим)",
          priceMin: 4000,
          priceMax: 7000,
          minutes: 40,
        },
        {
          id: "full_maintenance",
          label: "Полное ТО (масло, фильтры, свечи)",
          description: "Масляный, воздушный, салонный фильтры + проверка свечей зажигания",
          priceMin: 15000,
          priceMax: 28000,
          minutes: 90,
        },
        {
          id: "coolant_change",
          label: "Замена охлаждающей жидкости",
          priceMin: 6000,
          priceMax: 10000,
          minutes: 45,
        },
      ],
    },
    {
      id: "suspension",
      label: "Ходовая часть",
      services: [
        {
          id: "suspension_diagnostics",
          label: "Диагностика ходовой части",
          description: "Стенд + визуальный осмотр, стуки и люфты",
          priceMin: 3000,
          priceMax: 5000,
          minutes: 30,
        },
        {
          id: "shock_absorbers",
          label: "Замена амортизаторов (ось)",
          priceMin: 12000,
          priceMax: 20000,
          minutes: 90,
        },
        {
          id: "ball_joints",
          label: "Замена шаровых опор / рычагов",
          priceMin: 8000,
          priceMax: 16000,
          minutes: 80,
        },
        {
          id: "wheel_alignment",
          label: "Развал-схождение",
          priceMin: 9000,
          priceMax: 13000,
          minutes: 50,
        },
      ],
    },
    {
      id: "diagnostics",
      label: "Диагностика и автоэлектрика",
      services: [
        {
          id: "computer_diagnostics",
          label: "Компьютерная диагностика двигателя",
          priceMin: 5000,
          priceMax: 8000,
          minutes: 40,
        },
        {
          id: "battery_check",
          label: "Диагностика и замена АКБ",
          priceMin: 3000,
          priceMax: 6000,
          minutes: 25,
        },
        {
          id: "electrical_fault",
          label: "Поиск неисправности электрики",
          description: "Точная стоимость — по итогам диагностики",
          priceMin: 6000,
          priceMax: 15000,
          minutes: 60,
        },
      ],
    },
    {
      id: "brakes",
      label: "Тормозная система",
      services: [
        {
          id: "brake_pads_front",
          label: "Замена передних тормозных колодок",
          priceMin: 5000,
          priceMax: 9000,
          minutes: 40,
        },
        {
          id: "brake_pads_rear",
          label: "Замена задних тормозных колодок",
          priceMin: 5000,
          priceMax: 9000,
          minutes: 40,
        },
        {
          id: "brake_discs",
          label: "Замена тормозных дисков (ось)",
          priceMin: 10000,
          priceMax: 18000,
          minutes: 70,
        },
        {
          id: "brake_fluid",
          label: "Замена тормозной жидкости",
          priceMin: 5000,
          priceMax: 8000,
          minutes: 35,
        },
      ],
    },
    {
      id: "seasonal",
      label: "Сезонное обслуживание",
      services: [
        {
          id: "tire_change",
          label: "Сезонная замена шин (разбортовка + балансировка)",
          priceMin: 6000,
          priceMax: 10000,
          minutes: 45,
        },
        {
          id: "ac_service",
          label: "Заправка и диагностика кондиционера",
          priceMin: 7000,
          priceMax: 12000,
          minutes: 50,
        },
        {
          id: "pre_winter_check",
          label: "Предсезонный осмотр (зима/лето)",
          description: "Аккумулятор, антифриз, свет, ходовая — комплексная проверка",
          priceMin: 4000,
          priceMax: 7000,
          minutes: 35,
        },
      ],
    },
  ],

  addOns: [
    {
      id: "customer_parts",
      label: "Устанавливаю свои запчасти/расходники",
      description: "Снижает стоимость — оплачивается только работа",
      priceMin: 0,
      priceMax: 0,
    },
    {
      id: "express",
      label: "Срочный ремонт (день в день)",
      description: "Приоритет в очереди на подъёмник",
      priceMin: 3000,
      priceMax: 5000,
    },
    {
      id: "courtesy_wash",
      label: "Мойка кузова после ремонта",
      priceMin: 2000,
      priceMax: 3000,
    },
  ],

  booking: {
    workDays: [1, 2, 3, 4, 5, 6],
    timeSlots: ["09:00–11:00", "11:00–13:00", "13:00–15:00", "15:00–17:00", "17:00–19:00"],
    daysAhead: 14,
    // Число подъёмников/постов, которые могут одновременно принять машину в этот слот.
    slotCapacity: 2,
  },

  trust: {
    yearsExperience: 9,
    mastersCount: 6,
    mapsRating: "4.8",
    reviewsUrl: "https://2gis.kz/almaty",
    points: [
      {
        title: "Диагностика перед ремонтом",
        description: "Не меняем то, что не сломано — сначала показываем, что именно нужно сделать, и почему.",
      },
      {
        title: "Гарантия на работы",
        description: "На все виды ремонта — официальная гарантия до 6 месяцев или 10 000 км пробега.",
      },
      {
        title: "Современное оборудование",
        description: "Компьютерная диагностика, стенд развал-схождения, 4 подъёмника — без очередей на СТО во дворе.",
      },
      {
        title: "Можно со своими запчастями",
        description: "Привозите свои детали или расходники — оплачиваете только работу мастера.",
      },
    ],
  },

  faq: [
    {
      question: "Цена на сайте — это точная сумма?",
      answer:
        "Это честная вилка на основе похожих случаев. Точную сумму мастер называет после осмотра на подъёмнике или диагностики — обычно она укладывается в показанный диапазон.",
    },
    {
      question: "Можно привезти свои запчасти?",
      answer:
        "Да, отметьте это в форме записи — работа будет стоить столько же, вы просто не платите за наши запчасти.",
    },
    {
      question: "Сколько по времени займёт ремонт?",
      answer:
        "Ориентировочное время показано рядом с каждой услугой и суммируется в калькуляторе. Для сложных случаев мастер уточнит сроки после диагностики.",
    },
    {
      question: "Что если я не знаю, что именно сломалось?",
      answer:
        "Выберите «Диагностика и автоэлектрика» → подходящий пункт, опишите симптомы в комментарии — мастер определит причину на месте.",
    },
    {
      question: "Как подтверждается запись?",
      answer:
        "Сразу после отправки формы заявка попадает администратору, и вы получаете номер заявки. Для подтверждения точного времени мы можем написать вам в WhatsApp.",
    },
  ],
};
