'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  X,
  Dumbbell,
  Thermometer,
  Baby,
  Leaf,
  Flower2,
  Volume2,
  Flame,
  Puzzle,
  Waves,
  Shield,
  LayoutGrid,
  ArrowLeft,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { products } from '@/data/products';
import { ProductCard } from './ProductCard';
import { Button } from '@/components/ui/Button';
import type { LucideIcon } from 'lucide-react';
import type { Product } from '@/types';

// ── Types ────────────────────────────────────────────────────────────────────

interface StepOption {
  value: string;
  label: string;
  description: string;
  Icon: LucideIcon;
}

interface StepConfig {
  question: string;
  options: StepOption[];
}

// ── Step Definitions ─────────────────────────────────────────────────────────

const STEP_1: StepConfig = {
  question: 'What are you looking for?',
  options: [
    {
      value: 'sports',
      label: 'Sports, Fitness & Yoga',
      description: 'Mats, blocks, rollers, and flooring for athletic use',
      Icon: Dumbbell,
    },
    {
      value: 'insulation',
      label: 'Thermal or Acoustic Insulation',
      description: 'Foam for heat control, noise reduction, or pipe protection',
      Icon: Thermometer,
    },
    {
      value: 'kids',
      label: 'Kids Play or Education',
      description: 'Safe, colorful mats and blocks for children',
      Icon: Baby,
    },
    {
      value: 'agriculture',
      label: 'Agriculture or Livestock',
      description: 'Protective foam flooring for cattle and farm animals',
      Icon: Leaf,
    },
  ],
};

const STEP_2: Record<string, StepConfig> = {
  sports: {
    question: 'What type of sports or fitness activity?',
    options: [
      {
        value: 'yoga',
        label: 'Yoga, Pilates, or Wellness',
        description: 'Mats, blocks, and rollers for yoga and stretching',
        Icon: Flower2,
      },
      {
        value: 'gym',
        label: 'Gym Training or Fitness',
        description: 'Thick mats and flooring for weight training areas',
        Icon: Dumbbell,
      },
      {
        value: 'combat',
        label: 'Wrestling or Combat Sports',
        description: 'High-density mats for wrestling, kabaddi, and martial arts',
        Icon: Shield,
      },
      {
        value: 'flooring',
        label: 'Sports Hall Flooring',
        description: 'Durable foam flooring for courts and multi-purpose halls',
        Icon: LayoutGrid,
      },
    ],
  },
  insulation: {
    question: 'What is your main insulation requirement?',
    options: [
      {
        value: 'thermal',
        label: 'Thermal Heat Insulation',
        description: 'Reduce heat transfer in HVAC, buildings, or cold-chain systems',
        Icon: Thermometer,
      },
      {
        value: 'acoustic',
        label: 'Acoustic Noise Reduction',
        description: 'Control sound in D.G. rooms, theatres, and partitions',
        Icon: Volume2,
      },
      {
        value: 'pipe',
        label: 'Pipe or Duct Insulation',
        description: 'Wrap pipes and HVAC ducts to prevent condensation',
        Icon: Waves,
      },
      {
        value: 'fire',
        label: 'Fire Safety',
        description: 'Fire-retardant foam certified to BS 476 standards',
        Icon: Flame,
      },
    ],
  },
  kids: {
    question: 'What are you setting up?',
    options: [
      {
        value: 'play',
        label: 'Play Area or Soft Flooring',
        description: 'Interlocking puzzle mats for safe, cushioned play areas',
        Icon: Puzzle,
      },
      {
        value: 'blocks',
        label: 'Learning or Building Blocks',
        description: 'Colorful EVA foam puzzle pieces for creative learning',
        Icon: LayoutGrid,
      },
    ],
  },
};

const STEP_3_THERMAL: StepConfig = {
  question: 'Where will this be used?',
  options: [
    {
      value: 'building',
      label: 'Building Walls or Roofs',
      description: 'External or internal insulation for construction projects',
      Icon: Thermometer,
    },
    {
      value: 'hvac',
      label: 'HVAC or Air Ducts',
      description: 'Duct lining and pipe wrapping for HVAC systems',
      Icon: Waves,
    },
    {
      value: 'industrial',
      label: 'Industrial Machinery',
      description: 'Heat insulation for industrial equipment and enclosures',
      Icon: Shield,
    },
    {
      value: 'coldchain',
      label: 'Cold Chain or Refrigeration',
      description: 'Cold storage panels and chilled-water pipework',
      Icon: Flame,
    },
  ],
};

// ── Recommendation Map ────────────────────────────────────────────────────────

