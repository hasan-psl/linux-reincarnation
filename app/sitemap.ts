/**
 * Sitemap Generator
 * 
 * Automatically generates sitemap.xml for SEO.
 * Lists all pages for search engines to crawl.
 */

import { MetadataRoute } from 'next';
import { getDistributions } from './data/distributions';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://linux-reincarnation.vercel.app'; // Update with your domain
  
  // Get all distributions
  const distributions = getDistributions();
  
  // Homepage
  const routes: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1,
    },
  ];
  
  // Distribution pages
  const distroRoutes: MetadataRoute.Sitemap = distributions.map((distro) => ({
    url: `${baseUrl}/distro/${distro.slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }));
  
  return [...routes, ...distroRoutes];
}
