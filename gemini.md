# Natanon Portfolio — Gemini AI Context

> **Share this file with Gemini** at the start of any conversation about this project.
> It provides the full context so Gemini can help you effectively.

---

## Project Overview

**Project**: Premium Personal Portfolio Website
**Owner**: Natanon Chaipromnaruepai
**Goal**: A highly interactive, responsive personal portfolio with dark sleek aesthetics, immersive animations, and liquid-physics UI.

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| **Framework** | Next.js 15 (App Router) + React 19 |
| **Language** | TypeScript (strict mode) |
| **Styling** | TailwindCSS v4 + Vanilla CSS Custom Properties |
| **Animations** | Framer Motion (Spring Physics, Layout Animations, Typewriter) |
| **State** | Zustand (Carousel & Projects state) |
| **Fonts** | Sora (headings), Inter (body), JetBrains Mono (code/labels) |
| **Design Theme** | "Midnight Aurora" — obsidian backgrounds, purple-violet gradients, glassmorphism |

---

## Design References

| Feature | Reference | Implementation |
|---------|-----------|---------------|
| **Overall UI/Vibe/Animations/Preloader** | [crashunix.nl](https://crashunix.nl/) | Dark sleek mood, numbered sections, text-reveal preloader |
| **Navbar** | [parthh.in](https://parthh.in/) | Floating pill navbar with sliding indicator & typewriter effects |
| **Background** | [udayahireexe.vercel.app](https://udayahireexe.vercel.app/) | Animated vertical running glow lines on both sides |

---

## Folder Structure

```
src/
├── app/                     # Next.js App Router
│   ├── globals.css          # Design system + all custom CSS
│   ├── layout.tsx           # Root layout with fonts
│   └── page.tsx             # Main entry point (3D Carousel logic)
├── components/
│   ├── ui/                  # Reusable UI primitives
│   │   ├── BackgroundLines.tsx   # Animated vertical lines
│   │   ├── Preloader.tsx         # Loading screen
│   │   ├── RevealSection.tsx     # Scroll-reveal wrapper (Organic ease)
│   │   └── SectionLabel.tsx      # Monospaced section label
│   └── sections/            # Page sections
│       ├── Navbar.tsx            # Floating pill navigation (3-group architecture)
│       ├── Hero.tsx              # Main hero with typing animation
│       ├── About.tsx             # Bio + stats
│       ├── Skills.tsx            # Tech stack with filter
│       ├── Projects.tsx          # Project cards
│       ├── Experience.tsx        # Timeline
│       └── Contact.tsx           # Footer + CTA
├── data/
│   └── constants.ts         # ALL personal data, skills, projects, timeline
├── hooks/
│   ├── useAnimations.ts     # Reveal, activeSection, mouseGlow hooks
│   └── useSmoothScroll.ts   # Scroll dampening logic
├── store/
│   └── useCarouselStore.ts  # Zustand store for global navigation state
└── utils/
    └── cn.ts                # Tailwind class merging utility
```

---

## Color Palette

| Token | Value | Usage |
|-------|-------|-------|
| `--color-bg-primary` | `#0a0a0f` | Page background |
| `--color-bg-secondary` | `#111118` | Card backgrounds |
| `--color-accent-primary` | `#a78bfa` | Purple accent, gradient start |
| `--color-accent-secondary` | `#818cf8` | Blue-purple, gradient end |
| `--color-text-primary` | `#f0f0f5` | Main text |
| `--color-text-secondary` | `#8b8b9e` | Body text |
| `--color-text-muted` | `#55556a` | Labels, captions |

---

## Architecture & UX Principles

1. **Navbar Stability**: Uses 3 independent fixed groups (Logo, Pill, Icons) locked to `top-8` to eliminate Y-axis jitter.
2. **Typewriter Logic**: Used for branding and active menu items. Active items loop (type -> wait -> delete -> repeat).
3. **Motion Dampening**: Global reveals use `duration: 1.6` and `cubic-bezier(0.25, 0.1, 0.25, 1)` for a soft, premium feel.
4. **Pill Physics**: Fixed-width invisible placeholders prevent layout shifting during text typing.

---

## Rules for AI Assistants

1. **Never use emoji as icons** — Use SVG icons only
2. **Maintain Next.js App Router structure** — Keep components small and focused
3. **Use the design system** — Use CSS custom properties, not hardcoded colors
4. **Data goes in constants.ts** — Never hardcode personal data in components
5. **Accessibility** — All interactive elements need `cursor-pointer`, focus states, and ARIA labels
6. **Responsive** — Test at 375px, 768px, 1024px, 1440px
