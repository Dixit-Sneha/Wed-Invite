import type { Metadata } from 'next';
import '@fontsource/cormorant-garamond/400.css';
import '@fontsource/cormorant-garamond/500.css';
import '@fontsource/cormorant-garamond/600.css';
import '@fontsource/cormorant-garamond/700.css';
import '@fontsource/cormorant-garamond/400-italic.css';
import '@fontsource/manrope/400.css';
import '@fontsource/manrope/500.css';
import '@fontsource/manrope/600.css';
import '@fontsource/great-vibes/400.css';
import './globals.css';
import SmoothScrollProvider from '@/components/SmoothScrollProvider';
import GlobalDecor from '@/components/GlobalDecor';
import weddingData from '@/data/weddingData.json';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://wed-invite.vercel.app';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: weddingData.meta.title,
  description: weddingData.meta.description,
  openGraph: {
    title: weddingData.meta.title,
    description: weddingData.meta.description,
    type: 'website',
    images: [{ url: '/images/hero.jpg', alt: weddingData.meta.title }],
  },
  twitter: {
    card: 'summary_large_image',
    title: weddingData.meta.title,
    description: weddingData.meta.description,
    images: ['/images/hero.jpg'],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <GlobalDecor />
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
