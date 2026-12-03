import {
  Wallet,
  TrendingUp,
  Calendar,
  AlertTriangle,
} from 'lucide-react';
import { useSubscriptionStore } from '../store/useSubscriptionStore';
import type { Currency } from '../types/subscription';
import { CATEGORY_LABELS } from '../types/subscription';
import { formatMoney, convertAmount } from '../utils/currency';
import { calculateKPIs } from '../utils/calculations';

const FALLBACK_RATES: Record<Currency, number> = {
  KZT: 500,
  USD: 1,
  EUR: 0.92,
  RUB: 95,
};

function ProgressRow({
  category,
  amount,
  percentage,
  baseCurrency,
}: {
  category: string;
  amount: number;
  percentage: number;
  baseCurrency: Currency;
}) {
  return (
    <div className="flex items-center gap-3">
      <span className="w-32 flex-shrink text-sm font-medium text-ocean truncate">
        {CATEGORY_LABELS[category as keyof typeof CATEGORY_LABELS] ?? category}
      </span>

      <div className="flex-1 h-3 overflow-hidden rounded-full bg-ocean/20">
        <div
          className="h-full rounded-full bg-ocean transition-all duration-500"
          style={{ width: `${percentage}%` }}
        />
      </div>

      <span className="w-24 text-right text-sm text-ocean font-medium">
        {formatMoney(amount, baseCurrency)}
      </span>

      <span className="w-12 text-right text-sm text-ocean/70">
        {percentage.toFixed(0)}%
      </span>
    </div>
  );
}

export function KpiDashboard() {
  const { subscriptions, baseCurrency, exchangeRates } = useSubscriptionStore();

  const convertedRates = exchangeRates?.rates
    ? exchangeRates.rates
    : FALLBACK_RATES;

  const kpi = calculateKPIs(subscriptions, baseCurrency, convertedRates);

  const urgentDaysBadge = (daysLeft: number) => {
    if (daysLeft === 0) {
      return (
        <span className="inline-flex items-center rounded-full bg-red-100 px-2 py-0.5 text-xs font-medium text-red-700">
          Сегодня
        </span>
      );
    }

    if (daysLeft === 1) {
      return (
        <span className="inline-flex items-center rounded-full bg-orange-100 px-2 py-0.5 text-xs font-medium text-orange-700">
          Завтра
        </span>
      );
    }

    return (
      <span
        className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${
          daysLeft <= 3
            ? 'bg-amber-100 text-amber-700'
            : 'bg-ocean/10 text-ocean'
        }`}
      >
        Через {daysLeft} дн.
      </span>
    );
  };

  return (
    <section className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <div className="rounded-xl bg-cream border border-ocean/20 p-5 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-ocean/10">
              <Wallet className="h-5 w-5 text-ocean" />
            </div>

            <div>
              <p className="text-sm text-ocean/70">Траты в месяц</p>
              <p className="text-xl font-semibold text-ocean">
                {formatMoney(kpi.monthlyTotal, baseCurrency)}
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-xl bg-cream border border-teal/20 p-5 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-teal/10">
              <TrendingUp className="h-5 w-5 text-teal" />
            </div>

            <div>
              <p className="text-sm text-teal/70">Прогноз на год</p>
              <p className="text-xl font-semibold text-teal">
                {formatMoney(kpi.yearlyForecast, baseCurrency)}
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-xl bg-cream border border-ocean/20 p-5 shadow-sm">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-100">
                <Calendar className="h-5 w-5 text-amber-600" />
              </div>

              <div>
                <p className="text-sm text-ocean/70">Ближайшее списание</p>

                {kpi.upcomingSubscription ? (
                  <div>
                    <p className="line-clamp-1 text-base font-semibold text-ocean">
                      {kpi.upcomingSubscription.subscription.name}
                    </p>
                    <p className="text-sm text-ocean/70">
                      {formatMoney(
                        kpi.upcomingSubscription.subscription.price,
                        kpi.upcomingSubscription.subscription.currency
                      )}{' '}
                      <span className="text-ocean/50">
                        ({(() => {
                          const sub = kpi.upcomingSubscription.subscription;
                          const inBase =
                            exchangeRates?.rates
                              ? convertAmount(
                                  sub.price,
                                  sub.currency,
                                  baseCurrency,
                                  exchangeRates.rates
                                )
                              : sub.price;
                          return formatMoney(inBase, baseCurrency);
                        })()})
                      </span>
                    </p>
                  </div>
                ) : (
                  <p className="text-sm text-ocean/50">
                    Нет активных подписок
                  </p>
                )}
              </div>
            </div>

            {kpi.upcomingSubscription && (
              <div className="flex items-center gap-2">
                {urgentDaysBadge(kpi.upcomingSubscription.daysLeft)}

                {kpi.upcomingSubscription.daysLeft <= 3 && (
                  <div className="flex h-6 items-center rounded-full border border-amber-300 bg-amber-50 px-2">
                    <AlertTriangle className="h-3.5 w-3.5 text-amber-600" />
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="mt-6 rounded-xl bg-cream border border-ocean/20 p-5 shadow-sm">
        <h2 className="mb-4 text-sm font-medium text-ocean">
          Анализ по категориям
        </h2>

        {kpi.categoryBreakdown.length === 0 ? (
          <p className="text-sm text-ocean/50">
            Добавьте активные подписки, чтобы увидеть анализ по категориям
          </p>
        ) : (
          <div className="space-y-2">
            {kpi.categoryBreakdown.map((item) => (
              <ProgressRow
                key={item.category}
                category={item.category}
                amount={item.amount}
                percentage={item.percentage}
                baseCurrency={baseCurrency}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
