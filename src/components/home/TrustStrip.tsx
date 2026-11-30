import Link from 'next/link';
import { ShieldCheck, Flame, FlaskConical, Leaf, BadgeCheck } from 'lucide-react';
import { Container } from '@/components/layout/Container';
import { products } from '@/data/products';

// Every figure and badge here is taken from the site's own data or from the
// NABL test reports summarised on /quality. Nothing is rounded up.
//
// Deliberately NOT shown until there is evidence to back them: ISO
// certification, UL 94, BIS, annual production capacity, number of clients
// served, and client logos. A B2B buyer who checks one unsupported claim
// stops trusting all of them. Add them here once the certificates or figures
// are in hand (see the commented-out StatsBar and TrustedBySection for the
// old placeholders, which were never verified).
const metrics = [
  { value: '2000', label: 'Incorporated, among the first XLPE makers in India' },
  { value: `${products.length}`, label: 'Grades and formats in production' },
  { value: '0.15 to 100 mm', label: 'Thickness range, single layer to laminated' },
  { value: '2400 mm', label: 'Widest roll, IXPE' },
];

const standards = [
  { icon: Flame, label: 'BS 476 Part 6, Class O' },
  { icon: Flame, label: 'BS 476 Part 7, Class 1' },
  { icon: ShieldCheck, label: 'RoHS (EU) 2015/863' },
  { icon: FlaskConical, label: 'NABL-accredited test reports' },
  { icon: Leaf, label: 'CFC and HCFC free' },
  { icon: BadgeCheck, label: 'Make in India' },
];

export function TrustStrip() {
  return (
    <section aria-label="Company facts and test standards" className="border-b border-slate-100 bg-white">
      <Container size="content" className="py-10">
        <ul className="grid grid-cols-2 gap-6 lg:grid-cols-4">
          {metrics.map((m) => (
            <li key={m.label} className="text-center lg:text-left">
              <p className="font-heading text-2xl font-bold text-primary-900 md:text-3xl">{m.value}</p>
              <p className="mt-1 text-xs leading-snug text-slate-500 md:text-sm">{m.label}</p>
            </li>
          ))}
        </ul>

        <div className="mt-8 flex flex-col items-center gap-4 border-t border-slate-100 pt-6 lg:flex-row lg:justify-between">
          <ul className="flex flex-wrap justify-center gap-2 lg:justify-start">
            {standards.map(({ icon: Icon, label }) => (
              <li
                key={label}
                className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-surface px-3 py-1.5 text-xs font-medium text-slate-700"
              >
                <Icon className="h-3.5 w-3.5 text-primary-600" aria-hidden="true" />
                {label}
              </li>
            ))}
          </ul>
          <Link
            href="/quality"
            className="shrink-0 text-sm font-semibold text-primary-600 hover:text-primary-800"
          >
            See the test results
          </Link>
        </div>
      </Container>
    </section>
  );
}
