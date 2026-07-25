"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const InstagramIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="26" height="26" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

export function InstaSection() {
  const containerRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    gsap.from(".insta-el", {
      y: 30,
      opacity: 0,
      duration: 1,
      stagger: 0.12,
      ease: "power3.out",
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top 80%",
      }
    });
  }, { scope: containerRef });

  return (
    <section ref={containerRef} className="py-24 md:py-36 bg-[var(--champagne-beige)] relative overflow-hidden border-t border-[var(--warm-gold)]/20">

      <div className="absolute inset-0 opacity-[0.03] bg-[url('https://www.transparenttextures.com/patterns/cream-paper.png')]" />

      <div className="max-w-3xl mx-auto px-4 md:px-8 relative z-10 text-center flex flex-col items-center">

        <div className="w-14 h-14 rounded-full border border-[var(--warm-gold)] flex items-center justify-center text-[var(--warm-gold)] mb-8 insta-el">
          <InstagramIcon />
        </div>

        <h2 className="font-serif text-4xl md:text-6xl italic text-gold-foil mb-6 insta-el">
          #TarunWedsShreya
        </h2>

        <p className="font-sans text-sm text-[var(--soft-charcoal)] max-w-lg mx-auto mb-10 insta-el leading-relaxed">
          Share your photos and videos from the celebrations using our hashtag — we'd love to see every moment through your eyes!
        </p>

        <a
          href="https://instagram.com"
          target="_blank"
          rel="noopener noreferrer"
          className="insta-el inline-block bg-transparent border border-[var(--warm-gold)] text-[var(--warm-gold)] font-sans text-xs tracking-[0.3em] uppercase py-3.5 px-10 hover:bg-[var(--warm-gold)] hover:text-[var(--ivory)] transition-colors duration-500 rounded-sm"
        >
          Follow Our Journey
        </a>

      </div>
    </section>
  );
}
