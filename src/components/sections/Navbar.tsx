"use client";

import React, { useState, useCallback, memo, useMemo } from 'react';
import { motion, LayoutGroup } from 'framer-motion';
import { NAV_LINKS } from '../../constants';
import { navbarContainerVariants, TRANSITIONS } from '../../animations/variants';
import { useCarouselStore } from '../../store/useCarouselStore';
import { cn } from '../../utils/cn';
import ThemeToggle from '../ui/ThemeToggle';
import { Typewriter } from '../ui/navbar/Typewriter';
import { NavLinkContent } from '../ui/navbar/NavLinkContent';
import { ANIMATION_CONFIG, THEME_COLORS } from '../../config/theme';

const TYPEWRITER_PHRASES = ["BUILDING THE FUTURE", "WRITING ELEGANT CODE", "CRAFTING EXPERIENCES", "NCBi. Spaces"];

/**
 * Navbar — Optimized Navigation Hub.
 * Features decelerated scroll-triggered layout transitions and 
 * GPU-accelerated theme state synchronization.
 */
const Navbar = memo(({ isLoaded }: { isLoaded: boolean }) => {
  const { currentIndex, setSlide } = useCarouselStore();
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const handleClick = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>, index: number) => {
      e.preventDefault();
      setSlide(index);
    },
    [setSlide]
  );

  const handleMouseEnter = useCallback((id: string) => setHoveredId(id), []);
  const handleMouseLeave = useCallback(() => setHoveredId(null), []);

  const activeId = useMemo(() => NAV_LINKS[currentIndex]?.id || NAV_LINKS[0].id, [currentIndex]);
  const currentIndicatorId = hoveredId || activeId;
  const isPastHero = currentIndex > 0;

  return (
    <LayoutGroup>
      <motion.nav 
        variants={navbarContainerVariants}
        initial="initial"
        animate="animate"
        custom={isLoaded}
        className="fixed inset-0 pointer-events-none z-[100] will-change-transform" 
        aria-label="Main navigation"
      >
        {/* ── LEFT GROUP: Logo + Branding ── */}
        <motion.div
          layout
          transition={ANIMATION_CONFIG.NAVBAR.SCROLL_TRANSITION}
          className="pointer-events-auto fixed left-5 top-8 flex items-center gap-3 origin-left will-change-transform"
        >
          <a
            href="#home"
            onClick={(e) => { e.preventDefault(); setSlide(0); }}
            className="flex items-center justify-center hover:opacity-80 transition-opacity cursor-pointer group"
          >
            <div className="relative">
              <svg width="40" height="40" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="relative z-10">
                <path d="M20 80V20H35L65 65V20H80V80H65L35 35V80H20Z" fill="white" className="dark:fill-white fill-black transition-colors duration-500" />
                <path d="M20 80V20H35L65 65V20H80V80H65L35 35V80H20Z" fill="url(#navbar-logo-grad)" fillOpacity="0.9" />
                <defs>
                  <linearGradient id="navbar-logo-grad" x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
                    <stop stopColor={THEME_COLORS.GOLD} />
                    <stop offset="1" stopColor={THEME_COLORS.ORANGE} />
                  </linearGradient>
                </defs>
              </svg>
              <div className="absolute inset-0 bg-accent-gold/20 blur-xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </div>
          </a>

          <motion.div layout transition={ANIMATION_CONFIG.NAVBAR.SCROLL_TRANSITION} className="flex items-center gap-4">
            <div className="w-2 h-2 rounded-full bg-accent-gold shadow-[0_0_10px_2px_var(--color-accent-glow)] shrink-0" />
            <motion.div
              layout
              initial={false}
              animate={{
                width: isPastHero ? 0 : "auto",
                opacity: isPastHero ? 0 : 1,
                marginLeft: isPastHero ? 0 : 12,
              }}
              transition={ANIMATION_CONFIG.NAVBAR.SCROLL_TRANSITION}
              className="flex flex-col overflow-hidden whitespace-nowrap"
            >
              <span className="text-[11px] font-bold tracking-widest text-[#94A3B8] uppercase leading-tight font-mono">
                FULL-STACK DEVELOPER
              </span>
              <span className="text-[10px] font-bold tracking-widest uppercase leading-tight font-mono h-[14px]">
                <Typewriter phrases={TYPEWRITER_PHRASES} isActive={!isPastHero} />
              </span>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* ── CENTER GROUP: Navigation Pill ── */}
        <motion.div
          layout
          initial={false}
          transition={ANIMATION_CONFIG.NAVBAR.SCROLL_TRANSITION}
          className={cn(
            "pointer-events-auto flex items-center fixed top-8 will-change-transform",
            isPastHero ? "left-1/2 -translate-x-1/2" : "right-[120px]"
          )}
        >
          <div
            className="flex items-center bg-bg-card/80 backdrop-blur-md border border-border-subtle rounded-full shadow-2xl will-change-[background-color,border-color]"
            style={{ padding: '8px 12px', gap: '8px' }}
            onMouseLeave={handleMouseLeave}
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
                  onMouseEnter={() => handleMouseEnter(link.id)}
                  whileTap={{ scale: ANIMATION_CONFIG.NAVBAR.CLICK_SCALE }}
                  role="menuitem"
                  className={cn(
                    "relative text-[15px] font-medium transition-colors duration-300 z-10 rounded-full cursor-pointer tracking-wide whitespace-nowrap shrink-0 flex items-center justify-center will-change-transform",
                    isIndicator ? "text-bg-primary" : "text-text-secondary hover:text-text-primary"
                  )}
                  style={{ padding: '10px 24px' }}
                >
                  {isIndicator && (
                    <motion.div
                      layoutId="activePill"
                      className="absolute inset-0 rounded-full bg-text-primary -z-10 shadow-shadow-gold"
                      transition={ANIMATION_CONFIG.NAVBAR.SCROLL_TRANSITION}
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
        <motion.div className="pointer-events-auto fixed right-5 top-8 flex flex-col gap-4 z-50">
          <ThemeToggle />
          <button className="w-12 h-12 shrink-0 rounded-full border border-border-subtle bg-bg-card flex items-center justify-center text-text-primary hover:bg-bg-tertiary transition-colors shadow-xl cursor-pointer will-change-transform">
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M18 3a3 3 0 0 0-3 3v12a3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3H6a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3V6a3 3 0 0 0-3-3 3 3 0 0 0-3 3 3 3 0 0 0 3 3h12a3 3 0 0 0 3-3 3 3 0 0 0-3-3z" />
            </svg>
          </button>
        </motion.div>
      </motion.nav>
    </LayoutGroup>
  );
});

Navbar.displayName = 'Navbar';
export default Navbar;
