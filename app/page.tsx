/**
 * Homepage Component
 * 
 * Main page for browsing and searching Linux distributions.
 * Features:
 * - Hero section with anime-style tagline
 * - Search bar with instant filtering
 * - Grid/List view toggle
 * - Distro cards with glassmorphism design
 * - Fully responsive layout
 * - Optimized for performance and SEO
 */

'use client';

import { useState, useMemo } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { DarkModeToggle } from './components/DarkModeToggle';
import { PageTransition } from './components/PageTransition';
import { SearchBar } from './components/SearchBar';
import { ViewToggle } from './components/ViewToggle';
import { DistroCard } from './components/DistroCard';
import { 
  getDistributions, 
  searchDistributions, 
  getCategories,
  filterByCategory 
} from './data/distributions';
import { getPerformanceSettings } from './lib/performance';
import { GlassPanel } from './components/GlassPanel';

export default function Home() {
  // State management
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const shouldReduceMotion = useReducedMotion();
  
  // Get performance settings based on device
  const perfSettings = useMemo(() => getPerformanceSettings(), []);

  // Get all distributions
  const allDistributions = useMemo(() => getDistributions(), []);

  // Filter and search distributions
  const filteredDistros = useMemo(() => {
    let results = searchDistributions(searchQuery);
    
    // Filter by category if not "All"
    if (selectedCategory !== 'All') {
      results = filterByCategory(selectedCategory);
      // Also apply search to filtered results
      if (searchQuery) {
        results = results.filter(distro => 
          distro.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          distro.description.toLowerCase().includes(searchQuery.toLowerCase())
        );
      }
    }
    
    return results;
  }, [searchQuery, selectedCategory]);

  const categories = getCategories();

  return (
    <PageTransition>
      {/* Background with subtle gradient */}
      <div className="min-h-screen relative overflow-hidden">
        {/* Animated gradient background */}
        <div className="fixed inset-0 bg-gradient-to-br from-[var(--gradient-start)] via-[var(--gradient-mid)] to-[var(--gradient-end)]" />
        
        {/* Subtle animated orbs for depth - Disabled on low-end devices */}
        {!shouldReduceMotion && perfSettings.enableParallax && (
          <>
            <motion.div
              className="absolute top-20 left-20 w-96 h-96 bg-accent-blue/20 rounded-full blur-3xl"
              animate={{
                x: [0, 100, 0],
                y: [0, 50, 0],
                scale: [1, 1.2, 1],
              }}
              transition={{
                duration: 20,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
            <motion.div
              className="absolute bottom-20 right-20 w-96 h-96 bg-accent-purple/20 rounded-full blur-3xl"
              animate={{
                x: [0, -100, 0],
                y: [0, -50, 0],
                scale: [1, 1.2, 1],
              }}
              transition={{
                duration: 25,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          </>
        )}

        {/* Dark Mode Toggle */}
        <DarkModeToggle />

        {/* Main Content */}
        <main className="relative z-10 container mx-auto px-4 py-8 sm:px-6 lg:px-8">
          {/* Hero Section */}
          <motion.section
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ 
              duration: shouldReduceMotion ? 0 : 0.8, 
              ease: [0.4, 0, 0.2, 1] 
            }}
            className="text-center mb-12 sm:mb-16"
          >
            {/* Main Title */}
            <motion.h1
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ 
                duration: shouldReduceMotion ? 0 : 1, 
                delay: shouldReduceMotion ? 0 : 0.2, 
                ease: [0.4, 0, 0.2, 1] 
              }}
              className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold mb-4 sm:mb-6 bg-gradient-to-r from-accent-blue via-accent-purple to-accent-pink bg-clip-text text-transparent"
            >
              That time I got reincarnated as a Linux distribution
            </motion.h1>

            {/* Anime-style Tagline */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ 
                duration: shouldReduceMotion ? 0 : 0.8, 
                delay: shouldReduceMotion ? 0 : 0.4 
              }}
              className="text-lg sm:text-xl lg:text-2xl text-foreground-muted max-w-3xl mx-auto mb-2"
            >
              "In my previous life, I was just a regular user... but now I've been reborn as the ultimate open-source operating system!"
            </motion.p>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ 
                duration: shouldReduceMotion ? 0 : 0.8, 
                delay: shouldReduceMotion ? 0 : 0.6 
              }}
              className="text-sm sm:text-base text-foreground-subtle max-w-2xl mx-auto"
            >
              Explore {allDistributions.length} Linux distributions and find your perfect match
            </motion.p>
          </motion.section>

          {/* Search and Controls Section */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ 
              duration: shouldReduceMotion ? 0 : 0.6, 
              delay: shouldReduceMotion ? 0 : 0.3 
            }}
            className="mb-8 space-y-4"
          >
            {/* Search Bar and View Toggle Row */}
            <div className="flex flex-col sm:flex-row gap-4 items-stretch sm:items-center">
              <div className="flex-1">
                <SearchBar
                  value={searchQuery}
                  onChange={setSearchQuery}
                  resultsCount={filteredDistros.length}
                />
              </div>
              <div className="flex-shrink-0">
                <ViewToggle viewMode={viewMode} onChange={setViewMode} />
              </div>
            </div>

            {/* Category Filter */}
            <div className="flex flex-wrap gap-2 justify-center sm:justify-start">
              {['All', ...categories].map((category) => (
                <motion.button
                  key={category}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ 
                    duration: shouldReduceMotion ? 0 : 0.3, 
                    delay: shouldReduceMotion ? 0 : 0.1 
                  }}
                  whileHover={shouldReduceMotion ? {} : { scale: 1.05 }}
                  whileTap={shouldReduceMotion ? {} : { scale: 0.95 }}
                  onClick={() => setSelectedCategory(category)}
                  className={`
                    px-4 py-2 rounded-full text-sm font-semibold
                    transition-all duration-200
                    focus:outline-none focus:ring-2 focus:ring-accent-blue/50
                    ${
                      selectedCategory === category
                        ? 'bg-accent-blue/20 text-accent-blue border border-accent-blue/30'
                        : 'bg-glass-bg text-foreground-muted border border-glass-border hover:bg-glass-hover hover:text-foreground'
                    }
                  `}
                >
                  {category}
                </motion.button>
              ))}
            </div>
          </motion.section>

          {/* Results Section */}
          <section className="mb-12">
            {filteredDistros.length > 0 ? (
              <>
                {/* Results Count */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: shouldReduceMotion ? 0 : 0.4 }}
                  className="mb-6"
                >
                  <p className="text-foreground-muted text-sm sm:text-base">
                    Showing <span className="font-semibold text-foreground">{filteredDistros.length}</span>{' '}
                    {filteredDistros.length === 1 ? 'distribution' : 'distributions'}
                    {searchQuery && (
                      <span> for "<span className="font-semibold text-foreground">{searchQuery}</span>"</span>
                    )}
                  </p>
                </motion.div>

                {/* Distro Cards Grid/List */}
                {viewMode === 'grid' ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
                    {filteredDistros.map((distro, index) => (
                      <DistroCard
                        key={distro.slug}
                        distro={distro}
                        viewMode="grid"
                        delay={shouldReduceMotion ? 0 : Math.min(index * 0.05, perfSettings.maxConcurrentAnimations * 0.05)}
                      />
                    ))}
                  </div>
                ) : (
                  <div className="space-y-4">
                    {filteredDistros.map((distro, index) => (
                      <DistroCard
                        key={distro.slug}
                        distro={distro}
                        viewMode="list"
                        delay={shouldReduceMotion ? 0 : Math.min(index * 0.03, perfSettings.maxConcurrentAnimations * 0.03)}
                      />
                    ))}
                  </div>
                )}
              </>
            ) : (
              /* No Results */
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: shouldReduceMotion ? 0 : 0.6 }}
                className="text-center py-16"
              >
                <div className="text-6xl mb-4">🔍</div>
                <h3 className="text-2xl font-bold text-foreground mb-2">
                  No distributions found
                </h3>
                <p className="text-foreground-muted mb-6">
                  Try adjusting your search or category filter
                </p>
                <button
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedCategory('All');
                  }}
                  className="px-6 py-3 rounded-full bg-accent-blue/20 text-accent-blue border border-accent-blue/30 hover:bg-accent-blue/30 transition-colors duration-200 font-semibold"
                >
                  Clear Filters
                </button>
              </motion.div>
            )}
          </section>

          {/* Footer */}
          <motion.footer
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ 
              duration: shouldReduceMotion ? 0 : 0.8, 
              delay: shouldReduceMotion ? 0 : 1 
            }}
            className="text-center py-8"
          >
            <p className="text-foreground-muted text-sm">
              Built with ❤️ using Next.js, Tailwind CSS, and Framer Motion
            </p>

            {/* Contact block */}
            <div className="mt-6 flex justify-center">
              <GlassPanel
                variant="elevated"
                accent="blue"
                hoverable
                className="inline-flex flex-col sm:flex-row items-center gap-3 px-6 py-4"
              >
                <div className="text-left">
                  <p className="text-foreground text-base font-semibold">
                    Contact: Hasan Imroz
                  </p>
                  <p className="text-foreground-muted text-sm">
                    Always happy to connect or take PRs.
                  </p>
                </div>
                <div className="flex flex-wrap justify-center gap-3">
                  <motion.a
                    href="https://github.com/hasan-psl"
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={shouldReduceMotion ? {} : { scale: 1.05, y: -2 }}
                    whileTap={shouldReduceMotion ? {} : { scale: 0.95 }}
                    className="px-4 py-2 rounded-full bg-glass-bg border border-glass-border text-foreground font-semibold flex items-center gap-2 hover:text-accent-blue transition-colors"
                  >
                    <span>GitHub</span>
                    <svg
                      className="w-4 h-4"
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
                  </motion.a>
                  <motion.a
                    href="https://github.com/hasan-psl/linux-reincarnation"
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={shouldReduceMotion ? {} : { scale: 1.05, y: -2 }}
                    whileTap={shouldReduceMotion ? {} : { scale: 0.95 }}
                    className="px-4 py-2 rounded-full bg-glass-bg border border-glass-border text-foreground font-semibold flex items-center gap-2 hover:text-accent-purple transition-colors"
                  >
                    <span>Project Repo</span>
                    <svg
                      className="w-4 h-4"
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
                  </motion.a>
                </div>
              </GlassPanel>
            </div>
          </motion.footer>
        </main>
      </div>
    </PageTransition>
  );
}
