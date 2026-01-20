/**
 * Dark Mode Provider Component
 * 
 * Manages theme state for the entire website with:
 * - System preference detection (default)
 * - Manual override option
 * - LocalStorage persistence
 * - Smooth transitions
 * 
 * How it works:
 * 1. Checks localStorage for saved preference first
 * 2. If no saved preference, uses system preference
 * 3. User can manually toggle to override system preference
 * 4. Preference is saved to localStorage
 * 5. Smooth transitions when switching themes
 */

'use client';

import { createContext, useContext, useEffect, useState } from 'react';

// Theme mode type: 'system', 'light', or 'dark'
export type ThemeMode = 'system' | 'light' | 'dark';

// Define the shape of our context
type DarkModeContextType = {
  theme: ThemeMode;
  isDark: boolean; // Actual computed dark mode state
  setTheme: (theme: ThemeMode) => void;
  toggleTheme: () => void;
};

// Create the context
const DarkModeContext = createContext<DarkModeContextType | undefined>(undefined);

// Custom hook to use the dark mode context
export function useDarkMode() {
  const context = useContext(DarkModeContext);
  if (context === undefined) {
    throw new Error('useDarkMode must be used within a DarkModeProvider');
  }
  return context;
}

// Get system preference
function getSystemPreference(): boolean {
  if (typeof window === 'undefined') return true; // Default to dark for SSR
  return window.matchMedia('(prefers-color-scheme: dark)').matches;
}

// Get saved theme from localStorage
function getSavedTheme(): ThemeMode | null {
  if (typeof window === 'undefined') return null;
  const saved = localStorage.getItem('theme');
  if (saved === 'system' || saved === 'light' || saved === 'dark') {
    return saved;
  }
  return null;
}

// Compute actual dark mode state from theme mode
function computeIsDark(theme: ThemeMode): boolean {
  if (theme === 'system') {
    return getSystemPreference();
  }
  return theme === 'dark';
}

// Apply theme to document with smooth transition
function applyTheme(dark: boolean) {
  // Add transition class for smooth theme switching
  document.documentElement.classList.add('theme-transitioning');
  
  // Apply theme
  if (dark) {
    document.documentElement.classList.remove('light');
  } else {
    document.documentElement.classList.add('light');
  }
  
  // Remove transition class after animation
  setTimeout(() => {
    document.documentElement.classList.remove('theme-transitioning');
  }, 300);
}

// The provider component that wraps our app
export function DarkModeProvider({ children }: { children: React.ReactNode }) {
  // Theme mode: 'system', 'light', or 'dark'
  const [theme, setThemeState] = useState<ThemeMode>('system');
  // Computed dark mode state (considers system preference if theme is 'system')
  const [isDark, setIsDark] = useState(true);
  // Track if component has mounted (prevents hydration mismatch)
  const [mounted, setMounted] = useState(false);

  // Initialize theme on mount
  useEffect(() => {
    setMounted(true);
    
    // Get saved theme or default to 'system'
    const savedTheme = getSavedTheme();
    const initialTheme = savedTheme || 'system';
    
    // Compute initial dark mode state
    const initialIsDark = computeIsDark(initialTheme);
    
    // Initialize state synchronously on mount (required for theme initialization)
    // This is intentional - we need to read from localStorage which is only available client-side
    setThemeState(initialTheme);
    setIsDark(initialIsDark);
    
    // Apply theme to document (DOM manipulation, not state)
    applyTheme(initialIsDark);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Update theme when it changes
  useEffect(() => {
    if (!mounted) return;
    
    // Save to localStorage
    localStorage.setItem('theme', theme);
    
    // Compute and apply dark mode
    const newIsDark = computeIsDark(theme);
    // Update state and DOM when theme changes (this is the intended use of useEffect)
    setIsDark(newIsDark);
    applyTheme(newIsDark);
    
    // Set up system preference listener if theme is 'system'
    if (theme === 'system') {
      const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
      const handleChange = (e: MediaQueryListEvent) => {
        setIsDark(e.matches);
        applyTheme(e.matches);
      };
      
      if (mediaQuery.addEventListener) {
        mediaQuery.addEventListener('change', handleChange);
        return () => mediaQuery.removeEventListener('change', handleChange);
      } else {
        mediaQuery.addListener(handleChange);
        return () => mediaQuery.removeListener(handleChange);
      }
    }
  }, [theme, mounted]);

  // Set theme mode
  const setTheme = (newTheme: ThemeMode) => {
    setThemeState(newTheme);
  };

  // Toggle between light and dark (cycles: system -> light -> dark -> system)
  const toggleTheme = () => {
    if (theme === 'system') {
      setThemeState('light');
    } else if (theme === 'light') {
      setThemeState('dark');
    } else {
      setThemeState('system');
    }
  };

  // Don't render until mounted (prevents flash of wrong theme)
  if (!mounted) {
    return <>{children}</>;
  }

  // Provide theme state and functions to all child components
  return (
    <DarkModeContext.Provider value={{ theme, isDark, setTheme, toggleTheme }}>
      {children}
    </DarkModeContext.Provider>
  );
}