const RECOMMENDATION_MAP: Record<string, string[]> = {
  sports_yoga: ['yoga-mat', 'yoga-block', 'yoga-roller'],
  sports_gym: ['gym-mat', 'sports-flooring-mat'],
  sports_combat: ['wrestling-mat', 'kabaddi-mat'],
  sports_flooring: ['sports-flooring-mat', 'gym-mat'],
  insulation_acoustic: ['acco-isolate-acoustic', 'acoustic-noise-barrier'],
  insulation_pipe: ['xpe-pipe-insulation', 'nbr-elastomeric-foam'],
  insulation_fire: ['fr-xpe'],
  insulation_thermal_building: ['thermo-isolate', 'fr-xpe'],
  insulation_thermal_hvac: ['thermo-isolate', 'xpe-pipe-insulation'],
  insulation_thermal_industrial: ['thermo-isolate', 'fr-xpe'],
  insulation_thermal_coldchain: ['thermo-isolate', 'nbr-elastomeric-foam'],
  kids_play: ['kids-puzzle-mat'],
  kids_blocks: ['puzzle-block'],
  agriculture: ['cow-mat'],
};

function getRecommendedProducts(answers: Record<string, string>): Product[] {
  const { step1, step2, step3 } = answers;
  let key = step1;
  if (step2) key += `_${step2}`;
  if (step3) key += `_${step3}`;
  const slugs = RECOMMENDATION_MAP[key] ?? [];
  return products.filter((p) => slugs.includes(p.slug));
}

// ── Step Indicator ────────────────────────────────────────────────────────────

function StepIndicator({
  current,
  total,
}: {
  current: number;
  total: number;
}) {
  return (
    <div className="flex items-center gap-2">
      {Array.from({ length: total }).map((_, i) => (
        <span
          key={i}
          className={`h-2 rounded-full transition-all duration-300 ${
            i < current
              ? 'bg-primary-300 w-5'
              : i === current
              ? 'bg-primary w-5'
              : 'bg-slate-200 w-3'
          }`}
        />
      ))}
      <span className="ml-1 text-xs text-slate-400 font-medium">
        Question {current + 1} of {total}
      </span>
    </div>
  );
}

// ── Option Card ───────────────────────────────────────────────────────────────

function OptionCard({
  option,
  onClick,
}: {
  option: StepOption;
  onClick: () => void;
}) {
  const { Icon, label, description } = option;
  return (
    <button
      type="button"
      onClick={onClick}
      className="group cursor-pointer text-left w-full flex items-start gap-4 p-4 rounded-xl border-2 border-slate-100 bg-white hover:border-primary-400 hover:bg-primary-50 active:bg-primary-100 transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
    >
      <span className="mt-0.5 flex-shrink-0 w-10 h-10 rounded-lg bg-slate-100 group-hover:bg-primary text-slate-500 group-hover:text-white flex items-center justify-center transition-colors duration-150 pointer-events-none">
        <Icon className="w-5 h-5" />
      </span>
      <span className="pointer-events-none">
        <span className="block font-semibold text-primary-900 text-sm mb-0.5">
          {label}
        </span>
        <span className="block text-slate-400 text-xs leading-relaxed">
          {description}
        </span>
      </span>
    </button>
  );
}

// ── Results Grid ─────────────────────────────────────────────────────────────

