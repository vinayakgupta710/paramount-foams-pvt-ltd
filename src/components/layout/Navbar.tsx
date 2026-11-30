'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { Menu, X, ChevronDown, Phone, MessageCircle, ArrowRight, Headset } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/layout/Container';
import {
  MATERIAL_PRODUCTS,
  FORMAT_PRODUCTS,
  CONSUMER_PRODUCTS,
  INDUSTRY_LINKS,
  RESOURCE_LINKS,
  productHref,
} from '@/data/navigation';
import { PHONE_DISPLAY, TEL_HREF, WHATSAPP_URL, quoteHref } from '@/lib/contact';
import type { Product } from '@/types';

// "Home" is left off the desktop bar: the logo already links home, and the
// space now goes to the phone number, which B2B buyers look for first.
const navLinks = [
  { label: 'About Us', href: '/about' },
  { label: 'Products', href: '/products', mega: true },
  { label: 'Industries', href: '/industries' },
  { label: 'Guides', href: '/guides' },
  { label: 'Quality & Testing', href: '/quality' },
  { label: 'Downloads', href: '/downloads' },
  { label: 'Contact', href: '/contact' },
];

function MegaProductLink({ product, showThumb }: { product: Product; showThumb: boolean }) {
  return (
    <Link
      href={productHref(product)}
      className="group/item flex items-center gap-3 rounded-lg p-2 hover:bg-primary-50"
    >
      <span className="relative h-11 w-11 shrink-0 overflow-hidden rounded-md bg-slate-100">
        {/* Thumbnails render only once the menu has been opened, so a closed
            menu costs no image requests on every page load. */}
        {showThumb && (
          <Image src={product.image} alt="" fill sizes="44px" className="object-cover" />
        )}
      </span>
      <span className="min-w-0">
        <span className="block text-sm font-medium text-primary-900 group-hover/item:text-primary-700">
          {product.name}
        </span>
        {product.quickSpec && (
          <span className="block truncate text-xs text-slate-500">{product.quickSpec}</span>
        )}
      </span>
    </Link>
  );
}

