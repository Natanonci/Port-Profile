# Natanon Portfolio — Agent Context

> **AGENT.md** — Universal context for any AI coding agent (Antigravity, Cursor, Copilot, etc.)

---

## Project Identity

| Key | Value |
|-----|-------|
| **Name** | Natanon Portfolio |
| **Type** | Personal Portfolio Website |
| **Stack** | React 19, Vite, TypeScript, TailwindCSS v4 |
| **Theme** | Midnight Aurora (Dark, Glassmorphism, Purple accents) |
| **Design Refs** | crashunix.nl (UI), parthh.in (Navbar), udayahireexe.vercel.app (Background) |

---

## File Map

| Path | Purpose |
|------|---------|
| `src/App.tsx` | Root component — assembles all sections |
| `src/main.tsx` | React entry point |
| `src/index.css` | Design system — theme tokens, animations, components |
| `src/data/constants.ts` | All personal data (name, skills, projects, timeline) |
| `src/hooks/useAnimations.ts` | Custom hooks: `useReveal`, `useActiveSection`, `useMouseGlow` |
| `src/components/ui/` | Reusable UI: `BackgroundLines`, `Preloader`, `RevealSection`, `SectionLabel` |
| `src/components/sections/` | Page sections: `Navbar`, `Hero`, `About`, `Skills`, `Projects`, `Experience`, `Contact` |

---

## Design System Tokens

Access via `var(--token-name)` in CSS or inline styles:

### Colors
- `--color-bg-primary`: `#0a0a0f` (main background)
- `--color-accent-primary`: `#a78bfa` (purple)
- `--color-accent-secondary`: `#818cf8` (indigo)
- `--color-text-primary`: `#f0f0f5`
- `--color-text-secondary`: `#8b8b9e`

### Typography
- `--font-heading`: Sora
- `--font-body`: Inter
- `--font-mono`: JetBrains Mono

### CSS Utility Classes
- `.glass-card` — Glassmorphism container with blur + border
- `.gradient-text` — Purple-to-indigo text gradient
- `.skill-pill` — Tech stack badge
- `.reveal` / `.reveal.visible` — Scroll-triggered fade-in
- `.section-label` — Mono uppercase label with accent line
- `.section-heading` — Large heading with tight letter-spacing

---

## Golden Rules

1. **Data in constants.ts** — Never hardcode personal info
2. **Theme tokens** — Always use CSS custom properties
3. **No emoji icons** — SVG only
4. **Accessibility** — `cursor-pointer` on clickable, ARIA labels, focus states
5. **Responsive** — Mobile-first, test 375px → 1440px
6. **Reduced motion** — Respect `prefers-reduced-motion`
7. **Modular** — Components should be small, focused, reusable
