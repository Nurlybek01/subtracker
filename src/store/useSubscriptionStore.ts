import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Currency, Category, Subscription } from '../types/subscription';
import type { ExchangeRates } from '../types/subscription';
import { fetchExchangeRates } from '../utils/currency';
import { getDemoSubscriptions } from '../utils/demoData';
import type { Locale } from '../i18n';

interface SubscriptionStore {
  subscriptions: Subscription[];
  baseCurrency: Currency;
  exchangeRates: ExchangeRates | null;
  isLoadingRates: boolean;
  searchQuery: string;
  selectedCategory: Category | 'all';

  addSubscription: (data: Omit<Subscription, 'id' | 'isActive'> & { isActive?: boolean }) => void;
  updateSubscription: (id: string, data: Partial<Omit<Subscription, 'id'>>) => void;
  deleteSubscription: (id: string) => void;
  toggleSubscriptionActive: (id: string) => void;
  setBaseCurrency: (currency: Currency) => void;
  loadRates: (force?: boolean) => Promise<void>;
  loadDemoData: (locale?: Locale) => void;
  setSearchQuery: (query: string) => void;
  setSelectedCategory: (category: Category | 'all') => void;
}

export const useSubscriptionStore = create<SubscriptionStore>()(
  persist(
    (set) => ({
      subscriptions: [],
      baseCurrency: 'KZT',
      exchangeRates: null,
      isLoadingRates: false,
      searchQuery: '',
      selectedCategory: 'all',

      addSubscription: (data) =>
        set((state) => ({
          subscriptions: [
            ...state.subscriptions,
            {
              id: crypto.randomUUID(),
              isActive: data.isActive ?? true,
              ...data,
            },
          ],
        })),

      updateSubscription: (id, data) =>
        set((state) => ({
          subscriptions: state.subscriptions.map((s) =>
            s.id === id ? { ...s, ...data } : s
          ),
        })),

      deleteSubscription: (id) =>
        set((state) => ({
          subscriptions: state.subscriptions.filter((s) => s.id !== id),
        })),

      toggleSubscriptionActive: (id) =>
        set((state) => ({
          subscriptions: state.subscriptions.map((s) =>
            s.id === id ? { ...s, isActive: !s.isActive } : s
          ),
        })),

      setBaseCurrency: (baseCurrency) =>
        set({ baseCurrency }),

      loadRates: async (force = false) => {
        set({ isLoadingRates: true });
        try {
          const rates = await fetchExchangeRates(force);
          set({ exchangeRates: rates });
        } finally {
          set({ isLoadingRates: false });
        }
      },

      loadDemoData: (locale) =>
        set({
          subscriptions: getDemoSubscriptions(locale),
        }),

      setSearchQuery: (searchQuery) =>
        set({ searchQuery }),

      setSelectedCategory: (selectedCategory) =>
        set({ selectedCategory }),
    }),
    {
      name: 'subtracker-storage',
      partialize: (state) => ({
        subscriptions: state.subscriptions,
        baseCurrency: state.baseCurrency,
      }),
    },
  ),
);