function ResultsGrid({
  items,
  onClose,
  onReset,
}: {
  items: Product[];
  onClose: () => void;
  onReset: () => void;
}) {
  // Always use a CSS grid so cards stretch to fill, with no leftover whitespace
  const colClass =
    items.length === 1 ? 'grid-cols-1' :
    items.length === 2 ? 'grid-cols-2' :
    'grid-cols-3';

  return (
    <div>
      <div className="mb-5">
        <h2 className="font-heading font-bold text-primary-900 text-xl mb-1">
          {items.length > 0
            ? `${items.length} product${items.length > 1 ? 's' : ''} recommended for you`
            : 'No exact match found'}
        </h2>
        <p className="text-slate-500 text-sm">
          {items.length > 0
            ? 'Based on your answers, here are our best recommendations.'
            : 'Try browsing our full catalogue or contact us for a custom solution.'}
        </p>
      </div>

      {items.length > 0 ? (
        <div className={`grid gap-4 ${colClass}`}>
          {items.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="text-center py-8">
          <Button href="/contact" variant="primary">
            Contact us for a custom quote
          </Button>
        </div>
      )}

      <div className="mt-6 pt-5 border-t border-slate-100 flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={onReset}
          className="cursor-pointer inline-flex items-center gap-2 text-sm text-slate-500 hover:text-primary-700 transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Start over
        </button>
        <div className="ml-auto flex gap-3">
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer inline-flex items-center gap-2 border-2 border-primary text-primary px-4 py-2 rounded-lg text-sm font-semibold hover:bg-primary hover:text-white transition-all duration-150"
          >
            Browse all products
          </button>
          <Button href="/contact" variant="primary" size="sm">
            Get a quote
          </Button>
        </div>
      </div>
    </div>
  );
}

// ── Wizard Modal ──────────────────────────────────────────────────────────────

type WizardStep = 'step1' | 'step2' | 'step3' | 'results';

function WizardModal({ onClose }: { onClose: () => void }) {
  const [step, setStep] = useState<WizardStep>('step1');
  const [answers, setAnswers] = useState<Record<string, string>>({});

  // Fix: totalSteps is based on step1 answer (insulation = 3, everything else = 2)
  // On step1 (before any selection), answers.step1 is undefined, so default to 2.
  // Once step1=insulation is picked we bump to 3 on the step2 screen.
  const totalSteps = answers.step1 === 'insulation' ? 3 : 2;
  const currentStepIndex =
    step === 'step1' ? 0 : step === 'step2' ? 1 : step === 'step3' ? 2 : totalSteps;

  function handleStep1(value: string) {
    const next = { step1: value };
    setAnswers(next);
    setStep(value === 'agriculture' ? 'results' : 'step2');
  }

  function handleStep2(value: string) {
    const next = { ...answers, step2: value };
    setAnswers(next);
    setStep(answers.step1 === 'insulation' && value === 'thermal' ? 'step3' : 'results');
  }

  function handleStep3(value: string) {
    setAnswers((prev) => ({ ...prev, step3: value }));
    setStep('results');
  }

  function goBack() {
    if (step === 'step2') {
      setAnswers({});
      setStep('step1');
    } else if (step === 'step3') {
      setAnswers((prev) => ({ step1: prev.step1, step2: prev.step2 }));
      setStep('step2');
    } else if (step === 'results') {
      if (answers.step3) {
        setStep('step3');
      } else if (answers.step2) {
        setStep('step2');
      } else {
        setAnswers({});
        setStep('step1');
      }
    }
  }

  function reset() {
    setAnswers({});
    setStep('step1');
  }

  const stepConfig =
    step === 'step1'
      ? STEP_1
      : step === 'step2' && answers.step1
      ? STEP_2[answers.step1]
      : step === 'step3'
      ? STEP_3_THERMAL
      : null;

  const recommendedProducts = step === 'results' ? getRecommendedProducts(answers) : [];

  return (
    // The outer motion.div IS the backdrop, so fixed inset-0 guarantees full viewport coverage
    <motion.div
      className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm overflow-y-auto"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <div className="flex min-h-full items-center justify-center p-4">
        <motion.div
          className="relative w-full max-w-6xl bg-white rounded-2xl shadow-2xl"
          initial={{ scale: 0.96, y: 16 }}
          animate={{ scale: 1, y: 0 }}
          exit={{ scale: 0.96, y: 16 }}
          transition={{ duration: 0.2 }}
          onClick={(e) => e.stopPropagation()}
        >
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-slate-100 px-6 py-4 flex items-center justify-between rounded-t-2xl z-10">
          <div className="flex items-center gap-3">
            {step !== 'step1' && (
              <button
                type="button"
                onClick={goBack}
                className="cursor-pointer p-1.5 rounded-lg hover:bg-slate-100 text-slate-500 transition-colors"
                aria-label="Go back"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
            )}
            {step !== 'results' ? (
              <StepIndicator current={currentStepIndex} total={totalSteps} />
            ) : (
              <span className="text-sm font-semibold text-primary-700 flex items-center gap-1.5">
                <Sparkles className="w-4 h-4" />
                Your recommendations
              </span>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer p-1.5 rounded-lg hover:bg-slate-100 text-slate-400 transition-colors"
            aria-label="Close"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="px-6 py-6">
          <AnimatePresence mode="wait">
            {step !== 'results' && stepConfig ? (
              <motion.div
                key={step}
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -24 }}
                transition={{ duration: 0.16 }}
              >
                <h2 className="font-heading font-bold text-primary-900 text-xl mb-5">
                  {stepConfig.question}
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {stepConfig.options.map((option) => (
                    <OptionCard
                      key={option.value}
                      option={option}
                      onClick={() => {
                        if (step === 'step1') handleStep1(option.value);
                        else if (step === 'step2') handleStep2(option.value);
                        else handleStep3(option.value);
                      }}
                    />
                  ))}
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="results"
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -24 }}
                transition={{ duration: 0.16 }}
              >
                <ResultsGrid
                  items={recommendedProducts}
                  onClose={onClose}
                  onReset={reset}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        </motion.div>
      </div>
    </motion.div>
  );
}

// ── Public Component ──────────────────────────────────────────────────────────

export function ProductRecommender() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Trigger Banner */}
      <div className="bg-white border border-slate-200 rounded-2xl px-6 py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <p className="font-semibold text-primary-900 text-base">
            Not sure which product fits your needs?
          </p>
          <p className="text-slate-500 text-sm mt-0.5">
            Answer 2 to 3 quick questions and we will point you to the right foam.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="cursor-pointer flex-shrink-0 inline-flex items-center gap-2 bg-primary text-white px-5 py-2.5 rounded-lg font-semibold text-sm hover:bg-primary-700 active:bg-primary-800 transition-colors shadow-sm"
        >
          <Sparkles className="w-4 h-4" />
          Find My Product
        </button>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {open && <WizardModal onClose={() => setOpen(false)} />}
      </AnimatePresence>
    </>
  );
}
