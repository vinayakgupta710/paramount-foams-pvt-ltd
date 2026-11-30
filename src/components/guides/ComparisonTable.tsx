import { CheckCircle } from 'lucide-react';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { GuideComparison } from '@/types';

interface ComparisonTableProps {
  comparison: GuideComparison;
}

// Table styling follows ParameterTable on the product pages; the two
// "choose when" cards follow the comparison block on the applications pages.
// Both lists use a tick: the point of these pages is that each material is
// the right answer somewhere, not that one side is all crosses.
//
// Labels are stored mid-sentence ("thermocol (EPS)", "XLPE foam") so they read
// correctly inside "Choose ... when"; the table headers capitalise the first
// letter in CSS.
export function ComparisonTable({ comparison }: ComparisonTableProps) {
  const { ourLabel, theirLabel, rows, chooseOurs, chooseTheirs } = comparison;

  return (
    <div className="space-y-10">
      {/* Phones get one stacked card per property instead of the table. A
          sideways-scrolling table hides the second material's column, which on
          a comparison page is the column the reader came for. */}
      <ScrollReveal className="md:hidden">
        <div className="divide-y divide-slate-200 overflow-hidden rounded-xl border border-slate-200 bg-white">
          {rows.map((row) => (
            <div key={row.label} className="p-4">
              <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-slate-500">
                {row.label}
              </p>
              <dl className="space-y-2 text-sm">
                <div className="flex gap-3">
                  <dt className="w-24 shrink-0 font-semibold text-primary-900 first-letter:uppercase">{ourLabel}</dt>
                  <dd className="font-semibold text-primary-900">{row.ours}</dd>
                </div>
                <div className="flex gap-3">
                  <dt className="w-24 shrink-0 text-slate-500 first-letter:uppercase">{theirLabel}</dt>
                  <dd className="text-slate-600">{row.theirs}</dd>
                </div>
              </dl>
            </div>
          ))}
        </div>
      </ScrollReveal>

      <ScrollReveal className="hidden md:block">
        <div className="overflow-x-auto rounded-xl border border-slate-200">
          <table className="w-full min-w-[640px] border-collapse text-sm">
            <thead>
              <tr className="bg-primary-900 text-white">
                <th scope="col" className="w-1/4 border-r border-primary-800 px-4 py-3 text-left font-semibold">
                  <span className="sr-only">Property</span>
                </th>
                <th scope="col" className="border-r border-primary-800 px-4 py-3 text-left font-semibold first-letter:uppercase">
                  {ourLabel}
                </th>
                <th scope="col" className="px-4 py-3 text-left font-semibold first-letter:uppercase">
                  {theirLabel}
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row, i) => (
                <tr key={row.label} className={i % 2 === 0 ? 'bg-white' : 'bg-slate-50'}>
                  <th scope="row" className="border-r border-slate-200 px-4 py-3 text-left font-medium text-slate-600">
                    {row.label}
                  </th>
                  <td className="border-r border-slate-200 px-4 py-3 font-semibold text-primary-900">
                    {row.ours}
                  </td>
                  <td className="px-4 py-3 text-slate-600">{row.theirs}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </ScrollReveal>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <ScrollReveal>
          <div className="h-full rounded-2xl border border-slate-200 bg-surface p-6">
            <h3 className="mb-5 font-heading text-lg font-semibold text-slate-600">
              Choose {theirLabel} when
            </h3>
            <ul className="space-y-4">
              {chooseTheirs.map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-slate-400" />
                  <span className="text-sm text-slate-600">{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </ScrollReveal>
        <ScrollReveal delay={0.1}>
          <div className="h-full rounded-2xl border-2 border-primary-200 bg-primary-50/40 p-6">
            <h3 className="mb-5 font-heading text-lg font-semibold text-primary-900">
              Choose {ourLabel} when
            </h3>
            <ul className="space-y-4">
              {chooseOurs.map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-primary-600" />
                  <span className="text-sm font-medium text-slate-700">{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </ScrollReveal>
      </div>
    </div>
  );
}
