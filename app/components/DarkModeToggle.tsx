/**
 * Enhanced Dark Mode Toggle Component
 * 
 * A beautiful toggle button that allows users to switch themes.
 * Features:
 * - Shows current theme (system/light/dark)
 * - Smooth animations
 * - Glassmorphism design
 * - Accessible
 * 
 * Location: Fixed position in top-right corner
 */

'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { useDarkMode } from './DarkModeProvider';
import { useEffect, useState } from 'react';
import type { ThemeMode } from './DarkModeProvider';

// Inner component that uses the hook (only rendered client-side)
function ToggleButton() {
  const { theme, isDark, toggleTheme } = useDarkMode();
  const shouldReduceMotion = useReducedMotion();
  const [isHovered, setIsHovered] = useState(false);

  // Get icon and label based on theme
  const getThemeInfo = () => {
    if (theme === 'system') {
      return {
        icon: '🖥️',
        label: 'System',
        nextLabel: 'Switch to Light',
      };
    } else if (theme === 'light') {
      return {
        icon: '☀️',
        label: 'Light',
        nextLabel: 'Switch to Dark',
      };
    } else {
      return {
        icon: '🌙',
        label: 'Dark',
        nextLabel: 'Switch to System',
      };
    }
  };

  const themeInfo = getThemeInfo();

  return (
    <motion.div
      className="fixed top-6 right-6 z-50"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: shouldReduceMotion ? 0 : 0.5 }}
    >
      <motion.button
        // Animation when the button is clicked
        whileTap={{ scale: 0.95 }}
        // Animation when hovering over the button
        whileHover={{ scale: 1.05, y: -2 }}
        // Smooth transition for all animations
        transition={{ 
          type: 'spring', 
          stiffness: 400, 
          damping: 17,
          duration: shouldReduceMotion ? 0 : 0.3,
        }}
        onClick={toggleTheme}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="
          glass glass-hover
          p-3 rounded-full
          flex items-center gap-2
          focus:outline-none focus:ring-2 focus:ring-accent-blue/50
          relative
        "
        aria-label={`Current theme: ${themeInfo.label}. ${themeInfo.nextLabel}`}
        title={`${themeInfo.label} mode - Click to switch`}
      >
        {/* Theme Icon */}
        <motion.span
          className="text-xl"
          animate={{ 
            rotate: shouldReduceMotion ? 0 : (isHovered ? 15 : 0),
            scale: isHovered ? 1.1 : 1,
          }}
          transition={{ duration: 0.2 }}
        >
          {themeInfo.icon}
        </motion.span>

        {/* Theme Label (shown on hover or always on larger screens) */}
        <motion.span
          className="text-sm font-medium text-foreground hidden sm:block"
          initial={{ opacity: 0, width: 0 }}
          animate={{ 
            opacity: isHovered ? 1 : 0.7,
            width: 'auto',
          }}
          transition={{ duration: 0.2 }}
        >
          {themeInfo.label}
        </motion.span>

        {/* Tooltip for mobile */}
        {theme === 'system' && (
          <motion.span
            className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-xs text-foreground-muted whitespace-nowrap opacity-0 sm:opacity-0 pointer-events-none"
            animate={{ opacity: isHovered ? 1 : 0 }}
            transition={{ duration: 0.2 }}
          >
            System
          </motion.span>
        )}
      </motion.button>
    </motion.div>
  );
}

// Main component that handles SSR safety
export function DarkModeToggle() {
  const [mounted, setMounted] = useState(false);
  
  // Only render the button after component mounts (client-side only)
  // This prevents errors during server-side rendering
  useEffect(() => {
    setMounted(true);
  }, []);

  // Don't render until mounted to avoid hydration issues
  if (!mounted) {
    return null;
  }

  // Now safe to render the button that uses the hook
  return <ToggleButton />;
}
