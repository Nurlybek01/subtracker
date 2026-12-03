import { addDays, format } from 'date-fns';
import type { Subscription } from '../types/subscription';

export const getDemoSubscriptions = (): Subscription[] => {
  const today = new Date();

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
      note: 'Для работы и учёбы',
    },
    {
      id: 'demo-2',
      name: 'Яндекс Плюс',
      price: 1499,
      currency: 'KZT',
      billingCycle: 'monthly',
      nextBillingDate: format(addDays(today, 5), 'yyyy-MM-dd'),
      category: 'music',
      isActive: true,
    },
    {
      id: 'demo-3',
      name: 'iCloud+ 200 ГБ',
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
      note: 'Поставил на паузу до выхода нового сезона',
    },
    {
      id: 'demo-5',
      name: 'Годовой абонемент в зал',
      price: 120000,
      currency: 'KZT',
      billingCycle: 'yearly',
      nextBillingDate: format(addDays(today, 45), 'yyyy-MM-dd'),
      category: 'fitness',
      isActive: true,
    },
  ];
};
