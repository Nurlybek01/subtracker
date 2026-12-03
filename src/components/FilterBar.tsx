import { Search, X } from 'lucide-react';
import { useSubscriptionStore } from '../store/useSubscriptionStore';
import { useTranslation } from '../i18n';
import type { Category } from '../types/subscription';

const CATEGORIES: Category[] = ['streaming', 'ai', 'cloud', 'fitness', 'music', 'other'];

export function FilterBar() {
  const { searchQuery, setSearchQuery, selectedCategory, setSelectedCategory, subscriptions } = useSubscriptionStore();
  const { t } = useTranslation();

  const countByCategory: Record<Category, number> = {
    streaming: 0,
    ai: 0,
    cloud: 0,
    fitness: 0,
    music: 0,
    other: 0,
  };

  for (const sub of subscriptions) {
    countByCategory[sub.category] += 1;
  }

  const totalCount = subscriptions.length;

  const handleCategoryClick = (category: Category | 'all') => {
    setSelectedCategory(category);
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-4 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-center gap-4">
        <div className="relative flex-1 min-w-0">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ocean/50" />

          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={t.filter.searchPlaceholder}
            className="w-full rounded-lg border border-ocean/20 bg-white/90 px-3 py-2 pl-9 text-sm text-ocean placeholder-ocean/40 outline-none focus:border-teal focus:ring-2 focus:ring-teal/20"
          />

          {searchQuery.trim().length > 0 && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full p-0.5 text-ocean/50 hover:bg-ocean/10 hover:text-ocean"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => handleCategoryClick('all')}
            className={`rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${
              selectedCategory === 'all'
                ? 'bg-ocean text-white'
                : 'bg-white/80 text-slate-700 border border-ocean/15 hover:bg-teal/10'
            }`}
          >
            {t.filter.all} ({totalCount})
          </button>

          {CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => handleCategoryClick(category)}
              className={`rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${
                selectedCategory === category
                  ? 'bg-ocean text-white'
                  : 'bg-white/80 text-slate-700 border border-ocean/15 hover:bg-teal/10'
              }`}
            >
              {t.categories[category]} ({countByCategory[category]})
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
