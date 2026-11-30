'use client';

import Link from 'next/link';
import { useId, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import {
  FACINGS,
  CORES,
  ADHESIVE_NOTE,
  RELEASE_LINER_NOTE,
  type FacingId,
  type CoreId,
} from '@/data/laminations';
import { quoteHref } from '@/lib/contact';

interface Layer {
  key: string;
  label: string;
  colour: string;
  metallic?: boolean;
  /** Drawn height in the preview, in SVG units. Facings are exaggerated so they are visible. */
  h: number;
  dashed?: boolean;
}

interface LaminationVisualizerProps {
  product: string;
  productName: string;
  defaultCore: CoreId;
}

/**
 * Layer-stack selector: base foam core plus optional facings, adhesive, and
 * release liner. The cross-section and the spec summary update as options
 * are toggled, and the finished build goes to the quote form as notes.
 */
export function LaminationVisualizer({ product, productName, defaultCore }: LaminationVisualizerProps) {
  const uid = useId();
  const [coreId, setCoreId] = useState<CoreId>(defaultCore);
  const core = CORES.find((c) => c.id === coreId)!;
  const [thickness, setThickness] = useState(coreId === 'ixpe' ? 3 : 10);
  const [top, setTop] = useState<FacingId>('alu-foil');
  const [bottom, setBottom] = useState<FacingId>('none');
  const [adhesive, setAdhesive] = useState(false);

  const t = Math.min(Math.max(thickness, core.min), core.max);
  const topFacing = FACINGS.find((f) => f.id === top)!;
  const bottomFacing = FACINGS.find((f) => f.id === bottom)!;

  // Build the stack top to bottom.
  const layers: Layer[] = [];
  if (top !== 'none') layers.push({ key: 'top', label: topFacing.label, colour: topFacing.colour, metallic: topFacing.metallic, h: 12 });
  layers.push({ key: 'core', label: `${t} mm ${core.short} core`, colour: core.colour, h: 40 + Math.min(t, 50) * 1.6 });
  if (bottom !== 'none') layers.push({ key: 'bottom', label: bottomFacing.label, colour: bottomFacing.colour, metallic: bottomFacing.metallic, h: 12 });
  if (adhesive) {
    layers.push({ key: 'adhesive', label: 'Acrylic self-adhesive', colour: '#fef9c3', h: 10 });
    layers.push({ key: 'liner', label: 'Release liner', colour: '#ffffff', h: 8, dashed: true });
  }

  // Top edge of each layer, stacked from a 12-unit margin. Labels sit at the
  // layer's centre but never closer than LABEL_GAP to the one above, so thin
  // layers (adhesive, liner) do not print on top of each other; a leader line
  // joins each label to its layer.
  const LABEL_GAP = 16;
  const offsets = layers.map((_, i) => 12 + layers.slice(0, i).reduce((sum, l) => sum + l.h, 0));
  const labelYs = layers.reduce<number[]>((acc, l, i) => {
    const centre = offsets[i] + l.h / 2;
    acc.push(i === 0 ? centre : Math.max(centre, acc[i - 1] + LABEL_GAP));
    return acc;
  }, []);
  const stackBottom = offsets[offsets.length - 1] + layers[layers.length - 1].h;
  const viewH = Math.max(stackBottom, labelYs[labelYs.length - 1] + 6) + 12;

  const buildLine = [
    top !== 'none' ? topFacing.label : null,
    `${t} mm ${core.label} core`,
    bottom !== 'none' ? `${bottomFacing.label} (underside)` : null,
    adhesive ? 'acrylic self-adhesive backing with release liner' : null,
  ]
    .filter(Boolean)
    .join(' + ');

  const notes = [
    top !== 'none' ? topFacing.note : null,
    bottom !== 'none' && bottom !== top ? bottomFacing.note : null,
    adhesive ? ADHESIVE_NOTE : null,
    adhesive ? RELEASE_LINER_NOTE : null,
  ].filter(Boolean) as string[];

  const facingSelect = (id: string, label: string, value: FacingId, onChange: (v: FacingId) => void) => (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-xs font-semibold uppercase tracking-widest text-slate-500">
        {label}
      </label>
      <select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value as FacingId)}
        className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm focus:border-transparent focus:outline-none focus:ring-2 focus:ring-primary-500"
      >
        {FACINGS.map((f) => (
          <option key={f.id} value={f.id}>{f.label}</option>
        ))}
      </select>
    </div>
  );

  return (
    <div className="grid grid-cols-1 gap-8 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 lg:grid-cols-2">
      <div className="space-y-5">
        <fieldset>
          <legend className="mb-2 text-xs font-semibold uppercase tracking-widest text-slate-500">Base foam core</legend>
          <div className="flex flex-wrap gap-2">
            {CORES.map((c) => (
              <button
                key={c.id}
                type="button"
                aria-pressed={coreId === c.id}
                onClick={() => setCoreId(c.id)}
                className={cn(
                  'rounded-full border px-4 py-2 text-sm font-medium transition-colors',
                  coreId === c.id ? 'border-primary-900 bg-primary-900 text-white' : 'border-slate-200 text-slate-600 hover:border-primary-300'
                )}
              >
                {c.label}
              </button>
            ))}
          </div>
        </fieldset>

        <div>
          <label htmlFor={`${uid}-t`} className="mb-1.5 flex justify-between text-xs font-semibold uppercase tracking-widest text-slate-500">
            <span>Core thickness</span>
            <span className="text-primary-900">{t} mm</span>
          </label>
          <input
            id={`${uid}-t`}
            type="range"
            min={Math.max(1, Math.ceil(core.min))}
            max={Math.min(50, core.max)}
            step={1}
            value={t}
            onChange={(e) => setThickness(Number(e.target.value))}
            className="w-full accent-primary-700"
          />
          <p className="mt-1 text-xs text-slate-500">
            {core.label}: {core.min} to {core.max} mm available, {core.conductivity}.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {facingSelect(`${uid}-top`, 'Top facing', top, setTop)}
          {facingSelect(`${uid}-bottom`, 'Underside facing', bottom, setBottom)}
        </div>

        <label className="flex items-start gap-3 text-sm text-slate-700">
          <input
            type="checkbox"
            checked={adhesive}
            onChange={(e) => setAdhesive(e.target.checked)}
            className="mt-0.5 h-4 w-4 accent-primary-700"
          />
          Add acrylic self-adhesive backing with release liner
        </label>
      </div>

      <div className="flex flex-col gap-5">
        <figure className="rounded-xl bg-surface p-4">
          <svg viewBox={`0 0 400 ${viewH}`} className="w-full" role="img" aria-label={`Cross-section: ${buildLine}`}>
            <defs>
              <pattern id={`${uid}-foil`} width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                <rect width="6" height="6" fill="#e2e8f0" />
                <line x1="0" y1="0" x2="0" y2="6" stroke="#94a3b8" strokeWidth="2" />
              </pattern>
              <pattern id={`${uid}-cells`} width="14" height="14" patternUnits="userSpaceOnUse">
                <circle cx="7" cy="7" r="4.2" fill="none" stroke="#94a3b8" strokeWidth="0.8" />
              </pattern>
            </defs>
            {layers.map((l, i) => {
              const ly = offsets[i];
              const labelY = labelYs[i];
              return (
                <g key={l.key}>
                  <rect
                    x="10"
                    y={ly}
                    width="190"
                    height={l.h}
                    fill={l.metallic ? `url(#${uid}-foil)` : l.colour}
                    stroke="#64748b"
                    strokeWidth="0.75"
                    strokeDasharray={l.dashed ? '4 3' : undefined}
                  />
                  {l.key === 'core' && (
                    <rect x="10" y={ly} width="190" height={l.h} fill={`url(#${uid}-cells)`} opacity={coreId === 'open-cell' ? 0.9 : 0.55} />
                  )}
                  <polyline
                    points={`202,${ly + l.h / 2} 212,${ly + l.h / 2} 222,${labelY}`}
                    fill="none"
                    stroke="#94a3b8"
                    strokeWidth="0.75"
                  />
                  <text x="226" y={labelY + 3.5} fontSize="10" fill="#1e3a8a" fontFamily="inherit">
                    {l.label.length > 32 ? `${l.label.slice(0, 31)}…` : l.label}
                  </text>
                </g>
              );
            })}
          </svg>
          <figcaption className="mt-2 text-center text-xs text-slate-500">
            Cross-section, not to scale. Facings are drawn thicker so they are visible.
          </figcaption>
        </figure>

        <div className="space-y-3 text-sm">
          <p className="text-xs font-semibold uppercase tracking-widest text-slate-500">Your build</p>
          <p className="font-semibold text-primary-900">{buildLine}</p>
          {notes.length > 0 && (
            <ul className="list-disc space-y-1 pl-5 text-slate-600">
              {notes.map((n) => (
                <li key={n}>{n}</li>
              ))}
            </ul>
          )}
        </div>

        <Link
          href={quoteHref({ product, thickness: String(t), notes: `Lamination build for ${productName}: ${buildLine}.` })}
          className="mt-auto inline-flex items-center justify-center gap-2 rounded-lg bg-accent px-6 py-3 font-semibold text-white hover:bg-accent-dark"
        >
          Request a quote for this build <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
