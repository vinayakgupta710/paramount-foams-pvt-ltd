'use client';

import { useState } from 'react';
import { PageHero } from '@/components/layout/PageHero';
import { Container } from '@/components/layout/Container';
import { ContactForm } from '@/components/contact/ContactForm';
import { QuoteForm } from '@/components/contact/QuoteForm';
import { ContactInfo } from '@/components/contact/ContactInfo';
import { LocationsMap } from '@/components/contact/LocationsMap';
import { cn } from '@/lib/utils';

export function ContactPageClient() {
  const [tab, setTab] = useState<'contact' | 'quote'>('contact');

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
              <div className="flex bg-white rounded-xl p-1 shadow-sm border border-slate-100 mb-8 w-fit">
                <button
                  onClick={() => setTab('contact')}
                  className={cn(
                    'px-6 py-2.5 rounded-lg text-sm font-semibold transition-all',
                    tab === 'contact'
                      ? 'bg-primary-900 text-white shadow-md'
                      : 'text-slate-500 hover:text-primary-900'
                  )}
                >
                  General Enquiry
                </button>
                <button
                  onClick={() => setTab('quote')}
                  className={cn(
                    'px-6 py-2.5 rounded-lg text-sm font-semibold transition-all',
                    tab === 'quote'
                      ? 'bg-primary-900 text-white shadow-md'
                      : 'text-slate-500 hover:text-primary-900'
                  )}
                >
                  Request a Quote
                </button>
              </div>

              <div className="bg-white rounded-2xl p-8 shadow-sm">
                {tab === 'contact' ? <ContactForm /> : <QuoteForm />}
              </div>
            </div>
          </div>
        </Container>
      </section>

      <LocationsMap />
    </>
  );
}
