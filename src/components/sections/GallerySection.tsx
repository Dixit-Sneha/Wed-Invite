"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// 5 collage slots with varied rotations, positions, and sizes
const COLLAGE_CONFIG = [
  { label: "Together",       rotate: "rotate-2",  zIndex: "z-30", size: "w-[55%] md:w-[34%]", aspect: "aspect-[3/4]", offsetX: "translate-x-0",         offsetY: "-translate-y-4" },
  { label: "Haldi",          rotate: "-rotate-6", zIndex: "z-20", size: "w-[42%] md:w-[24%]", aspect: "aspect-square", offsetX: "-translate-x-[58%]",    offsetY: "-translate-y-[38%]" },
  { label: "Mehendi",        rotate: "rotate-5",  zIndex: "z-10", size: "w-[46%] md:w-[28%]", aspect: "aspect-[4/3]", offsetX: "translate-x-[58%]",     offsetY: "-translate-y-[55%]" },
  { label: "Family",         rotate: "-rotate-3", zIndex: "z-25", size: "w-[50%] md:w-[26%]", aspect: "aspect-[4/5]", offsetX: "-translate-x-[65%]",    offsetY: "translate-y-[45%]" },
  { label: "Celebrations",   rotate: "rotate-10", zIndex: "z-35", size: "w-[38%] md:w-[22%]", aspect: "aspect-square", offsetX: "translate-x-[65%]",    offsetY: "translate-y-[38%]" },
];

export function GallerySection() {
  const containerRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    const items = gsap.utils.toArray<HTMLElement>(".collage-item");

    gsap.from(items, {
      y: 120,
      opacity: 0,
      rotation: () => gsap.utils.random(-20, 20),
      duration: 1.5,
      stagger: { amount: 0.8, from: "center" },
      ease: "power3.out",
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top 65%",
      }
    });

    // Subtle parallax depth on scroll
    items.forEach((item, i) => {
      gsap.to(item, {
        y: i % 2 === 0 ? -40 : 40,
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        }
      });
    });
  }, { scope: containerRef });

  return (
    <section ref={containerRef} className="py-28 md:py-44 bg-[var(--ivory)] relative overflow-hidden">

      <div className="absolute inset-0 opacity-[0.02] bg-[url('https://www.transparenttextures.com/patterns/cream-paper.png')]" />

      <div className="max-w-6xl mx-auto px-4 md:px-8 relative z-10">

        <div className="text-center mb-24 md:mb-36">
          <p className="font-sans text-xs tracking-[0.5em] uppercase text-[var(--dusty-rose)] mb-4">Memories</p>
          <h2 className="font-serif text-5xl md:text-7xl italic text-[var(--charcoal)] mb-6">Beautiful Moments</h2>
          <div className="ornate-divider" />
        </div>

        {/* Collage */}
        <div className="relative w-full min-h-[65vh] md:min-h-[80vh] flex items-center justify-center">
          {COLLAGE_CONFIG.map((cfg, i) => (
            <div
              key={cfg.label}
              className={`collage-item absolute ${cfg.zIndex} ${cfg.size} ${cfg.aspect} ${cfg.rotate} ${cfg.offsetX} ${cfg.offsetY} bg-[var(--ivory)] border border-[var(--warm-gold)]/40 shadow-xl shadow-[var(--warm-gold)]/10 p-2 hover:z-50 hover:scale-105 hover:shadow-2xl hover:border-[var(--warm-gold)]/80 transition-all duration-500 cursor-pointer`}
            >
              <div className="w-full h-full bg-[var(--champagne-beige)] flex items-center justify-center relative overflow-hidden">
                {/* Placeholder gradient */}
                <div className={`absolute inset-0 bg-gradient-to-br from-[var(--soft-peach)] to-[var(--champagne-beige)] opacity-80`} />
                <span className="relative font-serif text-[var(--warm-gold)] italic text-base md:text-lg opacity-70 z-10 text-center px-2">
                  {cfg.label}
                </span>
              </div>
            </div>
          ))}
        </div>

        <p className="text-center font-sans text-xs tracking-[0.3em] uppercase text-[var(--soft-charcoal)] mt-16 opacity-60">
          Photos coming soon • Use #TarunWedsShreya
        </p>

      </div>
    </section>
  );
}
