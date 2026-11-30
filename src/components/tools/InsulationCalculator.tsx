'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import { ArrowRight, Calculator, Info } from 'lucide-react';
import { cn } from '@/lib/utils';
import { quoteHref } from '@/lib/contact';
import { trackEvent } from '@/lib/analytics';

// Insulation & thickness estimator.
//
// The maths is deliberately simple and stated on the page: thermal resistance
// of a flat foam layer is R = thickness / conductivity. It sizes the foam
// layer alone; surface films and the rest of the build-up add to it, and a
// reflective foil facing adds a radiant benefit that R does not capture. That
// is why every result ends in "send it to us to confirm" rather than a final
// specification. Conductivity is the published 0.034 W/m·K for our XPE core.
//
// No roll length is assumed: it depends on thickness and is confirmed in the
// quote. If the buyer knows it, the roll count is worked out from it.

const CONDUCTIVITY = 0.034; // W/m·K, XPE core, from the product spec
const SINGLE_LAYER_MAX = 12; // mm, XPE single layer; thicker is laminated
const LAMINATED_MAX = 100; // mm
const SQFT_PER_SQM = 10.7639;

const APPLICATIONS = [
  {
    id: 'peb-roof',
    label: 'PEB metal roof',
    product: 'peb-roof-insulation-foam',
    facing: 'aluminium foil facing',
    rollWidth: 1.5,
    note: 'On a metal roof most of the heat arrives as radiation through the sheet. The foil facing reflects up to 95% of it, which R-value does not capture, and is why a reflective facing does more here than added thickness alone. For most industrial sheds a 6 to 10 mm foil-faced sheet is the usual starting point.',
  },
  {
    id: 'hvac-duct',
    label: 'HVAC ducting',
    product: 'peb-roof-insulation-foam',
    facing: 'aluminium foil facing and self-adhesive backing',
    rollWidth: 1.5,
    note: 'On chilled-air ducts the first job is keeping the outer surface above dew point so it never sweats. The foil facing doubles as the vapour barrier, and a self-adhesive backing makes it a single-step install.',
  },
  {
    id: 'rcc-roof',
    label: 'Under-deck RCC roof',
    product: 'xpe-foam',
    facing: 'aluminium foil facing',
    rollWidth: 1.6,
    note: 'Fixed to the underside of a concrete slab, the foam slows the heat the slab soaks up during the day and releases into the room at night.',
  },
  {
    id: 'wall',
    label: 'Wall or partition',
    product: 'xpe-foam',
    facing: 'facing to suit the wall build-up',
    rollWidth: 1.6,
    note: 'In walls and cladding the closed-cell foam also damps sound, so one layer handles heat and noise together.',
  },
] as const;

const CLIMATES = [
  { id: 'hot-dry', label: 'Hot and dry', tip: 'Radiant gain dominates: prioritise a reflective foil facing on the hot side.' },
  { id: 'warm-humid', label: 'Warm and humid', tip: 'Condensation is the main risk: keep the vapour barrier continuous and tape every joint.' },
  { id: 'composite', label: 'Composite', tip: 'Hot summers and cool winters: size for the summer load and keep the vapour barrier continuous.' },
  { id: 'temperate', label: 'Temperate', tip: 'Loads are moderate: the thinner end of the range is usually enough.' },
  { id: 'cold', label: 'Cold', tip: 'Heat loss is the main load: thickness matters more than the facing.' },
] as const;

type AppId = (typeof APPLICATIONS)[number]['id'];
type ClimateId = (typeof CLIMATES)[number]['id'];

const inputClass =
  'w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm focus:border-transparent focus:outline-none focus:ring-2 focus:ring-primary-500';
const labelClass = 'mb-1.5 block text-sm font-medium text-primary-900';

