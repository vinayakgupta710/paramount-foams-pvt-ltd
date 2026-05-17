import {
  Layers,
  Layers2,
  Film,
  ShieldCheck,
  Zap,
  Sun,
  Wind,
  Cylinder,
  Volume2,
  type LucideIcon,
} from 'lucide-react';

export interface FoamTheme {
  gradient: string;
  icon: LucideIcon;
}

export const foamThemes: Record<string, FoamTheme> = {
  'xpe-foam': {
    gradient: 'from-sky-500 via-blue-700 to-indigo-900',
    icon: Layers,
  },
  'ixpe-foam': {
    gradient: 'from-cyan-500 via-sky-700 to-blue-950',
    icon: Layers2,
  },
  'ultra-thin-ixpe-foam': {
    gradient: 'from-violet-500 via-purple-700 to-fuchsia-900',
    icon: Film,
  },
  'ixpp-foam': {
    gradient: 'from-emerald-500 via-teal-700 to-green-950',
    icon: ShieldCheck,
  },
  'esd-foam': {
    gradient: 'from-slate-600 via-zinc-800 to-neutral-950',
    icon: Zap,
  },
  'thermal-insulation-foam': {
    gradient: 'from-accent-400 via-accent-600 to-red-900',
    icon: Sun,
  },
  'duct-insulation-foam': {
    gradient: 'from-sky-400 via-cyan-600 to-blue-900',
    icon: Wind,
  },
  'pipe-insulation-foam': {
    gradient: 'from-zinc-400 via-slate-600 to-slate-900',
    icon: Cylinder,
  },
  'open-cell-foam': {
    gradient: 'from-orange-400 via-rose-600 to-fuchsia-900',
    icon: Volume2,
  },
};

export const defaultFoamTheme: FoamTheme = {
  gradient: 'from-primary-500 via-primary-700 to-primary-950',
  icon: Layers,
};

export function getFoamTheme(slug: string): FoamTheme {
  return foamThemes[slug] ?? defaultFoamTheme;
}
