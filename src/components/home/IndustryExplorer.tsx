'use client';

import Link from 'next/link';
import { useState } from 'react';
import { ArrowRight, FileDown, CheckCircle } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Container } from '@/components/layout/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { products } from '@/data/products';

// Interactive cutaway of a PEB warehouse with HVAC. Each numbered hotspot
// highlights where a Paramount foam goes and links to that product. Benefits
// are restated from the product and industry pages, not new claims.

type SpotId = 'roof' | 'duct' | 'pipes' | 'wall' | 'floor' | 'packaging';

interface Spot {
  id: SpotId;
  n: number;
  title: string;
  /** Hotspot centre, as a percentage of the 960 x 520 drawing. */
  x: number;
  y: number;
  productSlugs: string[];
  industry: { href: string; label: string };
  benefits: string[];
}

const SPOTS: Spot[] = [
  {
    id: 'roof',
    n: 1,
    title: 'Roof under-deck insulation',
    x: 31,
    y: 30,
    productSlugs: ['peb-roof-insulation-foam', 'oxide-acetete-foam'],
    industry: { href: '/industries/peb', label: 'PEB & Metal Buildings' },
    benefits: [
      'Foil facing reflects up to 95% of the radiant heat coming through the metal sheet',
      'Closed-cell core and foil form a vapour barrier, so the deck does not drip condensation',
      'Damps rain drumming on the roof sheet',
    ],
  },
  {
    id: 'duct',
    n: 2,
    title: 'HVAC ductwork',
    x: 58,
    y: 48,
    productSlugs: ['peb-roof-insulation-foam', 'oxide-acetete-foam'],
    industry: { href: '/industries/hvac', label: 'HVAC Systems' },
    benefits: [
      'Self-adhesive grades go onto sheet-metal ducts in a single step',
      'Keeps chilled-air ducts from sweating and dripping',
      'Reduces duct-borne noise and rumble',
    ],
  },
  {
    id: 'pipes',
    n: 3,
    title: 'AC and chilled water pipes',
    x: 79,
    y: 59.5,
    productSlugs: ['xpe-foam-tube-for-insulation', 'pipe-insulation-foam'],
    industry: { href: '/industries/hvac', label: 'HVAC Systems' },
    benefits: [
      'Thermal conductivity of 0.0314 W/m·K at 23 °C',
      'Water vapour resistance factor of 12805 for chilled and refrigerant lines',
      'Class O (BS 476 Part 6) and Class 1 (BS 476 Part 7) fire rated',
    ],
  },
  {
    id: 'wall',
    n: 4,
    title: 'Wall and cladding insulation',
    x: 13.3,
    y: 63,
    productSlugs: ['xpe-foam'],
    industry: { href: '/industries/construction', label: 'Construction' },
    benefits: [
      'Cuts heat transmission through the wall cladding',
      'One closed-cell layer insulates and deadens sound together',
      'Thermal conductivity from 0.034 W/m·K',
    ],
  },
  {
    id: 'floor',
    n: 5,
    title: 'Floor underlayment',
    x: 50,
    y: 81,
    productSlugs: ['ixpe-foam'],
    industry: { href: '/industries/construction', label: 'Construction' },
    benefits: [
      'IXPE is the preferred grade for flooring underlayment',
      'Waterproof and moisture-proof under the finished floor',
      'Absorbs impact and reduces footfall noise',
    ],
  },
  {
    id: 'packaging',
    n: 6,
    title: 'Packaging and ESD protection',
    x: 31,
    y: 68,
    productSlugs: ['ixpe-foam', 'ultra-thin-ixpe-foam'],
    industry: { href: '/industries/packaging-oem', label: 'Packaging' },
    benefits: [
      'Shock-absorbing closed-cell foam for fragile and high-value goods',
      'Die-cut or moulded into inserts and cap gaskets',
      'Conductive IXPE grade for static-sensitive electronics',
    ],
  },
];

const IDLE = '#cbd5e1';
const ACTIVE = '#f59e0b';

