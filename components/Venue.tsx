'use client';

import ScrollReveal from './ScrollReveal';
import weddingData from '@/data/weddingData.json';

export default function Venue() {
  const { venue } = weddingData;

  return (
    <section
      id="venue"
      className="relative w-full min-h-screen py-24 flex flex-col items-center justify-center overflow-hidden"
      style={{
        background: 'linear-gradient(160deg, #1A6B5C 0%, #0f4a3d 50%, #1a6b5c 100%)',
      }}
    >
      {/* Damask Background */}
      <div
        className="absolute inset-0 opacity-[0.06] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='80' viewBox='0 0 80 80'%3E%3Cg fill='none' stroke='%23ffffff' stroke-width='0.5'%3E%3Cellipse cx='40' cy='40' rx='16' ry='22'/%3E%3Cpath d='M40 18 C30 18 24 26 24 33 C24 26 18 18 8 18'/%3E%3Cpath d='M40 62 C30 62 24 54 24 47 C24 54 18 62 8 62'/%3E%3Cpath d='M40 18 C50 18 56 26 56 33 C56 26 62 18 72 18'/%3E%3Cpath d='M40 62 C50 62 56 54 56 47 C56 54 62 62 72 62'/%3E%3Ccircle cx='40' cy='40' r='3'/%3E%3Ccircle cx='8' cy='40' r='2'/%3E%3Ccircle cx='72' cy='40' r='2'/%3E%3Ccircle cx='40' cy='8' r='2'/%3E%3Ccircle cx='40' cy='72' r='2'/%3E%3C/g%3E%3C/svg%3E")`,
          backgroundSize: '80px 80px',
        }}
        aria-hidden
      />

      {/* Giant "SEE THE ROUTE" typographic background - like reference */}
      <div className="absolute inset-0 flex flex-col items-center justify-center opacity-[0.25] pointer-events-none select-none">
        <div className="font-display text-[clamp(60px,18vw,200px)] leading-[0.8] text-[#f8f0dc] tracking-tight">SEE THE</div>
        <div className="font-display text-[clamp(60px,18vw,200px)] leading-[0.8] text-[#f8f0dc] tracking-tight">ROUTE</div>
      </div>

      <div className="relative z-10 w-full max-w-4xl mx-auto px-6 mt-32">
        <ScrollReveal>
          <div className="text-center mb-12">
            <h2 className="font-display text-[clamp(32px,5vw,48px)] text-[#f8f0dc] mb-4">
              {venue.name}
            </h2>
            <p className="text-sm tracking-widest uppercase text-gold-light/80 mb-6">
              {venue.address}
            </p>
            <a
              href={venue.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 border border-gold-light/40 rounded-full px-8 py-3 text-[11px] tracking-[0.25em] uppercase text-gold-light hover:bg-gold-light/10 transition-colors"
            >
              Open in Maps
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-4 h-4">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
              </svg>
            </a>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.2}>
          <div className="w-full h-[400px] md:h-[500px] rounded-2xl overflow-hidden border-2 border-gold/30 shadow-2xl relative">
            {/* Embedded Map */}
            <iframe
              title={`Map for ${venue.address}`}
              src={venue.mapEmbedUrl}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 grayscale contrast-125 opacity-80 mix-blend-luminosity"
            />
            {/* Teal overlay on map to make it fit theme */}
            <div className="absolute inset-0 bg-teal-dark/30 pointer-events-none" />
          </div>
        </ScrollReveal>


      </div>
    </section>
  );
}
