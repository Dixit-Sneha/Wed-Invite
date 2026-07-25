'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import ScrollReveal from './ScrollReveal';
import type { Person } from '@/types/wedding';

export default function Profile({
  person,
  variant,
}: {
  person: Person;
  variant: 'groom' | 'bride';
}) {
  const isGroom = variant === 'groom';

  return (
    <section
      className="relative w-full min-h-screen flex items-center justify-center overflow-hidden px-6 py-24"
      style={{
        background: isGroom
          ? 'linear-gradient(160deg, #2D8B70 0%, #1A6B5C 50%, #0f4a3d 100%)'
          : 'linear-gradient(160deg, #7a3a45 0%, #8B1E2B 50%, #5A0F18 100%)',
      }}
    >
      {/* Damask texture overlay */}
      <div
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='80' viewBox='0 0 80 80'%3E%3Cg fill='none' stroke='%23ffffff' stroke-width='0.6'%3E%3Cellipse cx='40' cy='40' rx='16' ry='22'/%3E%3Ccircle cx='40' cy='40' r='3'/%3E%3Ccircle cx='8' cy='40' r='2'/%3E%3Ccircle cx='72' cy='40' r='2'/%3E%3Ccircle cx='40' cy='8' r='2'/%3E%3Ccircle cx='40' cy='72' r='2'/%3E%3C/g%3E%3C/svg%3E")`,
          backgroundSize: '80px 80px',
        }}
        aria-hidden
      />

      {/* Big name in background */}
      <div
        className="absolute font-display font-bold leading-none tracking-tighter opacity-[0.06] text-white select-none pointer-events-none"
        style={{ fontSize: 'clamp(100px, 28vw, 220px)' }}
        aria-hidden
      >
        {person.name.split(' ')[0]}
      </div>

      <div className="relative z-10 max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        {/* Portrait */}
        <ScrollReveal className={isGroom ? '' : 'md:order-2'}>
          <div className="relative mx-auto w-[min(300px,80vw)]">
            {/* Gold arch border */}
            <div
              className="absolute -inset-3 opacity-60"
              style={{
                borderRadius: '150px 150px 8px 8px',
                border: '1px solid rgba(217,188,139,0.5)',
              }}
            />
            {/* Inner glow */}
            <div
              className="absolute -inset-0.5 opacity-30"
              style={{
                borderRadius: '148px 148px 6px 6px',
                boxShadow: `0 0 40px ${isGroom ? '#2D8B70' : '#8B1E2B'}`,
              }}
            />
            <div
              className="relative overflow-hidden shadow-2xl"
              style={{
                borderRadius: '148px 148px 6px 6px',
                height: 'min(420px, 105vw)',
              }}
            >
              <Image
                src={person.photo}
                alt={person.name}
                fill
                className="object-cover object-top transition-transform duration-700 hover:scale-105"
                sizes="300px"
              />
              {/* Subtle overlay */}
              <div
                className="absolute inset-0"
                style={{
                  background: isGroom
                    ? 'linear-gradient(to bottom, transparent 60%, rgba(26,107,92,0.3) 100%)'
                    : 'linear-gradient(to bottom, transparent 60%, rgba(139,30,43,0.3) 100%)',
                }}
              />
            </div>
          </div>
        </ScrollReveal>

        {/* Text */}
        <div className={`text-center md:text-left ${isGroom ? '' : 'md:order-1'}`}>
          <ScrollReveal delay={0.1}>
            <div className="text-[10px] tracking-[0.4em] uppercase text-gold-light/70 mb-3">
              Introducing
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.15}>
            <h2
              className="font-display text-[clamp(38px,6vw,64px)] leading-tight text-white mb-1"
            >
              {person.name}
            </h2>
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            {person.grandparent && (
              <p className="font-display italic text-gold-light text-md mb-2">
                {isGroom ? 'Grandson' : 'Granddaughter'} of {person.grandparent}
              </p>
            )}
            <p className="font-display italic text-gold-light text-lg mb-6">
              {isGroom ? 'Son' : 'Daughter'} of Mr. {person.father} &amp; Mrs.{' '}
              {person.mother}
            </p>
          </ScrollReveal>

          <ScrollReveal delay={0.25}>
            <div className="h-px bg-gradient-to-r from-gold-light/50 via-gold-light to-transparent mb-6 max-w-[200px] mx-auto md:mx-0" />
          </ScrollReveal>

          <ScrollReveal delay={0.3}>
            <p className="font-display text-[clamp(16px,2vw,19px)] leading-[1.9] text-white/80">
              {person.description}
            </p>
          </ScrollReveal>

          {/* Ornamental motif */}
          <ScrollReveal delay={0.4}>
            <div className="mt-8 flex justify-center md:justify-start">
              <motion.svg
                viewBox="0 0 80 30"
                className="w-20 h-8 opacity-40"
                fill="none"
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 0.4, scale: 1 }}
                transition={{ duration: 1, delay: 0.5 }}
                viewport={{ once: true }}
              >
                <path d="M10 15 Q20 5 40 15 Q60 25 70 15" stroke="#D9BC8B" strokeWidth="1" />
                <circle cx="40" cy="15" r="3" fill="#D9BC8B" />
                <circle cx="10" cy="15" r="2" fill="#D9BC8B" />
                <circle cx="70" cy="15" r="2" fill="#D9BC8B" />
              </motion.svg>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
