import Link from 'next/link';
import Image from 'next/image';
import { Mail, Phone, MapPin, MessageCircle } from 'lucide-react';
import { categories } from '@/data/categories';
import { Container } from '@/components/layout/Container';
import { CONTACT_EMAILS, PHONE_DISPLAY, WHATSAPP_URL, TEL_HREF } from '@/lib/contact';

// Social links are hidden until the Facebook/Instagram pages are ready.
// Re-enable by uncommenting this array and the render block below, then update
// the hrefs to the live profile URLs.
// const socialLinks = [
//   {
//     label: 'Facebook',
//     href: 'https://www.facebook.com/paramountfoamspvtltd/',
//     svg: (
//       <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" aria-hidden="true">
//         <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
//       </svg>
//     ),
//   },
//   {
//     label: 'Instagram',
//     href: 'https://www.instagram.com/paramountfoams',
//     svg: (
//       <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4" aria-hidden="true">
//         <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
//         <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
//         <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
//       </svg>
//     ),
//   },
// ];

const quickLinks = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about' },
  { label: 'Applications', href: '/applications' },
  { label: 'Quality & Testing', href: '/quality' },
  { label: 'Downloads', href: '/downloads' },
  { label: 'Contact Us', href: '/contact' },
];

export function Footer() {
  return (
    <footer className="bg-surface border-t border-slate-200 text-slate-600">
      <Container size="content" className="py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <Link href="/" className="inline-block mb-4" aria-label="Paramount Foams Pvt Ltd home">
              <Image
                src="/paramount-foams-logo.png"
                alt="Paramount Foams Pvt Ltd"
                width={140}
                height={51}
                className="h-12 w-auto"
              />
            </Link>
            <p className="text-slate-600 text-sm leading-relaxed mb-6">
              Precision-engineered XLPE foam, made in India. We manufacture cross-linked
              polyethylene foam solutions for thermal and acoustic insulation for HVAC, construction, automotive, defence etc.
            </p>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              WhatsApp Us
            </a>
          </div>

          {/* Solutions */}
          <div>
            <h3 className="font-heading font-semibold text-primary-900 mb-4">Solution Categories</h3>
            <ul className="space-y-2">
              {categories.map((cat) => (
                <li key={cat.slug}>
                  <Link
                    href={`/solutions/${cat.slug}`}
                    className="text-slate-600 hover:text-accent text-sm transition-colors"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-heading font-semibold text-primary-900 mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-slate-600 hover:text-accent text-sm transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-heading font-semibold text-primary-900 mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-accent mt-0.5 shrink-0" />
                <span className="text-slate-600 text-sm">
                  <span className="font-semibold text-primary-900">Delhi Office:</span><br />
                  350, SF, Tarun Enclave,<br />
                  Pitampura, New Delhi-110034
                </span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-accent mt-0.5 shrink-0" />
                <span className="text-slate-600 text-sm">
                  <span className="font-semibold text-primary-900">Factory:</span><br />
                  O1 and O1A, Industrial Area,<br />
                  Sonipat-131001, Haryana
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-accent shrink-0" />
                <a href={TEL_HREF} className="text-slate-600 hover:text-accent text-sm transition-colors">
                  {PHONE_DISPLAY}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-accent mt-0.5 shrink-0" />
                <span className="flex flex-col gap-0.5">
                  {CONTACT_EMAILS.map((email) => (
                    <a key={email} href={`mailto:${email}`} className="text-slate-600 hover:text-accent text-sm transition-colors">
                      {email}
                    </a>
                  ))}
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-200 mt-12 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-slate-500 text-sm md:flex-1">
            © {new Date().getFullYear()} Paramount Foams Pvt Ltd. All rights reserved.
          </p>
          {/* Social links hidden until the Facebook/Instagram pages are ready.
              Re-enable together with the socialLinks array above. */}
          {/* <div className="flex items-center gap-4">
            {socialLinks.map(({ label, href, svg }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="text-slate-500 hover:text-accent transition-colors"
              >
                {svg}
              </a>
            ))}
          </div> */}
          <div className="md:flex-1 md:flex md:justify-end">
            <Image
              src="/makeinindia.png"
              alt="Make in India"
              // Declared at its rendered size (h-8, so roughly 69px wide),
              // not the 943px intrinsic size of the source file. next/image
              // builds the srcset from these numbers, and the old values made
              // a 32px-tall footer badge download a 1080px-wide image.
              width={138}
              height={64}
              className="h-8 w-auto"
            />
          </div>
        </div>
      </Container>
    </footer>
  );
}
