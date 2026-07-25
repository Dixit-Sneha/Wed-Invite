# Volume 4 — Design System

## 1. Color Palette

The color palette is rooted in a "Pastel Floral & Timeless Indian" aesthetic. 

### Core Colors
| Token | Hex | Usage |
| :--- | :--- | :--- |
| **Ivory** | `#FDFBF7` | Main background color. Provides a soft, warm canvas. |
| **Champagne Beige** | `#F3EFEB` | Secondary background (cards, alternating sections). |
| **Dusty Rose** | `#D4A3A3` | Primary accent (buttons, important text, floral highlights). |
| **Sage Green** | `#A8B5A1` | Secondary accent (timeline nodes, subtle illustrations). |
| **Soft Peach** | `#F7E5D4` | Hover states, gentle gradients. |
| **Muted Lavender** | `#C5B4C6` | Specialty accents (sunset/evening event themes). |
| **Warm Gold** | `#C9A86A` | Borders, wax seal, icons, primary luxury accent. |
| **Charcoal** | `#2C2C2C` | Primary text color (ensures high legibility). |
| **Soft Charcoal** | `#4A4A4A` | Secondary text (subtitles, descriptions). |

---

## 2. Typography

### 2.1. Font Families
1. **Primary Serif:** `Cormorant Garamond`
   - **Usage:** Headings, Titles, Hero Text, Quotes.
   - **Feel:** Classic, elegant, editorial.
2. **Primary Sans-Serif:** `Manrope`
   - **Usage:** Body text, UI elements, Dates, Buttons, Form inputs.
   - **Feel:** Modern, clean, highly legible.
3. **Accent Script:** `Great Vibes` (or similar elegant script)
   - **Usage:** Names ("Tarun & Shreya"), decorative subtitles, signatures.
   - **Feel:** Romantic, traditional wedding invitation feel.

### 2.2. Typographic Scale
- **H1:** 5rem (80px) Desktop / 3rem (48px) Mobile — *Cormorant Garamond, Italic*
- **H2:** 3.5rem (56px) Desktop / 2.5rem (40px) Mobile — *Cormorant Garamond*
- **H3:** 2.5rem (40px) Desktop / 1.75rem (28px) Mobile — *Cormorant Garamond*
- **Body Large:** 1.125rem (18px) — *Manrope, Regular*
- **Body Regular:** 1rem (16px) — *Manrope, Regular*
- **Small/Caption:** 0.875rem (14px) — *Manrope, Medium, Uppercase tracking-widest*

---

## 3. UI Components

### 3.1. Buttons
- **Primary:** Warm Gold background, Ivory text. Hover: Slight lift and shadow.
- **Secondary:** Transparent background, Dusty Rose border, Dusty Rose text.
- **Shape:** Soft rounded corners (`rounded-md` or `rounded-full` depending on context). 

### 3.2. Cards
- **Background:** Champagne Beige or Ivory with a very subtle 1px Warm Gold border.
- **Shadow:** Extralight, large spread shadow (`box-shadow: 0 20px 40px rgba(0,0,0,0.03)`).
- **Corner Radius:** `rounded-xl` (12px) for a soft, welcoming feel.

### 3.3. Dividers
- Ornamental SVG dividers instead of standard lines. Subtle floral or geometric Indian motifs colored in Sage Green or Warm Gold.

### 3.4. Inputs (Forms)
- **Style:** Flushed (bottom border only).
- **Focus:** Border color transitions from Soft Charcoal to Warm Gold.

---

## 4. Illustrations & Assets
- **Style:** Hand-drawn, watercolor-style or fine-line vector illustrations.
- **Motifs:** Lotus, Marigold touches, traditional Indian arches, wax seals.
- **Usage:** Used sparingly in corners, as background watermarks, or to frame important text.
