'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import ScrollReveal from './ScrollReveal';
import weddingData from '@/data/weddingData.json';

// Chapter illustration map
const ILLUSTRATIONS: Record<string, React.ReactNode> = {
  temple: (
    <svg viewBox="0 0 120 120" className="w-16 h-16 mx-auto mb-6 opacity-60" fill="none">
      <rect x="45" y="70" width="30" height="40" fill="#B98F51" rx="2" />
      <polygon points="60,20 30,70 90,70" fill="#D9BC8B" />
      <circle cx="60" cy="18" r="6" fill="#B98F51" />
      <rect x="54" y="80" width="12" height="20" fill="#1A6B5C" opacity="0.5" />
    </svg>
  ),
  letters: (
    <svg viewBox="0 0 120 80" className="w-16 h-10 mx-auto mb-6 opacity-60" fill="none">
      <rect x="10" y="15" width="100" height="65" rx="3" stroke="#B98F51" strokeWidth="1.5" fill="#FBF5EC" />
      <path d="M10 15 L60 50 L110 15" stroke="#B98F51" strokeWidth="1" />
      <line x1="30" y1="55" x2="90" y2="55" stroke="#D9BC8B" strokeWidth="1" />
      <line x1="30" y1="63" x2="75" y2="63" stroke="#D9BC8B" strokeWidth="1" />
    </svg>
  ),
  blessing: (
    <svg viewBox="0 0 120 120" className="w-16 h-16 mx-auto mb-6 opacity-60" fill="none">
      <circle cx="60" cy="50" r="28" stroke="#D9BC8B" strokeWidth="1.5" />
      <circle cx="60" cy="50" r="18" stroke="#B98F51" strokeWidth="1" />
      {Array.from({ length: 8 }).map((_, i) => (
        <line
          key={i}
          x1="60" y1="22" x2="60" y2="10"
          stroke="#D9BC8B" strokeWidth="1"
          transform={`rotate(${i * 45} 60 50)`}
        />
      ))}
      <circle cx="60" cy="50" r="5" fill="#B98F51" />
    </svg>
  ),
  forever: (
    <svg viewBox="0 0 120 80" className="w-16 h-10 mx-auto mb-6 opacity-60" fill="none">
      <path d="M30 40 C30 20 10 20 10 40 C10 60 40 70 60 80 C80 70 110 60 110 40 C110 20 90 20 90 40 C90 60 60 80 60 80 C60 80 30 60 30 40Z" fill="#D9A79E" opacity="0.6" />
    </svg>
  ),
};

export default function StoryBook() {
  const { eyebrow, heading, pages } = weddingData.story;
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '8%']);

  return (
    <section
      ref={containerRef}
      id="story"
      className="relative w-full bg-champagne py-24 px-6 overflow-hidden"
    >
      {/* Subtle parallax background text */}
      <motion.div
        className="pointer-events-none absolute inset-0 flex items-center justify-center select-none"
        style={{ y: bgY }}
        aria-hidden
      >
        <div
          className="font-display text-[clamp(100px,25vw,200px)] font-bold leading-none tracking-tighter opacity-[0.03] text-ink"
          style={{ userSelect: 'none' }}
        >
          STORY
        </div>
      </motion.div>

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        {/* Header */}
        <ScrollReveal className="mb-12">
          <div className="eyebrow mb-3">{eyebrow}</div>
          <h2 className="font-display text-[clamp(32px,5vw,52px)] text-ink">{heading}</h2>
          <div className="ornament-line mt-5 max-w-[200px] mx-auto" />
        </ScrollReveal>

        {/* Story Text */}
        <ScrollReveal delay={0.1} y={30}>
          <p className="whitespace-pre-line font-body text-[16px] md:text-[18px] leading-[2] text-ink-soft max-w-3xl mx-auto px-4">
            {pages[0]?.text}
          </p>
          <div className="mt-12 flex justify-center opacity-60">
            {ILLUSTRATIONS.temple}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

function FloralCornerSVG({ className, style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg viewBox="0 0 60 60" className={className} style={style} fill="none">
      <path d="M5 5 C5 5 20 8 28 20 C36 8 55 5 55 5" stroke="#B98F51" strokeWidth="1" fill="none" />
      <path d="M5 5 C8 20 5 40 15 50" stroke="#B98F51" strokeWidth="1" fill="none" />
      <circle cx="5" cy="5" r="3" fill="#D9BC8B" />
      <circle cx="28" cy="20" r="4" fill="#D9BC8B" opacity="0.7" />
    </svg>
  );
}
