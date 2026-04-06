'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Send, CheckCircle } from 'lucide-react';
import { products } from '@/data/products';

const schema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  company: z.string().optional(),
  email: z.string().email('Please enter a valid email address'),
  phone: z.string().optional(),
  product: z.string().min(1, 'Please select a product'),
  quantity: z.string().min(1, 'Please enter quantity'),
  dimensions: z.string().optional(),
  branding: z.enum(['yes', 'no']),
  notes: z.string().optional(),
});

type FormData = z.infer<typeof schema>;

export function QuoteForm() {
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<FormData>({ resolver: zodResolver(schema), defaultValues: { branding: 'no' } });

  const onSubmit = async (data: FormData) => {
    setError('');
    try {
      const res = await fetch('/api/quote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error();
      setSubmitted(true);
      reset();
    } catch {
      setError('Something went wrong. Please try again or contact us directly.');
    }
  };

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center text-center py-12 gap-4">
        <CheckCircle className="w-12 h-12 text-green-500" />
        <h3 className="font-heading font-bold text-xl text-primary-900">Quote Request Sent!</h3>
        <p className="text-slate-500">We will prepare your quote and respond within 24 hours.</p>
        <Button variant="outline" onClick={() => setSubmitted(false)}>Submit Another</Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label className="block text-sm font-medium text-primary-900 mb-1.5">Name *</label>
          <input {...register('name')} className="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent" placeholder="Your name" />
          {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
        </div>
        <div>
          <label className="block text-sm font-medium text-primary-900 mb-1.5">Company</label>
          <input {...register('company')} className="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent" placeholder="Company name" />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label className="block text-sm font-medium text-primary-900 mb-1.5">Email *</label>
          <input {...register('email')} type="email" className="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent" placeholder="your@email.com" />
          {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
        </div>
        <div>
          <label className="block text-sm font-medium text-primary-900 mb-1.5">Phone</label>
          <input {...register('phone')} type="tel" className="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent" placeholder="+91 XXXXX XXXXX" />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-primary-900 mb-1.5">Product *</label>
        <select {...register('product')} className="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white">
          <option value="">Select a product…</option>
          {products.map((p) => (
            <option key={p.id} value={p.slug}>{p.name}</option>
          ))}
        </select>
        {errors.product && <p className="text-red-500 text-xs mt-1">{errors.product.message}</p>}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label className="block text-sm font-medium text-primary-900 mb-1.5">Quantity (approx.) *</label>
          <input {...register('quantity')} className="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent" placeholder="e.g. 500 pcs / 200 rolls" />
          {errors.quantity && <p className="text-red-500 text-xs mt-1">{errors.quantity.message}</p>}
        </div>
        <div>
          <label className="block text-sm font-medium text-primary-900 mb-1.5">Custom Dimensions</label>
          <input {...register('dimensions')} className="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent" placeholder="e.g. 120cm × 60cm × 5mm" />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-primary-900 mb-2">Custom Branding Required?</label>
        <div className="flex gap-4">
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="radio" value="yes" {...register('branding')} className="accent-primary-700" />
            <span className="text-sm text-slate-600">Yes — laser imprint branding</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="radio" value="no" {...register('branding')} className="accent-primary-700" />
            <span className="text-sm text-slate-600">No</span>
          </label>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-primary-900 mb-1.5">Additional Notes</label>
        <textarea {...register('notes')} rows={4} className="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none" placeholder="Colour preferences, delivery location, special requirements…" />
      </div>

      {error && <p className="text-red-500 text-sm">{error}</p>}

      <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
        {isSubmitting ? 'Submitting…' : (
          <>
            <Send className="w-4 h-4" /> Submit Quote Request
          </>
        )}
      </Button>
    </form>
  );
}
