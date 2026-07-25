# Volume 1 — Product Requirements Document (PRD)

## 1. Project Overview
**Title:** A Blessed Beginning  
**Description:** A premium, cinematic, fully responsive wedding website for Tarun Dixit & Shreya Pandey. The website serves as a digital extension of luxury wedding invitations, utilizing high-end typography, smooth micro-interactions, scroll-driven animations, and a rich color palette to immerse guests in their love story.
**Wedding Dates:** 20th - 21st November

---

## 2. Project Goals
1. **Cinematic Experience:** Deliver an immersive, app-like experience on both mobile and desktop.
2. **Emotional Storytelling:** Guide the user through the couple's journey—from the first meeting at Govind Dev Ji Temple to the wedding day.
3. **Utility & Information:** Clearly communicate all event timelines, venues, and schedules for the guests.
4. **Interactivity:** Provide a seamless RSVP flow and a digital guestbook for wishes.

---

## 3. User Personas
### 1. The Immediate Family Member
- **Demographics:** 45-75 years old
- **Goals:** Wants to easily check event timings (Haldi, Mehendi, Pheras) and share the website link with other relatives.
- **Needs:** High legibility, clear navigation, accessibility on older mobile devices.

### 2. The Friends & Colleagues
- **Demographics:** 20-35 years old
- **Goals:** Wants to RSVP, leave a wish in the guestbook, and enjoy the aesthetic experience.
- **Needs:** Fast loading, smooth animations, mobile-first experience.

---

## 4. User Journey
1. **Entry:** User arrives at the URL. A cinematic loading screen masks the loading of heavy assets.
2. **The Blessing:** An initial, peaceful screen representing the Govind Dev Ji Temple blessing.
3. **The Reveal:** A digital envelope opening / wax seal crack animation revealing the invitation.
4. **The Story:** User scrolls down through chapter-based storytelling (The Meeting, The Conversations, The Blessing, Forever).
5. **The People:** Sections introducing Tarun (Groom) and Shreya (Bride).
6. **The Details:** A countdown timer, followed by detailed timelines for Nov 20 & 21.
7. **Action:** User is prompted to RSVP and leave a message in the Guest Wishes section.

---

## 5. Information Architecture
```text
Home (Single Page App approach with snap sections)
├── 1. Loading & Blessing
├── 2. Envelope Reveal & Hero
├── 3. Our Story (Chapters 1-4)
├── 4. The Couple (Meet the Groom & Bride)
├── 5. Countdown & Event Timelines
│   ├── 20 Nov (Haldi, Mehendi, Sangeet)
│   └── 21 Nov (Tilak, Sehra Bandi, Baraat, Milni, Varmala, Dinner, Pheras, Vidaai)
├── 6. Special Schedules (Bride's / Groom's internal schedules - optional toggle or separate view)
├── 7. Gallery
├── 8. Venues & Accommodations
├── 9. Family Recognition
├── 10. RSVP Form
└── 11. Guest Wishes (Digital Guestbook)
```

---

## 6. Functional Requirements
- **Dynamic Data Rendering:** Event timelines, gallery images, and family names should be loaded from a JSON CMS.
- **RSVP System:** Form capturing Name, Number of Guests, Attendance (Yes/No), and Dietary Restrictions. Saves to PostgreSQL (Supabase).
- **Guestbook:** Form capturing Name and Message. Displays a live feed of approved messages. Saves to PostgreSQL (Supabase).
- **Scroll Tracking:** GSAP and Lenis used to trigger animations when elements enter the viewport.
- **Countdown Timer:** Accurately ticks down to the main wedding ceremony date.

---

## 7. Non-Functional Requirements
- **Responsiveness:** Must support Mobile (320px+), Tablet (768px+), and Desktop (1024px+). Mobile-first approach is mandatory.
- **Performance:** Initial load under 2 seconds. Use lazy loading for images and gallery assets.
- **Smoothness:** Animations must run at 60fps without jank. Use CSS transforms and hardware acceleration.
- **Cross-Browser:** Support for latest Safari, Chrome, Firefox, and Edge.

---

## 8. Accessibility & SEO
- **Accessibility (a11y):**
  - ARIA labels for interactive elements (RSVP, Guestbook).
  - High contrast ratios (even within the pastel palette).
  - Reduced motion preference support (`@media (prefers-reduced-motion)`).
- **SEO Strategy:**
  - Semantic HTML (`<header>`, `<main>`, `<section>`, `<footer>`).
  - Next.js Metadata API for Title, Description, and Open Graph tags.
  - Title: Tarun & Shreya | A Blessed Beginning
  - Meta Description: Join us in celebrating the wedding of Tarun Dixit and Shreya Pandey on November 21st.

---

## 9. Performance Budgets
- **First Contentful Paint (FCP):** < 1.5s
- **Time to Interactive (TTI):** < 3.0s
- **Total Page Weight:** < 3MB (excluding lazy-loaded gallery images)
- **JavaScript Bundle:** < 300KB (gzipped)

---

## 10. Tech Stack
- **Framework:** Next.js 15 (App Router)
- **UI Library:** React 19
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4, shadcn/ui
- **Animation:** GSAP, Framer Motion, Lenis (Smooth Scroll)
- **Database / Backend:** Supabase (PostgreSQL)
- **Hosting:** Vercel

---

## 11. Deployment Architecture
- **Source Control:** GitHub
- **CI/CD:** Vercel (Automatic branch previews, production deployments on `main`).
- **Database:** Supabase managed cloud instance.

---

## 12. Folder Structure
```text
/src
  /app
    layout.tsx
    page.tsx
    globals.css
  /components
    /ui             (shadcn/ui components)
    /sections       (Hero, Story, Events, RSVP, etc.)
    /animations     (Reusable GSAP/Framer wrappers)
  /hooks            (Custom React hooks)
  /lib              (Supabase client, utils)
  /types            (TypeScript interfaces)
/data               (JSON CMS files)
/public
  /images
  /fonts
```

---

## 13. Content Model (JSON CMS)
The platform will utilize a flat-file JSON structure for easy editing before connecting to a real database if needed.
- `wedding.json`: Core couple info, dates, hero text.
- `events.json`: Array of events across the two days.
- `gallery.json`: Array of image paths and alt text.
- `family.json`: List of family members to be honored.
- `theme.json`: Configuration for colors and fonts if needed dynamically.
