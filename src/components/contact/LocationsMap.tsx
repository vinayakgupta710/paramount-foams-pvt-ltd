'use client';

import { useState } from 'react';
import { MapPin, Building2, Factory, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Container } from '@/components/layout/Container';

const locations = [
  {
    id: 'factory' as const,
    label: 'Factory',
    sublabel: 'Manufacturing Unit',
    icon: Factory,
    address: 'Plot No. 12, GIDC Industrial Estate, Sachin, Surat, Gujarat 394230, India',
    mapSrc: 'https://maps.google.com/maps?q=GIDC+Industrial+Estate+Sachin+Surat+Gujarat+India&output=embed',
  },
  {
    id: 'office' as const,
    label: 'Office',
    sublabel: 'Corporate Office',
    icon: Building2,
    address: '302, Jolly Plaza, Athwalines, Surat, Gujarat 395001, India',
    mapSrc: 'https://maps.google.com/maps?q=Jolly+Plaza+Athwalines+Surat+Gujarat+India&output=embed',
  },
];

export function LocationsMap() {
  const [selected, setSelected] = useState<'factory' | 'office'>('factory');
  const active = locations.find((l) => l.id === selected)!;

  return (
    <section className="bg-white py-16">
      <Container size="content">
        <h2 className="font-heading text-2xl font-bold text-primary-900 mb-8">Our Locations</h2>

        <div className="flex flex-col lg:flex-row gap-4 lg:gap-0 rounded-2xl overflow-hidden border border-slate-100 shadow-sm">

          {/* Sidebar */}
          <div className="lg:w-72 shrink-0 flex lg:flex-col border-b lg:border-b-0 lg:border-r border-slate-100">
            {locations.map(({ id, label, sublabel, icon: Icon, address }) => (
              <button
                key={id}
                onClick={() => setSelected(id)}
                className={cn(
                  'flex-1 text-left p-6 transition-all duration-200 relative group',
                  selected === id
                    ? 'bg-primary-50'
                    : 'bg-white hover:bg-slate-50'
                )}
              >
                {/* Active indicator */}
                <span
                  className={cn(
                    'absolute left-0 top-0 h-full w-0.5 lg:w-1 lg:h-full rounded-r transition-all duration-200',
                    selected === id ? 'bg-primary-900' : 'bg-transparent'
                  )}
                />

                <div className="flex items-start gap-3 pl-2">
                  <div
                    className={cn(
                      'mt-0.5 p-2 rounded-lg transition-colors',
                      selected === id
                        ? 'bg-primary-900 text-white'
                        : 'bg-slate-100 text-slate-500 group-hover:bg-primary-100 group-hover:text-primary-700'
                    )}
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className={cn(
                      'font-heading font-bold text-sm leading-tight',
                      selected === id ? 'text-primary-900' : 'text-slate-700'
                    )}>
                      {label}
                    </p>
                    <p className="text-xs text-slate-400 mt-0.5 mb-2">{sublabel}</p>
                    <p className={cn(
                      'text-xs leading-relaxed hidden lg:block',
                      selected === id ? 'text-slate-600' : 'text-slate-400'
                    )}>
                      {address}
                    </p>
                  </div>
                  <ChevronRight className={cn(
                    'w-4 h-4 shrink-0 mt-0.5 transition-all lg:hidden',
                    selected === id ? 'text-primary-900 translate-x-0.5' : 'text-slate-300'
                  )} />
                </div>
              </button>
            ))}

            {/* Bottom address on mobile (shown below selector) */}
            <div className="lg:hidden px-6 py-4 border-t border-slate-100 bg-slate-50 flex items-start gap-2">
              <MapPin className="w-4 h-4 text-accent mt-0.5 shrink-0" />
              <p className="text-xs text-slate-500 leading-relaxed">{active.address}</p>
            </div>
          </div>

          {/* Map */}
          <div className="flex-1 h-80 lg:h-auto min-h-80">
            <iframe
              key={active.id}
              src={active.mapSrc}
              width="100%"
              height="100%"
              style={{ border: 0, display: 'block' }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title={`Map - ${active.label}`}
            />
          </div>

        </div>
      </Container>
    </section>
  );
}
