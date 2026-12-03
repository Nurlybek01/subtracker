import {
  CreditCard,
  RefreshCw,
  Plus,
  Sparkles,
  Globe,
  HelpCircle,
  Languages,
} from 'lucide-react';
import { format } from 'date-fns';
import { useSubscriptionStore } from '../store/useSubscriptionStore';
import { useTranslation } from '../i18n';
import type { Locale } from '../i18n';
import type { Currency } from '../types/subscription';

const CURRENCY_OPTIONS: { value: Currency; label: string }[] = [
  { value: 'KZT', label: 'KZT' },
  { value: 'USD', label: 'USD' },
  { value: 'EUR', label: 'EUR' },
  { value: 'RUB', label: 'RUB' },
];

const LANGUAGE_OPTIONS: { value: Locale; label: string }[] = [
  { value: 'ru', label: 'RU' },
  { value: 'en', label: 'EN' },
];

interface HeaderProps {
  onAddClick: () => void;
}

export function Header({ onAddClick }: HeaderProps) {
  const {
    baseCurrency,
    setBaseCurrency,
    isLoadingRates,
    exchangeRates,
    loadRates,
    loadDemoData,
  } = useSubscriptionStore();

  const { t, language, setLanguage } = useTranslation();

  const handleRefresh = () => {
    loadRates(true);
  };

  const lastUpdatedLabel =
    exchangeRates && exchangeRates.lastUpdated > 0
      ? format(exchangeRates.lastUpdated, t.datePattern)
      : '—';

  return (
    <header className="bg-ocean text-white border-b border-ocean/20">
      <div className="mx-auto max-w-6xl px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center rounded-lg bg-teal p-2">
              <CreditCard className="h-6 w-6 text-cream" />
            </div>

            <div>
              <h1 className="text-lg font-semibold tracking-tight text-white">
                SubTracker
              </h1>
              <p className="text-sm text-cream/80">
                {t.header.subtitle}
              </p>
            </div>
          </div>

          <div className="ml-auto flex flex-wrap items-center gap-2 sm:gap-3">
            <div className="flex items-center gap-2">
              <Languages className="h-4 w-4 text-cream/70" aria-hidden="true" />

              <div
                className="flex rounded-lg bg-white/10 p-1"
                role="group"
                aria-label={t.header.language}
              >
                {LANGUAGE_OPTIONS.map((option) => (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => setLanguage(option.value)}
                    aria-pressed={language === option.value}
                    className={`rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${
                      language === option.value
                        ? 'bg-teal text-white'
                        : 'text-white/80 hover:text-white hover:bg-white/10'
                    }`}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-sm text-cream/80">
                {t.header.baseCurrency}
              </span>

              <div className="flex rounded-lg bg-white/10 p-1">
                {CURRENCY_OPTIONS.map((option) => (
                  <button
                    key={option.value}
                    onClick={() => setBaseCurrency(option.value)}
                    className={`rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${
                      baseCurrency === option.value
                        ? 'bg-teal text-white'
                        : 'text-white/80 hover:text-white hover:bg-white/10'
                    }`}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={handleRefresh}
              className="flex items-center gap-2 rounded-lg bg-teal px-3 py-1.5 text-sm font-medium transition-colors hover:bg-teal/90"
            >
              <RefreshCw
                className={`h-4 w-4 ${
                  isLoadingRates ? 'animate-spin' : ''
                }`}
              />
              <span className="hidden sm:inline">{t.header.refreshRates}</span>
              <span className="text-cream/80">{lastUpdatedLabel}</span>
            </button>

            <button
              onClick={() => loadDemoData(language)}
              className="flex items-center gap-2 rounded-lg border border-white/20 bg-white/10 px-3 py-1.5 text-sm font-medium transition-colors hover:bg-white/15"
            >
              <Sparkles className="h-4 w-4" />
              <span className="hidden sm:inline">{t.header.demoData}</span>
            </button>

            <button
              onClick={onAddClick}
              className="flex items-center gap-2 rounded-lg bg-cream px-4 py-2 text-sm font-semibold text-ocean transition-colors hover:bg-cream/90"
            >
              <Plus className="h-4 w-4" />
              <span className="hidden sm:inline">{t.header.addSubscription}</span>
            </button>

            <span className="sr-only">
              <HelpCircle className="h-5 w-5" />
            </span>
          </div>
        </div>

        <div className="mt-3 flex items-center gap-2 text-xs text-cream/80 sm:hidden">
          <Globe className="h-3.5 w-3.5" />
          <span>{t.header.ratesInfo}</span>
        </div>
      </div>
    </header>
  );
}
