import { addDays, format } from 'date-fns';
import type { Subscription } from '../types/subscription';
import type { Locale } from '../i18n';

const DEMO_TEXT: Record<
  Locale,
  { chatgptNote: string; yandexPlus: string; icloud: string; netflixNote: string; gym: string }
> = {
  ru: {
    chatgptNote: 'Для работы и учёбы',
    yandexPlus: 'Яндекс Плюс',
    icloud: 'iCloud+ 200 ГБ',
    netflixNote: 'Поставил на паузу до выхода нового сезона',
    gym: 'Годовой абонемент в зал',
  },
  en: {
    chatgptNote: 'For work and studies',
    yandexPlus: 'Yandex Plus',
    icloud: 'iCloud+ 200 GB',
    netflixNote: 'Paused until the new season comes out',
    gym: 'Annual gym membership',
  },
};

export const getDemoSubscriptions = (locale: Locale = 'ru'): Subscription[] => {
  const today = new Date();
  const text = DEMO_TEXT[locale];

  return [
    {
      id: 'demo-1',
      name: 'ChatGPT Plus',
      price: 20,
      currency: 'USD',
      billingCycle: 'monthly',
      nextBillingDate: format(addDays(today, 2), 'yyyy-MM-dd'), // через 2 дня
      category: 'ai',
      isActive: true,
      note: text.chatgptNote,
    },
    {
      id: 'demo-2',
      name: text.yandexPlus,
      price: 1499,
      currency: 'KZT',
      billingCycle: 'monthly',
      nextBillingDate: format(addDays(today, 5), 'yyyy-MM-dd'),
      category: 'music',
      isActive: true,
    },
    {
      id: 'demo-3',
      name: text.icloud,
      price: 2.99,
      currency: 'USD',
      billingCycle: 'monthly',
      nextBillingDate: format(addDays(today, 12), 'yyyy-MM-dd'),
      category: 'cloud',
      isActive: true,
    },
    {
      id: 'demo-4',
      name: 'Netflix Standard',
      price: 11.99,
      currency: 'EUR',
      billingCycle: 'monthly',
      nextBillingDate: format(addDays(today, 18), 'yyyy-MM-dd'),
      category: 'streaming',
      isActive: false, // на паузе
      note: text.netflixNote,
    },
    {
      id: 'demo-5',
      name: text.gym,
      price: 120000,
      currency: 'KZT',
      billingCycle: 'yearly',
      nextBillingDate: format(addDays(today, 45), 'yyyy-MM-dd'),
      category: 'fitness',
      isActive: true,
    },
  ];
};
