import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Application } from '@/types';
import { cn, stretchedLink, cardFocusRing } from '@/lib/utils';

interface ApplicationCardProps {
  application: Application;
}

export function ApplicationCard({ application }: ApplicationCardProps) {
  return (
    <article
      className={cn(
        'group relative flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary-200 hover:shadow-xl',
        cardFocusRing
      )}
    >
      <div className="relative h-48 overflow-hidden bg-slate-100">
        {/* Decorative: the heading below already names the card. */}
        <Image
          src={application.image}
          alt=""
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-heading text-lg font-bold text-primary-900 transition-colors group-hover:text-primary-700">
          <Link href={`/industries/${application.slug}`} className={stretchedLink}>
            {application.name}
          </Link>
        </h3>

        {/* The differentiator between one sector and the next. Same foam, but a
            different property is doing the work, which is what a buyer is
            actually scanning this grid for. */}
        {application.dominantConstraint && (
          <p className="mt-2 flex items-start gap-2 text-sm font-medium text-accent-dark">
            <span aria-hidden="true" className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent" />
            {application.dominantConstraint}
          </p>
        )}

        <p className="mt-3 line-clamp-2 flex-1 text-sm leading-relaxed text-slate-500">
          {application.summary ?? application.description}
        </p>

        <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
          <span className="text-xs text-slate-400">
            {application.linkedProductSlugs.length} product
            {application.linkedProductSlugs.length !== 1 ? 's' : ''}
          </span>
          <span
            aria-hidden="true"
            className="inline-flex items-center gap-1 text-sm font-semibold text-primary-600 transition-all group-hover:gap-2"
          >
            Explore <ArrowRight className="h-4 w-4" />
          </span>
        </div>
      </div>
    </article>
  );
}
