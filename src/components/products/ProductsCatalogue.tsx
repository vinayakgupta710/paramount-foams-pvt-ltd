'use client';

import { useState } from 'react';
import { cn } from '@/lib/utils';
import { ProductGrid } from './ProductGrid';
import { products } from '@/data/products';
import { categories } from '@/data/categories';

type Segment = 'all' | 'industrial' | 'consumer';

const SEGMENTS: { id: Segment; label: string }[] = [
  { id: 'all', label: 'All products' },
  { id: 'industrial', label: 'Industrial & insulation' },
  { id: 'consumer', label: 'Consumer products' },
];

const industrial = products.filter((p) => p.audience !== 'consumer');
const consumer = products.filter((p) => p.audience === 'consumer');

/**
 * The catalogue, split by audience. Engineering buyers see the industrial
 * range first, grouped by category; finished retail mats sit in their own
 * section below so they do not dilute the B2B list.
 */
export function ProductsCatalogue() {
  const [segment, setSegment] = useState<Segment>('all');

  const industrialGroups = categories
    .map((cat) => ({ category: cat, products: industrial.filter((p) => p.category === cat.slug) }))
    .filter((g) => g.products.length > 0);

  return (
    <div>
      <div className="mb-10 flex flex-wrap justify-center gap-3" role="group" aria-label="Filter products">
        {SEGMENTS.map((s) => (
          <button
            key={s.id}
            type="button"
            aria-pressed={segment === s.id}
            onClick={() => setSegment(s.id)}
            className={cn(
              'px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-200',
              segment === s.id
                ? 'bg-primary-900 text-white shadow-md'
                : 'bg-white text-slate-600 border border-slate-200 hover:border-primary-300 hover:text-primary-700'
            )}
          >
            {s.label}
          </button>
        ))}
      </div>

      <div className="space-y-16">
        {segment !== 'consumer' &&
          industrialGroups.map(({ category, products: groupProducts }) => (
            <div key={category.slug}>
              <div className="mb-6 pb-3 border-b border-slate-200">
                <h2 className="font-heading text-xl font-bold text-primary-900">
                  {category.slug === 'sports-fitness' ? 'Sports infrastructure' : category.name}
                </h2>
                {category.slug !== 'sports-fitness' && (
                  <p className="text-slate-500 text-sm mt-1">{category.description}</p>
                )}
              </div>
              <ProductGrid products={groupProducts} />
            </div>
          ))}

        {segment !== 'industrial' && (
          <div>
            <div className="mb-6 pb-3 border-b border-slate-200">
              <h2 className="font-heading text-xl font-bold text-primary-900">Consumer products</h2>
              <p className="text-slate-500 text-sm mt-1">
                Finished XPE foam mats and covers for retail, leisure, and the home, supplied
                wholesale and OEM with custom printing and colours.
              </p>
            </div>
            <ProductGrid products={consumer} />
          </div>
        )}
      </div>
    </div>
  );
}
