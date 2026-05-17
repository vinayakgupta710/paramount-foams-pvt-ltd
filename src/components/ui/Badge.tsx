import { cn } from '@/lib/utils';

type BadgeVariant = 'primary' | 'accent' | 'surface' | 'success' | 'insulogy';

const variants: Record<BadgeVariant, string> = {
  primary: 'bg-primary-100 text-primary-900',
  accent: 'bg-accent/10 text-accent-dark',
  surface: 'bg-surface text-slate-600 border border-slate-200',
  success: 'bg-green-100 text-green-800',
  insulogy: 'bg-amber-100 text-amber-800 border border-amber-200 font-semibold',
};

interface BadgeProps {
  children: React.ReactNode;
  variant?: BadgeVariant;
  className?: string;
}

export function Badge({ children, variant = 'primary', className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium',
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
