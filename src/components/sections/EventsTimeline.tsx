"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import eventsData from "../../../data/events.json";

gsap.registerPlugin(ScrollTrigger);

export function EventsTimeline() {
  const containerRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    eventsData.forEach((day, di) => {
      const selector = `.event-day-${di}`;
      const cards = document.querySelectorAll(`${selector} .event-card`);
      const line = document.querySelector(`${selector} .timeline-line`);

      if (line) {
        gsap.from(line, {
          scaleY: 0,
          transformOrigin: "top center",
          ease: "none",
          scrollTrigger: {
            trigger: selector,
            start: "top 60%",
            end: "bottom 60%",
            scrub: 0.5,
          }
        });
      }

      gsap.from(cards, {
        y: 40,
        opacity: 0,
        duration: 0.9,
        stagger: 0.25,
        ease: "power2.out",
        scrollTrigger: {
          trigger: selector,
          start: "top 70%",
        }
      });
    });
  }, { scope: containerRef });

  return (
    <section ref={containerRef} className="py-28 md:py-44 bg-[var(--champagne-beige)] relative overflow-hidden">

      <div className="absolute inset-0 opacity-[0.02] bg-[url('https://www.transparenttextures.com/patterns/cream-paper.png')]" />

      <div className="max-w-4xl mx-auto px-4 md:px-8 relative z-10">

        <div className="text-center mb-24">
          <p className="font-sans text-xs tracking-[0.5em] uppercase text-[var(--sage-green)] mb-4">Two Days</p>
          <h2 className="font-serif text-5xl md:text-7xl italic text-[var(--charcoal)] mb-6">Celebrations</h2>
          <div className="ornate-divider" />
        </div>

        <div className="space-y-32">
          {eventsData.map((day, di) => (
            <div key={day.date} className={`event-day event-day-${di} relative`}>

              {/* Day label */}
              <div className="text-center mb-16 relative z-10">
                <span className="inline-block bg-[var(--champagne-beige)] border border-[var(--warm-gold)] px-8 py-2.5 font-serif text-2xl md:text-3xl text-[var(--warm-gold)] italic shadow-sm">
                  {day.displayDate}
                </span>
              </div>

              {/* Timeline line */}
              <div className="absolute left-4 md:left-1/2 top-16 bottom-0 w-px bg-[var(--warm-gold)]/20 -translate-x-1/2 origin-top" />
              <div className={`timeline-line absolute left-4 md:left-1/2 top-16 bottom-0 w-px bg-gradient-to-b from-[var(--warm-gold)] to-[var(--dusty-rose)]/50 -translate-x-1/2 origin-top`} />

              <div className="space-y-12">
                {day.events.map((event, index) => {
                  const isEven = index % 2 === 0;
                  return (
                    <div
                      key={event.title}
                      className={`event-card relative flex flex-col md:flex-row items-start md:items-center gap-6 ${!isEven ? "md:flex-row-reverse" : ""}`}
                    >
                      {/* Dot */}
                      <div className="absolute left-4 md:left-1/2 top-6 md:top-1/2 w-4 h-4 rounded-full bg-[var(--ivory)] border-2 border-[var(--warm-gold)] -translate-x-1/2 md:-translate-y-1/2 shadow-[0_0_0_3px_var(--champagne-beige)] z-10" />

                      <div className="hidden md:block w-1/2 flex-shrink-0" />

                      {/* Card */}
                      <div className={`flex-1 pl-12 md:pl-0 ${!isEven ? "md:pr-12" : "md:pl-12"}`}>
                        <div className="bg-[var(--ivory)] border border-[var(--warm-gold)]/30 p-6 md:p-8 shadow-sm hover:shadow-md hover:border-[var(--warm-gold)]/60 transition-all duration-500 rounded-t-2xl rounded-b-md group">
                          <p className="font-sans text-[10px] tracking-[0.4em] uppercase text-[var(--warm-gold)] mb-2">
                            {event.time}
                          </p>
                          <h4 className="font-serif text-2xl md:text-3xl italic text-[var(--charcoal)] mb-3">
                            {event.title}
                          </h4>
                          {event.description && (
                            <p className="font-serif text-base md:text-lg italic text-[var(--soft-charcoal)] mb-4 leading-relaxed">
                              "{event.description}"
                            </p>
                          )}
                          <div className="h-px w-10 bg-[var(--warm-gold)]/40 mb-4" />
                          <div className="flex flex-col gap-1.5 text-xs font-sans tracking-widest uppercase text-[var(--soft-charcoal)]">
                            {event.location && (
                              <span className="flex items-center gap-2">
                                <span className="w-1 h-1 rounded-full bg-[var(--sage-green)]" />
                                {event.location}
                              </span>
                            )}
                            {event.attire && (
                              <span className="flex items-center gap-2">
                                <span className="w-1 h-1 rounded-full bg-[var(--dusty-rose)]" />
                                {event.attire}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
