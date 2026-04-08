// Placeholder logos use colored initial badges.
// To use real logos: replace the `color` + `initial` fields with an `image` path
// pointing to files in /public/logos/, then swap the badge div for an <img> tag.

const customers = [
  { name: 'Voltas',                initial: 'V',  color: '#e11d48' },
  { name: 'Blue Star',             initial: 'BS', color: '#0ea5e9' },
  { name: 'Daikin',                initial: 'D',  color: '#2563eb' },
  { name: 'Carrier',               initial: 'C',  color: '#16a34a' },
  { name: 'Maruti Suzuki',         initial: 'MS', color: '#ca8a04' },
  { name: 'Tata Motors',           initial: 'TM', color: '#1d4ed8' },
  { name: 'L&T Construction',      initial: 'LT', color: '#7c3aed' },
  { name: 'Godrej',                initial: 'G',  color: '#0891b2' },
  { name: 'Decathlon',             initial: 'DC', color: '#2563eb' },
  { name: 'JSW Steel',             initial: 'J',  color: '#b91c1c' },
  { name: 'Havells',               initial: 'H',  color: '#d97706' },
  { name: 'Thermax',               initial: 'TX', color: '#059669' },
  { name: 'Indian Railways',       initial: 'IR', color: '#1e40af' },
  { name: 'Shapoorji Pallonji',    initial: 'SP', color: '#6d28d9' },
];

const doubled = [...customers, ...customers];

export function TrustedBySection() {
  return (
    <section className="bg-white border-b border-slate-100 py-10 overflow-hidden">
      <p className="text-center text-xs font-semibold uppercase tracking-widest text-slate-400 mb-8">
        Trusted by 50+ leading organisations across India
      </p>

      <div className="relative">
        {/* Fade edges */}
        <div className="absolute left-0 top-0 h-full w-24 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 h-full w-24 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />

        <div
          className="flex items-center gap-6 w-max"
          style={{ animation: 'marquee 54s linear infinite' }}
        >
          {doubled.map((c, i) => (
            <div
              key={i}
              className="flex items-center gap-3 px-5 py-3 rounded-xl bg-slate-50 border border-slate-100 select-none flex-shrink-0"
            >
              {/* Placeholder logo badge   replace with <img> when real logos are available */}
              <div
                className="w-8 h-8 rounded-md flex items-center justify-center text-white text-[10px] font-bold flex-shrink-0"
                style={{ backgroundColor: c.color }}
              >
                {c.initial}
              </div>
              <span className="text-sm font-medium text-slate-700 whitespace-nowrap">
                {c.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
