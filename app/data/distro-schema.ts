/**
 * Linux Distribution Data Schema
 * 
 * This file defines the TypeScript interfaces for Linux distribution data.
 * The structure is designed to be simple, extensible, and type-safe.
 */

/**
 * Color information for a distribution
 */
export interface DistroColors {
  /** Primary brand color (hex code) */
  primary: string;
  /** Secondary accent color (hex code) */
  secondary: string;
}

/**
 * Target user groups for a distribution
 */
export type TargetUser = 
  | 'Beginners'
  | 'Developers'
  | 'System Administrators'
  | 'Gamers'
  | 'Content Creators'
  | 'Security Professionals'
  | 'Enterprise Users'
  | 'Power Users'
  | 'Students'
  | 'Privacy Enthusiasts';

/**
 * Complete Linux distribution information
 */
export interface LinuxDistribution {
  /** Unique identifier (URL-friendly) */
  slug: string;
  
  /** Official name */
  name: string;
  
  /** Logo image URL */
  logoUrl: string;
  
  /** Background/hero image URL */
  backgroundImageUrl: string;
  
  /** Brand colors */
  colors: DistroColors;
  
  /** Short description (1-2 sentences) */
  description: string;
  
  /** Key strengths/advantages */
  strengths: string[];
  
  /** Known weaknesses/limitations */
  weaknesses: string[];
  
  /** Target user groups */
  targetUsers: TargetUser[];
  
  /** Base distribution (if derived from another) */
  baseDistro: string | null;
  
  /** Category for filtering */
  category: 'Desktop' | 'Server' | 'Security' | 'Enterprise' | 'Specialized' | 'Beginner-Friendly';
  
  /** Release model */
  releaseModel: 'Rolling' | 'Fixed' | 'Hybrid';
  
  /** Package manager */
  packageManager: string;
  
  /** Official website URL */
  officialWebsite: string;
}

/**
 * Helper type for creating distro data (allows partial for easier creation)
 */
export type DistroInput = Omit<LinuxDistribution, 'slug'> & {
  slug?: string;
};
