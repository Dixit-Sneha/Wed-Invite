'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ScrollReveal from './ScrollReveal';
import weddingData from '@/data/weddingData.json';

export default function SchedulesTabs() {
  const { schedules } = weddingData;
  const [activeTab, setActiveTab] = useState<'bride' | 'groom'>('bride');

  return (
    <section id="schedules" className="relative w-full py-24 px-6 bg-champagne text-ink overflow-hidden">
      {/* Background graphic */}
      <div className="absolute top-0 right-0 opacity-10 pointer-events-none">
        <svg viewBox="0 0 200 200" width="300" height="300">
          <circle cx="100" cy="100" r="80" fill="none" stroke="#B98F51" strokeWidth="1" strokeDasharray="4 4" />
          <circle cx="100" cy="100" r="60" fill="none" stroke="#B98F51" strokeWidth="0.5" />
        </svg>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto">
        <ScrollReveal className="text-center mb-16">
          <div className="eyebrow text-gold-dark mb-3">Ceremony Schedules</div>
          <h2 className="font-display text-[clamp(32px,5vw,46px)]">For Bride &amp; Groom</h2>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          {/* Custom Tabs Header */}
          <div className="flex justify-center mb-10">
            <div className="flex bg-white/50 p-1 rounded-full border border-gold/20">
              <button
                onClick={() => setActiveTab('bride')}
                className={`relative px-8 py-3 text-[11px] tracking-[0.2em] uppercase rounded-full transition-colors ${
                  activeTab === 'bride' ? 'text-white' : 'text-ink-soft hover:text-ink'
                }`}
              >
                {activeTab === 'bride' && (
                  <motion.div
                    layoutId="tabBg"
                    className="absolute inset-0 bg-gold rounded-full"
                    transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                  />
                )}
                <span className="relative z-10">Bride&apos;s Schedule</span>
              </button>
              <button
                onClick={() => setActiveTab('groom')}
                className={`relative px-8 py-3 text-[11px] tracking-[0.2em] uppercase rounded-full transition-colors ${
                  activeTab === 'groom' ? 'text-white' : 'text-ink-soft hover:text-ink'
                }`}
              >
                {activeTab === 'groom' && (
                  <motion.div
                    layoutId="tabBg"
                    className="absolute inset-0 bg-gold rounded-full"
                    transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                  />
                )}
                <span className="relative z-10">Groom&apos;s Schedule</span>
              </button>
            </div>
          </div>

          {/* Tab Content */}
          <div className="bg-white rounded-xl border border-gold/20 p-6 md:p-10 shadow-xl shadow-gold/5">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
              >
                <div className="grid gap-4">
                  {schedules[activeTab].map((item, i) => (
                    <div
                      key={i}
                      className="group flex flex-col md:flex-row md:items-center justify-between p-5 rounded-lg border border-transparent hover:border-gold/20 hover:bg-gold/5 transition-colors"
                    >
                      <div className="flex-1 mb-4 md:mb-0">
                        <h4 className="font-display text-xl text-ink mb-1">{item.title}</h4>
                        <div className="text-[11px] tracking-wider uppercase text-gold-dark">
                          {item.time}
                        </div>
                      </div>
                      <div className="flex-1 space-y-2 text-sm text-ink-soft">
                        <div className="flex items-start gap-2">
                          <span className="w-16 flex-shrink-0 text-[10px] tracking-wider uppercase text-gold">Venue</span>
                          <span>{item.venue}</span>
                        </div>
                        {item.dressCode && item.dressCode !== '-' && item.dressCode !== '\u2014' && (
                          <div className="flex items-start gap-2">
                            <span className="w-16 flex-shrink-0 text-[10px] tracking-wider uppercase text-gold">Dress</span>
                            <span>{item.dressCode}</span>
                          </div>
                        )}
                        {item.notes && item.notes !== '—' && (
                          <div className="flex items-start gap-2">
                            <span className="w-16 flex-shrink-0 text-[10px] tracking-wider uppercase text-gold">Notes</span>
                            <span className="italic">{item.notes}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
