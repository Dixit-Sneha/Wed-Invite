"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import weddingData from "../../../data/wedding.json";

gsap.registerPlugin(ScrollTrigger);

export function StorySection() {
  const containerRef = useRef<HTMLElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.fromTo(lineRef.current,
      { scaleY: 0 },
      {
        scaleY: 1,
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top center",
          end: "bottom center",
          scrub: true,
        }
      }
    );

    gsap.utils.toArray<HTMLElement>(".story-node").forEach((node) => {
      gsap.from(node, {
        opacity: 0,
        y: 50,
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: node,
          start: "top 80%",
        }
      });
    });
  }, { scope: containerRef });

  return (
    <section ref={containerRef} className="py-28 md:py-44 bg-[var(--champagne-beige)] relative overflow-hidden">

      {/* Subtle paper texture */}
      <div className="absolute inset-0 opacity-[0.03] bg-[url('https://www.transparenttextures.com/patterns/cream-paper.png')]" />

      <div className="max-w-4xl mx-auto px-4 md:px-8 relative z-10">

        <div className="text-center mb-24 md:mb-36">
          <p className="font-sans text-xs tracking-[0.5em] uppercase text-[var(--sage-green)] mb-4">Chapter by Chapter</p>
          <h2 className="font-serif text-5xl md:text-7xl italic text-[var(--charcoal)] mb-6">Our Story</h2>
          <div className="ornate-divider" />
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Background line (faint) */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-[var(--warm-gold)]/20 -translate-x-1/2" />
          {/* Animated foreground line */}
          <div
            ref={lineRef}
            className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-[var(--warm-gold)] via-[var(--dusty-rose)] to-[var(--warm-gold)] -translate-x-1/2 origin-top"
          />

          <div className="space-y-20 md:space-y-32">
            {weddingData.story.map((chapter, index) => {
              const isEven = index % 2 === 0;
              return (
                <div
                  key={chapter.chapter}
                  className={`story-node relative flex items-center ${isEven ? "md:flex-row-reverse" : "md:flex-row"}`}
                >
                  {/* Timeline dot */}
                  <div className="absolute left-4 md:left-1/2 w-5 h-5 rounded-full bg-[var(--ivory)] border-2 border-[var(--warm-gold)] -translate-x-1/2 shadow-[0_0_0_4px_var(--champagne-beige)] z-10" />

                  {/* Spacer */}
                  <div className="hidden md:block w-1/2" />

                  {/* Content */}
                  <div className={`w-full md:w-1/2 pl-12 md:pl-0 ${isEven ? "md:pr-16 md:text-right" : "md:pl-16 text-left"}`}>
                    <span className="font-sans text-[10px] tracking-[0.4em] uppercase text-[var(--sage-green)] mb-3 block">
                      Chapter {chapter.chapter}
                    </span>
                    <h3 className="font-serif text-2xl md:text-4xl italic text-[var(--charcoal)] mb-4 leading-snug">
                      {chapter.title}
                    </h3>
                    <div className={`h-px w-12 bg-[var(--warm-gold)]/50 mb-4 ${isEven ? "md:ml-auto" : ""}`} />
                    <p className="font-serif text-lg md:text-xl text-[var(--soft-charcoal)] leading-relaxed italic">
                      "{chapter.text}"
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
