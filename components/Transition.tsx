import { motion } from 'framer-motion';
import ScrollReveal from './ScrollReveal';
import weddingData from '@/data/weddingData.json';

export default function Transition() {
  const { lines } = weddingData.transition;
  return (
    <section
      className="relative w-full min-h-[60vh] flex items-center justify-center px-6 py-24 text-center overflow-hidden"
      style={{
        background: 'linear-gradient(160deg, #1C1A14 0%, #2c241d 50%, #1C1A14 100%)',
      }}
    >
      {/* Floating rose petals */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden>
        {Array.from({ length: 8 }).map((_, i) => (
          <div
            key={i}
            style={{
              position: 'absolute',
              top: '-5%',
              left: `${10 + i * 11}%`,
              width: 10,
              height: 14,
              animationName: 'petalFloat',
              animationDuration: `${9 + i * 1.2}s`,
              animationDelay: `${i * 1.4}s`,
              animationTimingFunction: 'linear',
              animationIterationCount: 'infinite',
              opacity: 0.5,
            }}
          >
            <svg viewBox="0 0 20 28" fill="#D9A79E">
              <ellipse cx="10" cy="14" rx="7" ry="13" />
            </svg>
          </div>
        ))}
      </div>

      {/* Gold mandala ring */}
      <div className="absolute opacity-[0.04] pointer-events-none" aria-hidden>
        <svg viewBox="0 0 400 400" width="400" height="400">
          {Array.from({ length: 16 }).map((_, i) => (
            <ellipse
              key={i}
              cx="200" cy="200" rx="150" ry="40"
              fill="none" stroke="#D9BC8B" strokeWidth="0.5"
              transform={`rotate(${i * 22.5} 200 200)`}
            />
          ))}
          <circle cx="200" cy="200" r="160" fill="none" stroke="#D9BC8B" strokeWidth="0.5" />
          <circle cx="200" cy="200" r="120" fill="none" stroke="#D9BC8B" strokeWidth="0.5" />
          <circle cx="200" cy="200" r="60" fill="none" stroke="#D9BC8B" strokeWidth="0.5" />
        </svg>
      </div>

      <ScrollReveal className="relative z-10 max-w-[680px]">
        <div className="mb-6">
          <svg viewBox="0 0 60 30" className="w-12 h-6 mx-auto opacity-40" fill="none">
            <path d="M5 15 Q15 5 30 15 Q45 25 55 15" stroke="#D9BC8B" strokeWidth="1" />
            <circle cx="30" cy="15" r="3" fill="#D9BC8B" />
          </svg>
        </div>

        {lines.map((line, i) => (
          <motion.p
            key={i}
            className="font-display italic leading-relaxed text-[#f3e6d2]"
            style={{ fontSize: 'clamp(18px,3.5vw,28px)' }}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 1.2, delay: i * 0.22, ease: [0.22, 1, 0.36, 1] }}
          >
            {line}
          </motion.p>
        ))}

        <div className="mt-8">
          <svg viewBox="0 0 60 30" className="w-12 h-6 mx-auto opacity-40" fill="none" style={{ transform: 'rotate(180deg)' }}>
            <path d="M5 15 Q15 5 30 15 Q45 25 55 15" stroke="#D9BC8B" strokeWidth="1" />
            <circle cx="30" cy="15" r="3" fill="#D9BC8B" />
          </svg>
        </div>
      </ScrollReveal>
    </section>
  );
}
