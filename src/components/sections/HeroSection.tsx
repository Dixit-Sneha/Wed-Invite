"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const OrnateCorner = () => (
  <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
    <path d="M0 0C55.2285 0 100 44.7715 100 100" stroke="currentColor" strokeWidth="2" />
    <path d="M0 15C44.1828 15 85 55.8172 85 100" stroke="currentColor" strokeWidth="1" />
    <circle cx="85" cy="15" r="3" fill="currentColor" />
    <circle cx="15" cy="85" r="3" fill="currentColor" />
    <circle cx="8" cy="8" r="4" fill="currentColor" />
  </svg>
);

const LotusMotif = () => (
  <svg width="56" height="48" viewBox="0 0 56 48" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M28 2C28 2 38 14 40 26C41.5 33 37 40 28 40C19 40 14.5 33 16 26C18 14 28 2 28 2Z"
      fill="var(--warm-gold)" fillOpacity="0.15" stroke="var(--warm-gold)" strokeWidth="1" />
    <path d="M28 12C28 12 34 22 34 30C34 35.5 31.3 40 28 40C24.7 40 22 35.5 22 30C22 22 28 12 28 12Z"
      stroke="var(--warm-gold)" strokeWidth="0.8" fill="none" />
    <path d="M10 28C10 28 18 22 26 24" stroke="var(--warm-gold)" strokeWidth="1" strokeLinecap="round" />
    <path d="M46 28C46 28 38 22 30 24" stroke="var(--warm-gold)" strokeWidth="1" strokeLinecap="round" />
    <path d="M6 36C6 36 15 26 26 28" stroke="var(--warm-gold)" strokeWidth="0.8" strokeLinecap="round" />
    <path d="M50 36C50 36 41 26 30 28" stroke="var(--warm-gold)" strokeWidth="0.8" strokeLinecap="round" />
    <circle cx="28" cy="40" r="2.5" fill="var(--warm-gold)" />
    <line x1="28" y1="42" x2="28" y2="48" stroke="var(--warm-gold)" strokeWidth="1" />
    <line x1="20" y1="46" x2="36" y2="46" stroke="var(--warm-gold)" strokeWidth="1" />
  </svg>
);

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.from(cardRef.current, {
      y: 60,
      opacity: 0,
      duration: 1.8,
      ease: "power3.out",
    });

    gsap.to(cardRef.current, {
      y: 80,
      ease: "none",
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top top",
        end: "bottom top",
        scrub: true,
      },
    });
  }, { scope: sectionRef });

  return (
    <section
      ref={sectionRef}
      className="relative w-full min-h-screen flex items-center justify-center overflow-hidden bg-[var(--champagne-beige)] px-4 py-16"
    >
      {/* Background mandala watermark */}
      <div className="absolute inset-0 z-0 flex items-center justify-center pointer-events-none opacity-[0.04]">
        <svg viewBox="0 0 800 800" className="w-full max-w-3xl animate-[spin_180s_linear_infinite]" fill="var(--warm-gold)">
          <circle cx="400" cy="400" r="390" stroke="currentColor" strokeWidth="2" fill="none" strokeDasharray="12 8" />
          <circle cx="400" cy="400" r="320" stroke="currentColor" strokeWidth="1" fill="none" />
          <circle cx="400" cy="400" r="240" stroke="currentColor" strokeWidth="1.5" fill="none" strokeDasharray="6 6" />
          <path d="M400,10 L420,380 L790,400 L420,420 L400,790 L380,420 L10,400 L380,380 Z" opacity="0.5" />
        </svg>
      </div>

      {/* Invitation Card */}
      <div
        ref={cardRef}
        className="relative z-10 w-full max-w-xl bg-[var(--ivory)] shadow-2xl shadow-[var(--warm-gold)]/10 rounded-t-full rounded-b-2xl overflow-hidden"
      >
        {/* Outer Gold Border */}
        <div className="m-2 border border-[var(--warm-gold)] rounded-t-full rounded-b-xl">
          {/* Inner thin border */}
          <div className="m-2 border border-[var(--warm-gold)]/40 rounded-t-full rounded-b-lg flex flex-col items-center justify-center px-8 py-16 md:py-24 relative">

            {/* Lotus top motif */}
            <div className="mb-10">
              <LotusMotif />
            </div>

            <p className="font-sans text-[10px] md:text-xs tracking-[0.5em] uppercase text-[var(--soft-charcoal)] mb-10 text-center">
              With joyous hearts, we invite you to celebrate the wedding of
            </p>

            {/* Names */}
            <div className="flex flex-col items-center gap-0 mb-12">
              <h1 className="font-serif text-6xl md:text-8xl italic text-gold-foil leading-none">
                Tarun
              </h1>
              <span className="font-script text-5xl md:text-6xl text-[var(--dusty-rose)] leading-none my-1 z-10">
                &amp;
              </span>
              <h1 className="font-serif text-6xl md:text-8xl italic text-gold-foil leading-none">
                Shreya
              </h1>
            </div>

            {/* Decorative line */}
            <div className="flex items-center gap-4 mb-8 w-full max-w-xs">
              <div className="flex-1 h-px bg-[var(--warm-gold)]/40" />
              <div className="w-1.5 h-1.5 rounded-full bg-[var(--warm-gold)]" />
              <div className="flex-1 h-px bg-[var(--warm-gold)]/40" />
            </div>

            <p className="font-serif text-lg md:text-xl text-[var(--charcoal)] tracking-[0.2em] uppercase mb-2">
              20 – 21 November 2025
            </p>
            <p className="font-sans text-xs text-[var(--soft-charcoal)] tracking-[0.3em] uppercase">
              New Delhi, India
            </p>

            {/* Corner ornaments */}
            <div className="absolute bottom-5 left-5 text-[var(--warm-gold)] w-10 h-10 rotate-[-90deg] opacity-60">
              <OrnateCorner />
            </div>
            <div className="absolute bottom-5 right-5 text-[var(--warm-gold)] w-10 h-10 opacity-60">
              <OrnateCorner />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
