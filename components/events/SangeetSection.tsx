import ScrollReveal from '../ScrollReveal';
import FloatingParticles from '../FloatingParticles';
import weddingData from '@/data/weddingData.json';

export default function SangeetSection() {
  const e = weddingData.events.find((ev) => ev.id === 'sangeet')!;

  return (
    <section
      className="relative w-full min-h-screen flex items-center justify-center px-6 pt-24 pb-28 overflow-hidden"
      style={{ background: e.theme.background }}
    >
      {/* Moving spotlights */}
      <div
        className="pointer-events-none absolute -top-1/3 left-1/4 h-[140%] w-48 opacity-[0.12] blur-3xl"
        style={{ background: 'linear-gradient(180deg, #fff, transparent)', animation: 'sweepA 9s ease-in-out infinite' }}
      />
      <div
        className="pointer-events-none absolute -top-1/3 right-1/4 h-[140%] w-48 opacity-[0.08] blur-3xl"
        style={{ background: 'linear-gradient(180deg, #fff, transparent)', animation: 'sweepB 11s ease-in-out infinite' }}
      />
      <FloatingParticles variant="glitter" count={50} />

      <ScrollReveal className="relative z-10 w-full max-w-lg mx-auto">
        <div className="text-center mb-8">
          <div className="text-[10px] tracking-[0.4em] uppercase" style={{ color: e.theme.secondary, opacity: 0.7 }}>
            {e.date}
          </div>
        </div>

        {/* Dark oval card for Sangeet */}
        <div
          className="relative mx-auto text-center px-10 py-14"
          style={{
            background: 'linear-gradient(160deg, #1e1e1e, #2a2a2a)',
            border: '1.5px solid rgba(201,201,201,0.25)',
            borderRadius: '50% / 10%',
            boxShadow: '0 30px 80px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.05)',
          }}
        >
          {/* Mirror reflection decorations */}
          <div className="absolute -top-8 right-4 opacity-60">
            <svg viewBox="0 0 60 60" width="55" height="55" fill="none">
              {[0, 45, 90, 135].map((angle, i) => (
                <line key={i} x1="30" y1="5" x2="30" y2="20" stroke="#C9C9C9" strokeWidth="1"
                  transform={`rotate(${angle} 30 30)`} />
              ))}
              <circle cx="30" cy="30" r="8" fill="none" stroke="#C9C9C9" strokeWidth="0.8" />
            </svg>
          </div>

          <div className="text-[10px] tracking-[0.4em] uppercase mb-3" style={{ color: e.theme.secondary, opacity: 0.6 }}>
            ॐ श्री गणेशाय नम:
          </div>
          <h2
            className="font-display text-[clamp(42px,10vw,72px)] leading-none mb-3 tracking-wide"
            style={{ color: e.theme.accentText }}
          >
            {e.name}
          </h2>
          <p className="font-display italic text-lg mb-5" style={{ color: e.theme.secondary }}>
            {e.tagline}
          </p>
          <div
            className="h-px max-w-[120px] mx-auto mb-5"
            style={{ background: `linear-gradient(90deg, transparent, ${e.theme.secondary}, transparent)` }}
          />
          <p className="text-sm leading-relaxed mb-6 text-[#c9c9c9]">
            {e.description}
          </p>
          <div className="text-[11px] tracking-[0.25em] uppercase mb-6 text-[#9c9c9c]">
            {e.venue}
          </div>
          <div className="flex items-center justify-center gap-6">
            <span className="text-[11px] tracking-[0.2em] uppercase" style={{ color: e.theme.secondary }}>{e.time}</span>
            <span className="w-px h-3" style={{ background: e.theme.secondary }} />
            <a
              href={e.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block text-[11px] tracking-[0.2em] uppercase pb-0.5 transition-opacity hover:opacity-70 text-[#C9C9C9]"
              style={{ borderBottom: '1px solid rgba(255,255,255,0.3)' }}
            >
              See the route
            </a>
          </div>

          {e.wardrobe && e.wardrobe.guests && (
            <div className="mt-8 pt-8 border-t" style={{ borderColor: 'rgba(237,237,237,0.15)' }}>
              <div className="text-[10px] tracking-[0.4em] uppercase mb-4" style={{ color: e.theme.accentText }}>Wardrobe Planner</div>
              <div className="text-[11px] tracking-wide">
                <div style={{ color: e.theme.primary }}>{e.wardrobe.guests}</div>
              </div>
            </div>
          )}
        </div>

        <div className="mt-8 flex flex-wrap justify-center gap-2">
          {e.decor.map((d) => (
            <span
              key={d}
              className="rounded-full border px-4 py-1.5 text-[10px] text-[#e5e5e5]"
              style={{ borderColor: 'rgba(255,255,255,0.15)' }}
            >
              {d}
            </span>
          ))}
        </div>
      </ScrollReveal>

      <style>{`
        @keyframes sweepA { 0%,100% { transform: translateX(0) rotate(8deg);} 50% { transform: translateX(60px) rotate(-8deg);} }
        @keyframes sweepB { 0%,100% { transform: translateX(0) rotate(-8deg);} 50% { transform: translateX(-60px) rotate(8deg);} }
      `}</style>
    </section>
  );
}
