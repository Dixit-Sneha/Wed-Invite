'use client';

import { motion } from 'framer-motion';
import ScrollReveal from './ScrollReveal';
import FloatingParticles from './FloatingParticles';
import weddingData from '@/data/weddingData.json';

export default function ThankYou() {
  const { heading, subheading } = weddingData.thankYou;
  const { initials } = weddingData.meta;

  return (
    <section className="relative w-full h-[80vh] flex flex-col items-center justify-center text-center overflow-hidden"
      style={{
        background: 'linear-gradient(160deg, #1C1A14 0%, #2c241d 50%, #1C1A14 100%)',
      }}
    >
      <FloatingParticles variant="petal-rose" count={25} />

      {/* Mandala outline graphic */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.03] pointer-events-none w-[600px] h-[600px] flex items-center justify-center">
        <svg viewBox="0 0 400 400" width="100%" height="100%" className="animate-[mandala_60s_linear_infinite]">
          {Array.from({ length: 12 }).map((_, i) => (
            <path
              key={i}
              d="M200 50 C180 150 180 250 200 350 C220 250 220 150 200 50 Z"
              fill="none"
              stroke="#D9BC8B"
              strokeWidth="2"
              transform={`rotate(${i * 30} 200 200)`}
            />
          ))}
          <circle cx="200" cy="200" r="140" fill="none" stroke="#D9BC8B" strokeWidth="1" />
        </svg>
      </div>

      <ScrollReveal className="relative z-10 w-full px-6">
        <div className="mb-8">
          <svg viewBox="0 0 60 30" className="w-12 h-6 mx-auto opacity-40" fill="none">
            <path d="M5 15 Q15 5 30 15 Q45 25 55 15" stroke="#D9BC8B" strokeWidth="1" />
            <circle cx="30" cy="15" r="3" fill="#D9BC8B" />
          </svg>
        </div>

        <h2 className="font-display text-[clamp(40px,7vw,70px)] text-[#f3e6d2] mb-6 tracking-wide">
          {heading}
        </h2>
        
        <p className="font-display italic text-[clamp(20px,3vw,30px)] text-gold-light/80 mb-8">
          {subheading}
        </p>

        {weddingData.thankYou.instagram && (
          <a
            href={weddingData.thankYou.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 mb-12 text-gold-light hover:text-white transition-colors"
          >
            <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
            </svg>
            <span className="text-sm tracking-widest uppercase">Follow our journey</span>
          </a>
        )}

        <div className="font-script text-[clamp(60px,10vw,100px)] leading-none text-gold">
          {initials}
        </div>
      </ScrollReveal>
    </section>
  );
}
