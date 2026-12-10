import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Classes for the "stretched link" card pattern. Only the card title is the
 * <a>; its ::after is stretched over the card (which must be `relative`) so the
 * whole card is clickable without screen readers reading the card twice.
 */
export const stretchedLink =
  "after:absolute after:inset-0 after:z-[1] after:content-[''] focus-visible:outline-none";

/** Focus ring for a card that contains a stretched link. */
export const cardFocusRing =
  'focus-within:ring-2 focus-within:ring-primary-500 focus-within:ring-offset-2';
