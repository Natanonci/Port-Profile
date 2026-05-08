"use client";

import { useState, useEffect, useCallback } from 'react';
import { motion, LayoutGroup } from 'framer-motion';
import { NAV_LINKS } from '../../data/constants';
import { useCarouselStore } from '../../store/useCarouselStore';
import { cn } from '../../utils/cn';

// ─── Animation Constants ─────────────────────────────────
const SPRING_SMOOTH = { type: "spring" as const, stiffness: 300, damping: 30 };
const SPRING_PILL_SLIDE = { type: "spring" as const, stiffness: 400, damping: 30, mass: 0.8 };
const SPRING_INDICATOR = { type: "spring" as const, bounce: 0.2, duration: 0.4 };

const TYPEWRITER_PHRASES = ["BUILDING THE FUTURE", "WRITING ELEGANT CODE", "CRAFTING EXPERIENCES", "NCBi. Spaces"];

const CURSOR_ANIMATE = { opacity: [1, 0] };
const CURSOR_TRANSITION = { duration: 0.8, repeat: Infinity };

// ─── Typewriter Speed Config (ms) ────────────────────────
const TYPING_SPEED = {
  headerType: 60,
  headerDelete: 30,
  headerPause: 2500,
  headerDeletePause: 400,
  navType: 120,
  navDelete: 60,
  navPause: 3000,
  navDeletePause: 800,
} as const;

// ─── Sub-Components ──────────────────────────────────────

interface TypewriterProps {
  phrases: string[];
  isActive: boolean;
}

/**
 * Typewriter — Cycles through an array of phrases with typing/deleting animation.
 * Fully unmounts when `isActive` is false for performance.
 */
function Typewriter({ phrases, isActive }: TypewriterProps) {
  const [text, setText] = useState('');
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (!isActive) return;

    const currentPhrase = phrases[phraseIndex];
    let timeoutId: ReturnType<typeof setTimeout>;

    if (isDeleting) {
      if (text.length > 0) {
        timeoutId = setTimeout(
          () => setText(currentPhrase.substring(0, text.length - 1)),
          TYPING_SPEED.headerDelete
        );
      } else {
        setIsDeleting(false);
        setPhraseIndex((prev) => (prev + 1) % phrases.length);
        timeoutId = setTimeout(() => {}, TYPING_SPEED.headerDeletePause);
      }
    } else {
      if (text.length < currentPhrase.length) {
        timeoutId = setTimeout(
          () => setText(currentPhrase.substring(0, text.length + 1)),
          TYPING_SPEED.headerType
        );
      } else {
        timeoutId = setTimeout(() => setIsDeleting(true), TYPING_SPEED.headerPause);
      }
    }

    return () => clearTimeout(timeoutId);
  }, [text, isDeleting, phraseIndex, phrases, isActive]);

  if (!isActive) return null;

  return (
    <span className="inline-flex items-center">
      {text}
      <motion.span
        animate={CURSOR_ANIMATE}
        transition={CURSOR_TRANSITION}
        className="w-[2px] h-[10px] bg-[var(--color-accent-primary)] ml-[2px]"
      />
    </span>
  );
}

interface NavLinkContentProps {
  label: string;
  isHovered: boolean;
  isActive: boolean;
}

/**
 * NavLinkContent — Renders link text with a contextual typewriter effect.
 * Active items loop infinitely; hovered items type once.
 * Uses an invisible placeholder to prevent pill width jitter.
 */