function MegaHeading({ children }: { children: React.ReactNode }) {
  return (
    <p className="mb-2 px-2 text-xs font-semibold uppercase tracking-widest text-accent-dark">
      {children}
    </p>
  );
}

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [megaVisited, setMegaVisited] = useState(false);
  const [mobileSection, setMobileSection] = useState<'products' | 'industries' | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const megaRef = useRef<HTMLDivElement>(null);

  // Close everything on navigation. Syncing UI state to the route is the
  // intended use of this effect.
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMegaOpen(false);
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!megaOpen) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') setMegaOpen(false);
    }
    function onPointer(e: PointerEvent) {
      if (megaRef.current && !megaRef.current.contains(e.target as Node)) setMegaOpen(false);
    }
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onPointer);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onPointer);
    };
  }, [megaOpen]);

  function openMega() {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setMegaOpen(true);
    setMegaVisited(true);
  }

  // A short delay lets the pointer cross the gap between the button and the
  // panel without the panel snapping shut.
  function scheduleClose() {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setMegaOpen(false), 150);
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md shadow-md print:hidden">
      <Container as="nav" size="content" aria-label="Main">
        <div className="flex items-center justify-between gap-3 h-16 lg:h-20">
          {/* Logo */}
          <Link
            href="/"
            className="block flex-shrink-0"
            aria-label="Paramount Foams Pvt Ltd home"
          >
            <div className="relative w-[110px] h-10 lg:w-[132px] lg:h-12">
              <Image
                src="/paramount-foams-logo.png"
                alt="Paramount Foams Pvt Ltd"
                fill
                priority
                sizes="132px"
                className="object-contain object-left"
              />
            </div>
          </Link>

          {/* Desktop Nav. whitespace-nowrap stops "Quality & Testing" breaking
              onto two lines at the lg breakpoint (1024px). */}
          <div className="hidden lg:flex items-center gap-0 xl:gap-1">
            {navLinks.map((link) =>
              link.mega ? (
                <div
                  key={link.href}
                  ref={megaRef}
                  onMouseEnter={openMega}
                  onMouseLeave={scheduleClose}
                  // Keyboard users open it with Enter or Space on the button
                  // rather than on focus, so tabbing along the bar does not
                  // drag them through two dozen menu links.
                  onBlur={(e) => {
                    if (!e.currentTarget.contains(e.relatedTarget as Node)) scheduleClose();
                  }}
                >
                  <button
                    type="button"
                    aria-expanded={megaOpen}
                    aria-controls="products-mega-menu"
                    onClick={() => (megaOpen ? setMegaOpen(false) : openMega())}
                    className={cn(
                      'flex items-center gap-1 whitespace-nowrap px-2 xl:px-3 py-2 rounded-md text-sm font-medium transition-colors',
                      megaOpen || pathname.startsWith('/products')
                        ? 'text-primary-900 bg-primary-50'
                        : 'text-slate-700 hover:text-primary-900 hover:bg-primary-50'
                    )}
                  >
                    {link.label}
                    <ChevronDown className={cn('w-3 h-3 transition-transform', megaOpen && 'rotate-180')} />
                  </button>

                  {/* Mega-menu. Always in the HTML (crawlable links to every
                      product and industry), shown and hidden with CSS. */}
                  <div
                    id="products-mega-menu"
                    className={cn(
                      'absolute left-0 right-0 top-full border-t border-slate-100 bg-white shadow-2xl transition-all duration-150',
                      megaOpen ? 'visible opacity-100' : 'invisible opacity-0'
                    )}
                  >
                    <Container size="content" className="py-8">
                      <div className="grid grid-cols-12 gap-6 max-h-[calc(100vh-7rem)] overflow-y-auto">
                        <div className="col-span-3">
                          <MegaHeading>By material</MegaHeading>
                          {MATERIAL_PRODUCTS.map((p) => (
                            <MegaProductLink key={p.slug} product={p} showThumb={megaVisited} />
                          ))}
                          <Link
                            href="/products"
                            className="mt-2 inline-flex items-center gap-1 px-2 text-sm font-semibold text-primary-600 hover:text-primary-800"
                          >
                            All products and spec matrix <ArrowRight className="h-3.5 w-3.5" />
                          </Link>
                        </div>

                        <div className="col-span-3">
                          <MegaHeading>Insulation formats</MegaHeading>
                          {FORMAT_PRODUCTS.map((p) => (
                            <MegaProductLink key={p.slug} product={p} showThumb={megaVisited} />
                          ))}
                          <div className="mt-5">
                            <MegaHeading>Consumer products</MegaHeading>
                            <ul className="grid grid-cols-2 gap-x-2">
                              {CONSUMER_PRODUCTS.map((p) => (
                                <li key={p.slug}>
                                  <Link
                                    href={productHref(p)}
                                    className="block rounded-lg px-2 py-1.5 text-sm text-slate-600 hover:bg-primary-50 hover:text-primary-900"
                                  >
                                    {p.name}
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>

                        <div className="col-span-3">
                          <MegaHeading>By industry</MegaHeading>
                          <ul>
                            {INDUSTRY_LINKS.map((l) => (
                              <li key={l.href}>
                                <Link
                                  href={l.href}
                                  className="block rounded-lg px-2 py-2 text-sm text-slate-600 hover:bg-primary-50 hover:text-primary-900"
                                >
                                  {l.label}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="col-span-3 space-y-5">
                          <div>
                            <MegaHeading>Engineering resources</MegaHeading>
                            <ul>
                              {RESOURCE_LINKS.map((l) => (
                                <li key={l.href}>
                                  <Link
                                    href={l.href}
                                    className="block rounded-lg px-2 py-1.5 hover:bg-primary-50"
                                  >
                                    <span className="block text-sm font-medium text-primary-900">{l.label}</span>
                                    <span className="block text-xs text-slate-500">{l.description}</span>
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div className="rounded-2xl bg-primary-900 p-5 text-white">
                            <Headset className="mb-3 h-6 w-6 text-accent" aria-hidden="true" />
                            <p className="font-heading font-semibold">Talk to an application engineer</p>
                            <p className="mt-1 text-xs leading-relaxed text-primary-200">
                              Send the duty or an existing datasheet and we will name the grade.
                            </p>
                            <div className="mt-4 flex flex-col gap-2">
                              <a
                                href={TEL_HREF}
                                className="inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-accent-light"
                              >
                                <Phone className="h-4 w-4" aria-hidden="true" /> {PHONE_DISPLAY}
                              </a>
                              <a
                                href={WHATSAPP_URL}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-accent-light"
                              >
                                <MessageCircle className="h-4 w-4" aria-hidden="true" /> WhatsApp an engineer
                              </a>
                            </div>
                          </div>
                        </div>
                      </div>
                    </Container>
                  </div>
                </div>
              ) : (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={pathname.startsWith(link.href) ? 'page' : undefined}
                  className={cn(
                    'whitespace-nowrap px-2 xl:px-3 py-2 rounded-md text-sm font-medium transition-colors',
                    pathname.startsWith(link.href)
                      ? 'text-primary-900 bg-primary-50'
                      : 'text-slate-700 hover:text-primary-900 hover:bg-primary-50'
                  )}
                >
                  {link.label}
                </Link>
              )
            )}
          </div>

          {/* Click-to-call and CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href={TEL_HREF}
              className="inline-flex items-center gap-2 whitespace-nowrap rounded-md px-2 py-2 text-sm font-semibold text-primary-900 hover:bg-primary-50"
              aria-label={`Call ${PHONE_DISPLAY}`}
            >
              <Phone className="h-4 w-4 text-accent-dark" aria-hidden="true" />
              <span className="hidden xl:inline">{PHONE_DISPLAY}</span>
            </a>
            <Button href={quoteHref()} size="sm" className="whitespace-nowrap">
              Get a Quote
            </Button>
          </div>

          {/* Mobile: call + hamburger */}
          <div className="flex items-center gap-1 lg:hidden">
            <a
              href={TEL_HREF}
              className="p-2 rounded-md text-primary-900"
              aria-label={`Call ${PHONE_DISPLAY}`}
            >
              <Phone className="w-5 h-5" />
            </a>
            <button
              type="button"
              onClick={() => setOpen(!open)}
              className="p-2 rounded-md text-slate-700 transition-colors"
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              aria-controls="mobile-menu"
            >
              {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {open && (
          <div
            id="mobile-menu"
            className="lg:hidden bg-white border-t border-slate-100 pb-4 max-h-[calc(100vh-4rem)] overflow-y-auto"
          >
            <Link href="/" className="block px-4 py-3 text-slate-700 font-medium">
              Home
            </Link>
            {navLinks.map((link) => {
              if (link.mega || link.href === '/industries') {
                const section = link.mega ? 'products' : 'industries';
                const expanded = mobileSection === section;
                return (
                  <div key={link.href}>
                    <button
                      type="button"
                      aria-expanded={expanded}
                      onClick={() => setMobileSection(expanded ? null : section)}
                      className="flex items-center justify-between w-full px-4 py-3 text-slate-700 font-medium"
                    >
                      {link.label}
                      <ChevronDown className={cn('w-4 h-4 transition-transform', expanded && 'rotate-180')} />
                    </button>
                    {expanded && section === 'products' && (
                      <div className="bg-slate-50 px-4 py-2 space-y-3">
                        <Link href="/products" className="block py-2 text-sm text-primary-900 font-semibold">
                          All products
                        </Link>
                        {[
                          ['By material', MATERIAL_PRODUCTS],
                          ['Insulation formats', FORMAT_PRODUCTS],
                          ['Consumer products', CONSUMER_PRODUCTS],
                        ].map(([heading, list]) => (
                          <div key={heading as string}>
                            <p className="text-xs font-semibold uppercase tracking-widest text-accent-dark">
                              {heading as string}
                            </p>
                            {(list as Product[]).map((p) => (
                              <Link key={p.slug} href={productHref(p)} className="block py-2 text-sm text-slate-600">
                                {p.name}
                              </Link>
                            ))}
                          </div>
                        ))}
                      </div>
                    )}
                    {expanded && section === 'industries' && (
                      <div className="bg-slate-50 px-4 py-2">
                        <Link href="/industries" className="block py-2 text-sm text-primary-900 font-semibold">
                          All industries
                        </Link>
                        {INDUSTRY_LINKS.map((l) => (
                          <Link key={l.href} href={l.href} className="block py-2 text-sm text-slate-600">
                            {l.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              }
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className="block px-4 py-3 text-slate-700 font-medium hover:text-primary-900"
                >
                  {link.label}
                </Link>
              );
            })}
            <div className="px-4 pt-2">
              <Button href={quoteHref()} className="w-full">
                Get a Quote
              </Button>
            </div>
          </div>
        )}
      </Container>
    </header>
  );
}
