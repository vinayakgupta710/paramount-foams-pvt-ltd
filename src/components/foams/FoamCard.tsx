import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Foam } from '@/types';
import { FoamPlaceholder } from './FoamPlaceholder';

interface FoamCardProps {
  foam: Foam;
}

export function FoamCard({ foam }: FoamCardProps) {
  return (
    <Link
      href={`/foams/${foam.slug}`}
      className="group block bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
    >
      <div className="relative h-48 overflow-hidden">
        {foam.image ? (
          <Image
            src={foam.image}
            alt={foam.name}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          />
        ) : (
          <FoamPlaceholder foam={foam} variant="card" />
        )}
      </div>
      <div className="p-5">
        <h3 className="font-heading font-bold text-primary-900 text-lg mb-2 group-hover:text-primary-700 transition-colors">
          {foam.name}
        </h3>
        <p className="text-slate-500 text-sm leading-relaxed mb-4 line-clamp-2">
          {foam.shortDescription}
        </p>
        <div className="flex items-center justify-between">
          <span className="text-xs text-slate-400">
            {foam.applications.length} application{foam.applications.length !== 1 ? 's' : ''}
          </span>
          <span className="inline-flex items-center gap-1 text-primary-600 text-sm font-semibold group-hover:gap-2 transition-all">
            Explore <ArrowRight className="w-4 h-4" />
          </span>
        </div>
      </div>
    </Link>
  );
}
