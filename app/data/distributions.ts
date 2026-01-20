/**
 * Linux Distribution Data
 * 
 * This file loads and provides access to Linux distribution data.
 * Data is stored in JSON format for easy editing and can be extended.
 * 
 * Usage:
 *   import { getDistributions, getDistributionBySlug } from './data/distributions';
 */

import type { LinuxDistribution } from './distro-schema';

// Import JSON data
// Note: In Next.js, JSON imports are supported natively
import distributionsData from './distributions.json';

// Type assertion for JSON import
interface DistributionsData {
  distributions: LinuxDistribution[];
}

const data = distributionsData as unknown as DistributionsData;

/**
 * Get all Linux distributions
 */
export function getDistributions(): LinuxDistribution[] {
  return data.distributions;
}

/**
 * Get a distribution by its slug
 */
export function getDistributionBySlug(slug: string): LinuxDistribution | undefined {
  return data.distributions.find(distro => distro.slug === slug);
}

/**
 * Search distributions by name, description, or category
 */
export function searchDistributions(query: string): LinuxDistribution[] {
  const lowerQuery = query.toLowerCase().trim();
  if (!lowerQuery) return data.distributions;
  
  return data.distributions.filter(distro => 
    distro.name.toLowerCase().includes(lowerQuery) ||
    distro.description.toLowerCase().includes(lowerQuery) ||
    distro.category.toLowerCase().includes(lowerQuery) ||
    distro.targetUsers.some(user => user.toLowerCase().includes(lowerQuery)) ||
    distro.strengths.some(strength => strength.toLowerCase().includes(lowerQuery))
  );
}

/**
 * Filter distributions by category
 */
export function filterByCategory(category: string): LinuxDistribution[] {
  if (!category || category === 'All') return data.distributions;
  return data.distributions.filter(distro => distro.category === category);
}

/**
 * Filter distributions by target user
 */
export function filterByTargetUser(targetUser: string): LinuxDistribution[] {
  if (!targetUser || targetUser === 'All') return data.distributions;
  return data.distributions.filter(distro => 
    distro.targetUsers.includes(targetUser as any)
  );
}

/**
 * Get all unique categories
 */
export function getCategories(): string[] {
  return Array.from(new Set(data.distributions.map(distro => distro.category)));
}

/**
 * Get all unique target users
 */
export function getTargetUsers(): string[] {
  const allUsers = data.distributions.flatMap(distro => distro.targetUsers);
  return Array.from(new Set(allUsers)).sort();
}

/**
 * Get distributions by base distro
 */
export function getDistributionsByBase(baseSlug: string): LinuxDistribution[] {
  return data.distributions.filter(distro => 
    distro.baseDistro && distro.baseDistro.toLowerCase() === baseSlug.toLowerCase()
  );
}
