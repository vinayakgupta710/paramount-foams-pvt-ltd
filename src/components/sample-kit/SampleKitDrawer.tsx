'use client';

import { useEffect, useRef, useState } from 'react';
import { X, Plus, Trash2, MessageCircle, Mail, Package, Check } from 'lucide-react';
import { cn } from '@/lib/utils';
import { products } from '@/data/products';
import { FACINGS, facingLabel, type FacingId } from '@/data/laminations';
import { whatsappLink, mailtoLink } from '@/lib/contact';
import { trackEvent } from '@/lib/analytics';

const MAX_SWATCHES = 4;
const GSTIN_PATTERN = /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/;

interface Swatch {
  product: string;
  thickness: string;
  facing: FacingId;
}

interface Shipping {
  name: string;
  company: string;
  gstin: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  pin: string;
}

const EMPTY_SHIPPING: Shipping = {
  name: '',
  company: '',
  gstin: '',
  email: '',
  phone: '',
  address: '',
  city: '',
  state: '',
  pin: '',
};

const STEPS = ['Choose swatches', 'Company & shipping', 'Review & send'] as const;

const inputClass =
  'w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm focus:border-transparent focus:outline-none focus:ring-2 focus:ring-primary-500';
const labelClass = 'mb-1 block text-xs font-semibold text-primary-900';

function productName(slug: string): string {
  return products.find((p) => p.slug === slug)?.name ?? slug;
}

function validateShipping(s: Shipping): Partial<Record<keyof Shipping, string>> {
  const errors: Partial<Record<keyof Shipping, string>> = {};
  if (s.name.trim().length < 2) errors.name = 'Please enter your name';
  if (s.company.trim().length < 2) errors.company = 'Please enter your company';
  if (s.gstin && !GSTIN_PATTERN.test(s.gstin.trim().toUpperCase()))
    errors.gstin = 'GSTIN should be 15 characters, e.g. 06ABCDE1234F1Z5';
  if (!/^\S+@\S+\.\S+$/.test(s.email.trim())) errors.email = 'Please enter a valid email';
  if (s.phone.replace(/\D/g, '').length < 10) errors.phone = 'Please enter a phone number';
  if (s.address.trim().length < 5) errors.address = 'Please enter a shipping address';
  if (!/^[1-9][0-9]{5}$/.test(s.pin.trim())) errors.pin = 'Six-digit PIN code';
  return errors;
}

interface SampleKitDrawerProps {
  initialProduct?: string;
  onClose: () => void;
}

/**
 * "Request a physical sample kit": a three-step slide-over. Buyers pick up to
 * four swatches (product, thickness, facing), enter company, GST, and
 * shipping details, then the request is handed off to WhatsApp or email the
 * same way the quote form works. There is no backend on a static site, so
 * dispatch tracking is the team replying with the courier number.
 */
