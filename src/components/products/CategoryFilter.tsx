'use client';

import { cn } from '@/lib/utils';
import { categories } from '@/data/categories';
import { CategorySlug } from '@/types';

interface CategoryFilterProps {
  selected: CategorySlug | 'all';
  onChange: (value: CategorySlug | 'all') => void;
}

export function CategoryFilter({ selected, onChange }: CategoryFilterProps) {
  return (
    <div className="flex flex-wrap gap-3 justify-center">
      <button
        onClick={() => onChange('all')}
        className={cn(
          'px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-200',
          selected === 'all'
            ? 'bg-primary-900 text-white shadow-md'
            : 'bg-white text-slate-600 border border-slate-200 hover:border-primary-300 hover:text-primary-700'
        )}
      >
        All Products
      </button>
      {categories.map((cat) => (
        <button
          key={cat.slug}
          onClick={() => onChange(cat.slug)}
          className={cn(
            'px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-200',
            selected === cat.slug
              ? 'bg-primary-900 text-white shadow-md'
              : 'bg-white text-slate-600 border border-slate-200 hover:border-primary-300 hover:text-primary-700'
          )}
        >
          {cat.name}
        </button>
      ))}
    </div>
  );
}
