'use client';

import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

export default function GlobalDecor() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  if (!mounted) return null;

  return (
    <>
      {/* Global Fixed Frame */}
      <div className="fixed inset-0 pointer-events-none z-50 p-3 sm:p-4 lg:p-6">
        <div 
          className="w-full h-full border-[1.5px] rounded-xl sm:rounded-2xl lg:rounded-3xl opacity-80"
          style={{
            borderColor: 'rgba(217, 188, 139, 0.4)',
            boxShadow: 'inset 0 0 40px rgba(217, 188, 139, 0.1), 0 0 20px rgba(217, 188, 139, 0.1)'
          }}
        >
          {/* Corner Florals */}
          <div className="absolute top-0 left-0 w-32 h-32 opacity-90 drop-shadow-lg" style={{ background: 'url(/images/corner-floral.png) no-repeat top left/contain', filter: 'hue-rotate(15deg) contrast(1.1) brightness(1.1)' }} />
          <div className="absolute top-0 right-0 w-32 h-32 opacity-90 drop-shadow-lg" style={{ background: 'url(/images/corner-floral.png) no-repeat top right/contain', transform: 'scaleX(-1)', filter: 'hue-rotate(15deg) contrast(1.1) brightness(1.1)' }} />
          <div className="absolute bottom-0 left-0 w-32 h-32 opacity-90 drop-shadow-lg" style={{ background: 'url(/images/corner-floral.png) no-repeat bottom left/contain', transform: 'scaleY(-1)', filter: 'hue-rotate(15deg) contrast(1.1) brightness(1.1)' }} />
          <div className="absolute bottom-0 right-0 w-32 h-32 opacity-90 drop-shadow-lg" style={{ background: 'url(/images/corner-floral.png) no-repeat bottom right/contain', transform: 'scale(-1, -1)', filter: 'hue-rotate(15deg) contrast(1.1) brightness(1.1)' }} />
        </div>
      </div>

      {/* Global Free-Flowing Falling Flowers */}
      <div className="fixed inset-0 pointer-events-none z-[40] overflow-hidden">
        {Array.from({ length: 12 }).map((_, i) => (
          <motion.div
            key={`global-flower-${i}`}
            className="absolute -top-10"
            initial={{ 
              x: `${Math.random() * 100}vw`, 
              y: -50,
              rotate: 0,
              opacity: 0 
            }}
            animate={{
              y: '110vh',
              rotate: 360,
              opacity: [0, 0.8, 0.8, 0],
              x: `${Math.random() * 100}vw`
            }}
            transition={{
              duration: 15 + Math.random() * 15,
              repeat: Infinity,
              ease: 'linear',
              delay: Math.random() * -30,
            }}
          >
            <svg viewBox="0 0 40 40" width={15 + Math.random() * 15} height={15 + Math.random() * 15} fill="none">
              <path d="M20 5 C25 15 35 15 35 20 C35 25 25 25 20 35 C15 25 5 25 5 20 C5 15 15 15 20 5 Z" fill="url(#pastel-grad)" opacity="0.6" />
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
