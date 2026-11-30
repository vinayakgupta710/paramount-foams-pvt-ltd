import Link from 'next/link';

// XPE vs IXPE, side by side. Figures are the published specs from the two
// product pages (src/data/products.ts); update both together. Neither column
// is styled as the "winner": both are ours, and each is the right answer for
// a different job.
const rows: { label: string; xpe: string; ixpe: string }[] = [
  { label: 'Cross-linking', xpe: 'Chemical, foamed continuously at high temperature', ixpe: 'Electron beam (irradiation) before foaming' },
  { label: 'Cell structure', xpe: 'Uniform closed cell', ixpe: 'Finer, more uniform closed cell, smoother surface' },
  { label: 'Density range', xpe: '25 to 120 kg/m³', ixpe: '25 to 330 kg/m³' },
  { label: 'Thickness', xpe: '2 to 12 mm single layer, up to 100 mm laminated', ixpe: '0.15 to 15 mm single layer, up to 80 mm laminated' },
  { label: 'Roll width', xpe: 'Up to 1600 mm', ixpe: '600 to 2400 mm' },
  { label: 'Thermal conductivity', xpe: 'From 0.034 W/m·K', ixpe: '0.038 to 0.095 W/m·K' },
  { label: 'Working temperature', xpe: '-40 °C to +120 °C', ixpe: '-40 °C to +80 °C (120 °C special grades)' },
  { label: 'Primary applications', xpe: 'Duct, roof and pipe insulation, thick sections, lowest cost per m²', ixpe: 'Thin gaskets, foam tape carriers, automotive interiors, flooring underlay, precision die-cut parts' },
];

const XPE_HREF = '/products/insulation-thermal/xpe-foam';
const IXPE_HREF = '/products/insulation-thermal/ixpe-foam';

export function XpeIxpeTable({ caption = true }: { caption?: boolean }) {
  return (
    <div>
      {/* Phones get one card per property so neither column scrolls out of view. */}
      <div className="divide-y divide-slate-200 overflow-hidden rounded-xl border border-slate-200 bg-white md:hidden">
        {rows.map((row) => (
          <div key={row.label} className="p-4">
            <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-slate-500">{row.label}</p>
            <dl className="space-y-2 text-sm">
              <div className="flex gap-3">
                <dt className="w-12 shrink-0 font-semibold text-primary-900">XPE</dt>
                <dd className="text-slate-700">{row.xpe}</dd>
              </div>
              <div className="flex gap-3">
                <dt className="w-12 shrink-0 font-semibold text-primary-900">IXPE</dt>
                <dd className="text-slate-700">{row.ixpe}</dd>
              </div>
            </dl>
          </div>
        ))}
      </div>

      <div className="hidden overflow-x-auto rounded-xl border border-slate-200 md:block">
        <table className="w-full min-w-[640px] border-collapse text-sm">
          {caption && (
            <caption className="sr-only">XPE versus IXPE cross-linked polyethylene foam, technical comparison</caption>
          )}
          <thead>
            <tr className="bg-primary-900 text-white">
              <th scope="col" className="w-1/5 border-r border-primary-800 px-4 py-3 text-left font-semibold">
                Property
              </th>
              <th scope="col" className="border-r border-primary-800 px-4 py-3 text-left font-semibold">
                <Link href={XPE_HREF} className="underline-offset-2 hover:underline">
                  XPE foam
                </Link>
              </th>
              <th scope="col" className="px-4 py-3 text-left font-semibold">
                <Link href={IXPE_HREF} className="underline-offset-2 hover:underline">
                  IXPE foam
                </Link>
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row, i) => (
              <tr key={row.label} className={i % 2 === 0 ? 'bg-white' : 'bg-slate-50'}>
                <th scope="row" className="border-r border-slate-200 px-4 py-3 text-left font-medium text-slate-600">
                  {row.label}
                </th>
                <td className="border-r border-slate-200 px-4 py-3 text-slate-800">{row.xpe}</td>
                <td className="px-4 py-3 text-slate-800">{row.ixpe}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