function CutawayDrawing({ active }: { active: SpotId }) {
  const hl = (id: SpotId, idle = IDLE) => (active === id ? ACTIVE : idle);
  return (
    <svg viewBox="0 0 960 520" className="block h-auto w-full" aria-hidden="true">
      <defs>
        <marker id="ie-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 z" fill="#f59e0b" />
        </marker>
      </defs>

      {/* Sun and radiant heat */}
      <circle cx="70" cy="64" r="28" fill="#fde68a" />
      <line x1="98" y1="84" x2="190" y2="160" stroke="#f59e0b" strokeWidth="2.5" strokeDasharray="6 5" markerEnd="url(#ie-arrow)" />
      <line x1="104" y1="64" x2="250" y2="138" stroke="#f59e0b" strokeWidth="2.5" strokeDasharray="6 5" markerEnd="url(#ie-arrow)" />
      <text x="118" y="40" fontSize="14" fill="#b45309" fontWeight="600">Radiant heat</text>

      {/* Ground */}
      <rect x="0" y="440" width="960" height="80" fill="#e2e8f0" />
      <line x1="0" y1="440" x2="960" y2="440" stroke="#94a3b8" strokeWidth="2" />

      {/* Interior */}
      <polygon points="136,212 480,116 824,212 824,428 136,428" fill="#f8fafc" />

      {/* Portal frame columns */}
      <rect x="136" y="210" width="10" height="218" fill="#94a3b8" />
      <rect x="814" y="210" width="10" height="218" fill="#94a3b8" />

      {/* Roof: metal sheet over under-deck insulation */}
      <polyline points="112,226 480,118 848,226" fill="none" stroke={hl('roof')} strokeWidth="9" strokeLinejoin="round" />
      <polyline points="104,214 480,104 856,214" fill="none" stroke="#334155" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />

      {/* Walls: outer cladding skin and insulation behind it */}
      <rect x="120" y="216" width="8" height="212" fill="#475569" />
      <rect x="128" y="222" width="8" height="206" fill={hl('wall')} />
      <rect x="832" y="216" width="8" height="212" fill="#475569" />
      <rect x="824" y="222" width="8" height="206" fill={hl('wall')} />

      {/* Duct, hung from the roof, with its insulation wrap as the outline */}
      <line x1="300" y1="172" x2="300" y2="238" stroke="#94a3b8" strokeWidth="2" />
      <line x1="660" y1="172" x2="660" y2="238" stroke="#94a3b8" strokeWidth="2" />
      <rect x="232" y="238" width="496" height="28" rx="4" fill="#f1f5f9" stroke={hl('duct', '#94a3b8')} strokeWidth="6" />
      <rect x="318" y="268" width="34" height="8" fill="#94a3b8" />
      <rect x="608" y="268" width="34" height="8" fill="#94a3b8" />

      {/* AC: outdoor unit, refrigerant pipes through the wall, indoor unit */}
      <rect x="866" y="372" width="66" height="60" rx="4" fill="#e2e8f0" stroke="#64748b" strokeWidth="2" />
      <circle cx="899" cy="402" r="18" fill="none" stroke="#64748b" strokeWidth="2" />
      <path d="M866,392 H852 V302 H606" fill="none" stroke={hl('pipes')} strokeWidth="8" strokeLinejoin="round" />
      <path d="M866,392 H852 V302 H606" fill="none" stroke="#475569" strokeWidth="2" strokeLinejoin="round" />
      <path d="M866,410 H862 V316 H606" fill="none" stroke={hl('pipes')} strokeWidth="8" strokeLinejoin="round" />
      <path d="M866,410 H862 V316 H606" fill="none" stroke="#475569" strokeWidth="2" strokeLinejoin="round" />
      <rect x="540" y="292" width="66" height="34" rx="4" fill="#ffffff" stroke="#64748b" strokeWidth="2" />

      {/* Racking with packed goods */}
      <rect x="180" y="330" width="6" height="86" fill="#64748b" />
      <rect x="404" y="330" width="6" height="86" fill="#64748b" />
      <rect x="180" y="372" width="230" height="4" fill="#64748b" />
      <rect x="180" y="330" width="230" height="4" fill="#64748b" />
      {[196, 252, 308, 352].map((x) => (
        <g key={`a${x}`}>
          <rect x={x} y="344" width="40" height="28" fill="#e7d3b0" stroke={hl('packaging', '#a8875a')} strokeWidth={active === 'packaging' ? 3 : 1.5} />
          <rect x={x} y="388" width="40" height="28" fill="#e7d3b0" stroke={hl('packaging', '#a8875a')} strokeWidth={active === 'packaging' ? 3 : 1.5} />
        </g>
      ))}

      {/* Electronics bench */}
      <rect x="640" y="378" width="150" height="6" fill="#64748b" />
      <rect x="648" y="384" width="5" height="32" fill="#64748b" />
      <rect x="777" y="384" width="5" height="32" fill="#64748b" />
      <rect x="664" y="360" width="46" height="18" rx="2" fill="#bfdbfe" stroke="#64748b" strokeWidth="1.5" />
      <rect x="722" y="364" width="52" height="14" rx="2" fill="#e2e8f0" stroke={hl('packaging', '#64748b')} strokeWidth={active === 'packaging' ? 3 : 1.5} />

      {/* Floor: finished floor, underlayment, slab */}
      <rect x="146" y="414" width="668" height="5" fill="#cbd5e1" />
      <rect x="146" y="419" width="668" height="8" fill={hl('floor', '#bfdbfe')} />
      <rect x="120" y="427" width="720" height="13" fill="#64748b" />
    </svg>
  );
}

