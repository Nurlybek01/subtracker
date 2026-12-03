import { differenceInCalendarDays, startOfDay, addMonths, addYears, parseISO } from 'date-fns';
import type { Subscription, Currency, BillingCycle, Category } from '../types/subscription';
import { convertAmount } from './currency';

function resolveNextBillingDate(nextBillingDate: string, billingCycle: BillingCycle): Date {
  const target = parseISO(nextBillingDate);
  const today = startOfDay(new Date());
  let candidate = target;

  while (startOfDay(candidate).getTime() < today.getTime()) {
    if (billingCycle === 'yearly') {
      candidate = addYears(candidate, 1);
    } else {
      candidate = addMonths(candidate, 1);
    }
  }

  return candidate;
}

export function getDaysUntilBilling(nextBillingDate: string, billingCycle: BillingCycle): number {
  const billingDate = resolveNextBillingDate(nextBillingDate, billingCycle);
  const today = startOfDay(new Date());
  return differenceInCalendarDays(billingDate, today);
}

export function isUrgentBilling(nextBillingDate: string, billingCycle: BillingCycle): boolean {
  return getDaysUntilBilling(nextBillingDate, billingCycle) <= 3;
}

export function getMonthlyEquivalent(
  sub: Subscription,
  baseCurrency: Currency,
  rates: Record<Currency, number>
): number {
  const converted = convertAmount(sub.price, sub.currency, baseCurrency, rates);
  if (sub.billingCycle === 'yearly') {
    return converted / 12;
  }
  return converted;
}

export interface CategoryBreakdown {
  category: Category;
  amount: number;
  percentage: number;
}

export function calculateKPIs(
  subscriptions: Subscription[],
  baseCurrency: Currency,
  rates: Record<Currency, number>
): {
  monthlyTotal: number;
  yearlyForecast: number;
  upcomingSubscription: { subscription: Subscription; daysLeft: number } | null;
  categoryBreakdown: CategoryBreakdown[];
} {
  const activeSubscriptions = subscriptions.filter((s) => s.isActive === true);

  let monthlyTotal = 0;
  const categoryTotals: Record<Category, number> = {
    streaming: 0,
    ai: 0,
    cloud: 0,
    fitness: 0,
    music: 0,
    other: 0,
  };

  let upcomingSubscription: { subscription: Subscription; daysLeft: number } | null = null;
  let upcomingDaysLeft = Infinity;

  for (const sub of activeSubscriptions) {
    const monthly = getMonthlyEquivalent(sub, baseCurrency, rates);
    monthlyTotal += monthly;

    categoryTotals[sub.category] += monthly;

    const daysLeft = getDaysUntilBilling(sub.nextBillingDate, sub.billingCycle);
    if (daysLeft < upcomingDaysLeft) {
      upcomingDaysLeft = daysLeft;
      upcomingSubscription = { subscription: sub, daysLeft };
    }
  }

  const yearlyForecast = monthlyTotal * 12;

  const categoryBreakdown: CategoryBreakdown[] = Object.entries(categoryTotals)
    .filter(([, amount]) => amount > 0)
    .map(([category, amount]) => ({
      category: category as Category,
      amount,
      percentage: monthlyTotal > 0 ? (amount / monthlyTotal) * 100 : 0,
    }))
    .sort((a, b) => b.amount - a.amount);

  return {
    monthlyTotal,
    yearlyForecast,
    upcomingSubscription,
    categoryBreakdown,
  };
}
