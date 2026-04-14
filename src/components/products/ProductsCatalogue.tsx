'use client';

import { useState } from 'react';
import { CategoryFilter } from './CategoryFilter';
import { ProductGrid } from './ProductGrid';
import { products } from '@/data/products';
import { categories } from '@/data/categories';
import { CategorySlug } from '@/types';

interface ProductsCatalogueProps {
  initialCategory?: CategorySlug | 'all';
}

export function ProductsCatalogue({ initialCategory = 'all' }: ProductsCatalogueProps) {
  const [selected, setSelected] = useState<CategorySlug | 'all'>(initialCategory);

  if (selected !== 'all') {
    const filtered = products.filter((p) => p.category === selected);
    return (
      <div>
        <div className="mb-10">
          <CategoryFilter selected={selected} onChange={setSelected} />
        </div>
        <ProductGrid products={filtered} />
      </div>
    );
  }

  // Group products by category, preserving category order and skipping empty ones
  const groups = categories
    .map((cat) => ({
      category: cat,
      products: products.filter((p) => p.category === cat.slug),
    }))
    .filter((g) => g.products.length > 0);

  return (
    <div>
      <div className="mb-10">
        <CategoryFilter selected={selected} onChange={setSelected} />
      </div>
      <div className="space-y-16">
        {groups.map(({ category, products: groupProducts }) => (
          <div key={category.slug}>
            <div className="mb-6 pb-3 border-b border-slate-200">
              <h2 className="font-heading text-xl font-bold text-primary-900">{category.name}</h2>
              <p className="text-slate-500 text-sm mt-1">{category.description}</p>
            </div>
            <ProductGrid products={groupProducts} />
          </div>
        ))}
      </div>
    </div>
  );
}
