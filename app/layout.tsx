/**
 * Root Layout Component
 * 
 * This is the main layout file that wraps all pages in your Next.js app.
 * It's like the foundation of your house - everything is built on top of it.
 * 
 * What it does:
 * 1. Loads custom fonts (Geist Sans and Geist Mono) from Google Fonts
 * 2. Sets up the HTML structure for the entire website
 * 3. Wraps everything in DarkModeProvider so dark mode works everywhere
 * 4. Applies global styles from globals.css
 */

import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { DarkModeProvider } from "./components/DarkModeProvider";
import { generateBaseMetadata } from "./lib/seo";

// Load Geist Sans font - a modern, clean sans-serif font
// Optimized: display=swap for better performance
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap", // Better performance - shows fallback font immediately
  preload: true,
});

// Load Geist Mono font - a monospace font (good for code)
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
  preload: false, // Not critical, load later
});

// Comprehensive SEO metadata
// This information appears in browser tabs, search results, and social media shares
export const metadata: Metadata = generateBaseMetadata();

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      {/* suppressHydrationWarning prevents warnings about dark mode class mismatch */}
      <head>
        {/* Preconnect to external domains for faster loading */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* DNS prefetch for external resources */}
        <link rel="dns-prefetch" href="https://images.unsplash.com" />
        {/* Favicon */}
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {/* Wrap everything in DarkModeProvider so dark mode works on all pages */}
        <DarkModeProvider>
          {children}
        </DarkModeProvider>
      </body>
    </html>
  );
}
