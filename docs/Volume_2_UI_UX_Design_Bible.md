# Volume 2 — UI/UX Design Bible

## 1. Overall Aesthetics & Theme
**Theme:** Luxury Editorial • Pastel Floral • Timeless Indian
**Core Philosophy:** The website must feel like a high-end physical invitation that has come to life. Elements should breathe, typography should take center stage, and interactions should be deliberate and smooth.

## 2. Layout & Grid System
- **Grid:** 12-column CSS Grid on Desktop, 8-column on Tablet, 4-column on Mobile.
- **Max Width:** Content constrained to `max-w-7xl` (1280px) for readability, while background elements (florals, textures) bleed to the edges.
- **Spacing Scale:** Generous vertical spacing (`py-24` or `py-32` in Tailwind) between sections to create a sense of luxury and pacing.

## 3. Screen-by-Screen Specifications

### 3.1. Loading Screen
- **Visual:** A minimalist ivory background. A delicate monogram "T & S" fades in, encircled by a slowly drawing gold floral mandala.
- **Typography:** "A Blessed Beginning" fades in below the monogram.
- **Responsiveness:** Centered perfectly on all viewports.

### 3.2. Temple Blessing
- **Visual:** Full viewport (`100vh`) ethereal illustration or subtle video loop of Govind Dev Ji Temple. Soft glowing light effects.
- **Typography:** Chapter 1 title: "Every Beautiful Story Begins With A Blessing". Elegant serif overlay.

### 3.3. Envelope & Invitation Reveal
- **Desktop Layout:** A beautifully rendered digital envelope sits centered. Upon interaction (scroll or click), a wax seal cracks, the flap opens, and the invitation card slides out, taking over the screen.
- **Mobile Layout:** Similar, but scaled for vertical viewing. The invitation card becomes the next scrollable section.

### 3.4. Hero Section
- **Visual:** The extracted invitation card. 
- **Typography:** Large, elegant serif names: "Tarun & Shreya". Script font for "are getting married".
- **Background:** Subtle animated floral blooms (Dusty Rose & Sage Green) in the corners.

### 3.5. Storybook (Chapters 1-4)
- **Layout:** Alternate left-right layout on Desktop (Text on left, Image/Illustration on right). Stacked layout on Mobile.
- **Content:**
  - Chapter 1: Govind Dev Ji Temple.
  - Chapter 2: Conversations that felt like home.
  - Chapter 3: A Family's Blessing (Dada Ji's acceptance).
  - Chapter 4: Forever Begins (Engagement to Wedding).

### 3.6. Meet the Couple
- **Layout:** Side-by-side portrait cards on Desktop. Carousel or stacked on Mobile.
- **Visual:** High-quality portraits with soft shadow drops. Hovering over a portrait gently brings it closer (scale) while blurring the background slightly.

### 3.7. Countdown & Events
- **Countdown:** Minimalist numbers in serif, fading in as they change.
- **Events Timeline (Nov 20 & 21):**
  - **Desktop:** A central vertical timeline with events branching out left and right.
  - **Mobile:** A left-aligned vertical timeline.
  - **Details:** Haldi, Mehendi, Sangeet (Nov 20). Tilak, Sehra Bandi, Baraat, Milni, Varmala, Dinner, Pheras, Vidaai (Nov 21).

### 3.8. Gallery & Venue
- **Gallery:** Masonry grid layout. Images have a soft overlay that clears on hover. Lightbox integration for viewing full-size images.
- **Venue:** Elegant map integration or high-quality photo of the venue with classical typographic details (Address, Google Maps link).

### 3.9. RSVP & Guestbook
- **Layout:** Clean, card-based form layouts floating over a pastel background.
- **Inputs:** Minimalist bottom-border inputs, elegant dropdowns.
- **Thank You State:** A delicate floral animation confirming the submission.

## 4. Responsive Behavior
- **Mobile First:** All interactive elements must have minimum 44x44px touch targets.
- **Hover States:** Hover effects (scale, glow, color shift) are strictly for Desktop/pointer devices. Mobile relies on subtle active states.
- **Snap Scrolling:** utilized for the narrative chapters to ensure the user sees the perfect framing of each story beat.
