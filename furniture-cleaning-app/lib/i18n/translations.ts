export type Locale = "ru" | "kk";

export const locales: Locale[] = ["ru", "kk"];

export const localeLabels: Record<Locale, string> = {
  ru: "РУС",
  kk: "ҚАЗ",
};

export type OrderStatus = "new" | "confirmed" | "in_progress" | "done" | "cancelled";
export type PreferredTimeSlot = "morning" | "afternoon" | "evening";

export interface Dictionary {
  header: {
    subtitle: string;
  };
  steps: {
    furniture: string;
    condition: string;
    addOns: string;
  };
  quantity: {
    seats: string;
    pieces: string;
    decrease: string;
    increase: string;
  };
  /** Тексты по id — ключи должны совпадать с id в config/pricing.ts. */
  furnitureTypes: Record<string, { label: string }>;
  sizes: Record<string, { label: string }>;
  conditions: Record<string, { label: string; description: string }>;
  addOns: Record<string, { label: string; description: string }>;
  cart: {
    title: string;
    empty: string;
    emptyHint: string;
    addButton: string;
    added: string;
    remove: string;
    edit: string;
    done: string;
    subtotal: string;
    total: string;
    minOrderLabel: string;
    minOrderApplied: string;
    goToCheckout: string;
    continueShopping: string;
    itemsCount: (n: number) => string;
  };
  checkout: {
    title: string;
    backToCart: string;
    contactName: string;
    contactNamePlaceholder: string;
    contactPhone: string;
    contactPhonePlaceholder: string;
    address: string;
    addressOptional: string;
    addressPlaceholder: string;
    comment: string;
    commentOptional: string;
    commentPlaceholder: string;
    photosTitle: string;
    photosHint: string;
    addPhoto: string;
    removePhoto: string;
    submit: string;
    submitting: string;
    errorName: string;
    errorPhone: string;
    errorGeneric: string;
    alreadySubmittedTitle: string;
    alreadySubmittedHint: string;
    viewExistingOrder: string;
    startNewOrder: string;
    preferredTimeTitle: string;
    preferredTimeOptional: string;
    preferredTimeHint: string;
    preferredDateLabel: string;
    preferredSlotLabels: Record<PreferredTimeSlot, string>;
    preferredSlotHours: Record<PreferredTimeSlot, string>;
  };
  status: {
    pageTitle: string;
    orderNumberLabel: string;
    itemsTitle: string;
    photosTitle: string;
    estimateLabel: string;
    estimateNote: string;
    finalPriceLabel: string;
    scheduledAtLabel: string;
    waitingConfirmation: string;
    contactLabel: string;
    whatsappButton: string;
    copyLink: string;
    copied: string;
    notFoundTitle: string;
    notFoundHint: string;
    statusLabels: Record<OrderStatus, string>;
    statusHints: Record<OrderStatus, string>;
    preferredLabel: string;
    preferredSlotLabels: Record<PreferredTimeSlot, string>;
    repeatOrderButton: string;
    repeatOrderHint: string;
  };
  admin: {
    loginTitle: string;
    loginSubtitle: string;
    passwordLabel: string;
    passwordPlaceholder: string;
    loginButton: string;
    loginError: string;
    logout: string;
    dashboardTitle: string;
    ordersEmpty: string;
    filterAll: string;
    orderDetailTitle: string;
    backToList: string;
    contactTitle: string;
    itemsTitle: string;
    photosTitle: string;
    noPhotos: string;
    estimateLabel: string;
    finalPriceLabel: string;
    finalPricePlaceholder: string;
    scheduledAtLabel: string;
    statusLabel: string;
    saveButton: string;
    saving: string;
    saved: string;
    createdAtLabel: string;
    statusLabels: Record<OrderStatus, string>;
    preferredLabel: string;
    preferredSlotLabels: Record<PreferredTimeSlot, string>;
  };
  common: {
    back: string;
    whatsappFallbackNote: string;
    missingNumber: string;
  };
}

