'use client';

import { motion, AnimatePresence } from 'framer-motion';
import ScrollReveal from './ScrollReveal';
import { useCountdown } from '@/hooks/useCountdown';
import weddingData from '@/data/weddingData.json';

export default function CoupleCountdown() {
  const { heading, subheading } = weddingData.coupleSection;
  const { couple } = weddingData;
  const t = useCountdown(couple.weddingDateISO);

  const units = [
    { label: 'Days', value: t.days },
    { label: 'Hours', value: t.hours },
    { label: 'Minutes', value: t.minutes },
    { label: 'Seconds', value: t.seconds },
  ];

  return (
    <section
      id="couple"
      className="relative w-full min-h-screen flex items-center justify-center px-6 py-24 overflow-hidden"
      style={{
        background: 'linear-gradient(160deg, #1A6B5C 0%, #0f4a3d 40%, #1a6b5c 100%)',
      }}
    >
      {/* Damask pattern */}
      <div
        className="absolute inset-0 opacity-[0.08]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='80' viewBox='0 0 80 80'%3E%3Cg fill='none' stroke='%23ffffff' stroke-width='0.5'%3E%3Cellipse cx='40' cy='40' rx='16' ry='22'/%3E%3Ccircle cx='40' cy='40' r='3'/%3E%3Ccircle cx='8' cy='40' r='2'/%3E%3Ccircle cx='72' cy='40' r='2'/%3E%3Ccircle cx='40' cy='8' r='2'/%3E%3Ccircle cx='40' cy='72' r='2'/%3E%3C/g%3E%3C/svg%3E")`,
          backgroundSize: '80px 80px',
        }}
        aria-hidden
      />

      {/* Spinning mandala background */}
      <div
        className="absolute opacity-[0.05] pointer-events-none"
        style={{ animation: 'mandalaRotate 60s linear infinite' }}
        aria-hidden
      >
        <svg viewBox="0 0 600 600" width="600" height="600">
          {Array.from({ length: 24 }).map((_, i) => (
            <ellipse
              key={i}
              cx="300" cy="300" rx="250" ry="60"
              fill="none" stroke="#D9BC8B" strokeWidth="0.8"
              transform={`rotate(${i * 15} 300 300)`}
            />
          ))}
          <circle cx="300" cy="300" r="280" fill="none" stroke="#D9BC8B" strokeWidth="0.8" />
          <circle cx="300" cy="300" r="200" fill="none" stroke="#D9BC8B" strokeWidth="0.8" />
          <circle cx="300" cy="300" r="120" fill="none" stroke="#D9BC8B" strokeWidth="0.8" />
          <circle cx="300" cy="300" r="40" fill="none" stroke="#D9BC8B" strokeWidth="0.8" />
        </svg>
      </div>

      {/* Floating marigold petals */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden>
        {Array.from({ length: 10 }).map((_, i) => (
          <div
            key={i}
            style={{
              position: 'absolute',
              top: '-5%',
              left: `${8 + i * 9}%`,
              width: 12,
              height: 16,
              animationName: 'petalFloat',
              animationDuration: `${10 + i * 1.5}s`,
              animationDelay: `${i * 1.8}s`,
              animationTimingFunction: 'linear',
              animationIterationCount: 'infinite',
              opacity: 0.45,
            }}
          >
            <svg viewBox="0 0 20 28" fill="#E9A93B">
              <ellipse cx="10" cy="14" rx="7" ry="13" />
            </svg>
          </div>
        ))}
      </div>

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <ScrollReveal>
          <div className="text-[10px] tracking-[0.4em] uppercase text-gold-light/70 mb-4">
            {subheading}
          </div>
          <h2
            className="font-display text-white whitespace-pre-line leading-[1.1] mb-12"
            style={{ fontSize: 'clamp(28px,5vw,50px)' }}
          >
            {heading}
          </h2>

          {/* Countdown grid */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {units.map((u) => (
              <div
                key={u.label}
                className="flex flex-col items-center justify-center w-[110px] h-[110px] rounded-2xl backdrop-blur-sm"
                style={{
                  background: 'rgba(255,255,255,0.08)',
                  border: '1px solid rgba(217,188,139,0.3)',
                  boxShadow: '0 8px 32px rgba(0,0,0,0.2)',
                }}
              >
                <AnimatePresence mode="popLayout">
                  <motion.div
                    key={u.value}
                    className="font-display text-[clamp(32px,6vw,48px)] leading-none text-gold-light"
                    initial={{ y: -20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: 20, opacity: 0 }}
                    transition={{ duration: 0.4 }}
                  >
                    {String(u.value).padStart(2, '0')}
                  </motion.div>
                </AnimatePresence>
                <div className="mt-2 text-[9px] tracking-[0.25em] uppercase text-gold-light/60">
                  {u.label}
                </div>
              </div>
            ))}
          </div>

        </ScrollReveal>
      </div>

      <style>{`@keyframes mandalaRotate { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
    </section>
  );
}
