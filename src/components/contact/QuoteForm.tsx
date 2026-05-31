'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Send, MessageCircle, Mail } from 'lucide-react';
import { products } from '@/data/products';
import { whatsappLink, mailtoLink } from '@/lib/contact';

const schema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  company: z.string().optional(),
  email: z.string().email('Please enter a valid email address'),
  phone: z.string().optional(),
  product: z.string().min(1, 'Please select a product'),
  quantity: z.string().min(1, 'Please enter quantity'),
  dimensions: z.string().optional(),
  notes: z.string().optional(),
});

type FormData = z.infer<typeof schema>;

export function QuoteForm() {
  // Once set, the form has been handed off to WhatsApp/email and we show the
  // confirmation screen with the ready-to-send links.
  const [links, setLinks] = useState<{ wa: string; mail: string } | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  const onSubmit = (data: FormData) => {
    const productName = products.find((p) => p.slug === data.product)?.name ?? data.product;
    const subject = `Quote Request from ${data.name} - ${productName}`;
    const body = [
      `Quote request from ${data.name}${data.company ? ` (${data.company})` : ''}`,
      `Email: ${data.email}`,
      data.phone ? `Phone: ${data.phone}` : null,
      '',
      `Product: ${productName}`,
      `Quantity: ${data.quantity}`,
      data.dimensions ? `Dimensions: ${data.dimensions}` : null,
      data.notes ? `Notes: ${data.notes}` : null,
    ]
      .filter((line) => line !== null)
      .join('\n');

    const wa = whatsappLink(body);
    setLinks({ wa, mail: mailtoLink(subject, body) });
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
        <label className="block text-sm font-medium text-primary-900 mb-1.5">Additional Notes</label>
        <textarea {...register('notes')} rows={4} className="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none" placeholder="Colour preferences, delivery location, special requirements…" />
      </div>

      <Button type="submit" size="lg" className="w-full">
        <Send className="w-4 h-4" /> Submit Quote Request
      </Button>
    </form>
  );
}
