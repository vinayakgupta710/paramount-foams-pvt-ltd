import { Link } from '@/i18n/navigation';
import { Mail, Phone, MapPin, MessageCircle } from 'lucide-react';
import { categories } from '@/data/categories';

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
    <footer className="bg-primary-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-gradient-brand rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm font-heading">PF</span>
              </div>
              <div>
                <div className="font-heading font-bold text-sm">Paramount Foams</div>
                <div className="text-xs text-primary-300">Pvt Ltd</div>
              </div>
            </div>
            <p className="text-primary-200 text-sm leading-relaxed mb-6">
              Engineering Excellence in XLPE Foam. India's trusted manufacturer of cross-linked
              polyethylene foam products for sports, agriculture, insulation, and construction.
            </p>
            <a
              href="https://wa.me/91XXXXXXXXXX"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              WhatsApp Us
            </a>
          </div>

          {/* Products */}
          <div>
            <h3 className="font-heading font-semibold text-white mb-4">Product Categories</h3>
            <ul className="space-y-2">
              {categories.map((cat) => (
                <li key={cat.slug}>
                  <Link
                    href={`/products/${cat.slug}`}
                    className="text-primary-200 hover:text-accent text-sm transition-colors"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-heading font-semibold text-white mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-primary-200 hover:text-accent text-sm transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-heading font-semibold text-white mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-accent mt-0.5 shrink-0" />
                <span className="text-primary-200 text-sm">
                  Paramount Foams Pvt Ltd<br />
                  Industrial Area, India
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-accent shrink-0" />
                <a href="tel:+91XXXXXXXXXX" className="text-primary-200 hover:text-accent text-sm transition-colors">
                  +91 XXXXX XXXXX
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-accent shrink-0" />
                <a href="mailto:info@paramountfoams.com" className="text-primary-200 hover:text-accent text-sm transition-colors">
                  info@paramountfoams.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-800 mt-12 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-primary-300 text-sm">
            © {new Date().getFullYear()} Paramount Foams Pvt Ltd. All rights reserved.
          </p>
          <p className="text-primary-400 text-xs">
            Made in India · Exporting Worldwide
          </p>
        </div>
      </div>
    </footer>
  );
}