function NavLinkContent({ label, isHovered, isActive }: NavLinkContentProps) {
  const [typedText, setTypedText] = useState(label);
  const isTypingActive = isActive || isHovered;

  useEffect(() => {
    if (!isTypingActive) {
      setTypedText(label);
      return;
    }

    let i = 0;
    let deleting = false;
    let timeoutId: ReturnType<typeof setTimeout>;

    const step = () => {
      if (!deleting) {
        if (i < label.length) {
          setTypedText(label.substring(0, i + 1));
          i++;
          timeoutId = setTimeout(step, TYPING_SPEED.navType);
        } else if (isActive) {
          // Only loop when actively selected (not just hovered)
          timeoutId = setTimeout(() => {
            deleting = true;
            step();
          }, TYPING_SPEED.navPause);
        }
      } else {
        if (i > 0) {
          setTypedText(label.substring(0, i - 1));
          i--;
          timeoutId = setTimeout(step, TYPING_SPEED.navDelete);
        } else {
          deleting = false;
          timeoutId = setTimeout(step, TYPING_SPEED.navDeletePause);
        }
      }
    };

    setTypedText('');
    step();

    return () => clearTimeout(timeoutId);
  }, [isTypingActive, isActive, label]);

  return (
    <span className="relative z-20 flex items-center h-[20px] justify-center">
      {/* Invisible placeholder preserves pill width during typing */}
      <span className="opacity-0 select-none" aria-hidden="true">{label}</span>

      {/* Visible typed text, centered over placeholder */}
      <span className="absolute left-1/2 -translate-x-1/2 flex items-center whitespace-nowrap">
        {typedText}
        {isTypingActive && (
          <motion.span
            animate={CURSOR_ANIMATE}
            transition={CURSOR_TRANSITION}
            className={cn("w-[2px] h-[14px] ml-[2px]", isActive ? "bg-black" : "bg-white")}
          />
        )}
      </span>
    </span>
  );
}

// ─── Main Navbar Component ───────────────────────────────

/**
 * Navbar — Premium floating navigation inspired by parthh.in.
 *
 * Architecture: Three independent fixed groups (Logo, Nav Pill, Action Icons)
 * all locked to Y-axis `top-8` for jitter-free scroll transitions.
 */
