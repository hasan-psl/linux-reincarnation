/**
 * Safe Image Component
 * 
 * Wraps Next.js Image with error handling and fallback.
 * Shows a placeholder when images fail to load.
 */

'use client';

import Image from 'next/image';
import { useState } from 'react';

interface SafeImageProps {
  src: string;
  alt: string;
  fill?: boolean;
  width?: number;
  height?: number;
  className?: string;
  priority?: boolean;
  loading?: 'lazy' | 'eager';
  sizes?: string;
  quality?: number;
  onError?: () => void;
}

/**
 * Generate a placeholder SVG with the first letter of the alt text
 */
function generatePlaceholder(alt: string, size: number = 64): string {
  const letter = alt.charAt(0).toUpperCase();
  const svg = `
    <svg width="${size}" height="${size}" xmlns="http://www.w3.org/2000/svg">
      <rect width="${size}" height="${size}" fill="rgba(255,255,255,0.1)"/>
      <text x="50%" y="50%" font-family="system-ui" font-size="${size * 0.4}" 
            fill="rgba(255,255,255,0.6)" text-anchor="middle" dominant-baseline="central">
        ${letter}
      </text>
    </svg>
  `.trim();
  return `data:image/svg+xml;base64,${btoa(svg)}`;
}

export function SafeImage({
  src,
  alt,
  fill,
  width,
  height,
  className = '',
  priority = false,
  loading = 'lazy',
  sizes,
  quality = 85,
  onError,
}: SafeImageProps) {
  const [imgSrc, setImgSrc] = useState(src);
  const [hasError, setHasError] = useState(false);

  const handleError = () => {
    if (!hasError) {
      setHasError(true);
      // Use placeholder instead of broken image
      const placeholder = generatePlaceholder(alt, width || height || 64);
      setImgSrc(placeholder);
      onError?.();
    }
  };

  // If we have an error, use unoptimized placeholder
  if (hasError) {
    if (fill) {
      return (
        <div
          className={`${className} flex items-center justify-center bg-glass-bg border border-glass-border rounded`}
          style={{ width: '100%', height: '100%' }}
        >
          <span className="text-2xl font-bold text-foreground-muted">
            {alt.charAt(0).toUpperCase()}
          </span>
        </div>
      );
    }
    return (
      <div
        className={`${className} flex items-center justify-center bg-glass-bg border border-glass-border rounded`}
        style={{ width, height }}
      >
        <span className="text-2xl font-bold text-foreground-muted">
          {alt.charAt(0).toUpperCase()}
        </span>
      </div>
    );
  }

  // Use unoptimized for external images in development
  // This prevents Next.js from trying to optimize broken URLs during dev
  // In production, images will be optimized if they load successfully
  const isExternal = imgSrc.startsWith('http://') || imgSrc.startsWith('https://');
  const isDev = process.env.NODE_ENV === 'development';
  const shouldOptimize = !isExternal || !isDev;

  // priority and loading are mutually exclusive
  // If priority is true, don't pass loading prop
  const imageProps = {
    src: imgSrc,
    alt,
    className,
    quality,
    unoptimized: !shouldOptimize,
    onError: handleError,
    // Only pass priority if true, otherwise use loading
    ...(priority ? { priority: true } : { loading }),
  };

  if (fill) {
    return (
      <Image
        {...imageProps}
        fill
        sizes={sizes}
      />
    );
  }

  return (
    <Image
      {...imageProps}
      width={width!}
      height={height!}
      sizes={sizes}
    />
  );
}
