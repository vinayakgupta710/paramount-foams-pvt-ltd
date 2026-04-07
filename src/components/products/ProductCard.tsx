import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { Product } from '@/types';
import { categories } from '@/data/categories';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const category = categories.find((c) => c.slug === product.category);

  return (
    <Link
      href={`/products/${product.category}/${product.slug}`}
      className="group block bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
    >
      <div className="relative h-52 overflow-hidden bg-slate-100">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
      </div>
      <div className="p-5">
        <div className="flex flex-wrap gap-2 mb-3">
          {category?.isInsulogy && (
            <Badge variant="insulogy">✦ Insulogy</Badge>
          )}
          {category && (
            <Badge variant="primary">{category.name}</Badge>
          )}
        </div>
        <h3 className="font-heading font-bold text-primary-900 text-lg mb-2 group-hover:text-primary-700 transition-colors">
          {product.name}
        </h3>
        <p className="text-slate-500 text-sm leading-relaxed mb-4 line-clamp-2">
          {product.shortDescription}
        </p>
        <span className="inline-flex items-center gap-1 text-primary-600 text-sm font-semibold group-hover:gap-2 transition-all">
          View Details <ArrowRight className="w-4 h-4" />
        </span>
      </div>
    </Link>
  );
}
