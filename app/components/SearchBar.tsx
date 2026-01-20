/**
 * Search Bar Component
 * 
 * A search input with instant filtering capabilities.
 * Features:
 * - Real-time search as you type
 * - Glassmorphism design
 * - Smooth animations
 * - Clear button
 */

'use client';

import { motion } from 'framer-motion';
import { useState, useRef, useEffect } from 'react';
import { GlassPanel } from './GlassPanel';

interface SearchBarProps {
  /**
   * Current search query
   */
  value: string;
  /**
   * Callback when search query changes
   */
  onChange: (query: string) => void;
  /**
   * Placeholder text
   */
  placeholder?: string;
  /**
   * Number of results found (optional)
   */
  resultsCount?: number;
}

export function SearchBar({
  value,
  onChange,
  placeholder = 'Search distributions...',
  resultsCount,
}: SearchBarProps) {
  const [isFocused, setIsFocused] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleClear = () => {
    onChange('');
    inputRef.current?.focus();
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
      className="relative"
    >
      <GlassPanel
        variant={isFocused ? 'elevated' : 'default'}
        accent="blue"
        className="p-4"
      >
        <div className="flex items-center gap-4">
          {/* Search Icon */}
          <motion.svg
            className="w-6 h-6 text-foreground-muted flex-shrink-0"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            animate={{ scale: isFocused ? 1.1 : 1 }}
            transition={{ duration: 0.2 }}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </motion.svg>

          {/* Input */}
          <input
            ref={inputRef}
            type="text"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            placeholder={placeholder}
            className="
              flex-1 bg-transparent border-none outline-none
              text-foreground placeholder:text-foreground-subtle
              text-lg
            "
          />

          {/* Clear Button */}
          {value && (
            <motion.button
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              onClick={handleClear}
              className="
                p-1 rounded-full
                text-foreground-muted hover:text-foreground
                transition-colors duration-200
                focus:outline-none
              "
              aria-label="Clear search"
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
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </motion.button>
          )}

          {/* Results Count */}
          {resultsCount !== undefined && value && (
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-sm text-foreground-muted whitespace-nowrap"
            >
              {resultsCount} {resultsCount === 1 ? 'result' : 'results'}
            </motion.span>
          )}
        </div>
      </GlassPanel>
    </motion.div>
  );
}
