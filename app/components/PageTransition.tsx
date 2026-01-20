/**
 * Enhanced Page Transition Component
 * 
 * Provides smooth page transition animations with:
 * - Fade and slide animations
 * - Reduced motion support for accessibility
 * - Performance optimizations
 * - Customizable variants
 */

'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { ReactNode, useEffect } from 'react';

interface PageTransitionProps {
  children: ReactNode;
  /**
   * Animation variant
   * - fade: Simple fade in
   * - slide: Slide up with fade (default)
   * - scale: Scale up with fade
   * - none: No animation
   */
  variant?: 'fade' | 'slide' | 'scale' | 'none';
  /**
   * Custom duration in seconds
   */
  duration?: number;
}

const variants = {
  fade: {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    exit: { opacity: 0 },
  },
  slide: {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -20 },
  },
  scale: {
    initial: { opacity: 0, scale: 0.95 },
    animate: { opacity: 1, scale: 1 },
    exit: { opacity: 0, scale: 0.95 },
  },
  none: {
    initial: { opacity: 1 },
    animate: { opacity: 1 },
    exit: { opacity: 1 },
  },
};

export function PageTransition({
  children,
  variant = 'slide',
  duration = 0.4,
}: PageTransitionProps) {
  // Check if user prefers reduced motion
  const shouldReduceMotion = useReducedMotion();
  
  // Use 'none' variant if reduced motion is preferred
  const effectiveVariant = shouldReduceMotion ? 'none' : variant;
  const animationVariant = variants[effectiveVariant];

  return (
    <motion.div
      initial={animationVariant.initial}
      animate={animationVariant.animate}
      exit={animationVariant.exit}
      transition={{
        duration: shouldReduceMotion ? 0 : duration,
        ease: [0.4, 0, 0.2, 1], // Custom easing for smooth motion
      }}
    >
      {children}
    </motion.div>
  );
}
