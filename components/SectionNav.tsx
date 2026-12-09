'use client';

const NAV_ITEMS = [
  { href: '#hero', label: 'Top' },
  { href: '#story', label: 'Story' },
  { href: '#itinerary', label: 'Itinerary' },
  { href: '#events', label: 'Events' },
  { href: '#schedules', label: 'Schedules' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#venue', label: 'Venue' },
  { href: '#rsvp', label: 'RSVP' },
];

export default function SectionNav() {
  return (
    <nav
      aria-label="Wedding sections navigation"
      className="fixed bottom-4 left-1/2 -translate-x-1/2 z-[450] max-w-[94vw] overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden rounded-full border border-gold/40 bg-[#122620]/85 px-2 sm:px-2.5 py-1.5 backdrop-blur-md shadow-xl"
    >
      <ul className="flex items-center gap-0.5 sm:gap-1 whitespace-nowrap">
        {NAV_ITEMS.map((item) => (
          <li key={item.href}>
            <a
              href={item.href}
              className="inline-block rounded-full px-2.5 sm:px-3 py-1.5 text-[9px] sm:text-[10px] font-medium uppercase tracking-[0.14em] sm:tracking-[0.2em] text-gold-light/90 transition-colors hover:bg-gold-light/15 hover:text-white focus:outline-none focus:ring-1 focus:ring-gold-light"
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
