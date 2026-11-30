'use client';

import Link from 'next/link';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { X, FileDown, GitCompare, RotateCcw, ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { products } from '@/data/products';
import {
  SPEC_MATRIX,
  FIRE_LABELS,
  LAMINATION_LABELS,
  formatRange,
  type FireTag,
  type LaminationTag,
  type MatrixEntry,
} from '@/data/specMatrix';
import { quoteHref } from '@/lib/contact';
import { trackEvent } from '@/lib/analytics';

const MAX_COMPARE = 3;

const DENSITY_BANDS = [
  { id: 'any', label: 'Any', min: 0, max: Infinity },
  { id: 'low', label: 'Low, under 40', min: 0, max: 40 },
  { id: 'mid', label: 'Medium, 40 to 100', min: 40, max: 100 },
  { id: 'high', label: 'High, over 100', min: 100, max: Infinity },
] as const;

const TEMP_OPTIONS = [
  { id: 0, label: 'Any' },
  { id: 80, label: '80 °C or more' },
  { id: 100, label: '100 °C or more' },
  { id: 115, label: '115 °C or more' },
] as const;

type DensityBand = (typeof DENSITY_BANDS)[number]['id'];

interface Filters {
  density: DensityBand;
  thickness: string;
  temp: number;
  fire: FireTag[];
  cell: 'any' | 'closed' | 'open';
  laminations: LaminationTag[];
}

const DEFAULT_FILTERS: Filters = { density: 'any', thickness: '', temp: 0, fire: [], cell: 'any', laminations: [] };

function productFor(entry: MatrixEntry) {
  return products.find((p) => p.slug === entry.slug)!;
}

function matches(entry: MatrixEntry, f: Filters): boolean {
  const band = DENSITY_BANDS.find((b) => b.id === f.density)!;
  if (entry.densityMax < band.min || entry.densityMin > band.max) return false;
  const t = parseFloat(f.thickness);
  if (!Number.isNaN(t)) {
    if (entry.thicknessMin === undefined || entry.thicknessMax === undefined) return false;
    if (t < entry.thicknessMin || t > entry.thicknessMax) return false;
  }
  if (f.temp > 0 && (entry.tempMax === undefined || entry.tempMax < f.temp)) return false;
  if (f.fire.length > 0 && !f.fire.some((tag) => entry.fire.includes(tag))) return false;
  if (f.cell !== 'any' && entry.cell !== f.cell) return false;
  if (!f.laminations.every((l) => entry.laminations.includes(l))) return false;
  return true;
}

/** Rows of the side-by-side comparison, in display order. */
const COMPARE_ROWS: { label: string; value: (e: MatrixEntry) => string }[] = [
  { label: 'Density', value: (e) => formatRange(e.densityMin, e.densityMax, 'kg/m³') },
  { label: 'Thickness', value: (e) => e.thicknessLabel ?? formatRange(e.thicknessMin, e.thicknessMax, 'mm') },
  { label: 'Maximum width', value: (e) => (e.widthMax ? `${e.widthMax} mm` : 'On request') },
  { label: 'Thermal conductivity', value: (e) => e.conductivity ?? 'On request' },
  {
    label: 'Operating temperature',
    value: (e) =>
      e.tempMin === undefined || e.tempMax === undefined
        ? 'On request'
        : `${e.tempMin} °C to +${e.tempMax} °C${e.tempNote ? ` (${e.tempNote})` : ''}`,
  },
  { label: 'Fire rating', value: (e) => (e.fire.length ? e.fire.map((t) => FIRE_LABELS[t]).join(', ') : 'On request') },
  { label: 'Cell structure', value: (e) => (e.cell === 'closed' ? 'Closed cell' : 'Open cell') },
  {
    label: 'Lamination',
    value: (e) => (e.laminations.length ? e.laminations.map((l) => LAMINATION_LABELS[l]).join(', ') : 'On request'),
  },
];

function Chip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={cn(
        'rounded-full border px-3 py-1.5 text-xs font-medium transition-colors',
        active
          ? 'border-primary-900 bg-primary-900 text-white'
          : 'border-slate-200 bg-white text-slate-600 hover:border-primary-300 hover:text-primary-800'
      )}
    >
      {children}
    </button>
  );
}

function toggle<T>(list: T[], value: T): T[] {
  return list.includes(value) ? list.filter((v) => v !== value) : [...list, value];
}

