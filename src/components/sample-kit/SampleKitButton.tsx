'use client';

import { Package } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useSampleKit } from './SampleKitContext';

interface SampleKitButtonProps {
  product?: string;
  className?: string;
  variant?: 'solid' | 'outline';
  size?: 'md' | 'lg';
  label?: string;
}

export function SampleKitButton({
  product,
  className,
  variant = 'solid',
  size = 'md',
  label = 'Request a sample kit',
}: SampleKitButtonProps) {
  const { openSampleKit } = useSampleKit();
  return (
    <button
      type="button"
      onClick={() => openSampleKit(product)}
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-accent',
        size === 'lg' ? 'px-8 py-4 text-lg' : 'px-6 py-3 text-base',
        variant === 'solid'
          ? 'bg-accent text-white shadow-md hover:bg-accent-dark'
          : 'border-2 border-primary text-primary hover:bg-primary hover:text-white',
        className
      )}
    >
      <Package className={size === 'lg' ? 'h-5 w-5' : 'h-4 w-4'} aria-hidden="true" />
      {label}
    </button>
  );
}
