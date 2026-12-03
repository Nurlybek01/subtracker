# SubTracker

Персональное веб-приложение для учёта, контроля и аналитики регулярных подписок с автоматической конвертацией валют и локальным хранением данных.

**Онлайн-версия (RU / EN):** [subtracker-kz49bd.freebuff.site](https://subtracker-kz49bd.freebuff.site)

## Ключевые возможности

- **Единый реестр подписок**: добавление, редактирование, удаление и режим паузы без потери данных.
- **Мультивалютность в реальном времени**: поддержка `KZT`, `USD`, `EUR`, `RUB`. Курсы берутся с открытого API `open.er-api.com`, кэшируются 12 часов и имеют офлайн-фолбэк, чтобы приложение не падало при отсутствии сети.
- **Финансовая сводка (KPI)**:
  - Траты за месяц (приведённый месячный эквивалент активных подписок).
  - Прогноз на год (месячный итог × 12).
  - Аналитика по категориям с распределением в процентах.
  - Годовые тарифы автоматически пересчитываются в месячный эквивалент.
- **Контроль списаний**:
  - Автоматический перенос прошедших дат на следующий цикл (месяц или год).
  - Отображение ближайшего платежа.
  - Визуальная подсветка подписок, до списания которых осталось ≤ 3 дня.
- **Поиск и фильтрация по категориям**.
- **Приватность и быстрый старт**: все данные хранятся в `localStorage` без регистрации, доступен демо-набор в один клик.

## Технологический стек

- React
- TypeScript
- Vite
- Tailwind CSS v4 (кастомные цвета: `#f5ecc2`, `#099197`, `#007190`)
- Zustand (persist middleware)
- date-fns
- lucide-react
- open.er-api.com (подписки на курсы валют)

## Палитра

| Роль           | Значение |
|----------------|----------|
| cream (bg)     | `#f5ecc2` |
| teal (accent)  | `#099197` |
| ocean (accent) | `#007190` |

## Структура проекта

```text
src/
  types/
    subscription.ts     # Типы (Currency, BillingCycle, Category, Subscription, ExchangeRates) и константы (CURRENCY_SYMBOLS)
  i18n/
    index.ts            # Словари RU/EN (translations, Dictionary, Locale), zustand-стор языка с persist (useLanguageStore) и хук useTranslation
  utils/
    currency.ts         # Загрузка курсов (fetchExchangeRates), конвертация (convertAmount), форматирование (formatMoney)
    calculations.ts     # Работа с датами (resolveNextBillingDate, getDaysUntilBilling, isUrgentBilling), KPI (calculateKPIs, getMonthlyEquivalent)
    demoData.ts         # Демо-набор подписок (getDemoSubscriptions)
  store/
    useSubscriptionStore.ts  # Zustand-стор с persist, экшены (add/update/delete/toggle, setBaseCurrency, loadRates, loadDemoData, фильтры)
  components/
    Header.tsx          # Шапка: логотип, переключатель языка RU/EN, селектор базовой валюты, обновление курсов, демо-данные, добавить подписку
    KpiDashboard.tsx    # Карточки KPI + аналитика по категориям
    FilterBar.tsx       # Поиск и чипы категорий
    SubscriptionList.tsx     # Реестр подписок с фильтрацией, сортировкой и пустыми состояниями
    SubscriptionCard.tsx     # Карточка одной подписки
    SubscriptionModal.tsx    # Модальное окно создания/редактирования подписки
  App.tsx               # Корневой компонент, композиция интерфейса, загрузка курсов при старте
  index.css             # Tailwind v4 через @import "tailwindcss" + @theme с кастомными цветами
```

## Установка и запуск локально

```bash
npm install
npm run dev
```

Сборка для продакшена:

```bash
npm run build
```
