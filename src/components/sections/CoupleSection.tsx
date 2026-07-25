"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import weddingData from "../../../data/wedding.json";

gsap.registerPlugin(ScrollTrigger);

export function CoupleSection() {
  const containerRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    gsap.from(".couple-card", {
      y: 60,
      opacity: 0,
      duration: 1.2,
      stagger: 0.3,
      ease: "power3.out",
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top 70%",
      }
    });
  }, { scope: containerRef });

  const { bride, groom } = weddingData;

  return (
    <section ref={containerRef} className="py-28 md:py-44 bg-[var(--ivory)] relative overflow-hidden">

      <div className="absolute inset-0 opacity-[0.02] bg-[url('https://www.transparenttextures.com/patterns/cream-paper.png')]" />

      <div className="max-w-6xl mx-auto px-4 md:px-8 relative z-10">

        <div className="text-center mb-20 md:mb-32">
          <p className="font-sans text-xs tracking-[0.5em] uppercase text-[var(--dusty-rose)] mb-4">Two Souls</p>
          <h2 className="font-serif text-5xl md:text-7xl italic text-[var(--charcoal)] mb-6">The Couple</h2>
          <div className="ornate-divider" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24">

          {/* Groom */}
          <div className="couple-card flex flex-col items-center text-center group">
            <div className="relative w-52 h-72 md:w-64 md:h-88 mb-8">
              <div className="absolute -inset-3 border border-[var(--warm-gold)]/40 rounded-t-full" />
              <div className="absolute -inset-1 border border-[var(--warm-gold)]/20 rounded-t-full" />
              <div className="relative w-full h-full rounded-t-full overflow-hidden bg-[var(--champagne-beige)]">
                <Image
                  src="/images/groom.jpg"
                  alt="Tarun Dixit"
                  fill
                  className="object-cover object-top group-hover:scale-105 transition-transform duration-700"
                />
              </div>
            </div>
            <span className="font-sans text-[10px] tracking-[0.5em] uppercase text-[var(--warm-gold)] mb-3">The Groom</span>
            <h3 className="font-serif text-4xl md:text-5xl italic text-gold-foil mb-4">
              {groom.firstName} {groom.lastName}
            </h3>
            <p className="font-serif text-xl italic text-[var(--soft-charcoal)] max-w-xs leading-relaxed">
              "{groom.description}"
            </p>
          </div>

          {/* Bride */}
          <div className="couple-card flex flex-col items-center text-center group">
            <div className="relative w-52 h-72 md:w-64 md:h-88 mb-8">
              <div className="absolute -inset-3 border border-[var(--warm-gold)]/40 rounded-t-full" />
              <div className="absolute -inset-1 border border-[var(--warm-gold)]/20 rounded-t-full" />
              <div className="relative w-full h-full rounded-t-full overflow-hidden bg-[var(--champagne-beige)]">
                <Image
                  src="/images/bride.jpg"
                  alt="Shreya Pandey"
                  fill
                  className="object-cover object-top group-hover:scale-105 transition-transform duration-700"
                />
              </div>
            </div>
            <span className="font-sans text-[10px] tracking-[0.5em] uppercase text-[var(--warm-gold)] mb-3">The Bride</span>
            <h3 className="font-serif text-4xl md:text-5xl italic text-gold-foil mb-4">
              {bride.firstName} {bride.lastName}
            </h3>
            <p className="font-serif text-xl italic text-[var(--soft-charcoal)] max-w-xs leading-relaxed">
              "{bride.description}"
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}
