# Калькулятор химчистки мягкой мебели

Мобильный веб-калькулятор стоимости химчистки: клиент выбирает мебель,
состояние и доп. услуги, видит смету в реальном времени и отправляет
заявку напрямую в WhatsApp владельца бизнеса (или копирует текст заявки
в буфер — запасной путь). Без бэкенда и базы данных: вся логика
считается на клиенте, заявка никогда не хранится на сервере.

Интерфейс — на русском и казахском языках (переключается в шапке).

## Стек

Vite · React · TypeScript · Tailwind CSS v4 · framer-motion · lucide-react.

## Локальная разработка

```bash
npm install
npm run dev
```

Проверка типов и прод-сборка:

```bash
npx tsc --noEmit
npm run build
```

## Адаптация под нового клиента

Это шаблон: один и тот же код обслуживает любую химчистку мебели — меняются
только два файла.

1. **`src/config/pricing.ts`** — цены, количества, номер WhatsApp. Здесь
   только id и числа, никаких названий — так проще не ошибиться в цифрах
   при правке текста и наоборот.
   - `whatsappNumber` — обязательно замените placeholder на реальный номер
     (код страны + номер, без `+`, пробелов и дефисов). Без этого кнопка
     отправки в WhatsApp не покажется — вместо неё интерфейс сам выведет
     предупреждение.
   - Если меняете набор мебели/состояний/услуг — добавляете или убираете
     id здесь.
2. **`src/i18n/translations.ts`** — названия и описания на русском и
   казахском, по тем же id, что и в `pricing.ts` (`ru.furnitureTypes.sofa_corner`,
   `kk.furnitureTypes.sofa_corner` и т.д.). Если добавили новый id в
   `pricing.ts`, добавьте его перевод в **оба** языка здесь — иначе вместо
   названия на экране будет показан сам id.

Визуальный брендинг (название бизнеса, акцентный цвет, иконки) — в
`businessName` (`pricing.ts`) и в разметке `src/App.tsx` /
`src/components/*`.

## Деплой (Vercel или Cloudflare Pages, бесплатно)

Калькулятор лежит в подпапке `furniture-cleaning-calculator/` внутри
репозитория — это надо один раз указать в настройках хостинга.

### Vercel

1. [vercel.com/new](https://vercel.com/new) → Import репозиторий.
2. **Root Directory**: `furniture-cleaning-calculator`.
3. Framework Preset определится как Vite автоматически (Build Command
   `npm run build`, Output Directory `dist`) — менять не нужно.
4. Deploy. HTTPS и домен `*.vercel.app` — сразу из коробки.

### Cloudflare Pages

1. [dash.cloudflare.com](https://dash.cloudflare.com) → Workers & Pages →
   Create → Pages → Connect to Git.
2. **Root directory**: `furniture-cleaning-calculator`.
3. Build command: `npm run build`. Build output directory: `dist`.
4. Save and Deploy.

Backend, база данных и переменные окружения не нужны — вся логика
клиентская.

## Архитектура (кратко)

```
src/
  config/pricing.ts     цены и услуги конкретного клиента (только id + числа)
  i18n/                  переводы по тем же id + LocaleContext (ru/kk, localStorage)
  types/                  общие типы конфига, выбора пользователя, разбивки сметы
  lib/
    calculate.ts          вся математика расчёта + защита от битого ввода
    orderText.ts           подписи по id — общие для сметы на экране и текста заявки
    whatsapp.ts             сборка текста заявки + wa.me-ссылки
    clipboard.ts            копирование в буфер с fallback
    format.ts, motion.ts     форматирование чисел, переиспользуемые анимации
  components/             шаги калькулятора, карточки выбора, смета, кнопки отправки
```
