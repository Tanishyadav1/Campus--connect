'use client';

import type { EventCategory } from '@/types/event';

interface EventCategoryFilterProps {
  selectedCategory: EventCategory | 'All';
  onCategoryChange: (category: EventCategory | 'All') => void;
  categories: readonly (EventCategory | 'All')[];
}

export default function EventCategoryFilter({
  selectedCategory,
  onCategoryChange,
  categories,
}: EventCategoryFilterProps) {
  return (
    <div className="flex flex-wrap gap-2" role="tablist" aria-label="Event categories">
      {categories.map((category) => (
        <button
          key={category}
          role="tab"
          aria-selected={selectedCategory === category}
          onClick={() => onCategoryChange(category)}
          className={`px-4 py-2 text-sm font-medium rounded-xl transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 whitespace-nowrap ${
            selectedCategory === category
              ? 'bg-primary-600 text-white shadow-lg'
              : 'bg-white text-slate-600 border border-slate-200 hover:border-primary-300 hover:text-primary-600 hover:bg-primary-50'
          }`}
        >
          {category}
        </button>
      ))}
    </div>
  );
}