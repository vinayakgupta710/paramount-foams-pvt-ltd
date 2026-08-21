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
 * A subtle rise-into-place reveal on scroll.
 *
 * This deliberately animates transform only, never opacity. The previous
 * version faded in from `opacity: 0`, and framer-motion writes that initial
 * state into the server-rendered HTML, which caused two real problems:
 *
 *   1. Anything above the fold could not be painted until React had hydrated
 *      and the animation had run, so the Largest Contentful Paint measurement
 *      was gated on JavaScript no matter how well optimised the image was.
 *   2. If the animation never completed, and requestAnimationFrame is throttled
 *      in background or low-power tabs, the content stayed invisible. Whole
 *      sections of the page could render blank.
 *
 * Animating transform alone keeps the effect while guaranteeing the content is
 * readable from the first paint and stays readable if the animation stalls.
 * The worst case is now an element sitting a few pixels low, which nobody sees.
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