function Segmented<T extends string>({
  value,
  options,
  onChange,
  name,
}: {
  value: T;
  options: readonly { id: T; label: string }[];
  onChange: (v: T) => void;
  name: string;
}) {
  return (
    <div role="radiogroup" aria-label={name} className="flex flex-wrap gap-2">
      {options.map((o) => (
        <button
          key={o.id}
          type="button"
          role="radio"
          aria-checked={value === o.id}
          onClick={() => onChange(o.id)}
          className={cn(
            'rounded-full border px-4 py-2 text-sm font-medium transition-colors',
            value === o.id
              ? 'border-primary-900 bg-primary-900 text-white'
              : 'border-slate-200 bg-white text-slate-600 hover:border-primary-300'
          )}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

export function InsulationCalculator() {
  const [appId, setAppId] = useState<AppId>('peb-roof');
  const [climate, setClimate] = useState<ClimateId>('hot-dry');
  const [targetMode, setTargetMode] = useState<'r' | 'u'>('r');
  const [target, setTarget] = useState('0.3');
  const [area, setArea] = useState('1000');
  const [areaUnit, setAreaUnit] = useState<'sqm' | 'sqft'>('sqm');
  const [overlap, setOverlap] = useState('5');
  const [rollLength, setRollLength] = useState('');
  const [fireRated, setFireRated] = useState(false);

  const app = APPLICATIONS.find((a) => a.id === appId)!;
  const climateTip = CLIMATES.find((c) => c.id === climate)!.tip;

  const result = useMemo(() => {
    const t = parseFloat(target);
    const a = parseFloat(area);
    if (!(t > 0) || !(a > 0)) return null;
    const r = targetMode === 'r' ? t : 1 / t; // m²K/W
    const exactMm = r * CONDUCTIVITY * 1000;
    const thickness = Math.max(2, Math.ceil(exactMm));
    const achievedR = thickness / 1000 / CONDUCTIVITY;
    const areaSqm = areaUnit === 'sqm' ? a : a / SQFT_PER_SQM;
    const withOverlap = areaSqm * (1 + (parseFloat(overlap) || 0) / 100);
    const length = parseFloat(rollLength);
    const rolls = length > 0 ? Math.ceil(withOverlap / (app.rollWidth * length)) : null;
    return {
      exactMm,
      thickness,
      achievedR,
      laminated: thickness > SINGLE_LAYER_MAX,
      tooThick: thickness > LAMINATED_MAX,
      areaSqm,
      withOverlap,
      rolls,
    };
  }, [target, area, targetMode, areaUnit, overlap, rollLength, app.rollWidth]);

  const specLine = result
    ? `${result.thickness} mm ${fireRated ? 'FR-grade ' : ''}XPE with ${app.facing}`
    : '';

  const quoteLink = result
    ? quoteHref({
        product: app.product,
        thickness: String(result.thickness),
        quantity: result.rolls ? String(result.rolls) : String(Math.ceil(result.withOverlap)),
        quantityUnit: result.rolls ? 'Rolls' : 'Square metres',
        notes: [
          `Calculator estimate: ${specLine}.`,
          `Application: ${app.label}. Climate: ${CLIMATES.find((c) => c.id === climate)!.label}.`,
          `Target ${targetMode === 'r' ? `R ${target} m²K/W` : `U ${target} W/m²K`} for the foam layer; ${result.thickness} mm gives R ${result.achievedR.toFixed(2)}.`,
          `Area ${Math.round(result.areaSqm)} m², ${Math.ceil(result.withOverlap)} m² with ${overlap || 0}% overlap.`,
          result.rolls ? `Roll size ${app.rollWidth} m x ${rollLength} m.` : 'Roll length to be confirmed.',
          'Please confirm the specification and price.',
        ].join(' '),
      })
    : '';

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-5">
      {/* Inputs */}
      <form className="space-y-7 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 lg:col-span-3" onSubmit={(e) => e.preventDefault()}>
        <div>
          <p className={labelClass}>1. Application</p>
          <Segmented name="Application" value={appId} options={APPLICATIONS} onChange={setAppId} />
        </div>

        <div>
          <p className={labelClass}>2. Climate zone</p>
          <Segmented name="Climate zone" value={climate} options={CLIMATES} onChange={setClimate} />
        </div>

        <div>
          <p className={labelClass}>3. Target for the foam layer</p>
          <div className="flex flex-wrap items-end gap-3">
            <Segmented
              name="Target type"
              value={targetMode}
              options={[
                { id: 'r', label: 'R-value' },
                { id: 'u', label: 'U-value' },
              ]}
              onChange={(v) => {
                setTargetMode(v);
                setTarget(v === 'r' ? '0.3' : '3.3');
              }}
            />
            <div className="w-40">
              <label htmlFor="calc-target" className="sr-only">
                Target {targetMode === 'r' ? 'R-value in m²K/W' : 'U-value in W/m²K'}
              </label>
              <div className="relative">
                <input
                  id="calc-target"
                  inputMode="decimal"
                  value={target}
                  onChange={(e) => setTarget(e.target.value)}
                  className={`${inputClass} pr-16`}
                />
                <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-500">
                  {targetMode === 'r' ? 'm²K/W' : 'W/m²K'}
                </span>
              </div>
            </div>
          </div>
          <p className="mt-2 text-xs text-slate-500">
            Use the figure from your specification or energy model. Each 10 mm of XPE adds about
            0.29 m²K/W.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="calc-area" className={labelClass}>4. Surface area</label>
            <div className="flex gap-2">
              <input id="calc-area" inputMode="decimal" value={area} onChange={(e) => setArea(e.target.value)} className={inputClass} />
              <select aria-label="Area unit" value={areaUnit} onChange={(e) => setAreaUnit(e.target.value as 'sqm' | 'sqft')} className={`${inputClass} w-auto`}>
                <option value="sqm">m²</option>
                <option value="sqft">sq ft</option>
              </select>
            </div>
          </div>
          <div>
            <label htmlFor="calc-overlap" className={labelClass}>Overlap and wastage (%)</label>
            <input id="calc-overlap" inputMode="decimal" value={overlap} onChange={(e) => setOverlap(e.target.value)} className={inputClass} />
          </div>
          <div>
            <label htmlFor="calc-roll" className={labelClass}>Roll length (m), if known</label>
            <input
              id="calc-roll"
              inputMode="decimal"
              value={rollLength}
              onChange={(e) => setRollLength(e.target.value)}
              placeholder="We confirm this in the quote"
              className={inputClass}
            />
            <p className="mt-1 text-xs text-slate-500">Roll width taken as {app.rollWidth} m.</p>
          </div>
          <label className="flex items-start gap-3 self-center text-sm text-slate-700">
            <input
              type="checkbox"
              checked={fireRated}
              onChange={(e) => setFireRated(e.target.checked)}
              className="mt-0.5 h-4 w-4 accent-primary-700"
            />
            The project specifies a fire rating (quote the FR grade)
          </label>
        </div>
      </form>

      {/* Result */}
      <div className="lg:col-span-2">
        <div className="sticky top-28 space-y-5 rounded-2xl bg-primary-900 p-6 text-white sm:p-8" aria-live="polite">
          <div className="flex items-center gap-3">
            <Calculator className="h-6 w-6 text-accent" aria-hidden="true" />
            <p className="font-heading text-lg font-semibold">Recommended specification</p>
          </div>

          {result ? (
            <>
              <p className="font-heading text-2xl font-bold leading-snug text-accent-light">{specLine}</p>
              <dl className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <dt className="text-primary-300">Foam thickness</dt>
                  <dd className="text-xl font-semibold">{result.thickness} mm</dd>
                </div>
                <div>
                  <dt className="text-primary-300">R of foam layer</dt>
                  <dd className="text-xl font-semibold">{result.achievedR.toFixed(2)} m²K/W</dd>
                </div>
                <div>
                  <dt className="text-primary-300">Material needed</dt>
                  <dd className="text-xl font-semibold">{Math.ceil(result.withOverlap).toLocaleString('en-IN')} m²</dd>
                </div>
                <div>
                  <dt className="text-primary-300">Rolls</dt>
                  <dd className="text-xl font-semibold">
                    {result.rolls !== null ? result.rolls.toLocaleString('en-IN') : 'Confirmed in quote'}
                  </dd>
                </div>
              </dl>

              {result.laminated && !result.tooThick && (
                <p className="rounded-xl bg-white/10 p-3 text-xs leading-relaxed text-primary-100">
                  Above {SINGLE_LAYER_MAX} mm this is supplied as a laminated build-up of thinner layers.
                </p>
              )}
              {result.tooThick && (
                <p className="rounded-xl bg-accent/20 p-3 text-xs leading-relaxed text-white">
                  That target needs more than {LAMINATED_MAX} mm of foam, past our laminated range.
                  Send us the build-up and we will suggest a combined solution.
                </p>
              )}

              <div className="space-y-2 text-xs leading-relaxed text-primary-200">
                <p>{app.note}</p>
                <p>{climateTip}</p>
              </div>

              <Link
                href={quoteLink}
                onClick={() => trackEvent('generate_lead', { form_type: 'calculator', product: app.product, thickness: result.thickness })}
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-accent px-6 py-3.5 font-semibold text-white hover:bg-accent-dark"
              >
                Email me this spec and a price quote <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <p className="text-center text-xs text-primary-300">
                Opens the quote form with this spec filled in. Add your email and we reply within 24 hours.
              </p>
            </>
          ) : (
            <p className="text-sm text-primary-200">Enter a target value and an area to see the estimate.</p>
          )}
        </div>
      </div>

      <div className="flex gap-3 rounded-2xl border border-slate-200 bg-surface p-5 text-xs leading-relaxed text-slate-600 lg:col-span-5">
        <Info className="h-4 w-4 shrink-0 text-primary-600" aria-hidden="true" />
        <p>
          How this is worked out: R = thickness ÷ thermal conductivity, using {CONDUCTIVITY} W/m·K for
          our XPE core, rounded up to the next whole millimetre. It sizes the foam layer only.
          Surface air films, the roof or duct itself, and any air gap add further resistance, and a
          foil facing adds a radiant benefit that R does not measure. Treat the result as a starting
          point and send it to us to confirm against your full build-up.
        </p>
      </div>
    </div>
  );
}
