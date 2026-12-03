import { Pause, Play, Pencil, Trash2, AlertTriangle } from 'lucide-react';
import type { Subscription, Currency } from '../types/subscription';

import { getDaysUntilBilling, isUrgentBilling, getMonthlyEquivalent } from '../utils/calculations';
import { formatMoney, convertAmount, FALLBACK_RATES_BY_BASE } from '../utils/currency';
import { useSubscriptionStore } from '../store/useSubscriptionStore';
import { useTranslation } from '../i18n';
import type { Dictionary } from '../i18n';

interface SubscriptionCardProps {
  subscription: Subscription;
  baseCurrency: Currency;
  rates?: Record<Currency, number>;
  onEdit: (subscription: Subscription) => void;
}

function daysBadge(daysLeft: number, t: Dictionary) {
  if (daysLeft === 0) {
    return (
      <span className="inline-flex items-center rounded-full bg-red-100 px-2 py-0.5 text-xs font-medium text-red-700">
        {t.kpi.today}
      </span>
    );
  }

  if (daysLeft === 1) {
    return (
      <span className="inline-flex items-center rounded-full bg-orange-100 px-2 py-0.5 text-xs font-medium text-orange-700">
        {t.kpi.tomorrow}
      </span>
    );
  }

  return (
    <span className="inline-flex items-center rounded-full bg-amber-100 px-2 py-0.5 text-xs font-medium text-amber-700">
      {t.kpi.inDays(daysLeft)}
    </span>
  );
}

export function SubscriptionCard({
  subscription,
  baseCurrency,
  rates,
  onEdit,
}: SubscriptionCardProps) {
  const { toggleSubscriptionActive, deleteSubscription } = useSubscriptionStore();
  const { t, locale } = useTranslation();

  const daysLeft = getDaysUntilBilling(subscription.nextBillingDate, subscription.billingCycle);
  const isUrgent = isUrgentBilling(subscription.nextBillingDate, subscription.billingCycle);
  const isPaused = subscription.isActive === false;

  const convertedRates = (rates ?? FALLBACK_RATES_BY_BASE['USD']) as Record<Currency, number>;
  const inBaseCurrency = subscription.currency !== baseCurrency
    ? convertAmount(subscription.price, subscription.currency, baseCurrency, convertedRates)
    : subscription.price;

  const monthlyInBaseCurrency = subscription.billingCycle === 'yearly'
    ? getMonthlyEquivalent(subscription, baseCurrency, convertedRates)
    : null;

  const isUrgentVisible = subscription.isActive === true && isUrgent;

  return (
    <div
      className={`rounded-xl border p-4 transition-colors ${
        isPaused
          ? 'opacity-65 bg-white/60 border-dashed border-slate-300'
          : isUrgentVisible
            ? 'bg-white border-amber-500 ring-1 ring-amber-400/50'
            : 'bg-white border-ocean/20'
      }`}
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="line-clamp-1 text-base font-semibold text-ocean">
              {subscription.name}
            </h3>

            {isPaused ? (
              <span className="inline-flex items-center rounded-full bg-slate-200 px-2 py-0.5 text-xs font-medium text-slate-600">
                {t.card.paused}
              </span>
            ) : isUrgentVisible ? (
              <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2 py-0.5 text-xs font-medium text-amber-700">
                <AlertTriangle className="h-3 w-3" />
                {daysBadge(daysLeft, t)}
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 rounded-full bg-ocean/10 px-2 py-0.5 text-xs font-medium text-ocean">
                <AlertTriangle className="h-3 w-3 text-ocean/60" />
                {daysBadge(daysLeft, t)}
              </span>
            )}
          </div>

          <div className="mt-1 flex flex-wrap items-baseline gap-2 text-sm text-ocean/70">
            <span>{formatMoney(subscription.price, subscription.currency, locale)}</span>

            {subscription.currency !== baseCurrency && (
              <span className="text-ocean/50">
                = {formatMoney(inBaseCurrency, baseCurrency, locale)}
              </span>
            )}

            {monthlyInBaseCurrency !== null && (
              <span className="text-teal">
                ≈ {formatMoney(monthlyInBaseCurrency, baseCurrency, locale)} {t.card.perMonth}
              </span>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => toggleSubscriptionActive(subscription.id)}
            className="rounded-lg bg-ocean/10 px-2 py-1 text-sm text-ocean transition-colors hover:bg-ocean/20"
          >
            {isPaused ? (
              <>
                <Play className="h-4 w-4 inline mr-1" />
                {t.card.resume}
              </>
            ) : (
              <>
                <Pause className="h-4 w-4 inline mr-1" />
                {t.card.pause}
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => onEdit(subscription)}
            className="rounded-lg bg-teal/10 px-2 py-1 text-sm text-teal transition-colors hover:bg-teal/20"
          >
            <Pencil className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={() => deleteSubscription(subscription.id)}
            className="rounded-lg bg-red-100 px-2 py-1 text-sm text-red-700 transition-colors hover:bg-red-200"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
