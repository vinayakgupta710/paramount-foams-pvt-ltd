import { cn } from '@/lib/utils';
import { getFoamTheme } from '@/lib/foamTheme';
import { Foam } from '@/types';

type FoamPlaceholderVariant = 'card' | 'hero' | 'inline';

interface FoamPlaceholderProps {
  foam: Pick<Foam, 'slug' | 'name'>;
  variant?: FoamPlaceholderVariant;
  className?: string;
}

const ICON_CLASS: Record<FoamPlaceholderVariant, string> = {
  card: 'w-20 h-20 opacity-30',
  hero: 'w-40 h-40 opacity-25',
  inline: 'w-20 h-20 opacity-30',
};

const DOT_SIZE: Record<FoamPlaceholderVariant, string> = {
  card: '20px 20px',
  hero: '32px 32px',
  inline: '22px 22px',
};

const NAME_CLASS: Record<FoamPlaceholderVariant, string> = {
  card: 'bottom-3 left-4 right-4 text-2xl opacity-20',
  hero: 'bottom-6 left-6 right-6 text-5xl md:text-7xl opacity-15',
  inline: 'bottom-4 left-5 right-5 text-lg opacity-20',
};

export function FoamPlaceholder({ foam, variant = 'card', className }: FoamPlaceholderProps) {
  const theme = getFoamTheme(foam.slug);
  const Icon = theme.icon;

  return (
    <div
      className={cn(
        'relative w-full h-full overflow-hidden bg-gradient-to-br',
        theme.gradient,
        className,
      )}
    >
      <div
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.18) 1px, transparent 0)',
          backgroundSize: DOT_SIZE[variant],
        }}
      />

      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 30% 20%, rgba(255,255,255,0.25), transparent 60%)',
        }}
      />

      <div className="absolute inset-0 flex items-center justify-center">
        <Icon
          className={cn('text-white drop-shadow-lg', ICON_CLASS[variant])}
          strokeWidth={1.25}
        />
      </div>

      <div
        className={cn(
          'absolute font-heading font-bold text-white leading-none tracking-tight select-none',
          NAME_CLASS[variant],
        )}
      >
        {foam.name}
      </div>

      {variant === 'card' && (
        <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/30 to-transparent" />
      )}
    </div>
  );
}
