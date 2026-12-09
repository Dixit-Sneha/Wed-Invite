import type { Metadata } from 'next';
import './globals.css';
import SmoothScrollProvider from '@/components/SmoothScrollProvider';
import GlobalDecor from '@/components/GlobalDecor';
import weddingData from '@/data/weddingData.json';

export const metadata: Metadata = {
  title: weddingData.meta.title,
  description: weddingData.meta.description,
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
