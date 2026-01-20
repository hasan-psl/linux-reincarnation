/**
 * Distro Card Component
 * 
 * A glassmorphism card component for displaying Linux distribution information.
 * Features:
 * - Glass panel design with accent colors
 * - Hover animations
 * - Logo, name, description, and category
 * - Responsive design
 * - Uses new comprehensive data structure
 */

'use client';

import { motion, useReducedMotion } from 'framer-motion';
import Link from 'next/link';
import { GlassPanel } from './GlassPanel';
import { SafeImage } from './SafeImage';
import type { LinuxDistribution } from '../data/distro-schema';

interface DistroCardProps {
  distro: LinuxDistribution;
  /**
   * View mode: 'grid' or 'list'
   */
  viewMode?: 'grid' | 'list';
  /**
   * Animation delay for stagger effect
   */
  delay?: number;
}

/**
 * Convert hex color to accent color name
 * Maps distribution colors to our design system accent colors
 */
function getAccentFromColor(primaryColor: string): 'blue' | 'purple' | 'pink' | 'cyan' | 'green' | 'orange' {
  // Simple mapping based on color hue
  const color = primaryColor.toLowerCase();
  
  if (color.includes('blue') || color.includes('1793') || color.includes('2941') || color.includes('557c')) {
    return 'blue';
  }
  if (color.includes('purple') || color.includes('7721')) {
    return 'purple';
  }
  if (color.includes('pink') || color.includes('d70a')) {
    return 'pink';
  }
  if (color.includes('cyan') || color.includes('48b9') || color.includes('00d9')) {
    return 'cyan';
  }
  if (color.includes('green') || color.includes('87cf') || color.includes('35bf') || color.includes('2e7d')) {
    return 'green';
  }
  if (color.includes('orange') || color.includes('e954') || color.includes('a800')) {
    return 'orange';
  }
  
  // Default to blue
  return 'blue';
}

export function DistroCard({ distro, viewMode = 'grid', delay = 0 }: DistroCardProps) {
  const accent = getAccentFromColor(distro.colors.primary);
  const shouldReduceMotion = useReducedMotion();

  // Grid view layout
  if (viewMode === 'grid') {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: shouldReduceMotion ? 0 : 0.4,
          delay: shouldReduceMotion ? 0 : delay,
          ease: [0.4, 0, 0.2, 1],
        }}
        whileHover={shouldReduceMotion ? {} : { y: -4, scale: 1.01 }}
        whileTap={shouldReduceMotion ? {} : { scale: 0.99 }}
        className="h-full"
      >
        <Link href={`/distro/${distro.slug}`} className="block h-full">
          <GlassPanel
            variant="elevated"
            accent={accent}
            hoverable
            className="h-full p-6 flex flex-col relative overflow-hidden cursor-pointer"
          >
          {/* Background Image (subtle overlay) */}
          <div 
            className="absolute inset-0 opacity-5 pointer-events-none"
            style={{
              backgroundImage: `url(${distro.backgroundImageUrl})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
          />

          {/* Content */}
          <div className="relative z-10 flex flex-col h-full">
            {/* Logo and Name */}
            <div className="flex items-center gap-4 mb-4">
              <div className="w-16 h-16 flex-shrink-0 relative">
                <SafeImage
                  src={distro.logoUrl}
                  alt={`${distro.name} logo`}
                  fill
                  className="object-contain"
                  loading="lazy"
                  sizes="64px"
                  quality={85}
                />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-xl font-bold text-foreground mb-1 truncate">
                  {distro.name}
                </h3>
                <span className="inline-block px-3 py-1 text-xs font-semibold rounded-full bg-glass-bg border border-glass-border text-foreground-muted">
                  {distro.category}
                </span>
              </div>
            </div>

            {/* Description */}
            <p className="text-foreground-muted text-sm leading-relaxed flex-1 mb-4">
              {distro.description}
            </p>

            {/* Additional Info */}
            <div className="mt-auto space-y-2">
              {/* Base Distro */}
              {distro.baseDistro && (
                <div className="text-xs text-foreground-subtle">
                  Based on: <span className="font-semibold text-foreground-muted">{distro.baseDistro}</span>
                </div>
              )}
              
              {/* Target Users (first 2) */}
              {distro.targetUsers.length > 0 && (
                <div className="flex flex-wrap gap-1">
                  {distro.targetUsers.slice(0, 2).map((user) => (
                    <span
                      key={user}
                      className="px-2 py-1 text-xs rounded bg-glass-bg/50 text-foreground-subtle"
                    >
                      {user}
                    </span>
                  ))}
                  {distro.targetUsers.length > 2 && (
                    <span className="px-2 py-1 text-xs text-foreground-subtle">
                      +{distro.targetUsers.length - 2}
                    </span>
                  )}
                </div>
              )}
            </div>
          </div>
        </GlassPanel>
        </Link>
      </motion.div>
    );
  }

  // List view layout
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{
        duration: shouldReduceMotion ? 0 : 0.4,
        delay: shouldReduceMotion ? 0 : delay,
        ease: [0.4, 0, 0.2, 1],
      }}
      whileHover={shouldReduceMotion ? {} : { x: 4, scale: 1.005 }}
      whileTap={shouldReduceMotion ? {} : { scale: 0.995 }}
    >
      <Link href={`/distro/${distro.slug}`} className="block">
        <GlassPanel
          variant="elevated"
          accent={accent}
          hoverable
          className="p-6 relative overflow-hidden cursor-pointer"
        >
        {/* Background Image (subtle overlay) */}
        <div 
          className="absolute inset-0 opacity-5 pointer-events-none"
          style={{
            backgroundImage: `url(${distro.backgroundImageUrl})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />

        <div className="relative z-10 flex items-start gap-6">
          {/* Logo */}
          <div className="w-20 h-20 flex-shrink-0 relative">
            <SafeImage
              src={distro.logoUrl}
              alt={`${distro.name} logo`}
              fill
              className="object-contain"
              loading="lazy"
              sizes="80px"
              quality={85}
            />
          </div>
          
          {/* Content */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-3 mb-2 flex-wrap">
              <h3 className="text-2xl font-bold text-foreground">
                {distro.name}
              </h3>
              <span className="inline-block px-3 py-1 text-xs font-semibold rounded-full bg-glass-bg border border-glass-border text-foreground-muted">
                {distro.category}
              </span>
              {distro.baseDistro && (
                <span className="text-xs text-foreground-subtle">
                  Based on {distro.baseDistro}
                </span>
              )}
            </div>
            <p className="text-foreground-muted leading-relaxed mb-3">
              {distro.description}
            </p>
            
            {/* Target Users */}
            {distro.targetUsers.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {distro.targetUsers.map((user) => (
                  <span
                    key={user}
                    className="px-2 py-1 text-xs rounded bg-glass-bg/50 text-foreground-subtle"
                  >
                    {user}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      </GlassPanel>
      </Link>
    </motion.div>
  );
}