/** Interactive PEB warehouse cutaway, for the home page and the industries hub. */
export function IndustryExplorer({ className }: { className?: string }) {
  const [activeId, setActiveId] = useState<SpotId>('roof');
  const spot = SPOTS.find((s) => s.id === activeId)!;
  const spotProducts = spot.productSlugs
    .map((slug) => products.find((p) => p.slug === slug))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));
  const [primary, ...others] = spotProducts;

  return (
    <section className={cn('bg-white py-20', className)}>
      <Container size="content">
        <SectionHeading
          eyebrow="Where our foam goes"
          title="Inside a PEB warehouse"
          subtitle="Pick a numbered point to see which Paramount foam is used there and what it does."
        />

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-5">
          <div className="flex items-center rounded-2xl border border-slate-200 bg-gradient-to-b from-sky-50 to-white p-2 lg:col-span-3">
            {/* Hotspots are positioned in percentages of this box, so it must
                be exactly the drawing's size, not the stretched grid cell. */}
            <div className="relative w-full">
            <CutawayDrawing active={activeId} />
            {SPOTS.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setActiveId(s.id)}
                aria-pressed={activeId === s.id}
                aria-controls="industry-explorer-panel"
                aria-label={`${s.n}. ${s.title}`}
                style={{ left: `${s.x}%`, top: `${s.y}%` }}
                className={cn(
                  'absolute flex h-8 w-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full text-sm font-bold shadow-lg ring-4 transition-all focus-visible:outline-none focus-visible:ring-primary-400',
                  activeId === s.id
                    ? 'scale-110 bg-accent text-white ring-accent/30'
                    : 'bg-primary-900 text-white ring-white/80 hover:bg-primary-700'
                )}
              >
                {s.n}
              </button>
            ))}
            </div>
          </div>

          <div id="industry-explorer-panel" aria-live="polite" className="flex flex-col rounded-2xl bg-surface p-6 sm:p-8 lg:col-span-2">
            <p className="text-xs font-semibold uppercase tracking-widest text-accent-dark">
              Point {spot.n} of {SPOTS.length}
            </p>
            <h3 className="mt-1 font-heading text-2xl font-bold text-primary-900">{spot.title}</h3>

            {primary && (
              <p className="mt-4 text-sm text-slate-600">
                Uses{' '}
                <Link href={`/products/${primary.category}/${primary.slug}`} className="font-semibold text-primary-700 underline-offset-2 hover:underline">
                  {primary.name}
                </Link>
                {others.length > 0 && (
                  <>
                    {', or '}
                    {others.map((p, i) => (
                      <span key={p.slug}>
                        {i > 0 && ', '}
                        <Link href={`/products/${p.category}/${p.slug}`} className="font-semibold text-primary-700 underline-offset-2 hover:underline">
                          {p.name}
                        </Link>
                      </span>
                    ))}
                  </>
                )}
              </p>
            )}

            <ul className="mt-5 space-y-3">
              {spot.benefits.map((b) => (
                <li key={b} className="flex items-start gap-3 text-sm text-slate-700">
                  <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-primary-600" aria-hidden="true" />
                  {b}
                </li>
              ))}
            </ul>

            <div className="mt-auto flex flex-col gap-3 pt-8 sm:flex-row">
              {primary && (
                <Link
                  href={`/products/${primary.category}/${primary.slug}/datasheet/`}
                  className="inline-flex items-center justify-center gap-2 rounded-lg border-2 border-primary px-5 py-2.5 text-sm font-semibold text-primary hover:bg-primary hover:text-white"
                >
                  <FileDown className="h-4 w-4" aria-hidden="true" /> Datasheet
                </Link>
              )}
              <Link
                href={spot.industry.href}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-primary-800"
              >
                {spot.industry.label} <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            {/* Text alternative to the drawing: every point, reachable in order. */}
            <nav aria-label="Cutaway points" className="mt-6 flex flex-wrap gap-2 border-t border-slate-200 pt-5">
              {SPOTS.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setActiveId(s.id)}
                  aria-pressed={activeId === s.id}
                  className={cn(
                    'rounded-full px-3 py-1 text-xs font-medium',
                    activeId === s.id ? 'bg-primary-900 text-white' : 'bg-white text-slate-600 hover:text-primary-900'
                  )}
                >
                  {s.n}. {s.title}
                </button>
              ))}
            </nav>
          </div>
        </div>
      </Container>
    </section>
  );
}
