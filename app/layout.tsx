import type { Metadata, Viewport } from 'next';
import { Cinzel, Cormorant_Garamond, EB_Garamond, Pinyon_Script } from 'next/font/google';
import { wedding } from '@/content/wedding';
import './globals.css';

// Same families, weights and styles the reference site requests from Google Fonts.
const pinyon = Pinyon_Script({ weight: '400', subsets: ['latin', 'latin-ext'], variable: '--font-pinyon', display: 'swap' });
const cormorant = Cormorant_Garamond({
  weight: ['400', '500', '600'],
  style: ['normal', 'italic'],
  subsets: ['latin', 'latin-ext'],
  variable: '--font-cormorant',
  display: 'swap',
});
const ebGaramond = EB_Garamond({
  weight: ['400', '500'],
  style: ['normal', 'italic'],
  subsets: ['latin', 'latin-ext'],
  variable: '--font-eb-garamond',
  display: 'swap',
});
const cinzel = Cinzel({ weight: ['400', '500', '600'], subsets: ['latin', 'latin-ext'], variable: '--font-cinzel', display: 'swap' });

export const metadata: Metadata = {
  metadataBase: new URL(wedding.siteUrl),
  title: wedding.title,
  description: wedding.description,
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    url: wedding.siteUrl,
    title: wedding.title,
    description: wedding.ogDescription,
    images: [{ url: '/assets/og-invitation.jpg', width: 1672, height: 941 }],
  },
  twitter: { card: 'summary_large_image', images: ['/assets/og-invitation.jpg'] },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#392B20',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const fonts = [pinyon.variable, cormorant.variable, ebGaramond.variable, cinzel.variable].join(' ');
  return (
    <html lang="en" className={fonts}>
      <head>
        <link rel="preload" as="image" href="/assets/opening-bg.webp" type="image/webp" />
        <link rel="preload" as="image" href="/assets/hero-bg.webp" type="image/webp" />
        <link rel="preload" as="image" href="/assets/countryside.webp" type="image/webp" />
      </head>
      <body>{children}</body>
    </html>
  );
}