export const translations: Record<Locale, Dictionary> = {
  ru: {
    header: {
      subtitle: "Выберите мебель, добавьте в корзину — заявку соберём за минуту.",
    },
    steps: {
      furniture: "Что чистим?",
      condition: "Состояние мебели",
      addOns: "Доп. услуги",
    },
    quantity: {
      seats: "Количество мест",
      pieces: "Количество штук",
      decrease: "Уменьшить количество",
      increase: "Увеличить количество",
    },
    furnitureTypes: {
      sofa_straight: { label: "Прямой диван" },
      sofa_corner: { label: "Угловой диван" },
      armchair: { label: "Кресло" },
      chair: { label: "Стул / пуф" },
      mattress: { label: "Матрас" },
    },
    sizes: {
      single: { label: "Односпальный" },
      double: { label: "Двуспальный" },
      king: { label: "King-size" },
    },
    conditions: {
      normal: { label: "Обычное загрязнение", description: "Бытовая пыль, без видимых пятен" },
      heavy_stains: { label: "Сильные пятна", description: "Еда, напитки, въевшиеся загрязнения" },
      pet_hair: { label: "Шерсть животных", description: "Требуется дополнительная обработка от шерсти" },
      odor: { label: "Неприятные запахи", description: "Требуется дезодорация" },
    },
    addOns: {
      stain_protection: {
        label: "Защитное покрытие (антипятно)",
        description: "Пропитка, защищающая обивку от новых загрязнений",
      },
      deep_odor_removal: {
        label: "Глубокое удаление запаха",
        description: "Озонирование / усиленная дезодорация",
      },
      express: {
        label: "Экспресс-сушка",
        description: "Быстрое высыхание — мебель готова через несколько часов",
      },
    },
    cart: {
      title: "Корзина",
      empty: "Корзина пуста",
      emptyHint: "Добавьте мебель выше, чтобы собрать заявку.",
      addButton: "Добавить в корзину",
      added: "Добавлено",
      remove: "Удалить",
      edit: "Изменить",
      done: "Готово",
      subtotal: "Промежуточный итог",
      total: "Итого",
      minOrderLabel: "Минимальная сумма заказа",
      minOrderApplied: "применена",
      goToCheckout: "Оформить заявку",
      continueShopping: "Добавить ещё мебель",
      itemsCount: (n: number) => `${n} ${pluralRu(n, "позиция", "позиции", "позиций")}`,
    },
    checkout: {
      title: "Оформление заявки",
      backToCart: "Назад в корзину",
      contactName: "Ваше имя",
      contactNamePlaceholder: "Как к вам обращаться",
      contactPhone: "Телефон",
      contactPhonePlaceholder: "+7 7__ ___ __ __",
      address: "Адрес",
      addressOptional: "необязательно",
      addressPlaceholder: "Город, улица, дом, квартира",
      comment: "Комментарий",
      commentOptional: "необязательно",
      commentPlaceholder: "Что ещё важно знать мастеру?",
      photosTitle: "Фото мебели",
      photosHint: "Поможет точнее оценить состояние. Можно пропустить.",
      addPhoto: "Добавить фото",
      removePhoto: "Убрать фото",
      submit: "Отправить заявку",
      submitting: "Отправляем…",
      errorName: "Укажите имя",
      errorPhone: "Укажите корректный номер телефона",
      errorGeneric: "Не получилось отправить заявку. Попробуйте ещё раз.",
      alreadySubmittedTitle: "У вас уже есть активная заявка",
      alreadySubmittedHint: "Вы можете посмотреть её статус или оформить новую.",
      viewExistingOrder: "Посмотреть заявку",
      startNewOrder: "Оформить новую",
      preferredTimeTitle: "Удобное время визита",
      preferredTimeOptional: "необязательно",
      preferredTimeHint: "Укажите, когда вам удобнее принять мастера — это пожелание, точное время мастер подтвердит отдельно.",
      preferredDateLabel: "Дата",
      preferredSlotLabels: {
        morning: "Утро",
        afternoon: "День",
        evening: "Вечер",
      },
      preferredSlotHours: {
        morning: "9:00–13:00",
        afternoon: "13:00–17:00",
        evening: "17:00–21:00",
      },
    },
    status: {
      pageTitle: "Ваша заявка",
      orderNumberLabel: "Номер заявки",
      itemsTitle: "Состав заказа",
      photosTitle: "Приложенные фото",
      estimateLabel: "Предварительная оценка",
      estimateNote: "точная сумма подтверждается мастером",
      finalPriceLabel: "Итоговая стоимость",
      scheduledAtLabel: "Согласованное время",
      waitingConfirmation: "Ожидайте — мастер свяжется и подтвердит стоимость и время выезда.",
      contactLabel: "Контакт",
      whatsappButton: "Написать в WhatsApp",
      copyLink: "Скопировать ссылку на заявку",
      copied: "Ссылка скопирована",
      notFoundTitle: "Заявка не найдена",
      notFoundHint: "Проверьте ссылку или оформите новую заявку.",
      statusLabels: {
        new: "Новая",
        confirmed: "Подтверждена",
        in_progress: "В работе",
        done: "Выполнена",
        cancelled: "Отменена",
      },
      statusHints: {
        new: "Заявка принята, ожидает подтверждения мастером.",
        confirmed: "Мастер подтвердил стоимость и время выезда.",
        in_progress: "Мастер выполняет заказ.",
        done: "Заказ выполнен. Спасибо, что выбрали нас!",
        cancelled: "Заявка отменена.",
      },
      preferredLabel: "Ваше пожелание по времени",
      preferredSlotLabels: {
        morning: "Утро (9:00–13:00)",
        afternoon: "День (13:00–17:00)",
        evening: "Вечер (17:00–21:00)",
      },
      repeatOrderButton: "Повторить заказ",
      repeatOrderHint: "Соберём корзину с тем же составом — вы сможете изменить детали перед отправкой.",
    },
    admin: {
      loginTitle: "Кабинет владельца",
      loginSubtitle: "Введите пароль для доступа к заявкам",
      passwordLabel: "Пароль",
      passwordPlaceholder: "••••••••",
      loginButton: "Войти",
      loginError: "Неверный пароль",
      logout: "Выйти",
      dashboardTitle: "Заявки",
      ordersEmpty: "Заявок пока нет",
      filterAll: "Все",
      orderDetailTitle: "Заявка",
      backToList: "Ко всем заявкам",
      contactTitle: "Контакт клиента",
      itemsTitle: "Состав заказа",
      photosTitle: "Фото от клиента",
      noPhotos: "Фото не приложены",
      estimateLabel: "Оценка клиента",
      finalPriceLabel: "Итоговая цена, ₸",
      finalPricePlaceholder: "Например, 12000",
      scheduledAtLabel: "Согласованное время выезда",
      statusLabel: "Статус",
      saveButton: "Сохранить",
      saving: "Сохраняем…",
      saved: "Сохранено",
      createdAtLabel: "Создана",
      statusLabels: {
        new: "Новая",
        confirmed: "Подтверждена",
        in_progress: "В работе",
        done: "Выполнена",
        cancelled: "Отменена",
      },
      preferredLabel: "Пожелание клиента по времени",
      preferredSlotLabels: {
        morning: "Утро (9:00–13:00)",
        afternoon: "День (13:00–17:00)",
        evening: "Вечер (17:00–21:00)",
      },
    },
    common: {
      back: "Назад",
      whatsappFallbackNote: "Можно также написать напрямую",
      missingNumber: "Укажите номер WhatsApp в переменной окружения NEXT_PUBLIC_WHATSAPP_NUMBER",
    },
  },

  kk: {
    header: {
      subtitle: "Жиһазды таңдап, себетке қосыңыз — өтінімді бір минутта жинаймыз.",
    },
    steps: {
      furniture: "Нені тазалаймыз?",
      condition: "Жиһаздың күйі",
      addOns: "Қосымша қызметтер",
    },
    quantity: {
      seats: "Орын саны",
      pieces: "Дана саны",
      decrease: "Санын азайту",
      increase: "Санын көбейту",
    },
    furnitureTypes: {
      sofa_straight: { label: "Түзу диван" },
      sofa_corner: { label: "Бұрыштық диван" },
      armchair: { label: "Кресло" },
      chair: { label: "Орындық / пуф" },
      mattress: { label: "Матрас" },
    },
    sizes: {
      single: { label: "Бір орындық" },
      double: { label: "Екі орындық" },
      king: { label: "King-size" },
    },
    conditions: {
      normal: { label: "Әдеттегі ластану", description: "Тұрмыстық шаң, көрінетін дақсыз" },
      heavy_stains: { label: "Қатты дақтар", description: "Тамақ, сусын, сіңіп қалған ластар" },
      pet_hair: { label: "Жануар жүні", description: "Жүнге қарсы қосымша өңдеу қажет" },
      odor: { label: "Жағымсыз иіс", description: "Дезодорация қажет" },
    },
    addOns: {
      stain_protection: {
        label: "Қорғаныс жабыны (дақтан қорғау)",
        description: "Жиһазды жаңа ластанудан қорғайтын сіңдіру",
      },
      deep_odor_removal: {
        label: "Иісті терең кетіру",
        description: "Озондау / күшейтілген дезодорация",
      },
      express: {
        label: "Жылдам кептіру",
        description: "Тез кебеді — жиһаз бірнеше сағаттан кейін дайын",
      },
    },
    cart: {
      title: "Себет",
      empty: "Себет бос",
      emptyHint: "Өтінім жинау үшін жоғарыдан жиһаз қосыңыз.",
      addButton: "Себетке қосу",
      added: "Қосылды",
      remove: "Жою",
      edit: "Өзгерту",
      done: "Дайын",
      subtotal: "Аралық қорытынды",
      total: "Барлығы",
      minOrderLabel: "Ең аз тапсырыс сомасы",
      minOrderApplied: "қолданылды",
      goToCheckout: "Өтінімді рәсімдеу",
      continueShopping: "Тағы жиһаз қосу",
      itemsCount: (n: number) => `${n} ${pluralKk(n, "позиция", "позиция")}`,
    },
    checkout: {
      title: "Өтінімді рәсімдеу",
      backToCart: "Себетке оралу",
      contactName: "Атыңыз",
      contactNamePlaceholder: "Сізге қалай хабарласу керек",
      contactPhone: "Телефон",
      contactPhonePlaceholder: "+7 7__ ___ __ __",
      address: "Мекенжай",
      addressOptional: "міндетті емес",
      addressPlaceholder: "Қала, көше, үй, пәтер",
      comment: "Пікір",
      commentOptional: "міндетті емес",
      commentPlaceholder: "Шеберге тағы не білу маңызды?",
      photosTitle: "Жиһаз фотосы",
      photosHint: "Күйін дәл бағалауға көмектеседі. Өткізіп жіберуге болады.",
      addPhoto: "Фото қосу",
      removePhoto: "Фотоны алып тастау",
      submit: "Өтінімді жіберу",
      submitting: "Жіберілуде…",
      errorName: "Атыңызды көрсетіңіз",
      errorPhone: "Телефон нөмірін дұрыс көрсетіңіз",
      errorGeneric: "Өтінімді жіберу мүмкін болмады. Қайталап көріңіз.",
      alreadySubmittedTitle: "Сізде белсенді өтінім бар",
      alreadySubmittedHint: "Оның мәртебесін көруге немесе жаңасын рәсімдеуге болады.",
      viewExistingOrder: "Өтінімді қарау",
      startNewOrder: "Жаңасын рәсімдеу",
      preferredTimeTitle: "Ыңғайлы келу уақыты",
      preferredTimeOptional: "міндетті емес",
      preferredTimeHint: "Шеберді қабылдауға ыңғайлы уақытты көрсетіңіз — бұл тілек, нақты уақытты шебер бөлек растайды.",
      preferredDateLabel: "Күні",
      preferredSlotLabels: {
        morning: "Таңертең",
        afternoon: "Күндіз",
        evening: "Кешке",
      },
      preferredSlotHours: {
        morning: "9:00–13:00",
        afternoon: "13:00–17:00",
        evening: "17:00–21:00",
      },
    },
    status: {
      pageTitle: "Сіздің өтініміңіз",
      orderNumberLabel: "Өтінім нөмірі",
      itemsTitle: "Тапсырыс құрамы",
      photosTitle: "Қоса берілген фотолар",
      estimateLabel: "Алдын ала бағалау",
      estimateNote: "нақты сомасын шебер растайды",
      finalPriceLabel: "Қорытынды құны",
      scheduledAtLabel: "Келісілген уақыт",
      waitingConfirmation: "Күте тұрыңыз — шебер хабарласып, құны мен уақытын растайды.",
      contactLabel: "Байланыс",
      whatsappButton: "WhatsApp-қа жазу",
      copyLink: "Өтінім сілтемесін көшіру",
      copied: "Сілтеме көшірілді",
      notFoundTitle: "Өтінім табылмады",
      notFoundHint: "Сілтемені тексеріңіз немесе жаңа өтінім жасаңыз.",
      statusLabels: {
        new: "Жаңа",
        confirmed: "Расталды",
        in_progress: "Орындалуда",
        done: "Орындалды",
        cancelled: "Бас тартылды",
      },
      statusHints: {
        new: "Өтінім қабылданды, шеберден растауды күтуде.",
        confirmed: "Шебер құны мен келу уақытын растады.",
        in_progress: "Шебер тапсырысты орындауда.",
        done: "Тапсырыс орындалды. Бізді таңдағаныңызға рахмет!",
        cancelled: "Өтінім бас тартылды.",
      },
      preferredLabel: "Сіздің уақыт тілегіңіз",
      preferredSlotLabels: {
        morning: "Таңертең (9:00–13:00)",
        afternoon: "Күндіз (13:00–17:00)",
        evening: "Кешке (17:00–21:00)",
      },
      repeatOrderButton: "Тапсырысты қайталау",
      repeatOrderHint: "Сол құрамда себет жинаймыз — жібермес бұрын мәліметтерді өзгертуге болады.",
    },
    admin: {
      loginTitle: "Иесінің кабинеті",
      loginSubtitle: "Өтінімдерге кіру үшін парольді енгізіңіз",
      passwordLabel: "Пароль",
      passwordPlaceholder: "••••••••",
      loginButton: "Кіру",
      loginError: "Пароль қате",
      logout: "Шығу",
      dashboardTitle: "Өтінімдер",
      ordersEmpty: "Әзірге өтінімдер жоқ",
      filterAll: "Барлығы",
      orderDetailTitle: "Өтінім",
      backToList: "Барлық өтінімдерге",
      contactTitle: "Клиент байланысы",
      itemsTitle: "Тапсырыс құрамы",
      photosTitle: "Клиенттің фотолары",
      noPhotos: "Фото жоқ",
      estimateLabel: "Клиенттің бағалауы",
      finalPriceLabel: "Қорытынды баға, ₸",
      finalPricePlaceholder: "Мысалы, 12000",
      scheduledAtLabel: "Келісілген келу уақыты",
      statusLabel: "Мәртебе",
      saveButton: "Сақтау",
      saving: "Сақталуда…",
      saved: "Сақталды",
      createdAtLabel: "Жасалды",
      statusLabels: {
        new: "Жаңа",
        confirmed: "Расталды",
        in_progress: "Орындалуда",
        done: "Орындалды",
        cancelled: "Бас тартылды",
      },
      preferredLabel: "Клиенттің уақыт тілегі",
      preferredSlotLabels: {
        morning: "Таңертең (9:00–13:00)",
        afternoon: "Күндіз (13:00–17:00)",
        evening: "Кешке (17:00–21:00)",
      },
    },
    common: {
      back: "Артқа",
      whatsappFallbackNote: "Тікелей жазуға да болады",
      missingNumber: "NEXT_PUBLIC_WHATSAPP_NUMBER айнымалысында WhatsApp нөмірін көрсетіңіз",
    },
  },
};

function pluralRu(n: number, one: string, few: string, many: string): string {
  const mod10 = n % 10;
  const mod100 = n % 100;
  if (mod10 === 1 && mod100 !== 11) return one;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 10 || mod100 >= 20)) return few;
  return many;
}

function pluralKk(_n: number, singular: string, plural: string): string {
  // Казахский не склоняет существительное по числу после числительного.
  return singular ?? plural;
}
