/**
 * Smooth Scroll Utilities
 * 
 * Provides smooth scrolling functionality with reduced motion support.
 */

/**
 * Smoothly scroll to an element
 */
export function smoothScrollTo(element: HTMLElement | null, offset: number = 0) {
  if (!element) return;
  
  // Check for reduced motion preference
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  
  if (prefersReducedMotion) {
    // Instant scroll for reduced motion
    element.scrollIntoView({ behavior: 'auto', block: 'start' });
    window.scrollTo({ top: element.offsetTop - offset, behavior: 'auto' });
  } else {
    // Smooth scroll
    element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    window.scrollTo({ top: element.offsetTop - offset, behavior: 'smooth' });
  }
}

/**
 * Smoothly scroll to top of page
 */
export function smoothScrollToTop() {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  
  window.scrollTo({
    top: 0,
    behavior: prefersReducedMotion ? 'auto' : 'smooth',
  });
}

/**
 * Smoothly scroll by a certain amount
 */
export function smoothScrollBy(deltaY: number) {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  
  window.scrollBy({
    top: deltaY,
    behavior: prefersReducedMotion ? 'auto' : 'smooth',
  });
}
