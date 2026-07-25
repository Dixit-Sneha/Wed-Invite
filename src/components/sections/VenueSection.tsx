"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function VenueSection() {
  const containerRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    gsap.from(".venue-el", {
      y: 40,
      opacity: 0,
      duration: 1,
      stagger: 0.15,
      ease: "power3.out",
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top 70%",
      }
    });
  }, { scope: containerRef });

  return (
    <section ref={containerRef} className="py-28 md:py-44 bg-[var(--ivory)] relative overflow-hidden border-t border-[var(--warm-gold)]/20">

      <div className="absolute inset-0 opacity-[0.02] bg-[url('https://www.transparenttextures.com/patterns/cream-paper.png')]" />

      <div className="max-w-5xl mx-auto px-4 md:px-8 relative z-10">

        <div className="text-center mb-20">
          <p className="font-sans text-xs tracking-[0.5em] uppercase text-[var(--sage-green)] mb-4 venue-el">The Location</p>
          <h2 className="font-serif text-5xl md:text-7xl italic text-[var(--charcoal)] mb-6 venue-el">The Venue</h2>
          <div className="ornate-divider venue-el" />
        </div>

        {/* Venue card */}
        <div className="venue-el bg-[var(--champagne-beige)] border border-[var(--warm-gold)]/40 p-1.5 shadow-xl shadow-[var(--warm-gold)]/10">
          <div className="border border-[var(--warm-gold)]/20 p-8 md:p-12">

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

              {/* Stylised map placeholder */}
              <div className="relative aspect-square md:h-72 bg-[var(--ivory)] border border-[var(--warm-gold)]/30 overflow-hidden flex items-center justify-center group">
                {/* Decorative map grid */}
                <div className="absolute inset-0 pointer-events-none opacity-10">
                  {[...Array(7)].map((_, i) => (
                    <div key={`h${i}`} className="absolute w-full h-px bg-[var(--warm-gold)]" style={{ top: `${(i + 1) * 12.5}%` }} />
                  ))}
                  {[...Array(7)].map((_, i) => (
                    <div key={`v${i}`} className="absolute h-full w-px bg-[var(--warm-gold)]" style={{ left: `${(i + 1) * 12.5}%` }} />
                  ))}
                </div>
                {/* Pin */}
                <a
                  href="https://maps.google.com/?q=New+Delhi,India"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-col items-center gap-3 text-[var(--dusty-rose)] hover:text-[var(--warm-gold)] transition-colors duration-300 z-10"
                >
                  <svg width="36" height="44" viewBox="0 0 36 44" fill="none">
                    <path d="M18 0C8.06 0 0 8.06 0 18C0 31.5 18 44 18 44C18 44 36 31.5 36 18C36 8.06 27.94 0 18 0Z" fill="currentColor" fillOpacity="0.2" />
                    <path d="M18 2C9.16 2 2 9.16 2 18C2 30 18 42 18 42C18 42 34 30 34 18C34 9.16 26.84 2 18 2Z" stroke="currentColor" strokeWidth="1.5" fill="none" />
                    <circle cx="18" cy="18" r="6" stroke="currentColor" strokeWidth="1.5" fill="none" />
                    <circle cx="18" cy="18" r="2.5" fill="currentColor" />
                  </svg>
                  <span className="font-sans text-[10px] tracking-[0.4em] uppercase">View on Maps</span>
                </a>
              </div>

              {/* Details */}
              <div className="flex flex-col gap-8">
                <div>
                  <span className="font-sans text-[10px] tracking-[0.5em] uppercase text-[var(--warm-gold)] mb-3 block">Venue</span>
                  <h3 className="font-serif text-3xl md:text-4xl italic text-[var(--charcoal)] mb-2">The Grand Palace</h3>
                  <p className="font-sans text-sm text-[var(--soft-charcoal)] leading-relaxed">
                    New Delhi, India — 110001
                  </p>
                </div>

                <div className="h-px w-full bg-[var(--warm-gold)]/20" />

                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <span className="font-sans text-[10px] tracking-[0.4em] uppercase text-[var(--sage-green)] mb-2 block">Pre-Wedding</span>
                    <p className="font-serif text-xl italic text-[var(--charcoal)]">20 November</p>
                  </div>
                  <div>
                    <span className="font-sans text-[10px] tracking-[0.4em] uppercase text-[var(--sage-green)] mb-2 block">Wedding Day</span>
                    <p className="font-serif text-xl italic text-[var(--charcoal)]">21 November</p>
                  </div>
                </div>

                <a
                  href="https://maps.google.com/?q=New+Delhi,India"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block text-center bg-[var(--warm-gold)] text-[var(--ivory)] font-sans text-xs tracking-[0.3em] uppercase py-3 px-8 hover:bg-[var(--charcoal)] transition-colors duration-500 rounded-sm"
                >
                  Get Directions
                </a>
              </div>

            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
