"use client";

import { useRef, useState, useEffect, useMemo } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

function useCountdown(targetMs: number) {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const tick = () => {
      const diff = targetMs - Date.now();
      if (diff <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }
      setTimeLeft({
        days:    Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours:   Math.floor((diff / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((diff / (1000 * 60)) % 60),
        seconds: Math.floor((diff / 1000) % 60),
      });
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [targetMs]); // ← stable primitive, no infinite loop

  return timeLeft;
}

export function CountdownSection() {
  const containerRef = useRef<HTMLElement>(null);

  // useMemo so the timestamp is computed once, not every render
  const weddingMs = useMemo(() => new Date("2026-11-21T10:00:00+05:30").getTime(), []);
  const timeLeft = useCountdown(weddingMs);

  useGSAP(() => {
    gsap.from(".countdown-item", {
      y: 40,
      opacity: 0,
      duration: 1,
      stagger: 0.15,
      ease: "power3.out",
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top 75%",
      }
    });
  }, { scope: containerRef });

  const units = [
    { label: "Days", value: timeLeft.days },
    { label: "Hours", value: timeLeft.hours },
    { label: "Minutes", value: timeLeft.minutes },
    { label: "Seconds", value: timeLeft.seconds },
  ];

  return (
    <section ref={containerRef} className="py-20 md:py-28 bg-[var(--ivory)] relative overflow-hidden border-t border-[var(--warm-gold)]/20">

      {/* Subtle background texture */}
      <div className="absolute inset-0 opacity-[0.02] bg-[url('https://www.transparenttextures.com/patterns/cream-paper.png')]" />

      <div className="max-w-4xl mx-auto px-8 text-center relative z-10">

        <p className="font-sans text-xs tracking-[0.4em] uppercase text-[var(--sage-green)] mb-4">
          Counting Down To
        </p>
        <h2 className="font-serif text-4xl md:text-5xl italic text-[var(--charcoal)] mb-14">
          Our Forever
        </h2>

        <div className="flex justify-center items-start gap-6 md:gap-16">
          {units.map((unit, i) => (
            <div key={unit.label} className="countdown-item flex flex-col items-center">
              <span className="font-serif text-5xl md:text-8xl text-gold-foil leading-none tabular-nums">
                {String(unit.value).padStart(2, "0")}
              </span>
              <span className="font-sans text-[10px] md:text-xs tracking-[0.3em] uppercase text-[var(--soft-charcoal)] mt-3">
                {unit.label}
              </span>
            </div>
          ))}
        </div>

        <div className="mt-14 flex items-center gap-4 justify-center">
          <div className="h-px w-16 bg-[var(--warm-gold)]/40" />
          <p className="font-serif text-lg italic text-[var(--soft-charcoal)]">21st November 2025</p>
          <div className="h-px w-16 bg-[var(--warm-gold)]/40" />
        </div>

      </div>
    </section>
  );
}
