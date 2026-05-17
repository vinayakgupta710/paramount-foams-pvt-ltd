'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useState, useEffect } from 'react';
import { Menu, X, ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/layout/Container';
import { categories } from '@/data/categories';

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about' },
  { label: 'Products', href: '/products', hasDropdown: true },
  { label: 'Foams', href: '/foams' },
  { label: 'Applications', href: '/applications' },
  { label: 'Quality & Testing', href: '/quality' },
  { label: 'Downloads', href: '/downloads' },
  { label: 'Contact', href: '/contact' },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const pathname = usePathname();
  const isLightBgPage =
    /^\/products\/[^/]+\/[^/]+$/.test(pathname) ||
    /^\/foams\/[^/]+$/.test(pathname) ||
    /^\/applications\/[^/]+$/.test(pathname);
  const solid = isLightBgPage || scrolled;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        solid ? 'bg-white/95 backdrop-blur-md shadow-md' : 'bg-transparent'
      )}
    >
      <Container as="nav" size="content">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link
            href="/"
            className="block flex-shrink-0"
            aria-label="Paramount Foams Pvt Ltd home"
          >
            <div className="relative w-[110px] h-10 lg:w-[132px] lg:h-12">
              <Image
                src="/paramount-foams-logo-white.png"
                alt="Paramount Foams Pvt Ltd"
                fill
                priority
                sizes="132px"
                className={cn(
                  'object-contain object-left transition-opacity duration-300',
                  solid ? 'opacity-0' : 'opacity-100'
                )}
              />
              <Image
                src="/paramount-foams-logo.png"
                alt=""
                aria-hidden
                fill
                priority
                sizes="132px"
                className={cn(
                  'object-contain object-left transition-opacity duration-300',
                  solid ? 'opacity-100' : 'opacity-0'
                )}
              />
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) =>
              link.hasDropdown ? (
                <div key={link.href} className="relative group">
                  <button
                    className={cn(
                      'flex items-center gap-1 px-3 py-2 rounded-md text-sm font-medium transition-colors',
                      solid
                        ? 'text-slate-700 hover:text-primary-900 hover:bg-primary-50'
                        : 'text-white/90 hover:text-white hover:bg-white/10'
                    )}
                  >
                    {link.label}
                    <ChevronDown className="w-3 h-3" />
                  </button>
                  {/* Dropdown */}
                  <div className="absolute top-full left-0 mt-1 w-64 bg-white rounded-xl shadow-xl border border-slate-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                    <div className="p-2">
                      <Link
                        href="/products"
                        className="block px-3 py-2 rounded-lg text-sm font-medium text-primary-900 hover:bg-primary-50 mb-1"
                      >
                        All Products
                      </Link>
                      <div className="border-t border-slate-100 mt-1 pt-1">
                        {categories.map((cat) => (
                          <Link
                            key={cat.slug}
                            href={`/products/${cat.slug}`}
                            className="block px-3 py-2 rounded-lg text-sm text-slate-600 hover:bg-primary-50 hover:text-primary-900"
                          >
                            {cat.name}
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    'px-3 py-2 rounded-md text-sm font-medium transition-colors',
                    solid
                      ? 'text-slate-700 hover:text-primary-900 hover:bg-primary-50'
                      : 'text-white/90 hover:text-white hover:bg-white/10'
                  )}
                >
                  {link.label}
                </Link>
              )
            )}
          </div>

          {/* CTA */}
          <div className="hidden lg:block">
            <Button href="/contact" size="sm">
              Get a Quote
            </Button>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setOpen(!open)}
            className={cn(
              'lg:hidden p-2 rounded-md transition-colors',
              solid ? 'text-slate-700' : 'text-white'
            )}
            aria-label="Toggle menu"
          >
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile menu */}
        {open && (
          <div className="lg:hidden bg-white border-t border-slate-100 pb-4">
            {navLinks.map((link) =>
              link.hasDropdown ? (
                <div key={link.href}>
                  <button
                    onClick={() => setProductsOpen(!productsOpen)}
                    className="flex items-center justify-between w-full px-4 py-3 text-slate-700 font-medium"
                  >
                    {link.label}
                    <ChevronDown
                      className={cn('w-4 h-4 transition-transform', productsOpen && 'rotate-180')}
                    />
                  </button>
                  {productsOpen && (
                    <div className="bg-slate-50 px-4 py-2">
                      <Link
                        href="/products"
                        onClick={() => setOpen(false)}
                        className="block py-2 text-sm text-primary-900 font-medium"
                      >
                        All Products
                      </Link>
                      {categories.map((cat) => (
                        <Link
                          key={cat.slug}
                          href={`/products/${cat.slug}`}
                          onClick={() => setOpen(false)}
                          className="block py-2 text-sm text-slate-600"
                        >
                          {cat.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block px-4 py-3 text-slate-700 font-medium hover:text-primary-900"
                >
                  {link.label}
                </Link>
              )
            )}
            <div className="px-4 pt-2">
              <Button href="/contact" className="w-full" onClick={() => setOpen(false)}>
                Get a Quote
              </Button>
            </div>
          </div>
        )}
      </Container>
    </header>
  );
}
