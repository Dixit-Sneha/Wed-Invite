# Architecture Overview

## Stack
- **Next.js 16 (App Router)** with React 19 and strict TypeScript (`tsconfig.json`)
- **Tailwind CSS v4** (`@tailwindcss/postcss`) + CSS theme tokens in `app/globals.css`
- **Framer Motion** for reveal/envelope choreography and **Lenis** for smooth scrolling
- **Radix UI (`Dialog`)** for accessible photo lightbox dialogs

## Directory Layout
- `app/`: Root layout, main invitation page, `/api/rsvp`, `/api/health`, `robots.ts`, `manifest.ts`
- `components/`: Interactive section components (`Opening`, `Hero`, `StoryBook`, `Profile`, `CoupleCountdown`, `SchedulesTabs`, `Gallery`, `Venue`, `RSVP`, `ThankYou`) and ceremony cards under `components/events/`
- `lib/`: Pure utilities (`rsvp.ts`, `rateLimit.ts`, `calendar.ts`, `particles.ts`, `utils.ts`)
- `data/weddingData.json`: Structured JSON content store driving all sections
- `tests/`: Unit tests run with `tsx --test`
