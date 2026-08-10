# Wed Invite 💍

A modern, elegant, and interactive **digital wedding invitation website** built with Next.js and React. The project combines traditional wedding aesthetics with modern web animations to create an immersive and visually engaging invitation experience.

## Project Overview

**Wed Invite** is a responsive digital wedding invitation designed to provide guests with a memorable online experience.

The website focuses on elegant visual design, smooth transitions, animated elements, and a refined wedding-inspired color palette. It combines modern frontend technologies with animation libraries to create a polished and interactive experience.

## ✨ Key Features

### 💍 Elegant Wedding Design

* Wedding-focused visual identity.
* Traditional and modern design elements.
* Custom wedding color palette including ivory, champagne, peach, rose, sage, lavender, teal, gold, and maroon.
* Custom typography using display, body, and script font families.

### 🎬 Advanced Animations

* Smooth entrance animations.
* Scroll-based visual effects.
* Hero section animations.
* Floating decorative elements.
* Shimmer and reveal effects.
* Ken Burns-style image animation.
* Rotating mandala animation.
* Pulsing decorative elements.

The Tailwind configuration defines custom animations including `draw`, `floatDown`, `shimmer`, `kenBurns`, `mandala`, `pulseRing`, and `heroIn`.

### 🖼️ Rich Visual Experience

* Responsive imagery.
* Modern image optimization.
* Decorative wedding-inspired visuals.
* Smooth transitions between sections.
* Carefully designed spacing and typography.

The Next.js configuration enables AVIF and WebP image formats for optimized image delivery.

### 📱 Responsive Design

* Designed for desktop and mobile screens.
* Responsive layouts using Tailwind CSS.
* Touch-friendly interactive elements.
* Adaptive typography and spacing.

### 🧩 Reusable UI Components

The project uses reusable React components alongside Radix UI primitives for interface elements such as accordions and dialogs.

## 🛠️ Technology Stack

| Category         | Technology            |
| ---------------- | --------------------- |
| Framework        | Next.js 16            |
| Frontend         | React 19              |
| Language         | TypeScript            |
| Styling          | Tailwind CSS          |
| Animations       | GSAP                  |
| React Animation  | Framer Motion         |
| GSAP Integration | @gsap/react           |
| Smooth Scrolling | Lenis                 |
| UI Components    | Radix UI              |
| Icons            | Lucide React          |
| Utility Styling  | clsx / tailwind-merge |

The project's package configuration confirms Next.js 16.2.10, React 19.2.4, TypeScript, Tailwind CSS, GSAP, Framer Motion, Lenis, Lucide React, and Radix UI dependencies.

## 🎨 Design System

The website uses a custom wedding-inspired design system.

### Color Palette

```text
Ivory       #FBF5EC
Champagne   #EAD9BE
Peach       #F3D9CC
Rose        #D9A79E
Sage        #A3B08C
Lavender    #CBBFE0

Teal        #1A6B5C
Gold        #B98F51
Ink         #3C3229
Maroon      #8B1E2B
```

Additional gala-themed colors such as black, silver, and charcoal are also defined for the interface.

## ✨ Animation System

The project uses a combination of **GSAP, Framer Motion, and custom Tailwind animations** to create a smooth and immersive experience.

```text
                    Wed Invite
                        │
            ┌───────────┴───────────┐
            │                       │
        Visual Design           Interaction
            │                       │
     ┌──────┼──────┐          ┌─────┼─────┐
     │      │      │          │     │     │
   Colors Typography Images   GSAP Motion Lenis
     │      │      │          │     │     │
     └──────┴──────┴──────────┴─────┴─────┘
                        │
                 Interactive Invite
```

## 📂 Project Structure

```text
Wed-Invite/
│
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   └── ...
│
├── components/
│   └── ...
│
├── public/
│   └── ...
│
├── .gitignore
├── eslint.config.mjs
├── next.config.js
├── next.config.ts
├── package.json
├── package-lock.json
├── postcss.config.mjs
├── tailwind.config.ts
├── tsconfig.json
└── README.md
```

The TypeScript configuration uses strict type checking, React JSX transformation, bundler-based module resolution, and the `@/*` path alias.

## 🚀 Getting Started

### 1. Clone the Repository

```bash
git clone <your-repository-url>
cd wed-invite
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Start the Development Server

```bash
npm run dev
```

Open the application at:

```text
http://localhost:3000
```

## 📜 Available Scripts

```bash
npm run dev       # Start development server
npm run build     # Create production build
npm run start     # Start production server
npm run lint      # Run ESLint
```

These scripts are defined in the project's package configuration.

## 🧹 Code Quality

ESLint is configured using Next.js Core Web Vitals and TypeScript rules.

The project also uses strict TypeScript configuration to improve type safety and maintainability.

## 📱 Responsive Experience

The website is designed as a responsive digital invitation so that guests can access it across different screen sizes and devices.

The combination of responsive Tailwind styling, optimized images, smooth scrolling, and animation libraries provides a consistent experience across desktop and mobile.

## 🎯 Learning Outcomes

This project demonstrates practical experience with:

* Next.js application development
* React component architecture
* TypeScript
* Tailwind CSS
* Advanced frontend animations
* GSAP animation workflows
* Framer Motion
* Smooth scrolling with Lenis
* Responsive web design
* UI/UX design
* Custom design systems
* Image optimization
* Reusable component development
* ESLint and TypeScript-based code quality

## 🔮 Future Improvements

Potential enhancements include:

* RSVP form with guest responses
* Google Maps integration for venue directions
* Calendar event integration
* Countdown timer
* Guest-specific invitation links
* Photo gallery
* Wedding event schedule
* Music controls
* Shareable invitation links
* Deployment with analytics

## 📄 License

This project was created as a personal web development project and digital wedding invitation experience.

