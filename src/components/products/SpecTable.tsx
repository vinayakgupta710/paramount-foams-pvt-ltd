import { ProductSpec } from '@/types';

interface SpecTableProps {
  specs: ProductSpec[];
}

export function SpecTable({ specs }: SpecTableProps) {
  return (
    <div className="overflow-hidden rounded-xl border border-slate-200">
      <table className="w-full text-sm">
        <tbody>
          {specs.map((spec, i) => (
            <tr
              key={spec.label}
              className={i % 2 === 0 ? 'bg-slate-50' : 'bg-white'}
            >
              <td className="px-5 py-3 font-medium text-slate-600 w-2/5 border-r border-slate-200">
                {spec.label}
              </td>
              <td className="px-5 py-3 text-primary-900 font-semibold">{spec.value}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
