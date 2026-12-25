import type { Metadata, Viewport } from 'next';
import { BetaBanner } from '@/components/BetaBanner';
import { Suspense } from 'react';
import { Fraunces, Geist, Geist_Mono } from 'next/font/google';
import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';
import { site } from '@/lib/site';
import { UtmTracker } from '@/components/UtmTracker';
import './globals.css';

// Site-wide structured data — rendered once in the root layout so every page
// inherits Organization and WebSite signals without each page redeclaring them.
const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: site.name,
  url: site.url,
  logo: {
    '@type': 'ImageObject',
    url: `${site.url}/logo-512.png`,
    width: 512,
    height: 512,
  },
  description: site.description,
  founder: {
    '@type': 'Person',
    name: site.author.name,
    alternateName: site.author.handle,
    email: site.author.email,
  },
  sameAs: [
    site.github.landing,
    site.npm,
    'https://instagram.com/filemayor',
    'https://smithery.ai/server/filemayor-mcp',
  ],
};

const webSiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: site.name,
  url: site.url,
  description: site.description,
  inLanguage: ['en', 'fr', 'pt'],
  author: { '@type': 'Organization', name: site.name },
};

// Fraunces — a variable editorial serif with optical sizing (opsz), so the
// big hero headline gets high-contrast display cuts while smaller headings
// stay readable. Gives the site a crafted, bespoke feel.
const fraunces = Fraunces({
  subsets: ['latin'],
  style: ['normal', 'italic'],
  axes: ['opsz'],
  variable: '--font-display',
  display: 'swap',
});

const geist = Geist({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

const geistMono = Geist_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — ${site.tagline}`,
    template: `%s · ${site.name}`,
  },
  description: `${site.hook} — ${site.description}`,
  keywords: [
    'file organizer',
    'ai file organizer',
    'folder organizer',
    'file organization software',
    'best file organizer mac',
    'best file organizer windows',
    'file organizer linux',
    'mcp server',
    'model context protocol',
    'cli file manager',
    'local-first',
    'privacy',
    'undoable file operations',
    'undo file moves',
    'directory cleaner',
    'duplicate finder',
    'duplicate file remover',
    'claude desktop tools',
    'cursor mcp',
    'free file organizer',
  ],
  authors: [{ name: site.author.name, url: site.url }],
  creator: site.author.name,
  publisher: site.name,
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: site.url,
    siteName: site.name,
    title: `${site.name} — ${site.tagline}`,
    description: `${site.hook} — ${site.description}`,
    // og:image comes from app/opengraph-image.tsx (file convention) —
    // do not hardcode a URL here; /og.png does not exist as a static file.
  },
  twitter: {
    card: 'summary_large_image',
    title: `${site.name} — ${site.tagline}`,
    description: `${site.hook} — ${site.description}`,
  },
  alternates: {
    canonical: site.url,
    languages: {
      'en': site.url,
      'fr': `${site.url}/fr`,
      'pt': `${site.url}/pt`,
      'x-default': site.url,
    },
  },
  robots: { index: true, follow: true },
  icons: {
    icon: [
      { url: '/icon', type: 'image/png', sizes: '32x32' },
      { url: '/favicon.svg', type: 'image/svg+xml', media: '(prefers-color-scheme: dark)' },
      { url: '/favicon-light.svg', type: 'image/svg+xml', media: '(prefers-color-scheme: light)' },
    ],
    apple: '/apple-icon',
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: dark)', color: '#0d0b0a' },
    { media: '(prefers-color-scheme: light)', color: '#faf8f3' },
  ],
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

/* Inline pre-hydration script — sets data-theme before paint to avoid flash.
   Reads localStorage first, falls back to prefers-color-scheme, defaults dark. */
const themeScript = `(function(){try{var t=localStorage.getItem('theme');if(!t){t=window.matchMedia('(prefers-color-scheme: light)').matches?'light':'dark';}document.documentElement.dataset.theme=t;}catch(e){document.documentElement.dataset.theme='dark';}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${geist.variable} ${geistMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webSiteSchema) }} />
      </head>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-text focus:px-4 focus:py-2 focus:text-bg"
        >
          Skip to content
        </a>
        <BetaBanner />
        {children}
        <Suspense>
          <UtmTracker />
        </Suspense>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
