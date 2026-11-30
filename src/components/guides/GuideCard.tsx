import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Guide } from '@/types';
import { cn, stretchedLink, cardFocusRing } from '@/lib/utils';

interface GuideCardProps {
  guide: Guide;
}

export const GUIDE_KIND_LABEL: Record<Guide['kind'], string> = {
  problem: 'Insulation guide',
  comparison: 'Material comparison',
};

// Same shape as ApplicationCard so the guides hub reads as part of the site
// rather than a bolted-on blog.
export function GuideCard({ guide }: GuideCardProps) {
  return (
    <article
      className={cn(
        'group relative flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary-200 hover:shadow-xl',
        cardFocusRing
      )}
    >
      <div className="relative h-48 overflow-hidden bg-slate-100">
        <Image
          src={guide.image}
          alt=""
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
      </div>

      <div className="flex flex-1 flex-col p-5">
        <p className="flex items-start gap-2 text-sm font-medium text-accent-dark">
          <span aria-hidden="true" className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent" />
          {GUIDE_KIND_LABEL[guide.kind]}
        </p>

        <h3 className="mt-2 font-heading text-lg font-bold text-primary-900 transition-colors group-hover:text-primary-700">
          <Link href={`/guides/${guide.slug}`} className={stretchedLink}>
            {guide.title}
          </Link>
        </h3>

        <p className="mt-3 line-clamp-3 flex-1 text-sm leading-relaxed text-slate-500">
          {guide.description}
        </p>

        <div className="mt-5 flex items-center justify-end border-t border-slate-100 pt-4">
          <span
            aria-hidden="true"
            className="inline-flex items-center gap-1 text-sm font-semibold text-primary-600 transition-all group-hover:gap-2"
          >
            Read the guide <ArrowRight className="h-4 w-4" />
          </span>
        </div>
      </div>
    </article>
  );
}
