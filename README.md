# Wed Invite

An interactive digital wedding invitation built with Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4, Framer Motion, and Lenis smooth scrolling.

![Wed Invite Hero Preview](docs/screenshots/hero-preview.png)

## Features

- **Animated Envelope Opening (`components/Opening.tsx`)**: Damask backdrop, animated SVG mandala monogram, wax-seal envelope reveal, keyboard navigation (`Escape` / `Enter`), and a `Skip Intro` control.
- **Self-Hosted Editorial Typography (`app/layout.tsx`)**: Offline-safe `@fontsource` font bundles (`Cormorant Garamond`, `Manrope`, and `Great Vibes`), OpenGraph/Twitter metadata, and an inline SVG crest favicon (`app/icon.svg`).
- **Couple, Story & Navigation (`components/Hero.tsx`, `StoryBook.tsx`, `Profile.tsx`, `SectionNav.tsx`)**: Editorial hero, parallax story narrative, groom/bride family introductions driven by `data/weddingData.json`, and a bottom quick-jump navigation bar.
- **Countdown, Itinerary, Schedules & Calendar Export (`components/CoupleCountdown.tsx`, `Timeline.tsx`, `SchedulesTabs.tsx`, `components/events/*`)**: Live wedding countdown (`hooks/useCountdown.ts`), vertical wedding-day itinerary timeline, themed ceremony cards (Haldi, Mehendi, Sangeet, Wedding) with RFC 5545 `.ics` calendar export (`lib/calendar.ts`), and interactive Bride/Groom ceremony schedule tabs.
- **Photo Gallery & Venue (`components/Gallery.tsx`, `components/Venue.tsx`)**: Responsive photo grid with Radix Dialog lightbox and embedded venue map.
- **Hardened RSVP API (`components/RSVP.tsx`, `app/api/rsvp/route.ts`)**: Client form wired to `POST /api/rsvp` with server-side validation (`lib/rsvp.ts`), honeypot anti-spam field, and sliding-window IP rate limiting (`lib/rateLimit.ts`).
- **Production Readiness**: `GET /api/health` endpoint, SEO `robots.ts` and web `manifest.ts`, security response headers in `next.config.js`, and GitHub Actions CI.

## Tech Stack

| Category | Technology |
| --- | --- |
| Framework | Next.js 16 (App Router), React 19, TypeScript |
| Styling & Fonts | Tailwind CSS v4 (`@tailwindcss/postcss`, `tailwind-merge`, `clsx`), `@fontsource/*` |
| Animation & Scroll | Framer Motion, Lenis |
| UI Primitives & Icons | Radix UI (`Dialog`), Lucide React |

## Project Structure

```text
Wed-Invite/
├── .github/workflows/ci.yml   # Lint, typecheck, unit test, and build CI
├── app/
│   ├── api/health/route.ts    # Healthcheck endpoint
│   ├── api/rsvp/route.ts      # Rate-limited, validated RSVP POST endpoint
│   ├── globals.css            # Theme tokens and keyframe animations
│   ├── icon.svg               # Monogram SVG favicon
│   ├── layout.tsx             # Root layout with self-hosted fonts and metadata
│   ├── manifest.ts            # PWA web manifest
│   ├── page.tsx               # Main invitation page
│   └── robots.ts              # Search crawler directives
├── components/                # UI sections, SectionNav, Timeline, SchedulesTabs, event cards
├── data/weddingData.json      # Structured invitation content
├── docs/                      # Architecture, JSON content guide, and preview screenshots
├── hooks/useCountdown.ts      # Live countdown hook
├── lib/                       # Calendar ICS, rate limiter, RSVP validator, particle PRNG
├── public/images/             # Photography and story illustrations
└── tests/                     # Unit tests for RSVP, calendar ICS, rate limit, and particles
```

## Getting Started

1. **Install dependencies:**
   ```bash
   npm ci
   ```

2. **Start the development server:**
   ```bash
   npm run dev
   ```
   Open `http://localhost:3000`.

3. **(Optional) Background music:** Place a licensed track at `public/audio/theme.mp3` and set `"music.enabled": true` in `data/weddingData.json`.

## Scripts & Verification

```bash
npm run lint       # Run ESLint
npm run typecheck  # Run TypeScript compiler check (tsc --noEmit)
npm test           # Run unit tests (node:test via tsx)
npm run build      # Create production Next.js build
```

## License

MIT License - see [LICENSE](LICENSE).
