'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import weddingData from '@/data/weddingData.json';

export default function Opening({ onOpened }: { onOpened: () => void }) {
  const [showEnvelope, setShowEnvelope] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const openTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const dismissIntro = useCallback(() => {
    if (openTimerRef.current) {
      clearTimeout(openTimerRef.current);
      openTimerRef.current = null;
    }
    setDismissed(true);
    document.body.style.overflow = '';
    onOpened();
  }, [onOpened]);

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    const showTimer = setTimeout(() => setShowEnvelope(true), 1800);

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        dismissIntro();
      }
    }
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      clearTimeout(showTimer);
      if (openTimerRef.current) {
        clearTimeout(openTimerRef.current);
      }
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [dismissIntro]);

  function handleOpen() {
    if (isOpen) return;
    setIsOpen(true);
    openTimerRef.current = setTimeout(() => {
      dismissIntro();
    }, 1400);
  }

  return (
    <AnimatePresence>
      {!dismissed && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Wedding invitation cover"
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center overflow-hidden"
          style={{ background: 'linear-gradient(160deg, #0f3028 0%, #1a5a47 50%, #0f3028 100%)' }}
          exit={{ opacity: 0, scale: 1.04 }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Skip Intro */}
          <button
            type="button"
            onClick={dismissIntro}
            className="absolute top-5 right-5 z-20 rounded-full border border-gold-light/40 bg-black/20 px-4 py-1.5 text-[10px] uppercase tracking-[0.25em] text-gold-light/90 backdrop-blur-sm transition-colors hover:bg-gold-light hover:text-[#0f3028] focus:outline-none focus:ring-2 focus:ring-gold-light"
          >
            Skip Intro
          </button>

          {/* Damask pattern bg */}
          <div
            className="absolute inset-0 opacity-10 pointer-events-none"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='80' viewBox='0 0 80 80'%3E%3Cg fill='none' stroke='%23D9BC8B' stroke-width='0.6'%3E%3Cellipse cx='40' cy='40' rx='16' ry='22'/%3E%3Cellipse cx='40' cy='40' rx='8' ry='11'/%3E%3Ccircle cx='40' cy='40' r='3'/%3E%3Ccircle cx='8' cy='40' r='2'/%3E%3Ccircle cx='72' cy='40' r='2'/%3E%3Ccircle cx='40' cy='8' r='2'/%3E%3Ccircle cx='40' cy='72' r='2'/%3E%3C/g%3E%3C/svg%3E")`,
              backgroundSize: '80px 80px',
            }}
            aria-hidden="true"
          />

          {/* Mandala + Monogram */}
          <AnimatePresence>
            {!showEnvelope && (
              <motion.div
                className="relative flex flex-col items-center gap-6 cursor-pointer"
                onClick={() => setShowEnvelope(true)}
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.9 }}
              >
                {/* Mandala SVG */}
                <div className="relative w-[240px] h-[240px] sm:w-[260px] sm:h-[260px] flex items-center justify-center">
                  <svg
                    viewBox="0 0 260 260"
                    className="absolute inset-0 w-full h-full"
                    style={{ animation: 'mandalaRotate 40s linear infinite' }}
                  >
                    <motion.circle
                      cx="130" cy="130" r="120"
                      stroke="#D9BC8B" strokeWidth="0.5" fill="none" strokeDasharray="3 5"
                      initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.15, duration: 0.8 }}
                    />
                    {Array.from({ length: 12 }).map((_, i) => (
                      <motion.path
                        key={i}
                        d="M130 10 C120 40 120 80 130 90 C140 80 140 40 130 10 Z"
                        fill="none"
                        stroke="#D9BC8B"
                        strokeWidth="0.7"
                        transform={`rotate(${i * 30} 130 130)`}
                        initial={{ pathLength: 0, opacity: 0 }}
                        animate={{ pathLength: 1, opacity: 0.6 }}
                        transition={{ duration: 1.4, delay: i * 0.05, ease: 'easeInOut' }}
                      />
                    ))}
                    <motion.path
                      d="M130 50 L170 75 L170 125 L130 150 L90 125 L90 75 Z"
                      stroke="#D9BC8B" strokeWidth="0.6" fill="none"
                      initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
                      transition={{ duration: 1.2, delay: 0.3 }}
                    />
                  </svg>

                  <motion.div
                    className="relative z-10 text-center"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6, duration: 0.8 }}
                  >
                    <div className="font-script text-[64px] sm:text-[68px] leading-none" style={{ color: '#D9BC8B' }}>
                      {weddingData.meta.initials}
                    </div>
                  </motion.div>
                </div>

                <motion.div
                  className="text-[10px] tracking-[0.45em] uppercase text-center px-4"
                  style={{ color: 'rgba(217,188,139,0.75)' }}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.9, duration: 0.8 }}
                >
                  {weddingData.opening.ambientLabel}
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Envelope */}
          <AnimatePresence>
            {showEnvelope && (
              <motion.div
                className="absolute inset-0 flex flex-col items-center justify-center px-4"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.9 }}
              >
                <motion.div
                  role="button"
                  tabIndex={0}
                  aria-label={weddingData.opening.buttonLabel}
                  className="relative w-[320px] sm:w-[340px] h-[220px] sm:h-[230px] cursor-pointer focus:outline-none focus:ring-2 focus:ring-gold-light rounded"
                  style={{ perspective: 1200 }}
                  onClick={!isOpen ? handleOpen : undefined}
                  onKeyDown={(e) => {
                    if (!isOpen && (e.key === 'Enter' || e.key === ' ')) {
                      e.preventDefault();
                      handleOpen();
                    }
                  }}
                  animate={{ y: isOpen ? 80 : 0 }}
                  transition={{ duration: 1.0, delay: 0.05, ease: [0.5, 0, 0.2, 1] }}
                >
                  {/* Envelope back */}
                  <div
                    className="absolute inset-0 rounded z-[1]"
                    style={{
                      background: 'linear-gradient(155deg,#c97a3a,#a8602a)',
                      boxShadow: '0 30px 80px rgba(0,0,0,0.6)',
                    }}
                  />

                  {/* Invitation card */}
                  <motion.div
                    className="absolute left-1/2 bottom-4 z-[2] w-[270px] sm:w-[290px] h-[170px] sm:h-[180px] -translate-x-1/2 flex flex-col items-center justify-center text-center"
                    style={{
                      background: 'linear-gradient(160deg, #f8f0dc, #efe3c2)',
                      borderRadius: '4px',
                      border: '1px solid rgba(185,143,81,0.4)',
                      boxShadow: '0 20px 50px rgba(0,0,0,0.4)',
                    }}
                    animate={{ y: isOpen ? -150 : 0 }}
                    transition={{ duration: 1.1, delay: 0.2, ease: [0.5, 0, 0.2, 1] }}
                  >
                    <svg className="absolute top-2 right-2 w-12 h-12 opacity-40" viewBox="0 0 50 50">
                      <path d="M50 0 C40 0 30 5 25 15 C20 5 10 0 0 0" stroke="#B98F51" strokeWidth="1" fill="none" />
                      <circle cx="25" cy="20" r="5" fill="#B98F51" opacity="0.5" />
                    </svg>
                    <svg className="absolute bottom-2 left-2 w-12 h-12 opacity-40" viewBox="0 0 50 50" style={{ transform: 'rotate(180deg)' }}>
                      <path d="M50 0 C40 0 30 5 25 15 C20 5 10 0 0 0" stroke="#B98F51" strokeWidth="1" fill="none" />
                      <circle cx="25" cy="20" r="5" fill="#B98F51" opacity="0.5" />
                    </svg>

                    <div className="font-script text-[38px] sm:text-[42px] text-gold mt-4" style={{ lineHeight: 1.1 }}>
                      You&apos;re Invited!
                    </div>
                  </motion.div>

                  {/* Envelope pocket (front) */}
                  <div
                    className="absolute inset-0 rounded z-[3] pointer-events-none"
                    style={{
                      background: 'linear-gradient(155deg,#d48240,#bd6d33)',
                      clipPath: 'polygon(0 100%, 0 45%, 50% 70%, 100% 45%, 100% 100%)',
                    }}
                  />

                  {/* Envelope flap */}
                  <motion.div
                    className="absolute inset-0"
                    style={{
                      clipPath: 'polygon(0 0, 50% 55%, 100% 0)',
                      background: 'linear-gradient(160deg,#d98a40,#c27530)',
                      transformOrigin: 'top center',
                      transformStyle: 'preserve-3d',
                      zIndex: isOpen ? 1 : 4,
                    }}
                    animate={{ rotateX: isOpen ? 180 : 0 }}
                    transition={{ duration: 1.0, ease: [0.6, 0.02, 0.3, 1] }}
                  />

                  {/* Wax seal */}
                  <motion.div
                    className="absolute top-1/2 left-1/2 z-[5] w-[52px] h-[52px] rounded-full flex items-center justify-center font-display text-lg"
                    style={{
                      background: 'radial-gradient(circle at 35% 30%, #c9572a, #8b3518 70%)',
                      boxShadow: '0 6px 20px rgba(0,0,0,0.5)',
                      x: '-50%', y: '-46%',
                      color: '#f7e0cf',
                    }}
                    animate={isOpen ? { scale: 1.5, rotate: 30, opacity: 0 } : { scale: 1, rotate: 0, opacity: 1 }}
                    transition={{ duration: 0.5 }}
                  >
                    TS
                  </motion.div>
                </motion.div>

                {!isOpen && (
                  <motion.button
                    type="button"
                    className="mt-10 border border-gold-light/70 px-10 py-3.5 text-[10px] uppercase tracking-[0.35em] text-gold-light transition-all hover:bg-gold-light hover:text-[#0f3028] focus:outline-none focus:ring-2 focus:ring-gold-light"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.35 }}
                    onClick={handleOpen}
                  >
                    {weddingData.opening.buttonLabel}
                  </motion.button>
                )}
              </motion.div>
            )}
          </AnimatePresence>

          <style>{`@keyframes mandalaRotate { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
