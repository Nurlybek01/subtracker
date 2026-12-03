import type { Currency } from '../types/subscription';

const CACHE_KEY = 'subtracker-rates-cache';
const CACHE_TTL = 12 * 60 * 60 * 1000; // 12 часов

export const FALLBACK_RATES_BY_BASE: Record<Currency, Record<Currency, number>> = {
  USD: { USD: 1, EUR: 0.92, KZT: 495, RUB: 96 },
  EUR: { USD: 1.09, EUR: 1, KZT: 538, RUB: 104 },
  KZT: { USD: 0.00202, EUR: 0.00171, KZT: 1, RUB: 0.194 },
  RUB: { USD: 0.0104, EUR: 0.0096, KZT: 5.15, RUB: 1 },
};

export interface ExchangeRates {
  base: Currency;
  rates: Record<Currency, number>;
  lastUpdated: number; // timestamp в миллисекундах
}

export async function fetchExchangeRates(force = false): Promise<ExchangeRates> {
  const now = Date.now();
  let cached: ExchangeRates | null = null;

  try {
    const cachedRaw = localStorage.getItem(CACHE_KEY);
    if (cachedRaw) {
      cached = JSON.parse(cachedRaw) as ExchangeRates;
    }

    if (!force && cached && now - cached.lastUpdated < CACHE_TTL) {
      return cached;
    }

    const base: Currency = 'USD';
    const res = await fetch('https://open.er-api.com/v6/latest/USD');
    if (!res.ok) throw new Error('Ошибка сети при загрузке курсов');

    const data = await res.json();
    const rates: Record<Currency, number> = {
      USD: 1,
      EUR: data.rates?.EUR ?? FALLBACK_RATES_BY_BASE[base].EUR,
      KZT: data.rates?.KZT ?? FALLBACK_RATES_BY_BASE[base].KZT,
      RUB: data.rates?.RUB ?? FALLBACK_RATES_BY_BASE[base].RUB,
    };

    localStorage.setItem(CACHE_KEY, JSON.stringify({ rates, base, lastUpdated: now }));

    return { base, rates, lastUpdated: now };
  } catch {
    if (cached) {
      return cached;
    }

    return {
      base: 'USD',
      rates: FALLBACK_RATES_BY_BASE['USD'],
      lastUpdated: 0,
    };
  }
}

export function convertAmount(
  amount: number,
  from: Currency,
  to: Currency,
  rates: Record<Currency, number>
): number {
  if (from === to || !rates) return amount;

  const fromRate = rates[from];
  const toRate = rates[to];
  if (!fromRate || !toRate) return amount;

  const inUsd = amount / fromRate;
  return inUsd * toRate;
}

const CURRENCY_DECIMALS: Record<Currency, number> = {
  KZT: 0,
  RUB: 2,
  USD: 2,
  EUR: 2,
};

export function formatMoney(
  amount: number,
  currency: Currency,
  locale = 'ru-RU'
): string {
  const decimals = CURRENCY_DECIMALS[currency] ?? 2;
  try {
    return new Intl.NumberFormat(locale, {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
      style: 'currency',
      currency,
    }).format(amount);
  } catch {
    const symbol = currency === 'KZT'
      ? '₸'
      : currency === 'RUB'
        ? '₽'
        : currency === 'EUR'
          ? '€'
          : '$';

    return `${symbol}${amount.toFixed(decimals)}`;
  }
}
