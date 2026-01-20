/**
 * Distribution Page Content Component
 * 
 * This component renders the full distribution page with:
 * - Custom background image overlay
 * - Custom color theme
 * - Scroll-based animations
 * - All required sections
 */

'use client';

import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import Link from 'next/link';
import { useEffect, useRef, useMemo } from 'react';
import type { LinuxDistribution } from '../../data/distro-schema';
import { GlassPanel } from '../../components/GlassPanel';
import { SafeImage } from '../../components/SafeImage';
import { getPerformanceSettings } from '../../lib/performance';

interface DistroPageContentProps {
  distro: LinuxDistribution;
}

export function DistroPageContent({ distro }: DistroPageContentProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const perfSettings = useMemo(() => getPerformanceSettings(), []);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  // Parallax effect for background (disabled if reduced motion or low-end device)
  const enableParallax = !shouldReduceMotion && perfSettings.enableParallax;
  const backgroundY = useTransform(
    scrollYProgress, 
    [0, 1], 
    enableParallax ? ['0%', '50%'] : ['0%', '0%']
  );
  const backgroundOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0.3]);

  // Convert hex colors to RGB for CSS variables
  const primaryRgb = hexToRgb(distro.colors.primary);
  const secondaryRgb = hexToRgb(distro.colors.secondary);

  return (
    <div
      ref={containerRef}
      className="min-h-screen relative overflow-hidden"
      style={{
        // Set CSS variables for this distro's colors
        ['--distro-primary' as string]: distro.colors.primary,
        ['--distro-secondary' as string]: distro.colors.secondary,
        ['--distro-primary-rgb' as string]: primaryRgb,
        ['--distro-secondary-rgb' as string]: secondaryRgb,
      }}
    >
      {/* Background Image with Parallax */}
      <motion.div
        className="fixed inset-0 z-0"
        style={{
          y: backgroundY,
          opacity: backgroundOpacity,
        }}
      >
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url(${distro.backgroundImageUrl})`,
          }}
        />
        {/* Color overlay using distro's primary color */}
        <div
          className="absolute inset-0"
          style={{
            backgroundColor: `${distro.colors.primary}15`, // 15 = ~8% opacity
          }}
        />
      </motion.div>

      {/* Gradient overlay for readability */}
      <div className="fixed inset-0 bg-gradient-to-b from-[var(--gradient-start)] via-[var(--gradient-mid)] to-[var(--gradient-end)] opacity-90 z-0" />

      {/* Back Button */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
        className="fixed top-6 left-6 z-50"
      >
        <Link
          href="/"
          className="glass glass-hover px-4 py-2 rounded-full text-foreground hover:text-foreground-muted transition-colors flex items-center gap-2"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back to Home
        </Link>
      </motion.div>

      {/* Main Content */}
      <div className="relative z-10">
        {/* Hero Banner */}
        <HeroSection distro={distro} />

        {/* Overview Section */}
        <OverviewSection distro={distro} />

        {/* Strengths vs Weaknesses */}
        <StrengthsWeaknessesSection distro={distro} />

        {/* Target Users Section */}
        <TargetUsersSection distro={distro} />

        {/* Footer */}
        <FooterSection distro={distro} />
      </div>
    </div>
  );
}

/**
 * Hero Banner Section
 */
function HeroSection({ distro }: { distro: LinuxDistribution }) {
  const shouldReduceMotion = useReducedMotion();
  
  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: shouldReduceMotion ? 0 : 0.8 }}
      className="min-h-screen flex items-center justify-center px-4 py-20"
    >
      <div className="container mx-auto text-center">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ 
            duration: shouldReduceMotion ? 0 : 0.8, 
            delay: shouldReduceMotion ? 0 : 0.2, 
            type: 'spring' 
          }}
          className="mb-8"
        >
          <div className="w-32 h-32 mx-auto mb-6 relative">
            <SafeImage
              src={distro.logoUrl}
              alt={`${distro.name} logo`}
              fill
              className="object-contain"
              priority
              sizes="128px"
              quality={90}
            />
          </div>
        </motion.div>

        <motion.h1
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ 
            duration: shouldReduceMotion ? 0 : 0.8, 
            delay: shouldReduceMotion ? 0 : 0.4 
          }}
          className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6"
          style={{
            color: distro.colors.primary,
            textShadow: `0 0 30px ${distro.colors.primary}40`,
          }}
        >
          {distro.name}
        </motion.h1>

        <motion.p
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ 
            duration: shouldReduceMotion ? 0 : 0.8, 
            delay: shouldReduceMotion ? 0 : 0.6 
          }}
          className="text-xl sm:text-2xl text-foreground-muted max-w-3xl mx-auto mb-8"
        >
          {distro.description}
        </motion.p>

        {/* Visit Official Site Button */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ 
            duration: shouldReduceMotion ? 0 : 0.8, 
            delay: shouldReduceMotion ? 0 : 0.7 
          }}
          className="flex justify-center mb-8"
        >
          <motion.a
            href={distro.officialWebsite}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={shouldReduceMotion ? {} : { scale: 1.05, y: -2 }}
            whileTap={shouldReduceMotion ? {} : { scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 400, damping: 17 }}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full glass glass-hover border border-glass-border text-foreground font-semibold transition-all duration-300 hover:shadow-lg"
            style={{
              borderColor: `${distro.colors.primary}40`,
              boxShadow: `0 4px 20px ${distro.colors.primary}20`,
            }}
          >
            <svg 
              className="w-5 h-5" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                strokeWidth={2} 
                d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" 
              />
            </svg>
            <span>Visit Official Site</span>
          </motion.a>
        </motion.div>

        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ 
            duration: shouldReduceMotion ? 0 : 0.8, 
            delay: shouldReduceMotion ? 0 : 0.8 
          }}
          className="flex flex-wrap justify-center gap-4"
        >
          <span className="px-4 py-2 rounded-full bg-glass-bg border border-glass-border text-foreground-muted">
            {distro.category}
          </span>
          {distro.baseDistro && (
            <span className="px-4 py-2 rounded-full bg-glass-bg border border-glass-border text-foreground-muted">
              Based on {distro.baseDistro}
            </span>
          )}
          <span className="px-4 py-2 rounded-full bg-glass-bg border border-glass-border text-foreground-muted">
            {distro.releaseModel} Release
          </span>
          <span className="px-4 py-2 rounded-full bg-glass-bg border border-glass-border text-foreground-muted">
            {distro.packageManager}
          </span>
        </motion.div>
      </div>
    </motion.section>
  );
}

/**
 * Overview Section with scroll animation
 */
function OverviewSection({ distro }: { distro: LinuxDistribution }) {
  const shouldReduceMotion = useReducedMotion();
  
  return (
    <ScrollAnimatedSection>
      <div className="container mx-auto px-4 py-16">
        <GlassPanel variant="elevated" className="p-8 sm:p-12">
          <motion.h2
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.6 }}
            className="text-3xl sm:text-4xl font-bold mb-6"
            style={{ color: distro.colors.primary }}
          >
            Overview
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.6, delay: shouldReduceMotion ? 0 : 0.2 }}
            className="prose prose-invert max-w-none"
          >
            <p className="text-lg text-foreground-muted leading-relaxed">
              {distro.description}
            </p>
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <h3 className="text-sm font-semibold text-foreground-muted mb-2">Category</h3>
                <p className="text-foreground">{distro.category}</p>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-foreground-muted mb-2">Release Model</h3>
                <p className="text-foreground">{distro.releaseModel}</p>
              </div>
              {distro.baseDistro && (
                <div>
                  <h3 className="text-sm font-semibold text-foreground-muted mb-2">Base Distribution</h3>
                  <p className="text-foreground">{distro.baseDistro}</p>
                </div>
              )}
              <div>
                <h3 className="text-sm font-semibold text-foreground-muted mb-2">Package Manager</h3>
                <p className="text-foreground">{distro.packageManager}</p>
              </div>
            </div>
          </motion.div>
        </GlassPanel>
      </div>
    </ScrollAnimatedSection>
  );
}

/**
 * Strengths vs Weaknesses Comparison Section
 */
function StrengthsWeaknessesSection({ distro }: { distro: LinuxDistribution }) {
  const shouldReduceMotion = useReducedMotion();
  
  return (
    <ScrollAnimatedSection>
      <div className="container mx-auto px-4 py-16">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.6 }}
          className="text-3xl sm:text-4xl font-bold mb-8 text-center"
          style={{ color: distro.colors.primary }}
        >
          Strengths vs Weaknesses
        </motion.h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Strengths */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.6 }}
          >
            <GlassPanel
              variant="elevated"
              className="p-6 sm:p-8 h-full"
              style={{
                borderColor: `${distro.colors.primary}40`,
                boxShadow: `0 8px 32px ${distro.colors.primary}20`,
              }}
            >
              <h3
                className="text-2xl font-bold mb-6 flex items-center gap-2"
                style={{ color: distro.colors.primary }}
              >
                <span className="text-3xl">✨</span>
                Strengths
              </h3>
              <ul className="space-y-3">
                {distro.strengths.map((strength, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ 
                      duration: shouldReduceMotion ? 0 : 0.4, 
                      delay: shouldReduceMotion ? 0 : index * 0.1 
                    }}
                    className="flex items-start gap-3"
                  >
                    <span
                      className="text-xl mt-1"
                      style={{ color: distro.colors.primary }}
                    >
                      ✓
                    </span>
                    <span className="text-foreground-muted">{strength}</span>
                  </motion.li>
                ))}
              </ul>
            </GlassPanel>
          </motion.div>

          {/* Weaknesses */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.6 }}
          >
            <GlassPanel
              variant="elevated"
              className="p-6 sm:p-8 h-full"
              style={{
                borderColor: `${distro.colors.secondary}40`,
                boxShadow: `0 8px 32px ${distro.colors.secondary}20`,
              }}
            >
              <h3
                className="text-2xl font-bold mb-6 flex items-center gap-2"
                style={{ color: distro.colors.secondary }}
              >
                <span className="text-3xl">⚠️</span>
                Weaknesses
              </h3>
              <ul className="space-y-3">
                {distro.weaknesses.map((weakness, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ 
                      duration: shouldReduceMotion ? 0 : 0.4, 
                      delay: shouldReduceMotion ? 0 : index * 0.1 
                    }}
                    className="flex items-start gap-3"
                  >
                    <span
                      className="text-xl mt-1"
                      style={{ color: distro.colors.secondary }}
                    >
                      ×
                    </span>
                    <span className="text-foreground-muted">{weakness}</span>
                  </motion.li>
                ))}
              </ul>
            </GlassPanel>
          </motion.div>
        </div>
      </div>
    </ScrollAnimatedSection>
  );
}

/**
 * Target Users Section
 */
function TargetUsersSection({ distro }: { distro: LinuxDistribution }) {
  const shouldReduceMotion = useReducedMotion();
  
  return (
    <ScrollAnimatedSection>
      <div className="container mx-auto px-4 py-16">
        <GlassPanel variant="elevated" className="p-8 sm:p-12">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.6 }}
            className="text-3xl sm:text-4xl font-bold mb-8 text-center"
            style={{ color: distro.colors.primary }}
          >
            Who is {distro.name} For?
          </motion.h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {distro.targetUsers.map((user, index) => (
              <motion.div
                key={user}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ 
                  duration: shouldReduceMotion ? 0 : 0.4, 
                  delay: shouldReduceMotion ? 0 : index * 0.1 
                }}
                whileHover={shouldReduceMotion ? {} : { scale: 1.05, y: -4 }}
              >
                <GlassPanel
                  variant="subtle"
                  hoverable
                  className="p-6 text-center"
                  style={{
                    borderColor: `${distro.colors.primary}30`,
                  }}
                >
                  <div
                    className="text-4xl mb-3"
                    style={{ color: distro.colors.primary }}
                  >
                    {getUserIcon(user)}
                  </div>
                  <h3 className="text-lg font-semibold text-foreground">{user}</h3>
                </GlassPanel>
              </motion.div>
            ))}
          </div>
        </GlassPanel>
      </div>
    </ScrollAnimatedSection>
  );
}

/**
 * Footer Section
 */
function FooterSection({ distro }: { distro: LinuxDistribution }) {
  const shouldReduceMotion = useReducedMotion();
  
  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: shouldReduceMotion ? 0 : 0.6 }}
      className="container mx-auto px-4 py-12 text-center"
    >
      <GlassPanel variant="subtle" className="p-6 inline-block">
        <p className="text-foreground-muted">
          Learn more about <span className="font-semibold text-foreground">{distro.name}</span> and explore other Linux distributions
        </p>
        <Link
          href="/"
          className="mt-4 inline-block px-6 py-2 rounded-full glass glass-hover"
          style={{
            color: distro.colors.primary,
            borderColor: `${distro.colors.primary}40`,
          }}
        >
          Browse All Distributions
        </Link>
      </GlassPanel>
    </motion.footer>
  );
}

/**
 * Scroll Animated Section Wrapper
 */
function ScrollAnimatedSection({ children }: { children: React.ReactNode }) {
  const shouldReduceMotion = useReducedMotion();
  
  return (
    <motion.section
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: shouldReduceMotion ? 0 : 0.6 }}
    >
      {children}
    </motion.section>
  );
}

/**
 * Get icon for target user type
 */
function getUserIcon(user: string): string {
  const icons: Record<string, string> = {
    'Beginners': '🌱',
    'Developers': '💻',
    'System Administrators': '⚙️',
    'Gamers': '🎮',
    'Content Creators': '🎨',
    'Security Professionals': '🔒',
    'Enterprise Users': '🏢',
    'Power Users': '⚡',
    'Students': '📚',
    'Privacy Enthusiasts': '🕵️',
    'Penetration Testers': '🎯',
    'Hobbyists': '🔧',
    'Journalists': '📝',
  };
  return icons[user] || '👤';
}

/**
 * Convert hex color to RGB
 */
function hexToRgb(hex: string): string {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  if (!result) return '0, 0, 0';
  return `${parseInt(result[1], 16)}, ${parseInt(result[2], 16)}, ${parseInt(result[3], 16)}`;
}