export default function Navbar() {
  const { currentIndex, setSlide } = useCarouselStore();
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const handleClick = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>, index: number) => {
      e.preventDefault();
      setSlide(index);
    },
    [setSlide]
  );

  const activeId = NAV_LINKS[currentIndex]?.id || NAV_LINKS[0].id;
  const currentIndicatorId = hoveredId || activeId;
  const isPastHero = currentIndex > 0;

  return (
    <LayoutGroup>
      {/* Full-screen invisible overlay — passes pointer-events to children */}
      <nav className="fixed inset-0 pointer-events-none z-[100]" aria-label="Main navigation">

        {/* ── LEFT GROUP: Logo + Branding ── */}
        <motion.div
          layout
          transition={SPRING_SMOOTH}
          className="pointer-events-auto fixed left-5 top-8 flex items-center gap-3 origin-left"
        >
          {/* "N" Logo */}
          <a
            href="#home"
            onClick={(e) => { e.preventDefault(); setSlide(0); }}
            className="flex items-center justify-center hover:opacity-80 transition-opacity cursor-pointer"
            aria-label="Go to homepage"
          >
            <svg width="40" height="40" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="animate-glitch" aria-hidden="true">
              <path d="M20 80V20H35L65 65V20H80V80H65L35 35V80H20Z" fill="white" />
              <path d="M20 80V20H35L65 65V20H80V80H65L35 35V80H20Z" fill="url(#n-logo-gradient)" fillOpacity="0.8" />
              <defs>
                <linearGradient id="n-logo-gradient" x1="20" y1="20" x2="80" y2="80" gradientUnits="userSpaceOnUse">
                  <stop stopColor="var(--color-accent-primary)" />
                  <stop offset="1" stopColor="var(--color-accent-secondary)" />
                </linearGradient>
              </defs>
            </svg>
          </a>

          {/* Neon Dot + Typewriter Branding */}
          <motion.div layout className="flex items-center gap-4">
            <div
              className="w-2 h-2 rounded-full bg-[var(--color-accent-primary)] shadow-[0_0_10px_2px_rgba(183,0,255,0.8)] shrink-0"
              aria-hidden="true"
            />

            {/* Collapsible text — hides on scroll */}
            <motion.div
              layout
              initial={false}
              animate={{
                width: isPastHero ? 0 : "auto",
                opacity: isPastHero ? 0 : 1,
                marginLeft: isPastHero ? 0 : 12,
              }}
              transition={SPRING_SMOOTH}
              className="flex flex-col overflow-hidden whitespace-nowrap"
            >
              <span className="text-[11px] font-bold tracking-widest text-[#94A3B8] uppercase leading-tight font-mono">
                FULL-STACK DEVELOPER
              </span>
              <span className="text-[10px] font-bold tracking-widest text-[var(--color-accent-primary)] uppercase leading-tight font-mono h-[14px]">
                <Typewriter phrases={TYPEWRITER_PHRASES} isActive={!isPastHero} />
              </span>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* ── CENTER GROUP: Navigation Pill ── */}
        <motion.div
          layout
          initial={false}
          transition={SPRING_PILL_SLIDE}
          className={cn(
            "pointer-events-auto flex items-center fixed top-8",
            isPastHero ? "left-1/2 -translate-x-1/2" : "right-[120px]"
          )}
        >
          <div
            className="flex items-center bg-[#0a0a0a]/80 backdrop-blur-md border border-white/10 rounded-full shadow-2xl"
            style={{ padding: '8px 12px', gap: '8px' }}
            onMouseLeave={() => setHoveredId(null)}
            role="menubar"
          >
            {NAV_LINKS.map((link, index) => {
              const isIndicator = currentIndicatorId === link.id;
              const isActive = activeId === link.id;

              return (
                <motion.a
                  key={link.id}
                  href={link.href}
                  onClick={(e) => handleClick(e, index)}
                  onMouseEnter={() => setHoveredId(link.id)}
                  whileTap={{ scale: 0.9 }}
                  role="menuitem"
                  aria-current={isActive ? "page" : undefined}
                  className={cn(
                    "relative text-[15px] font-medium transition-colors duration-300 z-10 rounded-full cursor-pointer tracking-wide whitespace-nowrap shrink-0 flex items-center justify-center",
                    isIndicator ? "text-black" : "text-[#A1A1AA] hover:text-white"
                  )}
                  style={{ padding: '10px 24px' }}
                >
                  {isIndicator && (
                    <motion.div
                      layoutId="activePill"
                      className="absolute inset-0 rounded-full bg-white -z-10 shadow-lg"
                      transition={SPRING_INDICATOR}
                    />
                  )}
                  <NavLinkContent
                    label={link.label}
                    isHovered={hoveredId === link.id}
                    isActive={isActive}
                  />
                </motion.a>
              );
            })}
          </div>
        </motion.div>

        {/* ── RIGHT GROUP: Permanent Action Icons ── */}
        <div className="pointer-events-auto fixed right-5 top-8 flex flex-col gap-4 z-50">
          <button
            className="w-12 h-12 shrink-0 rounded-full border border-white/10 bg-[#0a0a0a]/80 backdrop-blur-md flex items-center justify-center text-[#A1A1AA] hover:text-white hover:bg-white/10 transition-colors shadow-xl cursor-pointer"
            aria-label="Toggle theme"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
            </svg>
          </button>

          <button
            className="w-12 h-12 shrink-0 rounded-full border border-white/10 bg-[#111] flex items-center justify-center text-white hover:bg-white/10 transition-colors shadow-xl cursor-pointer"
            aria-label="Command palette"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M18 3a3 3 0 0 0-3 3v12a3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3H6a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3V6a3 3 0 0 0-3-3 3 3 0 0 0-3 3 3 3 0 0 0 3 3h12a3 3 0 0 0 3-3 3 3 0 0 0-3-3z" />
            </svg>
          </button>
        </div>

      </nav>
    </LayoutGroup>
  );
}
