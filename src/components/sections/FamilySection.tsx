"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import familyData from "../../../data/family.json";

gsap.registerPlugin(ScrollTrigger);

export function FamilySection() {
  const containerRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    gsap.from(".family-card", {
      y: 40,
      opacity: 0,
      duration: 1,
      stagger: 0.2,
      ease: "power3.out",
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top 70%",
      }
    });
  }, { scope: containerRef });

  return (
    <section ref={containerRef} className="py-28 md:py-44 bg-[var(--champagne-beige)] relative overflow-hidden border-t border-[var(--warm-gold)]/20">

      <div className="absolute inset-0 opacity-[0.03] bg-[url('https://www.transparenttextures.com/patterns/cream-paper.png')]" />

      <div className="max-w-4xl mx-auto px-4 md:px-8 relative z-10">

        <div className="text-center mb-20">
          <p className="font-sans text-xs tracking-[0.5em] uppercase text-[var(--sage-green)] mb-4">With Love</p>
          <h2 className="font-serif text-5xl md:text-7xl italic text-[var(--charcoal)] mb-6">Our Families</h2>
          <div className="ornate-divider" />
        </div>

        {/* Centre mandala ornament */}
        <div className="flex items-center justify-center mb-20">
          <div className="h-px flex-1 bg-[var(--warm-gold)]/30" />
          <div className="mx-6 text-[var(--warm-gold)]">
            <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
              <circle cx="16" cy="16" r="7" stroke="currentColor" strokeWidth="1.5" />
              <circle cx="16" cy="16" r="13" stroke="currentColor" strokeWidth="0.5" strokeDasharray="3 3" />
              <circle cx="16" cy="16" r="3" fill="currentColor" />
              {[0,60,120,180,240,300].map((a) => (
                <line
                  key={a}
                  x1="16" y1="16"
                  x2={16 + 13 * Math.cos((a * Math.PI) / 180)}
                  y2={16 + 13 * Math.sin((a * Math.PI) / 180)}
                  stroke="currentColor"
                  strokeWidth="0.5"
                  opacity="0.5"
                />
              ))}
            </svg>
          </div>
          <div className="h-px flex-1 bg-[var(--warm-gold)]/30" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20">
          {familyData.parents.map((family) => (
            <div key={family.name} className="family-card text-center">
              {/* Top arch ornament */}
              <div className="flex justify-center mb-8">
                <svg width="52" height="26" viewBox="0 0 52 26" fill="none">
                  <path d="M1 26 C10 26 10 1 26 1 C42 1 42 26 51 26" stroke="var(--warm-gold)" strokeWidth="1" fill="none" opacity="0.5" />
                  <circle cx="26" cy="2" r="2" fill="var(--warm-gold)" opacity="0.7" />
                  <circle cx="1" cy="26" r="1.5" fill="var(--warm-gold)" opacity="0.5" />
                  <circle cx="51" cy="26" r="1.5" fill="var(--warm-gold)" opacity="0.5" />
                </svg>
              </div>

              <span className="inline-block font-sans text-[10px] tracking-[0.5em] uppercase text-[var(--warm-gold)] mb-5 border border-[var(--warm-gold)]/40 px-4 py-1">
                {family.side === "Bride" ? "Bride's Family" : "Groom's Family"}
              </span>

              <h3 className="font-serif text-3xl md:text-4xl italic text-[var(--charcoal)] mb-3">{family.name}</h3>
              <p className="font-sans text-xs tracking-[0.3em] uppercase text-[var(--soft-charcoal)]">{family.relation}</p>

              {/* Bottom arch ornament */}
              <div className="flex justify-center mt-8">
                <svg width="52" height="26" viewBox="0 0 52 26" fill="none">
                  <path d="M1 0 C10 0 10 25 26 25 C42 25 42 0 51 0" stroke="var(--warm-gold)" strokeWidth="1" fill="none" opacity="0.5" />
                  <circle cx="26" cy="24" r="2" fill="var(--warm-gold)" opacity="0.7" />
                </svg>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
