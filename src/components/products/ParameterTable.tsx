import type { ParameterTable as ParameterTableData } from '@/types';

interface ParameterTableProps {
  table: ParameterTableData;
}

export function ParameterTable({ table }: ParameterTableProps) {
  return (
    <div className="space-y-3">
      {table.title && (
        <h3 className="font-heading font-semibold text-primary-900 text-lg">
          {table.title}
        </h3>
      )}
      <div className="overflow-x-auto rounded-xl border border-slate-200">
        <table className="w-full text-xs sm:text-sm border-collapse">
          <thead>
            <tr className="bg-primary-900 text-white">
              <th className="px-3 py-2 text-left font-semibold border-r border-primary-800 min-w-[160px] sticky left-0 bg-primary-900 z-10">
                Test Item
              </th>
              {table.headers.map((h) => (
                <th
                  key={h}
                  className="px-3 py-2 text-center font-semibold border-r border-primary-800 last:border-r-0 whitespace-nowrap"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {table.rows.map((row, i) => (
              <tr key={row.label + i} className={i % 2 === 0 ? 'bg-white' : 'bg-slate-50'}>
                <td className="px-3 py-2 font-medium text-slate-700 border-r border-slate-200 sticky left-0 z-10" style={{ backgroundColor: i % 2 === 0 ? '#fff' : '#f8fafc' }}>
                  {row.label}
                </td>
                {row.values.map((v, j) => (
                  <td
                    key={j}
                    className="px-3 py-2 text-center text-primary-900 border-r border-slate-200 last:border-r-0 whitespace-nowrap"
                  >
                    {v}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {table.caption && (
        <p className="text-xs text-slate-500">{table.caption}</p>
      )}
    </div>
  );
}
