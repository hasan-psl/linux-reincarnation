/**
 * Performance Utilities
 * 
 * Utilities for optimizing performance, especially for low-end devices.
 */

/**
 * Check if device is low-end based on hardware concurrency and memory
 */
export function isLowEndDevice(): boolean {
  if (typeof window === 'undefined') return false;
  
  // Check hardware concurrency (CPU cores)
  const cores = navigator.hardwareConcurrency || 4;
  
  // Check device memory (if available)
  // TypeScript doesn't have types for deviceMemory yet, but it's a real API
  interface NavigatorWithMemory extends Navigator {
    deviceMemory?: number;
  }
  const memory = (navigator as NavigatorWithMemory).deviceMemory || 4;
  
  // Consider low-end if: < 4 cores OR < 4GB RAM
  return cores < 4 || memory < 4;
}

/**
 * Check if connection is slow
 */
export function isSlowConnection(): boolean {
  if (typeof window === 'undefined' || !('connection' in navigator)) {
    return false;
  }
  
  // TypeScript doesn't have types for connection API yet, but it's a real API
  interface NavigatorWithConnection extends Navigator {
    connection?: {
      effectiveType?: string;
    };
  }
  const connection = (navigator as NavigatorWithConnection).connection;
  if (!connection) return false;
  
  // Check effective connection type
  const effectiveType = connection.effectiveType;
  return effectiveType === 'slow-2g' || effectiveType === '2g' || effectiveType === '3g';
}

/**
 * Get performance settings based on device capabilities
 */
export function getPerformanceSettings() {
  const lowEnd = isLowEndDevice();
  const slowConnection = isSlowConnection();
  const prefersReducedMotion = typeof window !== 'undefined' 
    ? window.matchMedia('(prefers-reduced-motion: reduce)').matches 
    : false;
  
  return {
    // Reduce animations on low-end devices
    animationDuration: lowEnd || prefersReducedMotion ? 0 : 200,
    // Reduce parallax on low-end devices
    enableParallax: !lowEnd && !prefersReducedMotion,
    // Reduce image quality on slow connections
    imageQuality: slowConnection ? 75 : 90,
    // Limit concurrent animations
    maxConcurrentAnimations: lowEnd ? 5 : 15,
  };
}
