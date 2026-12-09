'use client';

import { motion } from 'framer-motion';
import { useSyncExternalStore } from 'react';
import { seededUnit } from '@/lib/particles';

const emptySubscribe = () => () => {};

const GLOBAL_PETALS = Array.from({ length: 12 }).map((_, i) => ({
  id: i,
  startX: seededUnit(i * 11 + 1) * 100,
  endX: seededUnit(i * 11 + 2) * 100,
  duration: 15 + seededUnit(i * 11 + 3) * 15,
  delay: seededUnit(i * 11 + 4) * -30,
  size: 15 + seededUnit(i * 11 + 5) * 15,
}));

function CornerFloral({ className }: { className: string }) {
  return (
    <svg
      viewBox="0 0 120 120"
      className={className}
      fill="none"
      aria-hidden="true"
    >
      <path d="M8 8 C40 8 72 20 96 44 C72 28 44 24 8 24 Z" fill="#D9BC8B" opacity="0.35" />
      <path d="M8 8 C8 40 20 72 44 96 C28 72 24 44 24 8 Z" fill="#D9BC8B" opacity="0.35" />
      <path d="M8 8 C35 16 62 32 82 54" stroke="#B98F51" strokeWidth="1.2" opacity="0.65" />
      <path d="M8 8 C16 35 32 62 54 82" stroke="#B98F51" strokeWidth="1.2" opacity="0.65" />
      <circle cx="14" cy="14" r="4" fill="#B98F51" opacity="0.7" />
      <circle cx="38" cy="24" r="3" fill="#D9A79E" opacity="0.7" />
      <circle cx="24" cy="38" r="3" fill="#D9A79E" opacity="0.7" />
    </svg>
  );
}

export default function GlobalDecor() {
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  if (!mounted) return null;

  return (
    <>
      {/* Global Fixed Frame */}
      <div className="fixed inset-0 pointer-events-none z-50 p-3 sm:p-4 lg:p-6" aria-hidden="true">
        <div
          className="relative w-full h-full border-[1.5px] rounded-xl sm:rounded-2xl lg:rounded-3xl opacity-80"
          style={{
            borderColor: 'rgba(217, 188, 139, 0.4)',
            boxShadow: 'inset 0 0 40px rgba(217, 188, 139, 0.1), 0 0 20px rgba(217, 188, 139, 0.1)',
          }}
        >
          <CornerFloral className="absolute top-2 left-2 w-16 h-16 sm:w-24 sm:h-24 opacity-80" />
          <CornerFloral className="absolute top-2 right-2 w-16 h-16 sm:w-24 sm:h-24 opacity-80 -scale-x-100" />
          <CornerFloral className="absolute bottom-2 left-2 w-16 h-16 sm:w-24 sm:h-24 opacity-80 -scale-y-100" />
          <CornerFloral className="absolute bottom-2 right-2 w-16 h-16 sm:w-24 sm:h-24 opacity-80 -scale-x-100 -scale-y-100" />
        </div>
      </div>

      {/* Global Free-Flowing Falling Flowers */}
      <div className="fixed inset-0 pointer-events-none z-[40] overflow-hidden" aria-hidden="true">
        {GLOBAL_PETALS.map((petal) => (
          <motion.div
            key={`global-flower-${petal.id}`}
            className="absolute -top-10"
            initial={{
              x: `${petal.startX}vw`,
              y: -50,
              rotate: 0,
              opacity: 0,
            }}
            animate={{
              y: '110vh',
              rotate: 360,
              opacity: [0, 0.8, 0.8, 0],
              x: `${petal.endX}vw`,
            }}
            transition={{
              duration: petal.duration,
              repeat: Infinity,
              ease: 'linear',
              delay: petal.delay,
            }}
          >
            <svg viewBox="0 0 40 40" width={petal.size} height={petal.size} fill="none">
              <path
                d="M20 5 C25 15 35 15 35 20 C35 25 25 25 20 35 C15 25 5 25 5 20 C5 15 15 15 20 5 Z"
                fill="url(#pastel-grad)"
                opacity="0.6"
              />
              <circle cx="20" cy="20" r="3" fill="#D9BC8B" opacity="0.8" />
              <defs>
                <radialGradient id="pastel-grad">
                  <stop offset="0%" stopColor="#fdf5f0" />
                  <stop offset="100%" stopColor="#f7d4c8" />
                </radialGradient>
              </defs>
            </svg>
          </motion.div>
        ))}
      </div>
    </>
  );
}
