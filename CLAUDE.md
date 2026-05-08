# Natanon Portfolio — Claude AI Context

> **CLAUDE.md** — Context document for Claude Code / Claude AI assistant.

---

## Quick Reference

- **Stack**: React 19 + Vite + TypeScript + TailwindCSS v4
- **Theme**: "Midnight Aurora" (dark, glassmorphism, purple-violet gradients)
- **Entry**: `src/main.tsx` → `src/App.tsx`
- **Data**: `src/data/constants.ts` (single source of truth)
- **CSS System**: `src/index.css` (all design tokens via `@theme {}`)
- **Hooks**: `src/hooks/useAnimations.ts`

## Architecture

```
src/components/ui/       → Reusable primitives (RevealSection, BackgroundLines, Preloader)
src/components/sections/ → Page sections (Hero, About, Skills, Projects, Experience, Contact, Navbar)
src/data/                → Centralized data constants
src/hooks/               → Custom React hooks
```

## Key Conventions

1. All personal data lives in `src/data/constants.ts` — never hardcode in JSX
2. CSS uses `@theme {}` custom properties — reference as `var(--color-*)`, `var(--font-*)`
3. Components use `glass-card`, `gradient-text`, `skill-pill`, `reveal` CSS classes
4. Animations use `useReveal()` hook with `RevealSection` wrapper
5. Navbar uses `useActiveSection()` for scroll-spy behavior
6. No emoji icons — use inline SVG (Lucide-style)
7. All hover states use `transition-all duration-300`
8. `prefers-reduced-motion` is respected in CSS

## Commands

```bash
npm run dev    # Start dev server
npm run build  # Production build
npm run lint   # ESLint check
```
