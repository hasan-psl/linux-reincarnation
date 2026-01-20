/**
 * Dynamic Distribution Page
 * 
 * This page displays detailed information about a specific Linux distribution.
 * The route is dynamic: /distro/[slug] where [slug] is the distribution's slug.
 * 
 * How it works:
 * 1. Next.js matches the URL pattern /distro/ubuntu → slug = "ubuntu"
 * 2. We fetch the distribution data using the slug
 * 3. We render the page with that distribution's information
 * 4. Each page uses the distro's own colors and background image
 */

import { notFound } from 'next/navigation';
import { getDistributionBySlug, getDistributions } from '../../data/distributions';
import { DistroPageContent } from './DistroPageContent';
import { generateDistroMetadata, generateDistroStructuredData } from '../../lib/seo';

// Generate static paths for all distributions at build time
export async function generateStaticParams() {
  const distributions = getDistributions();
  
  // Return array of slugs for Next.js to pre-render
  return distributions.map((distro) => ({
    slug: distro.slug,
  }));
}

// Generate metadata for each page (for SEO)
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const distro = getDistributionBySlug(slug);
  
  if (!distro) {
    return {
      title: 'Distribution Not Found',
    };
  }
  
  return generateDistroMetadata(distro.name, distro.description, slug);
}

// Main page component
export default async function DistroPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const distro = getDistributionBySlug(slug);
  
  // If distribution not found, show 404 page
  if (!distro) {
    notFound();
  }
  
  // Generate structured data for SEO
  const structuredData = generateDistroStructuredData(
    distro.name,
    distro.description,
    slug,
    distro.category
  );
  
  return (
    <>
      {/* Structured data for search engines */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <DistroPageContent distro={distro} />
    </>
  );
}
