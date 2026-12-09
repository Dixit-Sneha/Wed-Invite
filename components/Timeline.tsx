'use client';

import { motion } from 'framer-motion';
import ScrollReveal from './ScrollReveal';
import weddingData from '@/data/weddingData.json';

export default function Timeline() {
  const { heading, items } = weddingData.timeline;

  return (
    <section id="itinerary" className="relative w-full py-24 px-6 overflow-hidden bg-ivory">
      {/* Background texture */}
      <div
        className="absolute inset-0 opacity-[0.4]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='100' viewBox='0 0 100 100'%3E%3Cpath d='M10 10 H90 V90 H10 Z' fill='none' stroke='%23D9BC8B' stroke-width='0.2'/%3E%3C/svg%3E")`,
          backgroundSize: '100px 100px',
        }}
      />

      <div className="relative z-10 max-w-5xl mx-auto">
        <ScrollReveal className="text-center mb-24">
          <div className="eyebrow text-gold-dark mb-3">Our Journey</div>
          <h2 className="font-display text-[clamp(36px,5vw,54px)] text-ink">{heading}</h2>
          <div className="ornament-line mt-6 max-w-[200px] mx-auto" />
        </ScrollReveal>

        <div className="relative">
          {/* Animated vertical center line */}
          <div className="absolute left-[20px] md:left-1/2 top-0 bottom-0 w-px bg-gold/20 -translate-x-1/2">
            <motion.div
              className="absolute top-0 left-0 w-full bg-gold"
              initial={{ height: 0 }}
              whileInView={{ height: '100%' }}
              viewport={{ once: true, margin: '-20%' }}
              transition={{ duration: 2.5, ease: 'easeInOut' }}
            />
          </div>

          <div className="space-y-16">
            {items.map((item, i) => {
              const isEven = i % 2 === 0;
              return (
                <ScrollReveal
                  key={item.label}
                  delay={i * 0.1}
                  className={`relative flex items-center ${
                    isEven ? 'md:flex-row-reverse' : ''
                  }`}
                >
                  {/* Timeline Node */}
                  <div className="absolute left-[20px] md:left-1/2 w-4 h-4 rounded-full bg-ivory border-2 border-gold -translate-x-1/2 flex items-center justify-center z-10">
                    <div className="w-1.5 h-1.5 rounded-full bg-gold" />
                  </div>

                  {/* Empty space for alternating layout on desktop */}
                  <div className="hidden md:block w-1/2" />

                  {/* Content Box */}
                  <div className={`w-full md:w-1/2 pl-12 md:px-12 flex ${isEven ? 'md:justify-start' : 'md:justify-end'}`}>
                    <div
                      className="p-6 md:p-8 w-full max-w-[360px] bg-white text-center rounded-sm"
                      style={{
                        border: '1px solid rgba(185,143,81,0.2)',
                        boxShadow: '0 10px 30px rgba(0,0,0,0.03)',
                      }}
                    >
                      <div className="text-[10px] tracking-[0.3em] uppercase text-gold mb-2">
                        {item.period}
                      </div>
                      <h3 className="font-display text-2xl text-ink">
                        {item.label}
                      </h3>
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
