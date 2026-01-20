/**
 * 404 Page for Distribution Not Found
 */

import Link from 'next/link';
import { GlassPanel } from '../../components/GlassPanel';

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-gradient-to-br from-[var(--gradient-start)] via-[var(--gradient-mid)] to-[var(--gradient-end)]">
      <GlassPanel variant="elevated" className="p-12 text-center max-w-2xl">
        <h1 className="text-6xl font-bold mb-4 text-foreground">404</h1>
        <h2 className="text-3xl font-bold mb-4 text-foreground">Distribution Not Found</h2>
        <p className="text-foreground-muted mb-8">
          The Linux distribution you&apos;re looking for doesn&apos;t exist or has been removed.
        </p>
        <Link
          href="/"
          className="inline-block px-6 py-3 rounded-full glass glass-hover text-foreground hover:text-accent-blue transition-colors"
        >
          Return to Home
        </Link>
      </GlassPanel>
    </div>
  );
}
