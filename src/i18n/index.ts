import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Category } from '../types/subscription';

export type Locale = 'ru' | 'en';

const ru = {
  intlLocale: 'ru-RU',
  htmlLang: 'ru',
  datePattern: 'dd.MM.yyyy HH:mm',
  documentTitle: 'SubTracker — учёт подписок',
  header: {
    subtitle: 'Учёт подписок и списаний',
    language: 'Язык интерфейса',
    baseCurrency: 'Базовая валюта',
    refreshRates: 'Обновить курсы',
    demoData: 'Демо-данные',
    addSubscription: 'Добавить подписку',
    ratesInfo: 'Курсы обновляются каждые 12 часов',
  },
  footer: {
    storage: 'Данные хранятся локально в браузере (localStorage)',
  },
  kpi: {
    monthlyTotal: 'Траты в месяц',
    yearlyForecast: 'Прогноз на год',
    nextCharge: 'Ближайшее списание',
    noActive: 'Нет активных подписок',
    categoryAnalysis: 'Анализ по категориям',
    categoryAnalysisEmpty:
      'Добавьте активные подписки, чтобы увидеть анализ по категориям',
    today: 'Сегодня',
    tomorrow: 'Завтра',
    inDays: (days: number) => `Через ${days} дн.`,
  },
  filter: {
    searchPlaceholder: 'Поиск по названию или заметке...',
    all: 'Все',
  },
  categories: {
    streaming: 'Стриминги и кино',
    ai: 'Нейросети и ИИ',
    cloud: 'Облако и софт',
    fitness: 'Фитнес и здоровье',
    music: 'Музыка',
    other: 'Другое',
  } as Record<Category, string>,
  list: {
    emptyTitle: 'Пока нет подписок',
    emptyDescription:
      'Добавьте первую подписку или загрузите демо-данные, чтобы ознакомиться с интерфейсом.',
    loadDemo: 'Загрузить демо',
    noResultsTitle: 'Ничего не найдено',
    noResultsDescription: 'По вашему запросу нет подписок.',
    resetFilters: 'Сбросить фильтры',
  },
  card: {
    paused: 'На паузе',
    pause: 'Пауза',
    resume: 'Возобновить',
    perMonth: '/ мес.',
  },
  modal: {
    editTitle: 'Редактировать подписку',
    createTitle: 'Новая подписка',
    name: 'Название',
    namePlaceholder: 'Например: Spotify, ChatGPT Plus',
    price: 'Стоимость',
    currency: 'Валюта',
    billingCycle: 'Периодичность',
    monthly: 'Ежемесячно',
    yearly: 'Ежегодно',
    nextBillingDate: 'Дата следующего списания',
    category: 'Категория',
    note: 'Заметка',
    notePlaceholder: 'Краткая заметка (необязательно)',
    cancel: 'Отмена',
    save: 'Сохранить',
    create: 'Создать',
    errors: {
      name: 'Укажите название подписки',
      price: 'Стоимость должна быть больше нуля',
    },
  },
};

export type Dictionary = typeof ru;

const en: Dictionary = {
  intlLocale: 'en-US',
  htmlLang: 'en',
  datePattern: 'MM/dd/yyyy HH:mm',
  documentTitle: 'SubTracker — subscription tracker',
  header: {
    subtitle: 'Subscriptions and charges tracker',
    language: 'Interface language',
    baseCurrency: 'Base currency',
    refreshRates: 'Refresh rates',
    demoData: 'Demo data',
    addSubscription: 'Add subscription',
    ratesInfo: 'Rates update every 12 hours',
  },
  footer: {
    storage: 'Data is stored locally in your browser (localStorage)',
  },
  kpi: {
    monthlyTotal: 'Monthly spending',
    yearlyForecast: 'Yearly forecast',
    nextCharge: 'Next charge',
    noActive: 'No active subscriptions',
    categoryAnalysis: 'Spending by category',
    categoryAnalysisEmpty:
      'Add active subscriptions to see the category breakdown',
    today: 'Today',
    tomorrow: 'Tomorrow',
    inDays: (days: number) => `In ${days} days`,
  },
  filter: {
    searchPlaceholder: 'Search by name or note...',
    all: 'All',
  },
  categories: {
    streaming: 'Streaming & movies',
    ai: 'AI & neural networks',
    cloud: 'Cloud & software',
    fitness: 'Fitness & health',
    music: 'Music',
    other: 'Other',
  },
  list: {
    emptyTitle: 'No subscriptions yet',
    emptyDescription:
      'Add your first subscription or load demo data to explore the interface.',
    loadDemo: 'Load demo',
    noResultsTitle: 'Nothing found',
    noResultsDescription: 'No subscriptions match your search.',
    resetFilters: 'Reset filters',
  },
  card: {
    paused: 'Paused',
    pause: 'Pause',
    resume: 'Resume',
    perMonth: '/ mo.',
  },
  modal: {
    editTitle: 'Edit subscription',
    createTitle: 'New subscription',
    name: 'Name',
    namePlaceholder: 'e.g. Spotify, ChatGPT Plus',
    price: 'Price',
    currency: 'Currency',
    billingCycle: 'Billing cycle',
    monthly: 'Monthly',
    yearly: 'Yearly',
    nextBillingDate: 'Next billing date',
    category: 'Category',
    note: 'Note',
    notePlaceholder: 'Short note (optional)',
    cancel: 'Cancel',
    save: 'Save',
    create: 'Create',
    errors: {
      name: 'Enter a subscription name',
      price: 'Price must be greater than zero',
    },
  },
};

export const translations: Record<Locale, Dictionary> = { ru, en };

interface LanguageStore {
  language: Locale;
  setLanguage: (language: Locale) => void;
}

export const useLanguageStore = create<LanguageStore>()(
  persist(
    (set) => ({
      language: 'ru',
      setLanguage: (language) => set({ language }),
    }),
    { name: 'subtracker-language' },
  ),
);

export function useTranslation() {
  const language = useLanguageStore((state) => state.language);
  const setLanguage = useLanguageStore((state) => state.setLanguage);
  const t = translations[language];

  return { t, language, locale: t.intlLocale, setLanguage };
}
