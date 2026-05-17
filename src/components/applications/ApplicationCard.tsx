import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Application } from '@/types';
import { Badge } from '@/components/ui/Badge';

const INSULOGY_SLUG = 'insulation';

interface ApplicationCardProps {
  application: Application;
}

export function ApplicationCard({ application }: ApplicationCardProps) {
  return (
    <Link
      href={`/applications/${application.slug}`}
      className="group block bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
    >
      <div className="relative h-48 overflow-hidden bg-slate-100">
        <Image
          src={application.image}
          alt={application.name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary-900/60 to-transparent" />
        {application.slug === INSULOGY_SLUG && (
          <div className="absolute top-3 left-3">
            <span className="inline-flex items-center gap-1 bg-amber-400 text-amber-900 text-xs font-bold px-2.5 py-1 rounded-full shadow">
              ✦ Insulogy
            </span>
          </div>
        )}
      </div>
      <div className="p-5">
        {application.slug === INSULOGY_SLUG && (
          <Badge variant="insulogy" className="mb-2">✦ Insulogy</Badge>
        )}
        <h3 className="font-heading font-bold text-primary-900 text-lg mb-2 group-hover:text-primary-700 transition-colors">
          {application.name}
        </h3>
        <p className="text-slate-500 text-sm leading-relaxed mb-4 line-clamp-2">
          {application.description}
        </p>
        <div className="flex items-center justify-between">
          <span className="text-xs text-slate-400">
            {application.linkedProductSlugs.length} product{application.linkedProductSlugs.length !== 1 ? 's' : ''}
          </span>
          <span className="inline-flex items-center gap-1 text-primary-600 text-sm font-semibold group-hover:gap-2 transition-all">
            Explore <ArrowRight className="w-4 h-4" />
          </span>
        </div>
      </div>
    </Link>
  );
}
