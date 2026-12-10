'use client';

import { motion, useInView, useReducedMotion } from 'framer-motion';
import { useRef } from 'react';

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  /** Skip the reveal entirely. Kept for callers that want no motion at all. */
  immediate?: boolean;
}

/**
 * A subtle rise-into-place reveal on scroll. Animates transform only, never
 * opacity, so content is visible from the first paint and stays visible if the
 * animation never runs.
 */
export function ScrollReveal({
  children,
  className,
  delay = 0,
  immediate = false,
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });
  const prefersReducedMotion = useReducedMotion();

  const skipAnimation = immediate || prefersReducedMotion === true;

  return (
    <motion.div
      ref={ref}
      className={className}
      // `initial={false}` keeps the pre-animation state out of the static HTML.
      initial={false}
      animate={{ y: skipAnimation || isInView ? 0 : 16 }}
      transition={
        skipAnimation ? { duration: 0 } : { duration: 0.4, ease: 'easeOut', delay }
      }
    >
      {children}
    </motion.div>
  );
}
