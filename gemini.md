# Natanon Portfolio — Gemini AI Context

> **Share this file with Gemini** at the start of any conversation about this project.
> It provides the full context so Gemini can help you effectively.

---

## Project Overview

**Project**: Premium Personal Portfolio Website
**Owner**: Natanon Chaipromnaruepai
**Goal**: A highly interactive, responsive personal portfolio with dark sleek aesthetics, immersive animations, and wireframe-style image placeholders.

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| **Framework** | React 19 + Vite |
| **Language** | TypeScript (strict mode) |
| **Styling** | TailwindCSS v4 + Vanilla CSS Custom Properties |
| **Fonts** | Sora (headings), Inter (body), JetBrains Mono (code/labels) |
| **Design Theme** | "Midnight Aurora" — obsidian backgrounds, purple-violet gradients, glassmorphism |

---

## Design References

| Feature | Reference | Implementation |
|---------|-----------|---------------|
| **Overall UI/Vibe/Animations/Preloader** | [crashunix.nl](https://crashunix.nl/) | Dark sleek mood, numbered sections, text-reveal preloader |
| **Navbar** | [parthh.in](https://parthh.in/) | Floating pill navbar with sliding glassmorphism indicator |
| **Background** | [udayahireexe.vercel.app](https://udayahireexe.vercel.app/) | Animated vertical running glow lines on both sides |

---

## Folder Structure

```
src/
├── components/
│   ├── ui/                  # Reusable UI primitives
│   │   ├── BackgroundLines.tsx   # Animated vertical lines
│   │   ├── Preloader.tsx         # Loading screen
│   │   ├── RevealSection.tsx     # Scroll-reveal wrapper
│   │   └── SectionLabel.tsx      # Monospaced section label
│   └── sections/            # Page sections
│       ├── Navbar.tsx            # Floating pill navigation
│       ├── Hero.tsx              # Main hero with typing animation
│       ├── About.tsx             # Bio + stats
│       ├── Skills.tsx            # Tech stack with filter
│       ├── Projects.tsx          # Project cards
│       ├── Experience.tsx        # Timeline
│       └── Contact.tsx           # Footer + CTA
├── data/
│   └── constants.ts         # ALL personal data, skills, projects, timeline
├── hooks/
│   └── useAnimations.ts     # Custom hooks (reveal, activeSection, mouseGlow)
├── index.css                # Design system + all custom CSS
├── main.tsx                 # Entry point
└── App.tsx                  # Root component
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

## How You Can Help Me

1. **Content writing** — Improve hero headline, bio, and project descriptions
2. **New sections** — Blog, Testimonials, Services pages
3. **Animations** — GSAP integration, page transitions, parallax effects
4. **Performance** — Code splitting, lazy loading, image optimization
5. **Deployment** — Vercel/Netlify setup, custom domain, analytics
6. **SEO** — Structured data (JSON-LD), sitemap, robots.txt

---

## Rules for AI Assistants

1. **Never use emoji as icons** — Use SVG icons (Lucide style) only
2. **Keep the dark theme** — All new elements must respect the Midnight Aurora palette
3. **Use the design system** — Use CSS custom properties, not hardcoded colors
4. **Maintain component structure** — Keep components small and focused
5. **Data goes in constants.ts** — Never hardcode personal data in components
6. **Accessibility** — All interactive elements need `cursor-pointer`, focus states, and ARIA labels
7. **Responsive** — Test at 375px, 768px, 1024px, 1440px
