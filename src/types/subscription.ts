export type Currency = 'KZT' | 'USD' | 'EUR' | 'RUB';

export type BillingCycle = 'monthly' | 'yearly';

export type Category =
  | 'streaming'
  | 'ai'
  | 'cloud'
  | 'fitness'
  | 'music'
  | 'other';

export interface Subscription {
  id: string;
  name: string;
  price: number;
  currency: Currency;
  billingCycle: BillingCycle;
  nextBillingDate: string; // формат YYYY-MM-DD
  category: Category;
  isActive: boolean; // false = режим паузы
  note?: string;
}

export interface ExchangeRates {
  base: Currency;
  rates: Record<Currency, number>;
  lastUpdated: number; // timestamp в миллисекундах
}

export const CURRENCY_SYMBOLS: Record<Currency, string> = {
  KZT: '₸',
  USD: '$',
  EUR: '€',
  RUB: '₽',
};

export const CATEGORY_LABELS: Record<Category, string> = {
  streaming: 'Стриминги и кино',
  ai: 'Нейросети и ИИ',
  cloud: 'Облако и софт',
  fitness: 'Фитнес и здоровье',
  music: 'Музыка',
  other: 'Другое',
};
