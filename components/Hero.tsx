'use client';

import { motion } from 'framer-motion';
import weddingData from '@/data/weddingData.json';
import { seededUnit } from '@/lib/particles';

export default function Hero() {
  const { couple } = weddingData;

  return (
    <section
      id="hero"
      className="section flex-col text-center relative overflow-hidden"
      style={{ minHeight: '100svh' }}
    >
      {/* Hero background — Hawa Mahal painting with Ken Burns */}
      <div className="absolute inset-0 z-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/hero.jpg"
          alt="Hawa Mahal, Jaipur"
          className="w-full h-full object-cover object-center animate-kenBurns"
          style={{ animationDuration: '22s' }}
        />
        {/* Gradient overlay — dark at bottom for text legibility */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(to bottom, rgba(20,12,6,0.35) 0%, rgba(20,12,6,0.15) 40%, rgba(20,12,6,0.72) 100%)',
          }}
        />
      </div>

      {/* Floating petals */}
      <FloatingPetals />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-end h-full px-6 pb-20 pt-24 w-full">
        {/* Big editorial names — like reference site */}
        <div className="overflow-hidden">
          <motion.h1
            initial={{ opacity: 0, y: 80 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-[clamp(52px,13vw,130px)] leading-[0.88] tracking-tight text-[#f5edd9] drop-shadow-2xl uppercase"
          >
            {couple.groomFirstName}
          </motion.h1>
        </div>

        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 0.8, delay: 0.55 }}
          className="my-3 flex items-center gap-5 w-full max-w-[600px]"
        >
          <span className="flex-1 h-px bg-gold-light/60" />
          <span className="font-script text-gold-light text-[clamp(26px,5vw,46px)]">weds</span>
          <span className="flex-1 h-px bg-gold-light/60" />
        </motion.div>

        <div className="overflow-hidden">
          <motion.div
            initial={{ opacity: 0, y: 80 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-[clamp(52px,13vw,130px)] leading-[0.88] tracking-tight text-[#f5edd9] drop-shadow-2xl uppercase"
          >
            {couple.brideFirstName}
          </motion.div>
        </div>

        {/* Date + Location pill */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.75 }}
          className="mt-8 inline-flex items-center gap-3 border border-gold-light/50 bg-black/20 backdrop-blur-sm px-7 py-3 rounded-full"
        >
          <span className="text-[11px] tracking-[0.35em] uppercase text-gold-light">
            {couple.weddingDateDisplay}
          </span>
          <span className="w-px h-3 bg-gold-light/50" />
          <span className="text-[11px] tracking-[0.35em] uppercase text-gold-light">
            {couple.location}
          </span>
        </motion.div>

        {/* Quote */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.4, delay: 0.95 }}
          className="mx-auto mt-6 max-w-[480px] font-display italic text-[clamp(15px,2vw,18px)] leading-relaxed text-[#e8d9c4]/90"
        >
          {couple.heroQuote}
        </motion.p>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-[12vh] md:bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10">
        <span className="text-[10px] tracking-[0.3em] uppercase text-gold-light/80">Scroll</span>
        <span className="relative h-10 w-px overflow-hidden bg-gold-light/30">
          <span
            className="absolute inset-x-0 top-0 h-1/2 bg-gold-light"
            style={{ animation: 'scrollDown 2.2s ease-in-out infinite' }}
          />
        </span>
      </div>

      <style>{`
        @keyframes scrollDown {
          0% { transform: translateY(-100%); }
          50% { transform: translateY(200%); }
          50.001% { transform: translateY(-100%); }
          100% { transform: translateY(200%); }
        }
      `}</style>
    </section>
  );
}

const HERO_PETALS = Array.from({ length: 14 }, (_, i) => ({
  id: i,
  left: 5 + seededUnit(i * 13 + 1) * 90,
  duration: 8 + seededUnit(i * 13 + 2) * 10,
  delay: seededUnit(i * 13 + 3) * 12,
  size: 10 + seededUnit(i * 13 + 4) * 14,
  rotate: seededUnit(i * 13 + 5) * 360,
}));

function FloatingPetals() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden z-[5]" aria-hidden>
      {HERO_PETALS.map((p) => (
        <div
          key={p.id}
          style={{
            position: 'absolute',
            top: '-5%',
            left: `${p.left}%`,
            width: p.size,
            height: p.size,
            animationName: 'petalFloat',
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
            animationTimingFunction: 'linear',
            animationIterationCount: 'infinite',
            animationFillMode: 'both',
            opacity: 0.7,
          }}
        >
          <svg viewBox="0 0 20 28" fill="#D9BC8B" style={{ transform: `rotate(${p.rotate}deg)`, filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.3))' }}>
            <ellipse cx="10" cy="14" rx="7" ry="13" />
            <ellipse cx="10" cy="14" rx="3" ry="8" fill="rgba(255,220,140,0.4)" />
          </svg>
        </div>
      ))}
    </div>
  );
}
