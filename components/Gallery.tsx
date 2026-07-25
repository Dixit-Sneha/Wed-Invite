'use client';

import Image from 'next/image';
import { useState } from 'react';
import ScrollReveal from './ScrollReveal';
import { Dialog, DialogTrigger, DialogContent, DialogTitle } from './ui/dialog';
import weddingData from '@/data/weddingData.json';
import * as DialogPrimitive from '@radix-ui/react-dialog';

export default function Gallery() {
  const { heading, albums } = weddingData.gallery;
  const collage = albums[0];

  return (
    <section className="relative w-full py-24 px-6 bg-ivory overflow-hidden">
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
        <div className="relative w-full aspect-[4/3] md:aspect-video rounded-xl overflow-hidden border border-gold/20 shadow-2xl">
          <Image
            src={collage.cover}
            alt="Collage"
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 1024px"
          />
        </div>
      </ScrollReveal>
    </section>
  );
}