export function SampleKitDrawer({ initialProduct, onClose }: SampleKitDrawerProps) {
  const [step, setStep] = useState(0);
  const [swatches, setSwatches] = useState<Swatch[]>([
    { product: initialProduct && products.some((p) => p.slug === initialProduct) ? initialProduct : '', thickness: '', facing: 'none' },
  ]);
  const [shipping, setShipping] = useState<Shipping>(EMPTY_SHIPPING);
  const [errors, setErrors] = useState<Partial<Record<keyof Shipping, string>>>({});
  const [swatchError, setSwatchError] = useState('');
  const [sent, setSent] = useState<{ wa: string; mail: string } | null>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);

  // Modal behaviour: lock page scroll, close on Escape, keep Tab inside the
  // panel, and return focus to whatever opened it.
  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const { overflow } = document.body.style;
    document.body.style.overflow = 'hidden';
    headingRef.current?.focus();

    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose();
      if (e.key !== 'Tab' || !panelRef.current) return;
      const focusable = panelRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])'
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = overflow;
      document.removeEventListener('keydown', onKey);
      previouslyFocused?.focus?.();
    };
  }, [onClose]);

  useEffect(() => {
    headingRef.current?.focus();
  }, [step]);

  function updateSwatch(i: number, patch: Partial<Swatch>) {
    setSwatches((list) => list.map((s, j) => (j === i ? { ...s, ...patch } : s)));
  }

  function next() {
    if (step === 0) {
      if (swatches.some((s) => !s.product)) {
        setSwatchError('Choose a product for every swatch, or remove the empty one.');
        return;
      }
      setSwatchError('');
    }
    if (step === 1) {
      const e = validateShipping(shipping);
      setErrors(e);
      if (Object.keys(e).length > 0) return;
    }
    setStep((s) => Math.min(s + 1, STEPS.length - 1));
  }

  function send() {
    const lines = [
      `Sample kit request from ${shipping.name} (${shipping.company})`,
      shipping.gstin ? `GSTIN: ${shipping.gstin.toUpperCase()}` : null,
      `Email: ${shipping.email}`,
      `Phone: ${shipping.phone}`,
      '',
      'Swatches:',
      ...swatches.map(
        (s, i) =>
          `${i + 1}. ${productName(s.product)}${s.thickness ? `, ${s.thickness} mm` : ''}${s.facing !== 'none' ? `, ${facingLabel(s.facing)}` : ''}`
      ),
      '',
      'Ship to:',
      shipping.address,
      [shipping.city, shipping.state, shipping.pin].filter(Boolean).join(', '),
    ].filter((l) => l !== null) as string[];
    const body = lines.join('\n');
    const wa = whatsappLink(body);
    const mail = mailtoLink(`Sample kit request from ${shipping.company}`, body);
    trackEvent('generate_lead', { form_type: 'sample_kit', swatches: swatches.length });
    setSent({ wa, mail });
    window.open(wa, '_blank', 'noopener');
  }

  const field = (key: keyof Shipping, label: string, opts: { type?: string; autoComplete?: string; placeholder?: string; className?: string } = {}) => (
    <div className={opts.className}>
      <label htmlFor={`sk-${key}`} className={labelClass}>
        {label}
      </label>
      <input
        id={`sk-${key}`}
        type={opts.type ?? 'text'}
        autoComplete={opts.autoComplete}
        placeholder={opts.placeholder}
        value={shipping[key]}
        onChange={(e) => setShipping((s) => ({ ...s, [key]: e.target.value }))}
        aria-invalid={Boolean(errors[key])}
        aria-describedby={errors[key] ? `sk-${key}-err` : undefined}
        className={inputClass}
      />
      {errors[key] && (
        <p id={`sk-${key}-err`} className="mt-1 text-xs text-red-600">
          {errors[key]}
        </p>
      )}
    </div>
  );

  return (
    <div className="fixed inset-0 z-[60] print:hidden">
      <button
        type="button"
        aria-label="Close sample kit"
        onClick={onClose}
        className="absolute inset-0 h-full w-full cursor-default bg-slate-900/50 backdrop-blur-sm"
      />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="sample-kit-title"
        className="absolute inset-y-0 right-0 flex w-full max-w-lg flex-col bg-white shadow-2xl"
      >
        <div className="flex items-start justify-between gap-4 border-b border-slate-100 px-6 py-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-accent-dark">
              {sent ? 'Request ready' : `Step ${step + 1} of ${STEPS.length}`}
            </p>
            <h2
              id="sample-kit-title"
              ref={headingRef}
              tabIndex={-1}
              className="mt-1 font-heading text-xl font-bold text-primary-900 focus:outline-none"
            >
              {sent ? 'Almost there' : STEPS[step]}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 hover:text-primary-900"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {!sent && (
          <ol className="flex gap-2 px-6 pt-4" aria-label="Progress">
            {STEPS.map((label, i) => (
              <li
                key={label}
                aria-current={i === step ? 'step' : undefined}
                className={cn('h-1.5 flex-1 rounded-full', i <= step ? 'bg-accent' : 'bg-slate-200')}
              >
                <span className="sr-only">{label}</span>
              </li>
            ))}
          </ol>
        )}

        <div className="flex-1 overflow-y-auto px-6 py-6">
          {sent ? (
            <div className="space-y-5 text-center">
              <Package className="mx-auto h-12 w-12 text-green-600" aria-hidden="true" />
              <p className="text-slate-600">
                We have opened WhatsApp with your sample kit request ready to send. Our team will
                confirm the kit and reply with the courier tracking number once it is dispatched.
              </p>
              <div className="flex flex-col gap-3">
                <a
                  href={sent.wa}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-green-600 px-6 py-3 font-semibold text-white hover:bg-green-700"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" /> Send on WhatsApp
                </a>
                <a
                  href={sent.mail}
                  className="inline-flex items-center justify-center gap-2 rounded-lg border-2 border-primary px-6 py-3 font-semibold text-primary hover:bg-primary hover:text-white"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" /> Send by email
                </a>
              </div>
            </div>
          ) : step === 0 ? (
            <div className="space-y-4">
              <p className="text-sm text-slate-600">
                Pick up to {MAX_SWATCHES} swatches. Leave thickness blank and we will send our
                standard gauge.
              </p>
              {swatches.map((s, i) => (
                <fieldset key={i} className="rounded-2xl border border-slate-200 p-4">
                  <legend className="px-1 text-xs font-semibold text-slate-500">Swatch {i + 1}</legend>
                  <div className="space-y-3">
                    <div>
                      <label htmlFor={`sk-product-${i}`} className={labelClass}>Product</label>
                      <select
                        id={`sk-product-${i}`}
                        value={s.product}
                        onChange={(e) => updateSwatch(i, { product: e.target.value })}
                        className={inputClass}
                      >
                        <option value="">Select a product…</option>
                        {products.map((p) => (
                          <option key={p.slug} value={p.slug}>{p.name}</option>
                        ))}
                      </select>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label htmlFor={`sk-thickness-${i}`} className={labelClass}>Thickness (mm)</label>
                        <input
                          id={`sk-thickness-${i}`}
                          inputMode="decimal"
                          value={s.thickness}
                          onChange={(e) => updateSwatch(i, { thickness: e.target.value })}
                          placeholder="e.g. 6"
                          className={inputClass}
                        />
                      </div>
                      <div>
                        <label htmlFor={`sk-facing-${i}`} className={labelClass}>Facing</label>
                        <select
                          id={`sk-facing-${i}`}
                          value={s.facing}
                          onChange={(e) => updateSwatch(i, { facing: e.target.value as FacingId })}
                          className={inputClass}
                        >
                          {FACINGS.map((f) => (
                            <option key={f.id} value={f.id}>{f.label}</option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </div>
                  {swatches.length > 1 && (
                    <button
                      type="button"
                      onClick={() => setSwatches((list) => list.filter((_, j) => j !== i))}
                      className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-red-600"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" /> Remove swatch {i + 1}
                    </button>
                  )}
                </fieldset>
              ))}
              {swatchError && <p className="text-sm text-red-600">{swatchError}</p>}
              <button
                type="button"
                disabled={swatches.length >= MAX_SWATCHES}
                onClick={() => setSwatches((list) => [...list, { product: '', thickness: '', facing: 'none' }])}
                className="inline-flex items-center gap-2 rounded-lg border border-dashed border-slate-300 px-4 py-2.5 text-sm font-semibold text-primary-700 hover:border-primary-400 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
                {swatches.length >= MAX_SWATCHES ? `Maximum ${MAX_SWATCHES} swatches` : 'Add another swatch'}
              </button>
            </div>
          ) : step === 1 ? (
            <div className="grid grid-cols-2 gap-4">
              {field('name', 'Your name *', { autoComplete: 'name', className: 'col-span-2 sm:col-span-1' })}
              {field('company', 'Company *', { autoComplete: 'organization', className: 'col-span-2 sm:col-span-1' })}
              {field('gstin', 'GSTIN (optional)', { placeholder: '06ABCDE1234F1Z5', className: 'col-span-2' })}
              {field('email', 'Email *', { type: 'email', autoComplete: 'email', className: 'col-span-2 sm:col-span-1' })}
              {field('phone', 'Phone *', { type: 'tel', autoComplete: 'tel', className: 'col-span-2 sm:col-span-1' })}
              {field('address', 'Shipping address *', { autoComplete: 'street-address', className: 'col-span-2' })}
              {field('city', 'City', { autoComplete: 'address-level2' })}
              {field('state', 'State', { autoComplete: 'address-level1' })}
              {field('pin', 'PIN code *', { autoComplete: 'postal-code', className: 'col-span-2 sm:col-span-1' })}
            </div>
          ) : (
            <div className="space-y-6 text-sm">
              <div>
                <h3 className="mb-2 font-semibold text-primary-900">Swatches</h3>
                <ul className="space-y-2">
                  {swatches.map((s, i) => (
                    <li key={i} className="flex items-start gap-2 text-slate-700">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-green-600" aria-hidden="true" />
                      <span>
                        {productName(s.product)}
                        {s.thickness && `, ${s.thickness} mm`}
                        {s.facing !== 'none' && `, ${facingLabel(s.facing)}`}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="mb-2 font-semibold text-primary-900">Ship to</h3>
                <p className="text-slate-700">
                  {shipping.name}, {shipping.company}
                  {shipping.gstin && <><br />GSTIN {shipping.gstin.toUpperCase()}</>}
                  <br />
                  {shipping.address}
                  <br />
                  {[shipping.city, shipping.state, shipping.pin].filter(Boolean).join(', ')}
                </p>
              </div>
            </div>
          )}
        </div>

        {!sent && (
          <div className="flex items-center justify-between gap-3 border-t border-slate-100 px-6 py-4">
            <button
              type="button"
              onClick={() => (step === 0 ? onClose() : setStep((s) => s - 1))}
              className="rounded-lg px-4 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-100"
            >
              {step === 0 ? 'Cancel' : 'Back'}
            </button>
            {step < STEPS.length - 1 ? (
              <button
                type="button"
                onClick={next}
                className="rounded-lg bg-primary-900 px-6 py-2.5 text-sm font-semibold text-white hover:bg-primary-800"
              >
                Continue
              </button>
            ) : (
              <button
                type="button"
                onClick={send}
                className="inline-flex items-center gap-2 rounded-lg bg-accent px-6 py-2.5 text-sm font-semibold text-white hover:bg-accent-dark"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" /> Send request
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
