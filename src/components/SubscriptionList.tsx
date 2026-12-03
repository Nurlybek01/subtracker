import { Plus, Sparkles, AlertTriangle } from 'lucide-react';
import { useSubscriptionStore } from '../store/useSubscriptionStore';
import type { Subscription } from '../types/subscription';
import { getDaysUntilBilling } from '../utils/calculations';
import { useTranslation } from '../i18n';
import { SubscriptionCard } from './SubscriptionCard';

interface SubscriptionListProps {
  onEdit: (subscription: Subscription) => void;
  onAddClick: () => void;
}

export function SubscriptionList({ onEdit, onAddClick }: SubscriptionListProps) {
  const {
    subscriptions,
    searchQuery,
    selectedCategory,
    baseCurrency,
    exchangeRates,
    setSearchQuery,
    setSelectedCategory,
    loadDemoData,
  } = useSubscriptionStore();

  const { t, language } = useTranslation();

  const rates = exchangeRates?.rates;

  const filtered = subscriptions.filter((sub) => {
    if (selectedCategory !== 'all' && sub.category !== selectedCategory) {
      return false;
    }

    if (searchQuery.trim().length > 0) {
      const query = searchQuery.trim().toLowerCase();
      const nameMatch = sub.name.toLowerCase().includes(query);
      const noteMatch = sub.note?.toLowerCase().includes(query);
      if (!nameMatch && !noteMatch) {
        return false;
      }
    }

    return true;
  });

  const sorted = [...filtered].sort((a, b) => {
    if (a.isActive === true && b.isActive === false) {
      return -1;
    }
    if (a.isActive === false && b.isActive === true) {
      return 1;
    }
    if (a.isActive === b.isActive) {
      const aDays = getDaysUntilBilling(a.nextBillingDate, a.billingCycle);
      const bDays = getDaysUntilBilling(b.nextBillingDate, b.billingCycle);
      return aDays - bDays;
    }
    return 0;
  });

  const noResults =
    filtered.length === 0 && subscriptions.length > 0;

  if (subscriptions.length === 0) {
    return (
      <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="rounded-xl bg-cream border border-ocean/20 p-8 text-center shadow-sm">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-ocean/10">
            <AlertTriangle className="h-7 w-7 text-ocean" />
          </div>

          <h2 className="mt-4 text-lg font-semibold text-ocean">
            {t.list.emptyTitle}
          </h2>

          <p className="mt-1 max-w-sm text-sm text-ocean/70">
            {t.list.emptyDescription}
          </p>

          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={onAddClick}
              className="flex items-center gap-2 rounded-lg bg-cream px-4 py-2 text-sm font-semibold text-ocean transition-colors hover:bg-cream/90"
            >
              <Plus className="h-4 w-4" />
              {t.header.addSubscription}
            </button>

            <button
              type="button"
              onClick={() => loadDemoData(language)}
              className="flex items-center gap-2 rounded-lg border border-ocean/20 bg-white/80 px-4 py-2 text-sm font-medium text-ocean transition-colors hover:bg-teal/10"
            >
              <Sparkles className="h-4 w-4" />
              {t.list.loadDemo}
            </button>
          </div>
        </div>
      </section>
    );
  }

  if (noResults) {
    return (
      <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="rounded-xl bg-cream border border-ocean/20 p-8 text-center shadow-sm">
          <h2 className="text-lg font-semibold text-ocean">
            {t.list.noResultsTitle}
          </h2>

          <p className="mt-1 text-sm text-ocean/70">
            {t.list.noResultsDescription}
          </p>

          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setSelectedCategory('all');
            }}
            className="mt-4 rounded-lg bg-ocean/10 px-4 py-2 text-sm font-medium text-ocean transition-colors hover:bg-ocean/20"
          >
            {t.list.resetFilters}
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
      <div className="space-y-3">
        {sorted.map((subscription) => (
          <SubscriptionCard
            key={subscription.id}
            subscription={subscription}
            baseCurrency={baseCurrency}
            rates={rates}
            onEdit={onEdit}
          />
        ))}
      </div>
    </section>
  );
}
