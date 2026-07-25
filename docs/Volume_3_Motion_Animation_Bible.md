# Volume 3 — Motion & Animation Bible

## 1. Animation Philosophy
Animations should not just be decorative; they must serve the narrative. The motion design must feel **cinematic, buttery smooth, and deliberate**. 
- **Eases:** Use custom easing curves (e.g., `power3.inOut` or `expo.out`) rather than linear or basic eases.
- **Performance:** Animate only `transform` and `opacity` properties to ensure 60fps hardware acceleration.
- **Accessibility:** Respect `prefers-reduced-motion` by falling back to simple opacity fades.

## 2. Core Animation Libraries
- **GSAP (GreenSock):** For complex, scroll-driven timelines (e.g., Envelope opening, Chapter transitions).
- **Lenis:** For smooth, momentum-based scrolling that makes GSAP ScrollTrigger feel premium.
- **Framer Motion:** For micro-interactions (hover states, button clicks, modal entrances, React state changes).

---

## 3. Screen-by-Screen Animation Specifications

### 3.1. Loading Screen
- **Trigger:** On initial page load.
- **Animation:** 
  - Monogram SVG path drawing: 1.5s duration, `easeInOut`.
  - Text fade-in: 0.8s duration, 1s delay.
  - Exit: Entire screen slides up (`y: '-100%'`) over 1s, revealing the Temple Blessing.

### 3.2. Temple Blessing Reveal
- **Trigger:** Loading screen exit.
- **Animation:** Slight scale-down (1.1 to 1.0) of the temple background (Ken Burns effect) over 4 seconds. Glowing dust particles drift upwards (CSS keyframes).

### 3.3. Envelope Opening (The Hero Sequence)
- **Trigger:** ScrollTrigger (pinned section).
- **Timeline:**
  1. User scrolls down, envelope moves to center.
  2. Wax seal cracks (SVG paths break apart / scale down).
  3. Envelope flap folds open (`rotateX` 0 to 180deg).
  4. Invitation card translates Y upwards (`y: -200px`) out of the envelope.
  5. The envelope fades out, and the card scales up to fill the viewport, becoming the Hero section.
- **Mobile Fallback:** Simplified fade and slide if device performance is low.

### 3.4. Storybook Scrolling (Chapters 1-4)
- **Trigger:** ScrollTrigger (`start: "top 80%"`).
- **Animation (Text):** Words reveal line by line (SplitText effect), sliding up with a gentle fade.
- **Animation (Images):** Parallax effect—image scrolls slightly slower than the page (`y: -50px`). Image mask reveals from left to right.

### 3.5. Floral Blooms
- **Trigger:** ScrollTrigger.
- **Animation:** SVG floral assets placed in corners subtly rotate and scale up (0.8 to 1.0) as the user scrolls through sections, mimicking blooming.

### 3.6. Events Timeline
- **Trigger:** ScrollTrigger (staggered).
- **Animation:** The central line draws itself downwards as the user scrolls. Event cards fade in and slide slightly from the left/right (`x: -20` / `x: 20`) sequentially using GSAP `stagger`.

### 3.7. Micro-Interactions (Framer Motion)
- **Buttons (RSVP):** Hover scales button to `1.05`, adds a soft gold shadow. Tap scales down to `0.95`.
- **Inputs:** Focus state extends the bottom border width from 0% to 100% smoothly over 0.3s.
- **Form Submission:** A circular loading spinner transitions into a checkmark (`pathLength` animation).
