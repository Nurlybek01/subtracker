import { useState, useEffect } from 'react';
import { useSubscriptionStore } from '../store/useSubscriptionStore';
import type { Subscription, Currency, BillingCycle, Category } from '../types/subscription';
import { useTranslation } from '../i18n';

const CATEGORIES: Category[] = ['streaming', 'ai', 'cloud', 'fitness', 'music', 'other'];

interface SubscriptionModalProps {
  isOpen: boolean;
  onClose: () => void;
  editingSubscription?: Subscription | null;
}

export function SubscriptionModal({ isOpen, onClose, editingSubscription }: SubscriptionModalProps) {
  const { baseCurrency, addSubscription, updateSubscription } = useSubscriptionStore();
  const { t } = useTranslation();

  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [currency, setCurrency] = useState<Currency>(baseCurrency);
  const [billingCycle, setBillingCycle] = useState<BillingCycle>('monthly');
  const [nextBillingDate, setNextBillingDate] = useState(new Date().toISOString().slice(0, 10));
  const [category, setCategory] = useState<Category>('other');
  const [note, setNote] = useState('');
  const [errorKey, setErrorKey] = useState<'name' | 'price' | null>(null);

  const isEditing = editingSubscription !== null && editingSubscription !== undefined;

  useEffect(() => {
    if (isOpen) {
      if (isEditing && editingSubscription) {
        setName(editingSubscription.name);
        setPrice(String(editingSubscription.price));
        setCurrency(editingSubscription.currency);
        setBillingCycle(editingSubscription.billingCycle);
        setNextBillingDate(editingSubscription.nextBillingDate);
        setCategory(editingSubscription.category);
        setNote(editingSubscription.note ?? '');
      } else {
        setName('');
        setPrice('');
        setCurrency(baseCurrency);
        setBillingCycle('monthly');
        setNextBillingDate(new Date().toISOString().slice(0, 10));
        setCategory('other');
        setNote('');
      }
      setErrorKey(null);
    }
  }, [isOpen, isEditing, editingSubscription, baseCurrency]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const handleSubmit = () => {
    setErrorKey(null);

    const trimmedName = name.trim();

    if (trimmedName.length === 0) {
      setErrorKey('name');
      return;
    }

    const priceNumber = Number(price);

    if (Number.isNaN(priceNumber) || priceNumber <= 0) {
      setErrorKey('price');
      return;
    }

    const formData: Omit<Subscription, 'id'> = {
      name: trimmedName,
      price: priceNumber,
      currency,
      billingCycle,
      nextBillingDate,
      category,
      isActive: true,
      note: note.trim() || undefined,
    };

    if (isEditing && editingSubscription) {
      updateSubscription(editingSubscription.id, formData);
    } else {
      addSubscription({ ...formData, isActive: true });
    }

    onClose();
  };

  const handleOverlayClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4"
      onClick={handleOverlayClick}
    >
      <div className="w-full max-w-lg bg-white rounded-xl border border-ocean/20 shadow-xl p-5">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-ocean">
            {isEditing ? t.modal.editTitle : t.modal.createTitle}
          </h2>

          <button
            type="button"
            onClick={onClose}
            className="rounded-full p-1 text-ocean/60 hover:bg-ocean/10 hover:text-ocean transition-colors"
          >
            <span aria-hidden="true">×</span>
          </button>
        </div>

        <div className="mt-4 space-y-4">
          <div>
            <label className="block text-sm font-medium text-ocean mb-1">
              {t.modal.name}
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={t.modal.namePlaceholder}
              className="w-full rounded-lg border border-ocean/20 bg-white px-3 py-2 text-sm text-ocean placeholder-ocean/40 focus:border-teal focus:ring-2 focus:ring-teal/20 outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-ocean mb-1">
              {t.modal.price}
            </label>
            <input
              type="number"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              step="0.01"
              min="0.01"
              className="w-full rounded-lg border border-ocean/20 bg-white px-3 py-2 text-sm text-ocean placeholder-ocean/40 focus:border-teal focus:ring-2 focus:ring-teal/20 outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-ocean mb-1">
              {t.modal.currency}
            </label>
            <select
              value={currency}
              onChange={(e) => setCurrency(e.target.value as Currency)}
              className="w-full rounded-lg border border-ocean/20 bg-white px-3 py-2 text-sm text-ocean focus:border-teal focus:ring-2 focus:ring-teal/20 outline-none"
            >
              <option value="KZT">KZT</option>
              <option value="USD">USD</option>
              <option value="EUR">EUR</option>
              <option value="RUB">RUB</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-ocean mb-1">
              {t.modal.billingCycle}
            </label>
            <select
              value={billingCycle}
              onChange={(e) => setBillingCycle(e.target.value as BillingCycle)}
              className="w-full rounded-lg border border-ocean/20 bg-white px-3 py-2 text-sm text-ocean focus:border-teal focus:ring-2 focus:ring-teal/20 outline-none"
            >
              <option value="monthly">{t.modal.monthly}</option>
              <option value="yearly">{t.modal.yearly}</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-ocean mb-1">
              {t.modal.nextBillingDate}
            </label>
            <input
              type="date"
              value={nextBillingDate}
              onChange={(e) => setNextBillingDate(e.target.value)}
              className="w-full rounded-lg border border-ocean/20 bg-white px-3 py-2 text-sm text-ocean focus:border-teal focus:ring-2 focus:ring-teal/20 outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-ocean mb-1">
              {t.modal.category}
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as Category)}
              className="w-full rounded-lg border border-ocean/20 bg-white px-3 py-2 text-sm text-ocean focus:border-teal focus:ring-2 focus:ring-teal/20 outline-none"
            >
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {t.categories[cat]}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-ocean mb-1">
              {t.modal.note}
            </label>
            <textarea
              value={note}
              onChange={(e) => setNote(e.target.value)}
              rows={3}
              className="w-full rounded-lg border border-ocean/20 bg-white px-3 py-2 text-sm text-ocean placeholder-ocean/40 focus:border-teal focus:ring-2 focus:ring-teal/20 outline-none resize-none"
              placeholder={t.modal.notePlaceholder}
            />
          </div>
        </div>

        {errorKey && (
          <p className="mt-3 text-sm text-red-700">{t.modal.errors[errorKey]}</p>
        )}

        <div className="mt-5 flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg bg-ocean/10 px-4 py-2 text-sm font-medium text-ocean transition-colors hover:bg-ocean/20"
          >
            {t.modal.cancel}
          </button>

          <button
            type="button"
            onClick={handleSubmit}
            className="rounded-lg bg-teal px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-teal/90"
          >
            {isEditing ? t.modal.save : t.modal.create}
          </button>
        </div>
      </div>
    </div>
  );
}