function CompareModal({ entries, onClose }: { entries: MatrixEntry[]; onClose: () => void }) {
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const { overflow } = document.body.style;
    document.body.style.overflow = 'hidden';
    headingRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = overflow;
      document.removeEventListener('keydown', onKey);
      document.body.classList.remove('print-compare');
    };
  }, [onClose]);

  function printComparison() {
    trackEvent('datasheet_download', { method: 'comparison_pdf', products: entries.map((e) => e.slug).join(',') });
    document.body.classList.add('print-compare');
    const done = () => {
      document.body.classList.remove('print-compare');
      window.removeEventListener('afterprint', done);
    };
    window.addEventListener('afterprint', done);
    window.print();
  }

  const names = entries.map((e) => productFor(e).name);

  return (
    <div className="fixed inset-0 z-[60] flex items-end justify-center sm:items-center sm:p-6">
      <button
        type="button"
        aria-label="Close comparison"
        onClick={onClose}
        className="absolute inset-0 h-full w-full cursor-default bg-slate-900/50 backdrop-blur-sm print:hidden"
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="compare-title"
        className="print-compare-area relative flex max-h-[92vh] w-full max-w-5xl flex-col rounded-t-2xl bg-white shadow-2xl sm:rounded-2xl print:max-h-none"
      >
        <div className="flex items-start justify-between gap-4 border-b border-slate-100 px-6 py-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-accent-dark">
              Paramount Foams spec comparison
            </p>
            <h2
              id="compare-title"
              ref={headingRef}
              tabIndex={-1}
              className="mt-1 font-heading text-xl font-bold text-primary-900 focus:outline-none"
            >
              {names.join(' vs ')}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 print:hidden"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="overflow-auto px-6 py-5 print:overflow-visible">
          <table className="w-full min-w-[560px] border-collapse text-sm">
            <thead>
              <tr>
                <th scope="col" className="w-1/5 border-b border-slate-200 py-3 pr-4 text-left text-xs font-semibold uppercase tracking-widest text-slate-500">
                  Property
                </th>
                {entries.map((e) => (
                  <th key={e.slug} scope="col" className="border-b border-slate-200 px-3 py-3 text-left font-heading font-semibold text-primary-900">
                    <Link href={`/products/${productFor(e).category}/${e.slug}`} className="hover:underline">
                      {productFor(e).name}
                    </Link>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {COMPARE_ROWS.map((row, i) => (
                <tr key={row.label} className={i % 2 ? 'bg-slate-50' : 'bg-white'}>
                  <th scope="row" className="py-3 pr-4 text-left font-medium text-slate-600">
                    {row.label}
                  </th>
                  {entries.map((e) => (
                    <td key={e.slug} className="px-3 py-3 align-top text-slate-800">
                      {row.value(e)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mt-4 text-xs text-slate-500">
            Typical values from each product&apos;s published specification. Confirm the grade and
            test report for your project with our team. foamparamount.com, +91 92170 02767.
          </p>
        </div>

        <div className="flex flex-col gap-3 border-t border-slate-100 px-6 py-4 sm:flex-row sm:justify-end print:hidden">
          <button
            type="button"
            onClick={printComparison}
            className="inline-flex items-center justify-center gap-2 rounded-lg border-2 border-primary px-5 py-2.5 text-sm font-semibold text-primary hover:bg-primary hover:text-white"
          >
            <FileDown className="h-4 w-4" aria-hidden="true" /> Download comparison PDF
          </button>
          <Link
            href={quoteHref({ product: entries[0].slug, notes: `Comparing: ${names.join(', ')}` })}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-white hover:bg-accent-dark"
          >
            Request a quote <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}

/**
 * Engineering spec matrix for the industrial range: filter by density,
 * thickness, temperature, fire rating, cell structure, and lamination, then
 * tick up to three grades for a side-by-side comparison.
 */
export function SpecMatrix() {
  const [filters, setFilters] = useState<Filters>(DEFAULT_FILTERS);
  const [selected, setSelected] = useState<string[]>([]);
  const [comparing, setComparing] = useState(false);
  const closeCompare = useCallback(() => setComparing(false), []);

  const results = useMemo(() => SPEC_MATRIX.filter((e) => matches(e, filters)), [filters]);
  const selectedEntries = SPEC_MATRIX.filter((e) => selected.includes(e.slug));
  const isFiltered = JSON.stringify(filters) !== JSON.stringify(DEFAULT_FILTERS);

  function toggleSelect(slug: string) {
    setSelected((list) => {
      if (list.includes(slug)) return list.filter((s) => s !== slug);
      if (list.length >= MAX_COMPARE) return list;
      return [...list, slug];
    });
  }

  return (
    <div id="spec-matrix" className="scroll-mt-28">
      {/* Filters */}
      <div className="grid grid-cols-1 gap-6 rounded-2xl border border-slate-200 bg-white p-6 md:grid-cols-2 xl:grid-cols-3">
        <fieldset>
          <legend className="mb-2 text-xs font-semibold uppercase tracking-widest text-slate-500">Density (kg/m³)</legend>
          <div className="flex flex-wrap gap-2">
            {DENSITY_BANDS.map((b) => (
              <Chip key={b.id} active={filters.density === b.id} onClick={() => setFilters({ ...filters, density: b.id })}>
                {b.label}
              </Chip>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend className="mb-2 text-xs font-semibold uppercase tracking-widest text-slate-500">Operating temperature</legend>
          <div className="flex flex-wrap gap-2">
            {TEMP_OPTIONS.map((t) => (
              <Chip key={t.id} active={filters.temp === t.id} onClick={() => setFilters({ ...filters, temp: t.id })}>
                {t.label}
              </Chip>
            ))}
          </div>
        </fieldset>

        <div>
          <label htmlFor="matrix-thickness" className="mb-2 block text-xs font-semibold uppercase tracking-widest text-slate-500">
            Thickness needed (mm)
          </label>
          <input
            id="matrix-thickness"
            inputMode="decimal"
            value={filters.thickness}
            onChange={(e) => setFilters({ ...filters, thickness: e.target.value })}
            placeholder="e.g. 10"
            className="w-40 rounded-xl border border-slate-200 px-3.5 py-2 text-sm focus:border-transparent focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
        </div>

        <fieldset>
          <legend className="mb-2 text-xs font-semibold uppercase tracking-widest text-slate-500">Fire rating</legend>
          <div className="flex flex-wrap gap-2">
            {(Object.keys(FIRE_LABELS) as FireTag[]).map((tag) => (
              <Chip key={tag} active={filters.fire.includes(tag)} onClick={() => setFilters({ ...filters, fire: toggle(filters.fire, tag) })}>
                {FIRE_LABELS[tag]}
              </Chip>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend className="mb-2 text-xs font-semibold uppercase tracking-widest text-slate-500">Cell structure</legend>
          <div className="flex flex-wrap gap-2">
            {(['any', 'closed', 'open'] as const).map((c) => (
              <Chip key={c} active={filters.cell === c} onClick={() => setFilters({ ...filters, cell: c })}>
                {c === 'any' ? 'Any' : c === 'closed' ? 'Closed cell' : 'Open cell'}
              </Chip>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend className="mb-2 text-xs font-semibold uppercase tracking-widest text-slate-500">Lamination</legend>
          <div className="flex flex-wrap gap-2">
            {(Object.keys(LAMINATION_LABELS) as LaminationTag[]).map((tag) => (
              <Chip
                key={tag}
                active={filters.laminations.includes(tag)}
                onClick={() => setFilters({ ...filters, laminations: toggle(filters.laminations, tag) })}
              >
                {LAMINATION_LABELS[tag]}
              </Chip>
            ))}
          </div>
        </fieldset>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-sm">
        <p className="text-slate-600" aria-live="polite">
          {results.length} of {SPEC_MATRIX.length} industrial grades match.
          <span className="ml-1 text-slate-500">Tick up to {MAX_COMPARE} to compare.</span>
        </p>
        {isFiltered && (
          <button
            type="button"
            onClick={() => setFilters(DEFAULT_FILTERS)}
            className="inline-flex items-center gap-1.5 font-semibold text-primary-600 hover:text-primary-800"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" /> Clear filters
          </button>
        )}
      </div>

      {/* Results */}
      <div className="mt-4 overflow-x-auto rounded-2xl border border-slate-200 bg-white">
        <table className="w-full min-w-[900px] border-collapse text-sm">
          <caption className="sr-only">Industrial foam grades matching the selected filters</caption>
          <thead className="bg-primary-900 text-left text-white">
            <tr>
              <th scope="col" className="w-12 px-4 py-3">
                <span className="sr-only">Compare</span>
              </th>
              <th scope="col" className="px-4 py-3 font-semibold">Product</th>
              <th scope="col" className="px-4 py-3 font-semibold">Density (kg/m³)</th>
              <th scope="col" className="px-4 py-3 font-semibold">Thickness</th>
              <th scope="col" className="px-4 py-3 font-semibold">Temperature</th>
              <th scope="col" className="px-4 py-3 font-semibold">Fire rating</th>
              <th scope="col" className="px-4 py-3 font-semibold">Cell</th>
              <th scope="col" className="px-4 py-3 font-semibold">Lamination</th>
            </tr>
          </thead>
          <tbody>
            {results.map((e, i) => {
              const p = productFor(e);
              const checked = selected.includes(e.slug);
              const disabled = !checked && selected.length >= MAX_COMPARE;
              return (
                <tr key={e.slug} className={cn(i % 2 ? 'bg-slate-50' : 'bg-white', checked && 'bg-primary-50')}>
                  <td className="px-4 py-3">
                    <input
                      type="checkbox"
                      checked={checked}
                      disabled={disabled}
                      onChange={() => toggleSelect(e.slug)}
                      aria-label={`Compare ${p.name}`}
                      className="h-4 w-4 accent-primary-700 disabled:opacity-40"
                    />
                  </td>
                  <th scope="row" className="px-4 py-3 text-left font-semibold text-primary-900">
                    <Link href={`/products/${p.category}/${p.slug}`} className="hover:text-primary-600 hover:underline">
                      {p.name}
                    </Link>
                  </th>
                  <td className="whitespace-nowrap px-4 py-3 text-slate-700">{formatRange(e.densityMin, e.densityMax)}</td>
                  <td className="px-4 py-3 text-slate-700">{e.thicknessLabel ?? formatRange(e.thicknessMin, e.thicknessMax, 'mm')}</td>
                  <td className="whitespace-nowrap px-4 py-3 text-slate-700">
                    {e.tempMax === undefined ? 'On request' : `${e.tempMin} to +${e.tempMax} °C`}
                  </td>
                  <td className="px-4 py-3 text-slate-700">{e.fire.length ? e.fire.map((t) => FIRE_LABELS[t]).join(', ') : 'On request'}</td>
                  <td className="px-4 py-3 text-slate-700">{e.cell === 'closed' ? 'Closed' : 'Open'}</td>
                  <td className="px-4 py-3 text-slate-700">
                    {e.laminations.length ? e.laminations.map((l) => LAMINATION_LABELS[l]).join(', ') : 'On request'}
                  </td>
                </tr>
              );
            })}
            {results.length === 0 && (
              <tr>
                <td colSpan={8} className="px-4 py-10 text-center text-slate-500">
                  No standard grade matches every filter. Clear one, or{' '}
                  <Link href={quoteHref({ notes: 'Spec matrix: no standard grade matched my filters.' })} className="font-semibold text-primary-600 underline">
                    send us the specification
                  </Link>{' '}
                  and we will tell you what we can make.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Sticky comparison bar. Sits above the mobile Call / Quote bar. */}
      {selected.length > 0 && (
        <div className="fixed inset-x-4 bottom-20 z-40 mx-auto flex max-w-2xl items-center justify-between gap-3 rounded-2xl bg-primary-900 px-5 py-3 text-white shadow-2xl lg:bottom-6 print:hidden">
          <p className="min-w-0 truncate text-sm">
            <span className="font-semibold">{selected.length} selected:</span>{' '}
            {selectedEntries.map((e) => productFor(e).name).join(', ')}
          </p>
          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => setSelected([])}
              className="rounded-lg px-3 py-2 text-xs font-semibold text-primary-200 hover:text-white"
            >
              Clear
            </button>
            <button
              type="button"
              disabled={selected.length < 2}
              onClick={() => setComparing(true)}
              className="inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-white hover:bg-accent-dark disabled:cursor-not-allowed disabled:opacity-60"
            >
              <GitCompare className="h-4 w-4" aria-hidden="true" />
              {selected.length < 2 ? 'Pick one more' : 'Compare'}
            </button>
          </div>
        </div>
      )}

      {comparing && selectedEntries.length >= 2 && (
        <CompareModal entries={selectedEntries} onClose={closeCompare} />
      )}
    </div>
  );
}
