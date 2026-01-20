import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* Performance and SEO optimizations */
  
  // Image optimization
  images: {
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    minimumCacheTTL: 60,
    dangerouslyAllowSVG: true,
    contentDispositionType: 'attachment',
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
    // Add quality 85 to allowed qualities
    qualities: [75, 85, 90],
    // Allow external image domains
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'assets.ubuntu.com',
        pathname: '/**', // Matches all paths under that domain
      },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        pathname: '/**', // Matches all paths under that domain
      },
      {
        protocol: 'https',
        hostname: 'archlinux.org',
        pathname: '/**', // Matches all paths under that domain
      },
      {
        protocol: 'https',
        hostname: 'fedoraproject.org',
        pathname: '/**', // Matches all paths under that domain
      },
      {
        protocol: 'https',
        hostname: 'www.debian.org',
        pathname: '/**', // Matches all paths under that domain
      },
      {
        protocol: 'https',
        hostname: 'www.gentoo.org',
        pathname: '/**', // Matches all paths under that domain
      },
      {
        protocol: 'https',
        hostname: 'raw.githubusercontent.com',
        pathname: '/**', // Matches all paths under that domain
      },
      {
        protocol: 'https',
        hostname: 'zorin.com',
        pathname: '/**', // Matches all paths under that domain
      },
      {
        protocol: 'https',
        hostname: 'upload.wikimedia.org',
        pathname: '/**', // Matches all paths under that domain
      },
      {
        protocol: 'https',
        hostname: 'system76.com',
        pathname: '/**', // Matches all paths under that domain
      },
      {
        protocol: 'https',
        hostname: 'tails.boum.org',
        pathname: '/**', // Matches all paths under that domain
      },
      {
        protocol: 'https',
        hostname: 'tails.net',
        pathname: '/**', // Matches all paths under that domain
      },
      {
        protocol: 'https',
        hostname: 'elementary.io',
        pathname: '/**', // Matches all paths under that domain
      },
      {
        protocol: 'https',
        hostname: 'www.logo.wine',
        pathname: '/**', // Matches all paths under that domain
      },
      {
        protocol: 'https',
        hostname: 'static.redhat.com',
        pathname: '/**', // Matches all paths under that domain
      },
      {
        protocol: 'https',
        hostname: 'rockylinux.org',
        pathname: '/**', // Matches all paths under that domain
      },
      {
        protocol: 'https',
        hostname: 'almalinux.org',
        pathname: '/**', // Matches all paths under that domain
      },
      {
        protocol: 'https',
        hostname: 'www.opensuse.org',
        pathname: '/**', // Matches all paths under that domain
      },
      {
        protocol: 'https',
        hostname: 'alpinelinux.org',
        pathname: '/**', // Matches all paths under that domain
      },
      {
        protocol: 'https',
        hostname: 'manjaro.org',
        pathname: '/**', // Matches all paths under that domain
      },
      {
        protocol: 'https',
        hostname: 'endeavouros.com',
        pathname: '/**', // Matches all paths under that domain
      },
      {
        protocol: 'https',
        hostname: 'brand.nixos.org',
        pathname: '/**', // Matches all paths under that domain
      },
      {
        protocol: 'https',
        hostname: 'www.kali.org',
        pathname: '/**', // Matches all paths under that domain
      },
      {
        protocol: 'https',
        hostname: 'gitlab.com',
        pathname: '/**', // Matches all paths under that domain
      },
      {
        protocol: 'https',
        hostname: 'bazzite.gg',
        pathname: '/**', // Matches all paths under that domain
      },
      {
        protocol: 'https',
        hostname: 'nobaraproject.org',
        pathname: '/**', // Matches all paths under that domain
      },
      {
        protocol: 'https',
        hostname: 'tails.boum.org',
        pathname: '/**', // Matches all paths under that domain
      },
      {
        protocol: 'https',
        hostname: 'mxlinux.org',
        pathname: '/**', // Matches all paths under that domain
      },
      {
        protocol: 'https',
        hostname: 'assets.raspberrypi.com',
        pathname: '/**', // Matches all paths under that domain
      },
      {
        protocol: 'https',
        hostname: 'via.placeholder.com',
        pathname: '/**', // Matches all paths under that domain
      },
      {
        protocol: 'https',
        hostname: 'voidlinux.org',
        pathname: '/**', // Matches all paths under that domain
      },
      {
        protocol: 'https',
        hostname: 'www.slackware.com',
        pathname: '/**', // Matches all paths under that domain
      },
      {
        protocol: 'https',
        hostname: 'getsol.us',
        pathname: '/**', // Matches all paths under that domain
      },
      {
        protocol: 'https',
        hostname: 'garudalinux.org',
        pathname: '/**', // Matches all paths under that domain
      },
      {
        protocol: 'https',
        hostname: 'artixlinux.org',
        pathname: '/**', // Matches all paths under that domain
      },
      {
        protocol: 'https',
        hostname: 'www.clearlinux.org',
        pathname: '/**', // Matches all paths under that domain
      },
      {
        protocol: 'https',
        hostname: 'i.imgur.com',
        pathname: '/**', // Matches all paths under that domain
      },
      {
        protocol: 'https',
        hostname: 'puppylinux.com',
        pathname: '/**', // Matches all paths under that domain
      },
      {
        protocol: 'https',
        hostname: 'bedrocklinux.org',
        pathname: '/**', // Matches all paths under that domain
      },
    ],
  },
  
  // Compression
  compress: true,
  
  // Headers for security and performance
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'X-DNS-Prefetch-Control',
            value: 'on'
          },
          {
            key: 'X-Frame-Options',
            value: 'SAMEORIGIN'
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff'
          },
          {
            key: 'Referrer-Policy',
            value: 'origin-when-cross-origin'
          },
        ],
      },
      {
        source: '/:path*.(jpg|jpeg|gif|png|svg|ico|webp|avif)',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
    ];
  },
};

export default nextConfig;
