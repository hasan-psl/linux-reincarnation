/**
 * Animated Card Component
 * 
 * A wrapper component that adds smooth hover animations to cards.
 * Features:
 * - Subtle lift and scale on hover
 * - Reduced motion support
 * - Performance optimized
 * - Customizable animation intensity
 */

'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { ReactNode } from 'react';

interface AnimatedCardProps {
  children: ReactNode;
  /**
   * Animation intensity: 'subtle' | 'normal' | 'strong'
   */
  intensity?: 'subtle' | 'normal' | 'strong';
  /**
   * Initial animation delay for stagger effects
   */
  delay?: number;
  /**
   * Custom className
   */
  className?: string;
}

const intensityMap = {
  subtle: {
    hover: { y: -2, scale: 1.01 },
    tap: { scale: 0.99 },
  },
  normal: {
    hover: { y: -4, scale: 1.02 },
    tap: { scale: 0.98 },
  },
  strong: {
    hover: { y: -6, scale: 1.03 },
    tap: { scale: 0.97 },
  },
};

export function AnimatedCard({
  children,
  intensity = 'normal',
  delay = 0,
  className = '',
}: AnimatedCardProps) {
  const shouldReduceMotion = useReducedMotion();
  const animationConfig = intensityMap[intensity];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: shouldReduceMotion ? 0 : 0.4,
        delay: shouldReduceMotion ? 0 : delay,
        ease: [0.4, 0, 0.2, 1],
      }}
      whileHover={shouldReduceMotion ? {} : animationConfig.hover}
      whileTap={shouldReduceMotion ? {} : animationConfig.tap}
      className={className}
    >
      {children}
    </motion.div>
  );
}
