import ScrollReveal from '../ScrollReveal';
import FloatingParticles from '../FloatingParticles';
import weddingData from '@/data/weddingData.json';
import { generateWeddingIcs } from '@/lib/calendar';

export default function WeddingSection() {
  const e = weddingData.events.find((ev) => ev.id === 'wedding')!;
  const icsContent = generateWeddingIcs({
    title: weddingData.meta.title,
    description: weddingData.meta.description,
    location: weddingData.venue.address,
    startISO: weddingData.couple.weddingDateISO,
  });
  const icsHref = `data:text/calendar;charset=utf-8,${encodeURIComponent(icsContent)}`;

  return (
    <section
      className="relative w-full min-h-screen flex items-center justify-center px-6 pt-24 pb-28 overflow-hidden"
      style={{
        background: 'radial-gradient(ellipse at bottom center, #4a0e1a 0%, #2c0a10 40%, #1a0508 100%)',
      }}
    >
      {/* Rose petals */}
      <FloatingParticles variant="petal-rose" count={30} />

      {/* Mandap arch glow */}
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[500px] h-[300px] opacity-20 pointer-events-none"
        style={{
          background: `radial-gradient(ellipse at bottom, ${e.theme.primary} 0%, transparent 70%)`,
          filter: 'blur(40px)',
        }}
        aria-hidden
      />

      {/* Arch motif */}
      <div
        className="absolute bottom-0 left-1/2 h-[300px] w-[460px] -translate-x-1/2 opacity-20 pointer-events-none"
        style={{
          borderTop: `1px solid ${e.theme.secondary}`,
          borderLeft: `1px solid ${e.theme.secondary}`,
          borderRight: `1px solid ${e.theme.secondary}`,
          borderRadius: '230px 230px 0 0',
        }}
        aria-hidden
      />

      <ScrollReveal className="relative z-10 w-full max-w-lg mx-auto">
        <div className="text-center mb-8">
          <div className="text-[10px] tracking-[0.4em] uppercase" style={{ color: e.theme.secondary, opacity: 0.7 }}>
            {e.date}
          </div>
        </div>

        {/* Cream card with maroon accents */}
        <div
          className="relative mx-auto text-center px-10 py-14"
          style={{
            background: 'linear-gradient(160deg, #f8f0dc, #efe3c2)',
            border: `1.5px solid rgba(139,30,43,0.4)`,
            borderRadius: '50% / 10%',
            boxShadow: '0 30px 80px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.5)',
          }}
        >
          {/* Floral top */}
          <div className="absolute -top-10 right-4">
            <FloralDecoration color={e.theme.primary} />
          </div>
          <div className="absolute -top-7 left-5">
            <FloralDecoration color={e.theme.secondary} small />
          </div>

          {/* Diya flame SVG */}
          <div className="mb-3">
            <svg viewBox="0 0 40 50" className="w-8 h-10 mx-auto" fill="none">
              <ellipse cx="20" cy="42" rx="14" ry="5" fill={e.theme.secondary} opacity="0.7" />
              <path d="M20 38 C18 30 14 22 20 10 C26 22 22 30 20 38Z" fill="#E9A93B" opacity="0.9" />
              <path d="M20 38 C19 32 17 26 20 18 C23 26 21 32 20 38Z" fill="#fff" opacity="0.6" />
            </svg>
          </div>

          <div className="text-[10px] tracking-[0.4em] uppercase mb-3" style={{ color: e.theme.accentText }}>
            ॐ श्री गणेशाय नम:
          </div>
          <h2
            className="font-display text-[clamp(42px,10vw,72px)] leading-none mb-3"
            style={{ color: e.theme.accentText }}
          >
            {e.name}
          </h2>
          <p className="font-display italic text-lg mb-5" style={{ color: e.theme.primary }}>
            {e.tagline}
          </p>
          <div
            className="h-px max-w-[120px] mx-auto mb-5"
            style={{ background: `linear-gradient(90deg, transparent, ${e.theme.primary}, transparent)` }}
          />
          <p className="text-sm leading-relaxed mb-6" style={{ color: e.theme.accentText, opacity: 0.8 }}>
            {e.description}
          </p>
          <div className="text-[11px] tracking-[0.25em] uppercase mb-6" style={{ color: e.theme.accentText, opacity: 0.7 }}>
            {e.venue}
          </div>
          <div className="flex items-center justify-center gap-6">
            <span className="text-[11px] tracking-[0.2em] uppercase" style={{ color: e.theme.accentText }}>{e.time}</span>
            <span className="w-px h-3" style={{ background: e.theme.primary }} />
            <a
              href={e.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block text-[11px] tracking-[0.2em] uppercase pb-0.5 transition-opacity hover:opacity-70"
              style={{ color: e.theme.accentText, borderBottom: `1px solid ${e.theme.primary}` }}
            >
              See the route
            </a>
            <span className="w-px h-3" style={{ background: e.theme.primary }} />
            <a
              href={icsHref}
              download="wedding-invite.ics"
              className="inline-block text-[11px] tracking-[0.2em] uppercase pb-0.5 transition-opacity hover:opacity-70"
              style={{ color: e.theme.accentText, borderBottom: `1px solid ${e.theme.primary}` }}
            >
              Add to calendar
            </a>
          </div>

          {e.wardrobe && e.wardrobe.guests && (
            <div className="mt-8 pt-8 border-t" style={{ borderColor: 'rgba(90,15,24,0.15)' }}>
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
              className="rounded-full border px-4 py-1.5 text-[10px] tracking-wide text-gold-light"
              style={{ borderColor: 'rgba(217,188,139,0.3)' }}
            >
              {d}
            </span>
          ))}
        </div>
      </ScrollReveal>
    </section>
  );
}

function FloralDecoration({ color, small }: { color: string; small?: boolean }) {
  const size = small ? 50 : 70;
  return (
    <svg viewBox="0 0 60 60" width={size} height={size} fill="none">
      <circle cx="30" cy="30" r="8" fill={color} opacity="0.7" />
      {[0, 60, 120, 180, 240, 300].map((angle, i) => (
        <ellipse
          key={i}
          cx="30" cy="14" rx="5" ry="10"
          fill={color} opacity="0.5"
          transform={`rotate(${angle} 30 30)`}
        />
      ))}
      <path d="M15 45 C20 35 25 30 30 28" stroke={color} strokeWidth="1" fill="none" opacity="0.6" />
      <circle cx="10" cy="50" r="2" fill={color} opacity="0.5" />
    </svg>
  );
}
