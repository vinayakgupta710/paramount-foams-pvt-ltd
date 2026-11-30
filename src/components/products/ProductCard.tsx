import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { Product } from '@/types';
import { categories } from '@/data/categories';
import { cn, stretchedLink, cardFocusRing } from '@/lib/utils';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const category = categories.find((c) => c.slug === product.category);

  return (
    <article
      className={cn(
        'group relative flex flex-col bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1',
        cardFocusRing
      )}
    >
      <div className="relative h-52 overflow-hidden bg-slate-100">
        {/* Decorative: the heading below already names the card. The product
            page gallery keeps the descriptive alt text. */}
        <Image
          src={product.image}
          alt=""
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
      </div>
      <div className="flex flex-1 flex-col p-5">
        {category && (
          <div className="mb-3">
            <Badge variant="primary">{category.name}</Badge>
          </div>
        )}
        <h3 className="font-heading font-bold text-primary-900 text-lg mb-2 group-hover:text-primary-700 transition-colors">
          <Link href={`/products/${product.category}/${product.slug}`} className={stretchedLink}>
            {product.name}
          </Link>
        </h3>
        <p className="text-slate-500 text-sm leading-relaxed mb-4 line-clamp-2 flex-1">
          {product.shortDescription}
        </p>
        <span
          aria-hidden="true"
          className="inline-flex items-center gap-1 text-primary-600 text-sm font-semibold group-hover:gap-2 transition-all"
        >
          View Details <ArrowRight className="w-4 h-4" />
        </span>
      </div>
    </article>
  );
}
