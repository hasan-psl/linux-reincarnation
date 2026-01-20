/**
 * View Toggle Component
 * 
 * Allows users to switch between grid and list view.
 * Features:
 * - Glassmorphism design
 * - Smooth transitions
 * - Accessible buttons
 */

'use client';

import { motion } from 'framer-motion';
import { GlassPanel } from './GlassPanel';

interface ViewToggleProps {
  /**
   * Current view mode
   */
  viewMode: 'grid' | 'list';
  /**
   * Callback when view mode changes
   */
  onChange: (mode: 'grid' | 'list') => void;
}

export function ViewToggle({ viewMode, onChange }: ViewToggleProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
    >
      <GlassPanel variant="subtle" className="p-2 inline-flex gap-2">
        {/* Grid View Button */}
        <button
          onClick={() => onChange('grid')}
          className={`
            p-2 rounded-lg transition-all duration-200
            focus:outline-none focus:ring-2 focus:ring-accent-blue/50
            ${
              viewMode === 'grid'
                ? 'bg-glass-hover text-foreground'
                : 'text-foreground-muted hover:text-foreground hover:bg-glass-hover'
            }
          `}
          aria-label="Grid view"
          aria-pressed={viewMode === 'grid'}
        >
          <svg
            className="w-5 h-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"
            />
          </svg>
        </button>

        {/* List View Button */}
        <button
          onClick={() => onChange('list')}
          className={`
            p-2 rounded-lg transition-all duration-200
            focus:outline-none focus:ring-2 focus:ring-accent-blue/50
            ${
              viewMode === 'list'
                ? 'bg-glass-hover text-foreground'
                : 'text-foreground-muted hover:text-foreground hover:bg-glass-hover'
            }
          `}
          aria-label="List view"
          aria-pressed={viewMode === 'list'}
        >
          <svg
            className="w-5 h-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
        </button>
      </GlassPanel>
    </motion.div>
  );
}
