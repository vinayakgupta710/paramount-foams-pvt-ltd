'use client';

import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { SampleKitDrawer } from './SampleKitDrawer';

interface SampleKitContextValue {
  /** Open the drawer, optionally with one product already in the kit. */
  openSampleKit: (productSlug?: string) => void;
}

const SampleKitContext = createContext<SampleKitContextValue | null>(null);

/**
 * Hosts the "Request a sample kit" drawer once for the whole site, so any
 * button on any page (product pages, Downloads, the FAQ) can open it.
 */
export function SampleKitProvider({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const [initialProduct, setInitialProduct] = useState<string | undefined>();
  // Bumped on every open so the drawer starts fresh with the right product.
  const [session, setSession] = useState(0);

  const openSampleKit = useCallback((productSlug?: string) => {
    setInitialProduct(productSlug);
    setSession((n) => n + 1);
    setOpen(true);
  }, []);

  const closeSampleKit = useCallback(() => setOpen(false), []);

  const value = useMemo(() => ({ openSampleKit }), [openSampleKit]);

  return (
    <SampleKitContext.Provider value={value}>
      {children}
      {open && (
        <SampleKitDrawer
          key={session}
          initialProduct={initialProduct}
          onClose={closeSampleKit}
        />
      )}
    </SampleKitContext.Provider>
  );
}

export function useSampleKit(): SampleKitContextValue {
  const ctx = useContext(SampleKitContext);
  if (!ctx) throw new Error('useSampleKit must be used inside SampleKitProvider');
  return ctx;
}
