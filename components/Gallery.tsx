'use client';

import Image from 'next/image';
import ScrollReveal from './ScrollReveal';
import { Dialog, DialogTrigger, DialogContent, DialogTitle } from './ui/dialog';
import weddingData from '@/data/weddingData.json';

const GALLERY_PHOTOS = [
  { src: '/images/hero.jpg', alt: 'Jaipur celebration backdrop' },
  { src: '/images/story/story_1.png', alt: 'Temple blessing illustration' },
  { src: '/images/story/story_2.png', alt: 'Conversations and laughter' },
  { src: '/images/story/story_3.png', alt: 'Family blessing illustration' },
  { src: '/images/story/story_4.png', alt: 'Engagement celebration' },
  { src: '/images/groom-alt.jpg', alt: 'Portrait highlight' },
];

export default function Gallery() {
  const { heading } = weddingData.gallery;

  return (
    <section id="gallery" className="relative w-full py-24 px-6 bg-ivory overflow-hidden">
      {/* Subtle damask texture */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='80' viewBox='0 0 80 80'%3E%3Cg fill='none' stroke='%233C3229' stroke-width='0.5'%3E%3Cellipse cx='40' cy='40' rx='16' ry='22'/%3E%3Ccircle cx='40' cy='40' r='3'/%3E%3C/g%3E%3C/svg%3E")`,
          backgroundSize: '80px 80px',
        }}
        aria-hidden
      />

      <ScrollReveal className="relative z-10 text-center mb-16">
        <div className="eyebrow text-gold-dark mb-3">Moments</div>
        <h2 className="font-display text-[clamp(36px,5vw,54px)] text-ink">{heading}</h2>
        <div className="ornament-line mt-6 max-w-[200px] mx-auto" />
      </ScrollReveal>

      <ScrollReveal className="relative z-10 mx-auto w-full max-w-5xl">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {GALLERY_PHOTOS.map((photo) => (
            <Dialog key={photo.src}>
              <DialogTrigger asChild>
                <button
                  type="button"
                  className="group relative aspect-[4/3] w-full rounded-xl overflow-hidden border border-gold/25 shadow-lg focus:outline-none focus:ring-2 focus:ring-gold"
                >
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                </button>
              </DialogTrigger>
              <DialogContent className="max-w-3xl bg-ivory border-gold/30 p-3">
                <DialogTitle className="sr-only">{photo.alt}</DialogTitle>
                <div className="relative w-full aspect-[4/3] rounded-lg overflow-hidden">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    className="object-contain bg-black/5"
                    sizes="(max-width: 1024px) 95vw, 768px"
                  />
                </div>
              </DialogContent>
            </Dialog>
          ))}
        </div>
      </ScrollReveal>
    </section>
  );
}
