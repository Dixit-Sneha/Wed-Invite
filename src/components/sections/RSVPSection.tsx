"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const TRAVEL_OPTIONS = [
  { id: "own-vehicle", label: "Own Vehicle", icon: "🚗" },
  { id: "train",       label: "Train",        icon: "🚂" },
  { id: "flight",      label: "Flight",       icon: "✈️" },
  { id: "bus",         label: "Bus",          icon: "🚌" },
];

export function RSVPSection() {
  const containerRef = useRef<HTMLElement>(null);
  const formRef = useRef<HTMLFormElement>(null);

  const [status, setStatus] = useState<"idle" | "submitting" | "success">("idle");
  const [travel, setTravel] = useState<string>("");

  useGSAP(() => {
    gsap.from(".rsvp-el", {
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

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("submitting");
    setTimeout(() => {
      setStatus("success");
      formRef.current?.reset();
      setTravel("");
    }, 1500);
  };

  return (
    <section id="rsvp" ref={containerRef} className="py-28 md:py-44 bg-[var(--champagne-beige)] relative overflow-hidden border-t border-[var(--warm-gold)]/20">

      <div className="absolute inset-0 opacity-[0.03] bg-[url('https://www.transparenttextures.com/patterns/cream-paper.png')]" />

      <div className="max-w-3xl mx-auto px-4 md:px-8 relative z-10">

        <div className="text-center mb-16">
          <p className="font-sans text-xs tracking-[0.5em] uppercase text-[var(--dusty-rose)] mb-4 rsvp-el">You're Invited</p>
          <h2 className="font-serif text-5xl md:text-7xl italic text-[var(--charcoal)] mb-6 rsvp-el">RSVP</h2>
          <div className="ornate-divider rsvp-el" />
          <p className="font-sans text-xs tracking-[0.3em] uppercase text-[var(--soft-charcoal)] mt-6 rsvp-el">
            Kindly respond by 1st November
          </p>
        </div>

        {/* Card */}
        <div className="rsvp-el bg-[var(--ivory)] border border-[var(--warm-gold)]/40 p-1.5 shadow-xl shadow-[var(--warm-gold)]/10 rounded-t-[3.5rem] rounded-b-xl">
          <div className="border border-[var(--warm-gold)]/20 rounded-t-[3.2rem] rounded-b-lg p-8 md:p-12">

            {status === "success" ? (
              <div className="text-center py-20">
                <div className="w-20 h-20 mx-auto border-2 border-[var(--warm-gold)] rounded-full flex items-center justify-center mb-8">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--warm-gold)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </div>
                <h3 className="font-serif text-3xl md:text-4xl italic text-[var(--charcoal)] mb-3">Thank You!</h3>
                <p className="font-serif text-lg italic text-[var(--soft-charcoal)]">We can't wait to celebrate with you.</p>
                <button
                  onClick={() => setStatus("idle")}
                  className="mt-8 font-sans text-xs tracking-widest uppercase text-[var(--warm-gold)] hover:text-[var(--charcoal)] transition-colors"
                >
                  Submit Another →
                </button>
              </div>
            ) : (
              <form ref={formRef} onSubmit={handleSubmit} className="space-y-10">

                {/* Name */}
                <div>
                  <label className="block font-sans text-[10px] tracking-[0.3em] uppercase text-[var(--warm-gold)] mb-3">
                    Full Name(s)
                  </label>
                  <input
                    required
                    type="text"
                    placeholder="Mr. & Mrs. Sharma"
                    className="w-full bg-transparent border-b border-[var(--warm-gold)]/40 py-3 text-[var(--charcoal)] placeholder:text-[var(--soft-charcoal)]/50 focus:outline-none focus:border-[var(--warm-gold)] transition-colors font-serif text-xl"
                  />
                </div>

                {/* Attendance + Guests */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <label className="block font-sans text-[10px] tracking-[0.3em] uppercase text-[var(--warm-gold)] mb-3">
                      Will you attend?
                    </label>
                    <select
                      required
                      className="w-full bg-transparent border-b border-[var(--warm-gold)]/40 py-3 text-[var(--charcoal)] focus:outline-none focus:border-[var(--warm-gold)] transition-colors font-serif text-xl appearance-none cursor-pointer"
                    >
                      <option value="">Please select…</option>
                      <option value="yes">Joyfully Accepts 🎉</option>
                      <option value="no">Regretfully Declines</option>
                    </select>
                  </div>

                  <div>
                    <label className="block font-sans text-[10px] tracking-[0.3em] uppercase text-[var(--warm-gold)] mb-3">
                      Number of Guests
                    </label>
                    <select
                      required
                      className="w-full bg-transparent border-b border-[var(--warm-gold)]/40 py-3 text-[var(--charcoal)] focus:outline-none focus:border-[var(--warm-gold)] transition-colors font-serif text-xl appearance-none cursor-pointer"
                    >
                      {["1", "2", "3", "4", "5+"].map((n) => (
                        <option key={n} value={n}>{n}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* ── Travel Mode MCQ ── */}
                <div>
                  <label className="block font-sans text-[10px] tracking-[0.3em] uppercase text-[var(--warm-gold)] mb-5">
                    How are you travelling?
                  </label>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    {TRAVEL_OPTIONS.map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setTravel(opt.id)}
                        className={`flex flex-col items-center gap-2 py-4 px-2 border text-center transition-all duration-300 rounded-sm cursor-pointer ${
                          travel === opt.id
                            ? "border-[var(--warm-gold)] bg-[var(--warm-gold)]/10 text-[var(--charcoal)] shadow-md"
                            : "border-[var(--warm-gold)]/30 text-[var(--soft-charcoal)] hover:border-[var(--warm-gold)]/60"
                        }`}
                      >
                        <span className="text-2xl">{opt.icon}</span>
                        <span className="font-sans text-[10px] tracking-[0.2em] uppercase">{opt.label}</span>
                      </button>
                    ))}
                  </div>
                  {/* Hidden input so the value is part of form */}
                  <input type="hidden" name="travel" value={travel} />
                </div>

                {/* Message */}
                <div>
                  <label className="block font-sans text-[10px] tracking-[0.3em] uppercase text-[var(--warm-gold)] mb-3">
                    Leave a Message (Optional)
                  </label>
                  <textarea
                    rows={3}
                    placeholder="So excited for the big day!"
                    className="w-full bg-transparent border-b border-[var(--warm-gold)]/40 py-3 text-[var(--charcoal)] placeholder:text-[var(--soft-charcoal)]/50 focus:outline-none focus:border-[var(--warm-gold)] transition-colors font-serif text-xl resize-none"
                  />
                </div>

                {/* Submit */}
                <div className="pt-4 flex justify-center">
                  <button
                    type="submit"
                    disabled={status === "submitting"}
                    className="relative overflow-hidden bg-[var(--warm-gold)] text-[var(--ivory)] font-sans text-xs tracking-[0.4em] uppercase py-4 px-14 hover:bg-[var(--charcoal)] transition-colors duration-500 disabled:opacity-60 rounded-sm group"
                  >
                    {status === "submitting" ? (
                      <span className="flex items-center gap-2">
                        <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                        </svg>
                        Sending…
                      </span>
                    ) : "Send RSVP"}
                  </button>
                </div>

              </form>
            )}

          </div>
        </div>

      </div>
    </section>
  );
}
