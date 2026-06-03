import { MapPin, Phone, Mail, MessageCircle, Clock } from 'lucide-react';
import { CONTACT_EMAILS, PHONE_DISPLAY, WHATSAPP_URL, TEL_HREF } from '@/lib/contact';

export function ContactInfo() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-heading text-xl font-bold text-primary-900 mb-6">Get in Touch</h2>
        <p className="text-slate-500 text-sm leading-relaxed mb-6">
          Tell us about your application and our team responds within 24 hours. For urgent orders, WhatsApp is the fastest way to reach us.
        </p>
      </div>

      <div className="space-y-4">
        <div className="flex items-start gap-4 p-4 bg-surface rounded-xl">
          <MapPin className="w-5 h-5 text-accent mt-0.5 shrink-0" />
          <div>
            <p className="font-semibold text-primary-900 text-sm mb-1">Delhi Office</p>
            <p className="text-slate-500 text-sm">350, SF, Tarun Enclave,<br />Pitampura, New Delhi-110034</p>
          </div>
        </div>

        <div className="flex items-start gap-4 p-4 bg-surface rounded-xl">
          <MapPin className="w-5 h-5 text-accent mt-0.5 shrink-0" />
          <div>
            <p className="font-semibold text-primary-900 text-sm mb-1">Factory</p>
            <p className="text-slate-500 text-sm">O1 and O1A, Industrial Area,<br />Sonipat-131001, Haryana</p>
          </div>
        </div>

        <div className="flex items-center gap-4 p-4 bg-surface rounded-xl">
          <Phone className="w-5 h-5 text-accent shrink-0" />
          <div>
            <p className="font-semibold text-primary-900 text-sm mb-1">Phone</p>
            <a href={TEL_HREF} className="text-primary-600 hover:text-primary-800 text-sm">{PHONE_DISPLAY}</a>
          </div>
        </div>

        <div className="flex items-start gap-4 p-4 bg-surface rounded-xl">
          <Mail className="w-5 h-5 text-accent mt-0.5 shrink-0" />
          <div>
            <p className="font-semibold text-primary-900 text-sm mb-1">Email</p>
            {CONTACT_EMAILS.map((email) => (
              <a key={email} href={`mailto:${email}`} className="block text-primary-600 hover:text-primary-800 text-sm">{email}</a>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-4 p-4 bg-surface rounded-xl">
          <Clock className="w-5 h-5 text-accent shrink-0" />
          <div>
            <p className="font-semibold text-primary-900 text-sm mb-1">Business Hours</p>
            <p className="text-slate-500 text-sm">Mon–Sat: 9:00 AM – 6:00 PM IST</p>
          </div>
        </div>
      </div>

      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center gap-3 bg-green-600 hover:bg-green-700 text-white px-6 py-4 rounded-xl font-semibold transition-colors w-full"
      >
        <MessageCircle className="w-5 h-5" />
        Chat on WhatsApp
      </a>
    </div>
  );
}
