import FloatingParticles from '../FloatingParticles';
import ScrollReveal from '../ScrollReveal';
import weddingData from '@/data/weddingData.json';

export default function HaldiSection() {
  const e = weddingData.events.find((ev) => ev.id === 'haldi')!;

  return (
    <section
      id="events"
      className="relative w-full min-h-screen flex items-center justify-center px-6 pt-24 pb-28 overflow-hidden"
      style={{ background: 'linear-gradient(160deg, #1A6B5C 0%, #0f4a3d 60%, #1A6B5C 100%)' }}
    >
      {/* Damask pattern */}
      <DamaskOverlay />
      <FloatingParticles variant="petal-marigold" count={24} />

      <ScrollReveal className="relative z-10 w-full max-w-lg mx-auto">
        {/* Eyebrow label */}
        <div className="text-center mb-8">
          <div className="text-[10px] tracking-[0.4em] uppercase text-gold-light/70">
            {e.date}
          </div>
        </div>

        {/* Oval cream card — like reference site */}
        <div
          className="relative mx-auto text-center px-10 py-14"
          style={{
            background: 'linear-gradient(160deg, #f8f0dc, #efe3c2)',
            border: '1.5px solid rgba(185,143,81,0.45)',
            borderRadius: '50% / 10%',
            boxShadow: '0 30px 80px rgba(0,0,0,0.25), inset 0 1px 0 rgba(255,255,255,0.5)',
          }}
        >
          {/* Floral top decoration */}
          <div className="absolute -top-10 right-4">
            <FloralDecoration color="#E9A93B" />
          </div>
          <div className="absolute -top-8 left-8">
            <FloralDecoration color="#F4C97A" small />
          </div>

          {/* Content */}
          <div className="text-[10px] tracking-[0.4em] uppercase mb-3" style={{ color: e.theme.accentText }}>
            ॐ श्री गणेशाय नम:
          </div>
          <h2
            className="font-display text-[clamp(42px,10vw,72px)] leading-none mb-3"
            style={{ color: e.theme.accentText }}
          >
            {e.name}
          </h2>
          <p
            className="font-display italic text-lg mb-5"
            style={{ color: e.theme.primary }}
          >
            {e.tagline}
          </p>
          <div className="h-px max-w-[120px] mx-auto mb-5" style={{ background: `linear-gradient(90deg, transparent, ${e.theme.primary}, transparent)` }} />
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
              style={{
                color: e.theme.accentText,
                borderBottom: `1px solid ${e.theme.primary}`,
              }}
            >
              See the route
            </a>
          </div>

          {e.wardrobe && e.wardrobe.guests && (
            <div className="mt-8 pt-8 border-t" style={{ borderColor: 'rgba(185,143,81,0.2)' }}>
              <div className="text-[10px] tracking-[0.4em] uppercase mb-4" style={{ color: e.theme.accentText }}>Wardrobe Planner</div>
              <div className="text-[11px] tracking-wide">
                <div style={{ color: e.theme.primary }}>{e.wardrobe.guests}</div>
              </div>
            </div>
          )}
        </div>


        {/* Decor tags */}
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

function DamaskOverlay() {
  return (
    <div
      className="absolute inset-0 opacity-[0.07] pointer-events-none"
      style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='80' viewBox='0 0 80 80'%3E%3Cg fill='none' stroke='%23ffffff' stroke-width='0.5'%3E%3Cellipse cx='40' cy='40' rx='16' ry='22'/%3E%3Ccircle cx='40' cy='40' r='3'/%3E%3Ccircle cx='8' cy='40' r='2'/%3E%3Ccircle cx='72' cy='40' r='2'/%3E%3Ccircle cx='40' cy='8' r='2'/%3E%3Ccircle cx='40' cy='72' r='2'/%3E%3C/g%3E%3C/svg%3E")`,
        backgroundSize: '80px 80px',
      }}
      aria-hidden
    />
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
      <path d="M10 50 C15 42 20 38 26 35" stroke={color} strokeWidth="1" fill="none" opacity="0.4" />
      <circle cx="10" cy="50" r="2" fill={color} opacity="0.5" />
    </svg>
  );
}
