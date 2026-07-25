"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

// ─── SVG Shapes ───────────────────────────────────────────────────────────────

const Petal = ({ color = "var(--dusty-rose)" }) => (
  <svg width="18" height="22" viewBox="0 0 18 22" fill="none">
    <path
      d="M9 0C9 0 18 7 16 14C14 20 4 22 2 16C0 10 9 0 9 0Z"
      fill={color}
      fillOpacity="0.6"
    />
  </svg>
);

const Marigold = ({ color = "var(--warm-gold)" }) => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
    <circle cx="12" cy="12" r="4" fill={color} />
    {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
      <ellipse
        key={angle}
        cx="12"
        cy="12"
        rx="2.5"
        ry="6"
        fill={color}
        fillOpacity="0.7"
        transform={`rotate(${angle} 12 12) translate(0 -5)`}
      />
    ))}
  </svg>
);

const Butterfly = ({ color1 = "var(--dusty-rose)", color2 = "var(--muted-lavender)" }: { color1?: string; color2?: string }) => (
  <svg width="36" height="28" viewBox="0 0 36 28" fill="none">
    {/* Left wings */}
    <path d="M18 14 C10 8 0 4 2 14 C4 22 14 18 18 14Z" fill={color1} fillOpacity="0.75" />
    <path d="M18 14 C12 16 4 22 8 26 C12 30 18 20 18 14Z" fill={color2} fillOpacity="0.65" />
    {/* Right wings */}
    <path d="M18 14 C26 8 36 4 34 14 C32 22 22 18 18 14Z" fill={color1} fillOpacity="0.75" />
    <path d="M18 14 C24 16 32 22 28 26 C24 30 18 20 18 14Z" fill={color2} fillOpacity="0.65" />
    {/* Body */}
    <ellipse cx="18" cy="14" rx="1.5" ry="6" fill="var(--charcoal)" fillOpacity="0.4" />
    {/* Antennae */}
    <line x1="17" y1="8" x2="13" y2="3" stroke="var(--charcoal)" strokeOpacity="0.4" strokeWidth="0.8" />
    <circle cx="13" cy="3" r="1" fill="var(--charcoal)" fillOpacity="0.4" />
    <line x1="19" y1="8" x2="23" y2="3" stroke="var(--charcoal)" strokeOpacity="0.4" strokeWidth="0.8" />
    <circle cx="23" cy="3" r="1" fill="var(--charcoal)" fillOpacity="0.4" />
  </svg>
);

// ─── Particle types ────────────────────────────────────────────────────────────

type ParticleKind = "petal-rose" | "petal-peach" | "petal-lavender" | "marigold" | "butterfly";

interface Particle {
  id: number;
  kind: ParticleKind;
  startX: number;     // % of viewport width
  delay: number;      // seconds
  duration: number;   // seconds
  size: number;       // scale factor
  wobble: number;     // horizontal amplitude px
}

function makeParticles(count: number): Particle[] {
  const kinds: ParticleKind[] = ["petal-rose", "petal-peach", "petal-lavender", "marigold", "butterfly"];
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    kind: kinds[Math.floor(Math.random() * kinds.length)],
    startX: Math.random() * 95 + 2.5,
    delay: Math.random() * 20,
    duration: 10 + Math.random() * 18,
    size: 0.6 + Math.random() * 0.9,
    wobble: 40 + Math.random() * 80,
  }));
}

const PARTICLES = makeParticles(32);

// ─── Individual animated particle ─────────────────────────────────────────────

function FloatingParticle({ p }: { p: Particle }) {
  const elRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = elRef.current;
    if (!el) return;

    const vw = window.innerWidth;
    const vh = window.innerHeight;

    // Set initial position above the viewport
    gsap.set(el, {
      x: (p.startX / 100) * vw,
      y: -60,
      rotation: Math.random() * 360,
      opacity: 0,
      scale: p.size,
    });

    const isButterfly = p.kind === "butterfly";

    // Wing-flap animation for butterflies
    let flapTl: gsap.core.Tween | null = null;
    if (isButterfly) {
      flapTl = gsap.to(el.querySelector(".butterfly-inner"), {
        scaleX: 0.4,
        duration: 0.25,
        yoyo: true,
        repeat: -1,
        ease: "sine.inOut",
      });
    }

    // Main fall / drift animation
    const tl = gsap.timeline({
      delay: p.delay,
      repeat: -1,
      repeatDelay: Math.random() * 5,
      onRepeat: () => {
        // Reset to a new random start position on each loop
        gsap.set(el, { x: Math.random() * vw, y: -60 });
      },
    });

    tl.to(el, {
      y: vh + 80,
      duration: p.duration,
      ease: isButterfly ? "none" : "power1.in",
      opacity: 1,
      onStart: () => gsap.to(el, { opacity: 0.85, duration: 1.5 }),
      onComplete: () => gsap.to(el, { opacity: 0, duration: 1 }),
    });

    // Horizontal wobble / drift
    if (isButterfly) {
      // Butterflies follow a sine-wave path
      gsap.to(el, {
        x: `+=${p.wobble}`,
        duration: p.duration / 3,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
        delay: p.delay,
      });
    } else {
      // Petals / marigolds drift gently
      gsap.to(el, {
        x: `+=${p.wobble}`,
        rotation: `+=${Math.random() > 0.5 ? 360 : -360}`,
        duration: p.duration,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
        delay: p.delay,
      });
    }

    return () => {
      tl.kill();
      flapTl?.kill();
    };
  }, [p]);

  const renderShape = () => {
    switch (p.kind) {
      case "petal-rose":    return <Petal color="var(--dusty-rose)" />;
      case "petal-peach":   return <Petal color="var(--soft-peach)" />;
      case "petal-lavender":return <Petal color="var(--muted-lavender)" />;
      case "marigold":      return <Marigold color="var(--warm-gold)" />;
      case "butterfly":
        return (
          <div className="butterfly-inner" style={{ display: "inline-block" }}>
            <Butterfly
              color1={Math.random() > 0.5 ? "var(--dusty-rose)" : "var(--muted-lavender)"}
              color2={Math.random() > 0.5 ? "var(--soft-peach)" : "var(--sage-green)"}
            />
          </div>
        );
    }
  };

  return (
    <div
      ref={elRef}
      className="fixed top-0 left-0 z-[45] pointer-events-none will-change-transform"
      style={{ opacity: 0 }}
    >
      {renderShape()}
    </div>
  );
}

// ─── Main export ───────────────────────────────────────────────────────────────

export function FloralAnimation() {
  return (
    <>
      {PARTICLES.map((p) => (
        <FloatingParticle key={p.id} p={p} />
      ))}
    </>
  );
}
