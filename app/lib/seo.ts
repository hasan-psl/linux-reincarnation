/**
 * SEO Utilities
 * 
 * Provides metadata generation for SEO and Open Graph.
 * Optimized for content-heavy sites.
 */

import type { Metadata } from 'next';

const siteConfig = {
  name: 'That time I got reincarnated as a Linux distribution',
  description: 'Explore and discover Linux distributions. Browse 34+ distributions with detailed information, strengths, weaknesses, and target users.',
  url: 'https://linux-reincarnation.vercel.app', // Update with your actual domain
  ogImage: '/og-image.png', // We'll create this
  twitterHandle: '@linuxreincarn', // Update if you have Twitter
};

/**
 * Generate base metadata for the site
 */
export function generateBaseMetadata(): Metadata {
  return {
    metadataBase: new URL(siteConfig.url),
    title: {
      default: siteConfig.name,
      template: `%s | ${siteConfig.name}`,
    },
    description: siteConfig.description,
    keywords: [
      'Linux',
      'Linux distributions',
      'Ubuntu',
      'Arch Linux',
      'Fedora',
      'Debian',
      'open source',
      'operating systems',
      'Linux distros',
      'Linux comparison',
    ],
    authors: [{ name: 'Linux Reincarnation' }],
    creator: 'Linux Reincarnation',
    publisher: 'Linux Reincarnation',
    formatDetection: {
      email: false,
      address: false,
      telephone: false,
    },
    openGraph: {
      type: 'website',
      locale: 'en_US',
      url: siteConfig.url,
      siteName: siteConfig.name,
      title: siteConfig.name,
      description: siteConfig.description,
      images: [
        {
          url: siteConfig.ogImage,
          width: 1200,
          height: 630,
          alt: siteConfig.name,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: siteConfig.name,
      description: siteConfig.description,
      images: [siteConfig.ogImage],
      creator: siteConfig.twitterHandle,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
    verification: {
      // Add your verification codes here when available
      // google: 'your-google-verification-code',
      // yandex: 'your-yandex-verification-code',
    },
  };
}

/**
 * Generate metadata for a distribution page
 */
export function generateDistroMetadata(
  name: string,
  description: string,
  slug: string
): Metadata {
  return {
    title: name,
    description: `${description} Learn about ${name}, its strengths, weaknesses, and who it's for.`,
    openGraph: {
      title: `${name} - Linux Distribution`,
      description: description,
      url: `${siteConfig.url}/distro/${slug}`,
      images: [
        {
          url: `${siteConfig.url}/og-distro-${slug}.png`, // Can generate dynamically
          width: 1200,
          height: 630,
          alt: `${name} Linux Distribution`,
        },
      ],
    },
    twitter: {
      title: `${name} - Linux Distribution`,
      description: description,
    },
  };
}

/**
 * Generate structured data (JSON-LD) for a distribution
 */
export function generateDistroStructuredData(
  name: string,
  description: string,
  slug: string,
  category: string
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: name,
    description: description,
    applicationCategory: 'OperatingSystem',
    operatingSystem: 'Linux',
    category: category,
    url: `${siteConfig.url}/distro/${slug}`,
  };
}
