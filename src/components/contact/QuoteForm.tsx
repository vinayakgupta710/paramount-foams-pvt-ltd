'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Send, MessageCircle, Mail } from 'lucide-react';
import { products } from '@/data/products';
import { applications } from '@/data/applications';
import { whatsappLink, mailtoLink, type QuotePrefill } from '@/lib/contact';
import { trackEvent } from '@/lib/analytics';

const QUANTITY_UNITS = ['Rolls', 'Sheets', 'Running metres', 'Square metres', 'Pieces'] as const;

const schema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  company: z.string().optional(),
  email: z.string().email('Please enter a valid email address'),
  phone: z.string().optional(),
  product: z.string().min(1, 'Please select a product'),
  application: z.string().optional(),
  thickness: z.string().optional(),
  density: z.string().optional(),
  quantity: z.string().min(1, 'Please enter a quantity'),
  quantityUnit: z.enum(QUANTITY_UNITS),
  dimensions: z.string().optional(),
  notes: z.string().optional(),
});

type FormData = z.infer<typeof schema>;

/**
 * Resolve a `?product=` value to a product slug. Accepts the slug itself
 * (`xpe-foam`) or a loose name such as `XPE-Foam`, so hand-written links in
 * emails and ads still land on the right product.
 */
function resolveProductSlug(value?: string): string {
  if (!value) return '';
  const v = value.toLowerCase().trim();
  const bySlug = products.find((p) => p.slug === v);
  if (bySlug) return bySlug.slug;
  const loose = v.replace(/[^a-z0-9]+/g, ' ').trim();
  const byName = products.find((p) =>
    p.name.toLowerCase().replace(/[^a-z0-9]+/g, ' ').includes(loose)
  );
  return byName?.slug ?? '';
}

function resolveApplicationSlug(value?: string): string {
  if (!value) return '';
  return applications.find((a) => a.slug === value)?.slug ?? '';
}

const inputClass =
  'w-full px-4 py-3 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white';
const labelClass = 'block text-sm font-medium text-primary-900 mb-1.5';

interface QuoteFormProps {
  prefill?: QuotePrefill;
}

