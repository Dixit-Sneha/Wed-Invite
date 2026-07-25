"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface Wish { name: string; message: string; timestamp: string; }

const SAMPLE_WISHES: Wish[] = [
  { name: "Rahul & Priya Sharma", message: "Wishing you both a lifetime of love, laughter, and happiness together! 💫", timestamp: "Just now" },
  { name: "The Verma Family", message: "May your journey together be filled with endless joy and beautiful memories.", timestamp: "2 min ago" },
  { name: "Anjali Singh", message: "Congratulations Tarun bhai and Shreya didi! So happy for you both! 🌸", timestamp: "5 min ago" },
];

export function GuestWishesSection() {
  const containerRef = useRef<HTMLElement>(null);
  const formRef = useRef<HTMLFormElement>(null);

  const [wishes, setWishes] = useState<Wish[]>(SAMPLE_WISHES);
  const [status, setStatus] = useState<"idle" | "submitting" | "done">("idle");

  useGSAP(() => {
    gsap.from(".wish-el", {
      y: 40,
      opacity: 0,
      duration: 1,
      stagger: 0.1,
      ease: "power3.out",
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top 70%",
      }
    });
  }, { scope: containerRef });

  const handleWish = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("submitting");
    const fd = new FormData(e.currentTarget);
    setTimeout(() => {
      const newWish: Wish = {
        name: (fd.get("wname") as string) || "Anonymous Guest",
        message: (fd.get("wmessage") as string) || "",
        timestamp: "Just now",
      };
      setWishes((prev) => [newWish, ...prev]);
      formRef.current?.reset();
      setStatus("done");
      setTimeout(() => setStatus("idle"), 3000);
    }, 1000);
  };

  return (
    <section ref={containerRef} className="py-28 md:py-44 bg-[var(--ivory)] relative overflow-hidden border-t border-[var(--warm-gold)]/20">

      <div className="absolute inset-0 opacity-[0.02] bg-[url('https://www.transparenttextures.com/patterns/cream-paper.png')]" />

      <div className="max-w-3xl mx-auto px-4 md:px-8 relative z-10">

        <div className="text-center mb-16">
          <p className="font-sans text-xs tracking-[0.5em] uppercase text-[var(--dusty-rose)] mb-4 wish-el">Digital Guestbook</p>
          <h2 className="font-serif text-5xl md:text-7xl italic text-[var(--charcoal)] mb-6 wish-el">Guest Wishes</h2>
          <div className="ornate-divider wish-el" />
        </div>

        {/* Submit form */}
        <form ref={formRef} onSubmit={handleWish} className="wish-el bg-[var(--champagne-beige)] border border-[var(--warm-gold)]/40 p-8 md:p-10 mb-12 rounded-t-2xl rounded-b-md shadow-sm">
          <h3 className="font-serif text-2xl italic text-[var(--charcoal)] mb-8">Leave Your Blessing ✨</h3>
          <div className="space-y-6">
            <div>
              <label className="block font-sans text-[10px] tracking-[0.3em] uppercase text-[var(--warm-gold)] mb-3">Your Name</label>
              <input
                required
                name="wname"
                type="text"
                placeholder="Rahul & Priya Sharma"
                className="w-full bg-transparent border-b border-[var(--warm-gold)]/40 py-2.5 text-[var(--charcoal)] placeholder:text-[var(--soft-charcoal)]/50 focus:outline-none focus:border-[var(--warm-gold)] transition-colors font-serif text-lg"
              />
            </div>
            <div>
              <label className="block font-sans text-[10px] tracking-[0.3em] uppercase text-[var(--warm-gold)] mb-3">Your Wish</label>
              <textarea
                required
                name="wmessage"
                rows={3}
                placeholder="Wishing you a lifetime of love and happiness…"
                className="w-full bg-transparent border-b border-[var(--warm-gold)]/40 py-2.5 text-[var(--charcoal)] placeholder:text-[var(--soft-charcoal)]/50 focus:outline-none focus:border-[var(--warm-gold)] transition-colors font-serif text-lg resize-none"
              />
            </div>
            <div className="flex items-center gap-4">
              <button
                type="submit"
                disabled={status === "submitting"}
                className="bg-[var(--warm-gold)] text-[var(--ivory)] font-sans text-[10px] tracking-[0.4em] uppercase py-3 px-8 hover:bg-[var(--charcoal)] transition-colors duration-400 disabled:opacity-60 rounded-sm"
              >
                {status === "submitting" ? "Sending…" : "Send Wish 🌸"}
              </button>
              {status === "done" && (
                <span className="font-serif italic text-[var(--sage-green)] text-lg">Thank you! 💛</span>
              )}
            </div>
          </div>
        </form>

        {/* Wishes feed */}
        <div className="space-y-6">
          {wishes.map((wish, i) => (
            <div key={i} className="wish-el bg-[var(--champagne-beige)] border border-[var(--warm-gold)]/30 p-6 md:p-8 rounded-t-xl rounded-b-md shadow-sm">
              <div className="flex items-start justify-between mb-3">
                <h4 className="font-serif text-xl italic text-[var(--charcoal)]">{wish.name}</h4>
                <span className="font-sans text-[10px] tracking-widest uppercase text-[var(--soft-charcoal)]/60 ml-4 flex-shrink-0">{wish.timestamp}</span>
              </div>
              <p className="font-serif text-lg italic text-[var(--soft-charcoal)] leading-relaxed">"{wish.message}"</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
