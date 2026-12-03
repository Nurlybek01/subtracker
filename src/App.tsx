import { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { KpiDashboard } from './components/KpiDashboard';
import { FilterBar } from './components/FilterBar';
import { SubscriptionList } from './components/SubscriptionList';
import { SubscriptionModal } from './components/SubscriptionModal';
import { useSubscriptionStore } from './store/useSubscriptionStore';
import { useTranslation } from './i18n';
import type { Subscription } from './types/subscription';

export default function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingSubscription, setEditingSubscription] = useState<Subscription | null>(null);

  const handleOpenCreate = () => {
    setEditingSubscription(null);
    setIsModalOpen(true);
  };

  const handleOpenEdit = (sub: Subscription) => {
    setEditingSubscription(sub);
    setIsModalOpen(true);
  };

  const { loadRates } = useSubscriptionStore();
  const { t } = useTranslation();

  useEffect(() => {
    loadRates();
  }, [loadRates]);

  useEffect(() => {
    document.documentElement.lang = t.htmlLang;
    document.title = t.documentTitle;
  }, [t]);

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingSubscription(null);
  };

  return (
    <div className="min-h-screen bg-cream text-slate-900 flex flex-col">
      <Header onAddClick={handleOpenCreate} />

      <main className="max-w-6xl w-full mx-auto px-4 py-6 space-y-6 flex-1">
        <KpiDashboard />
        <FilterBar />
        <SubscriptionList onAddClick={handleOpenCreate} onEdit={handleOpenEdit} />
      </main>

      <SubscriptionModal
        editingSubscription={editingSubscription}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      />

      <footer className="border-t border-ocean/20 bg-white/50 py-3 text-center text-xs text-ocean/60">
        {t.footer.storage}
      </footer>
    </div>
  );
}
