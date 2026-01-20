/**
 * Glass Panel Component
 * 
 * A reusable glassmorphism panel component with:
 * - Translucent background with backdrop blur
 * - Subtle borders and shadows
 * - Smooth hover effects
 * - Customizable colors and sizes
 * 
 * Usage:
 * <GlassPanel className="p-6">
 *   Your content here
 * </GlassPanel>
 */

'use client';

import { motion, HTMLMotionProps, useReducedMotion } from 'framer-motion';
import { ReactNode } from 'react';

interface GlassPanelProps extends Omit<HTMLMotionProps<'div'>, 'children'> {
  children: ReactNode;
  /**
   * Variant style for the glass panel
   * - default: Standard glass effect
   * - elevated: More prominent with stronger shadow
   * - subtle: Lighter glass effect
   */
  variant?: 'default' | 'elevated' | 'subtle';
  /**
   * Enable hover animation (lift effect)
   */
  hoverable?: boolean;
  /**
   * Accent color for border/shadow
   */
  accent?: 'blue' | 'purple' | 'pink' | 'cyan' | 'green' | 'orange' | 'none';
}

export function GlassPanel({
  children,
  variant = 'default',
  hoverable = true,
  accent = 'none',
  className = '',
  ...props
}: GlassPanelProps) {
  const shouldReduceMotion = useReducedMotion();
  
  // Base glass styles
  const baseStyles = `
    glass
    rounded-2xl
    ${variant === 'elevated' ? 'shadow-2xl' : variant === 'subtle' ? 'shadow-sm' : 'shadow-lg'}
    ${hoverable ? 'glass-hover' : ''}
  `;

  // Accent color classes
  const accentStyles = {
    blue: 'border-accent-blue/20 shadow-accent-blue/10',
    purple: 'border-accent-purple/20 shadow-accent-purple/10',
    pink: 'border-accent-pink/20 shadow-accent-pink/10',
    cyan: 'border-accent-cyan/20 shadow-accent-cyan/10',
    green: 'border-accent-green/20 shadow-accent-green/10',
    orange: 'border-accent-orange/20 shadow-accent-orange/10',
    none: '',
  };

  return (
    <motion.div
      className={`${baseStyles} ${accentStyles[accent]} ${className}`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ 
        duration: shouldReduceMotion ? 0 : 0.5, 
        ease: [0.4, 0, 0.2, 1] 
      }}
      whileHover={hoverable && !shouldReduceMotion ? { y: -4, scale: 1.01 } : undefined}
      whileTap={hoverable && !shouldReduceMotion ? { scale: 0.99 } : undefined}
      {...props}
    >
      {children}
    </motion.div>
  );
}
