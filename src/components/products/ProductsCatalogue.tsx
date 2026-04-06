'use client';

import { useState } from 'react';
import { CategoryFilter } from './CategoryFilter';
import { ProductGrid } from './ProductGrid';
import { products } from '@/data/products';
import { CategorySlug } from '@/types';

interface ProductsCatalogueProps {
  initialCategory?: CategorySlug | 'all';
}

export function ProductsCatalogue({ initialCategory = 'all' }: ProductsCatalogueProps) {
  const [selected, setSelected] = useState<CategorySlug | 'all'>(initialCategory);

  const filtered =
    selected === 'all' ? products : products.filter((p) => p.category === selected);

  return (
    <div>
      <div className="mb-10">
        <CategoryFilter selected={selected} onChange={setSelected} />
      </div>
      <ProductGrid products={filtered} />
    </div>
  );
}
