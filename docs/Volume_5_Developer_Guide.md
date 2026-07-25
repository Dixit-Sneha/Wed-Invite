# Volume 5 — Developer Guide

## 1. Architecture Overview
This project is built using the **Next.js 15 App Router**. 
- **React 19** features are utilized (e.g., Server Components for static rendering, Actions for form submissions).
- **TypeScript** is strictly enforced for type safety across components and Supabase data.
- **Tailwind CSS v4** handles styling, heavily utilizing the `@theme` directive for the Design System tokens.

## 2. Folder Structure Deep Dive
```text
/src
  /app
    layout.tsx         # Global Lenis setup, fonts, metadata
    page.tsx           # Assembles all sections
    api/               # Next.js Route Handlers (if needed for secure Supabase calls)
  /components
    /animations        # Reusable Framer Motion wrappers (e.g., FadeIn, SlideUp)
    /sections          # High-level page sections (Hero.tsx, Story.tsx, Events.tsx)
    /ui                # Base shadcn/ui components (Button, Input, Dialog)
  /lib
    supabase.ts        # Supabase client initialization
    utils.ts           # Tailwind merge and styling utilities
  /hooks
    useLenis.ts        # Hook to manage smooth scrolling
```

## 3. Animation Implementation (GSAP + Lenis)
- **Lenis:** Initialize Lenis at the layout level. Use `requestAnimationFrame` to update Lenis and GSAP ScrollTrigger simultaneously.
- **GSAP:** Use `gsap.context()` inside `useEffect` or `useGSAP` hook to ensure animations are properly cleaned up on component unmount, preventing memory leaks in React.
- **Example:**
```tsx
useGSAP(() => {
  gsap.to(".envelope-flap", {
    rotateX: 180,
    scrollTrigger: { trigger: ".envelope-section", start: "top center", scrub: true }
  });
});
```

## 4. Supabase Integration
### 4.1. RSVP Flow
1. User submits RSVP form.
2. Next.js Server Action validates the data (Zod schema).
3. Server Action inserts data into the `rsvps` table in PostgreSQL via Supabase SDK.
4. UI updates to show the Thank You animation.

### 4.2. Database Schema (PostgreSQL)
**Table: `rsvps`**
- `id` (UUID, PK)
- `created_at` (Timestamp)
- `name` (String)
- `attending` (Boolean)
- `guest_count` (Integer)
- `events_attending` (Array of Strings - e.g., ["Haldi", "Wedding"])
- `dietary_restrictions` (String)

**Table: `guestbook`**
- `id` (UUID, PK)
- `created_at` (Timestamp)
- `name` (String)
- `message` (Text)
- `approved` (Boolean, default: false) - For moderation before showing on the site.

## 5. Performance & SEO
- **Images:** Use Next.js `<Image>` component exclusively. Preload the LCP (Largest Contentful Paint) images (e.g., Temple background, Hero image).
- **Fonts:** Load `Cormorant Garamond` and `Manrope` via `next/font/google` to prevent layout shifts (CLS).
- **Dynamic Imports:** Lazy load heavy components like the GSAP animations or the Gallery Lightbox using `next/dynamic`.

## 6. Deployment Workflow
- Connect the GitHub repository to Vercel.
- Environment Variables required in Vercel:
  - `NEXT_PUBLIC_SUPABASE_URL`
  - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- Commits to `main` trigger a production build.
