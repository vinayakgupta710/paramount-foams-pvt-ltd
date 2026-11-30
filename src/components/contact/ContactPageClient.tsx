'use client';

import { useEffect, useState } from 'react';
import { PageHero } from '@/components/layout/PageHero';
import { Container } from '@/components/layout/Container';
import { ContactForm } from '@/components/contact/ContactForm';
import { QuoteForm } from '@/components/contact/QuoteForm';
import { ContactInfo } from '@/components/contact/ContactInfo';
import { LocationsMap } from '@/components/contact/LocationsMap';
import { cn } from '@/lib/utils';
import { parseQuotePrefill, type QuotePrefill } from '@/lib/contact';

export function ContactPageClient() {
  const [tab, setTab] = useState<'contact' | 'quote'>('contact');
  const [prefill, setPrefill] = useState<QuotePrefill>({});

  // Quote buttons across the site link here as /contact/?tab=quote&product=...
  // The page is statically exported, so the query string is only readable in
  // the browser; read it once on load rather than through useSearchParams,
  // which would force a Suspense boundary around the whole form.
  useEffect(() => {
    const search = window.location.search;
    const params = new URLSearchParams(search);
    const parsed = parseQuotePrefill(search);
    // Syncing from the URL once on mount is exactly what this effect is for.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setPrefill(parsed);
    if (params.get('tab') === 'quote' || Object.keys(parsed).length > 0) setTab('quote');
  }, []);

  return (
    <>
      <PageHero
        eyebrow="Contact Us"
        title="Let's engineer the right solution together"
        subtitle="Your XPE and XLPE foam supplier contact in India. Send a foam quote request or a technical enquiry and our team responds within 24 hours, from our Delhi office or the XLPE foam plant at Sonipat."
      />

      <section className="bg-surface py-16">
        <Container size="content">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Info column */}
            <div>
              <ContactInfo />
            </div>

            {/* Form column */}
            <div className="lg:col-span-2">
              {/* Tabs */}
              <div
                role="tablist"
                aria-label="Enquiry type"
                className="flex bg-white rounded-xl p-1 shadow-sm border border-slate-100 mb-8 w-fit"
              >
                {([
                  ['contact', 'General Enquiry'],
                  ['quote', 'Request a Quote'],
                ] as const).map(([id, label]) => (
                  <button
                    key={id}
                    type="button"
                    role="tab"
                    id={`tab-${id}`}
                    aria-selected={tab === id}
                    aria-controls="enquiry-panel"
                    onClick={() => setTab(id)}
                    className={cn(
                      'px-6 py-2.5 rounded-lg text-sm font-semibold transition-all',
                      tab === id
                        ? 'bg-primary-900 text-white shadow-md'
                        : 'text-slate-500 hover:text-primary-900'
                    )}
                  >
                    {label}
                  </button>
                ))}
              </div>

              <div
                id="enquiry-panel"
                role="tabpanel"
                aria-labelledby={`tab-${tab}`}
                className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm"
              >
                {/* Keyed on the prefill so a late-arriving query string
                    re-initialises the form's default values. */}
                {tab === 'contact' ? (
                  <ContactForm />
                ) : (
                  <QuoteForm key={JSON.stringify(prefill)} prefill={prefill} />
                )}
              </div>
            </div>
          </div>
        </Container>
      </section>

      <LocationsMap />
    </>
  );
}