export function QuoteForm({ prefill = {} }: QuoteFormProps) {
  // Once set, the form has been handed off to WhatsApp/email and we show the
  // confirmation screen with the ready-to-send links.
  const [links, setLinks] = useState<{ wa: string; mail: string } | null>(null);

  const unit = QUANTITY_UNITS.find((u) => u === prefill.quantityUnit) ?? 'Rolls';

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      product: resolveProductSlug(prefill.product),
      application: resolveApplicationSlug(prefill.application),
      thickness: prefill.thickness ?? '',
      density: prefill.density ?? '',
      quantity: prefill.quantity ?? '',
      quantityUnit: unit,
      notes: prefill.notes ?? '',
    },
  });

  const onSubmit = (data: FormData) => {
    const productName = products.find((p) => p.slug === data.product)?.name ?? data.product;
    const applicationName = applications.find((a) => a.slug === data.application)?.name ?? data.application;
    const subject = `Quote Request from ${data.name} - ${productName}`;
    const body = [
      `Quote request from ${data.name}${data.company ? ` (${data.company})` : ''}`,
      `Email: ${data.email}`,
      data.phone ? `Phone: ${data.phone}` : null,
      '',
      `Product: ${productName}`,
      applicationName ? `Target application: ${applicationName}` : null,
      data.thickness ? `Thickness: ${data.thickness} mm` : null,
      data.density ? `Density: ${data.density} kg/m³` : null,
      `Order quantity: ${data.quantity} ${data.quantityUnit.toLowerCase()}`,
      data.dimensions ? `Width / length: ${data.dimensions}` : null,
      data.notes ? `Notes: ${data.notes}` : null,
    ]
      .filter((line) => line !== null)
      .join('\n');

    const wa = whatsappLink(body);
    setLinks({ wa, mail: mailtoLink(subject, body) });
    trackEvent('generate_lead', { form_type: 'quote', product: data.product });
    // Primary path: hand off to WhatsApp (new tab) with the request pre-filled.
    // The current tab keeps the confirmation screen with the email fallback.
    window.open(wa, '_blank', 'noopener');
    reset();
  };

  if (links) {
    return (
      <div className="flex flex-col items-center justify-center text-center py-12 gap-5">
        <MessageCircle className="w-12 h-12 text-green-500" />
        <h3 className="font-heading font-bold text-xl text-primary-900">Almost there!</h3>
        <p className="text-slate-500 max-w-sm">
          We have opened WhatsApp with your quote request ready to send. If it did not open, use a button below.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
          <Button href={links.wa} target="_blank" rel="noopener noreferrer">
            <MessageCircle className="w-4 h-4" /> Send on WhatsApp
          </Button>
          <Button href={links.mail} variant="outline">
            <Mail className="w-4 h-4" /> Send by email
          </Button>
        </div>
        <Button variant="ghost" onClick={() => setLinks(null)}>Edit request</Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="q-name" className={labelClass}>Name *</label>
          <input id="q-name" {...register('name')} autoComplete="name" className={inputClass} placeholder="Your name" />
          {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
        </div>
        <div>
          <label htmlFor="q-company" className={labelClass}>Company</label>
          <input id="q-company" {...register('company')} autoComplete="organization" className={inputClass} placeholder="Company name" />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="q-email" className={labelClass}>Email *</label>
          <input id="q-email" {...register('email')} type="email" autoComplete="email" className={inputClass} placeholder="your@email.com" />
          {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
        </div>
        <div>
          <label htmlFor="q-phone" className={labelClass}>Phone</label>
          <input id="q-phone" {...register('phone')} type="tel" autoComplete="tel" className={inputClass} placeholder="+91 XXXXX XXXXX" />
        </div>
      </div>

      <fieldset className="space-y-5 rounded-2xl border border-slate-200 p-5">
        <legend className="px-2 text-sm font-semibold text-primary-900">Specification</legend>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label htmlFor="q-product" className={labelClass}>Product *</label>
            <select id="q-product" {...register('product')} className={inputClass}>
              <option value="">Select a product…</option>
              {products.map((p) => (
                <option key={p.id} value={p.slug}>{p.name}</option>
              ))}
            </select>
            {errors.product && <p className="text-red-500 text-xs mt-1">{errors.product.message}</p>}
          </div>
          <div>
            <label htmlFor="q-application" className={labelClass}>Target application</label>
            <select id="q-application" {...register('application')} className={inputClass}>
              <option value="">Select an industry…</option>
              {applications.map((a) => (
                <option key={a.slug} value={a.slug}>{a.name}</option>
              ))}
              <option value="other">Other (describe in notes)</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label htmlFor="q-thickness" className={labelClass}>Thickness (mm)</label>
            <input id="q-thickness" {...register('thickness')} inputMode="decimal" className={inputClass} placeholder="e.g. 10" />
          </div>
          <div>
            <label htmlFor="q-density" className={labelClass}>Density (kg/m³)</label>
            <input id="q-density" {...register('density')} inputMode="decimal" className={inputClass} placeholder="e.g. 33, or leave blank for advice" />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label htmlFor="q-quantity" className={labelClass}>Order quantity *</label>
            <div className="flex gap-2">
              <input id="q-quantity" {...register('quantity')} inputMode="decimal" className={inputClass} placeholder="e.g. 200" />
              <select aria-label="Quantity unit" {...register('quantityUnit')} className={`${inputClass} w-auto shrink-0`}>
                {QUANTITY_UNITS.map((u) => (
                  <option key={u} value={u}>{u}</option>
                ))}
              </select>
            </div>
            {errors.quantity && <p className="text-red-500 text-xs mt-1">{errors.quantity.message}</p>}
          </div>
          <div>
            <label htmlFor="q-dimensions" className={labelClass}>Width / length</label>
            <input id="q-dimensions" {...register('dimensions')} className={inputClass} placeholder="e.g. 1000 mm wide × 50 m rolls" />
          </div>
        </div>
      </fieldset>

      <div>
        <label htmlFor="q-notes" className={labelClass}>Additional notes</label>
        <textarea id="q-notes" {...register('notes')} rows={4} className={`${inputClass} resize-none`} placeholder="Facing (foil, adhesive), fire rating required, colour, delivery location…" />
      </div>

      <Button type="submit" size="lg" className="w-full">
        <Send className="w-4 h-4" /> Submit Quote Request
      </Button>
    </form>
  );
}
