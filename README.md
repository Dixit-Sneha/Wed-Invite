# Wed Invite

An interactive digital wedding invitation built with Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4, Framer Motion, and Lenis smooth scrolling.

## Features

- **Animated Envelope Opening (`components/Opening.tsx`)**: Damask backdrop, animated SVG mandala monogram, and interactive envelope reveal.
- **Couple & Story Sections (`components/Hero.tsx`, `StoryBook.tsx`, `Profile.tsx`)**: Editorial hero, story narrative, and groom/bride family introductions driven by `data/weddingData.json`.
- **Live Countdown & Event Schedules (`components/CoupleCountdown.tsx`, `SchedulesTabs.tsx`, `components/events/*`)**: Live wedding countdown (`hooks/useCountdown.ts`), themed ceremony sections (Haldi, Mehendi, Sangeet, Wedding), itinerary timeline, and interactive Bride/Groom schedule tabs.
- **Photo Gallery & Venue (`components/Gallery.tsx`, `components/Venue.tsx`)**: Responsive photo grid with Radix Dialog lightbox and embedded venue map.
- **Validated RSVP Form & API (`components/RSVP.tsx`, `app/api/rsvp/route.ts`)**: Client form wired to `POST /api/rsvp` with server-side payload validation (`lib/rsvp.ts`).
- **Optional Audio Toggle (`components/MusicToggle.tsx`)**: Plays `/audio/theme.mp3` when present and gracefully hides when no audio track is bundled.

## Tech Stack

| Category | Technology |
| --- | --- |
| Framework | Next.js 16 (App Router), React 19, TypeScript |
| Styling | Tailwind CSS v4 (`@tailwindcss/postcss`, `tailwind-merge`, `clsx`) |
| Animation & Scroll | Framer Motion, Lenis |
| UI Primitives & Icons | Radix UI (`Dialog`, `Accordion`), Lucide React |

## Project Structure

```text
Wed-Invite/
├── .github/workflows/ci.yml   # Lint, typecheck, unit test, and build CI
├── app/
│   ├── api/rsvp/route.ts      # Validated RSVP POST endpoint
│   ├── globals.css            # Theme tokens and keyframe animations
│   ├── layout.tsx             # Root layout with GlobalDecor & SmoothScrollProvider
│   └── page.tsx               # Main invitation page
├── components/                # UI sections, event themes, and Radix primitives
├── data/weddingData.json      # Structured invitation content
├── hooks/useCountdown.ts      # Live countdown hook
├── lib/                       # Particle PRNG, RSVP validation, CSS utilities
├── public/images/             # Photography and story illustrations
├── tests/                     # Unit tests for RSVP validation and particle PRNG
└── docs/                      # Design and planning notes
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

3. **(Optional) Background music:** Place a licensed track at `public/audio/theme.mp3`.

## Scripts & Verification

```bash
npm run lint       # Run ESLint
npm run typecheck  # Run TypeScript compiler check (tsc --noEmit)
npm test           # Run unit tests (node:test)
npm run build      # Create production Next.js build
```

## Current Limitations

- `POST /api/rsvp` validates and acknowledges submissions statelessly; connecting a database or email provider (such as Resend) is required for persistent RSVP storage.
- `gsap` and `@gsap/react` are listed in `package.json` from earlier animation experiments while active sections animate with Framer Motion and CSS keyframes.
