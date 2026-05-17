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
              ? cat.isInsulogy
                ? 'bg-accent-500 text-white shadow-md'
                : 'bg-primary-900 text-white shadow-md'
              : cat.isInsulogy
                ? 'bg-accent-50 text-accent-800 border border-accent-300 hover:bg-accent-100'
                : 'bg-white text-slate-600 border border-slate-200 hover:border-primary-300 hover:text-primary-700'
          )}
        >
          {cat.isInsulogy ? (
            <span className="flex items-center gap-1.5">
              <span className="text-accent-500">✦</span> Insulogy
            </span>
          ) : (
            cat.name
          )}
        </button>
      ))}
    </div>
  );
}
