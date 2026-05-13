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
    <LayoutGroup id="navbar-pill-group">
      <motion.nav 
        variants={navbarContainerVariants}
        initial="initial"
        animate="animate"
        custom={isLoaded}
        className="fixed top-0 left-0 w-full h-28 z-[100] pointer-events-none"
        aria-label="Main navigation"
      >
        {/* ── ZONE 1: LOCKED LOGO (FAR LEFT) ── */}
        <div className="absolute left-6 lg:left-10 top-1/2 -translate-y-1/2 pointer-events-auto flex items-center gap-3">
          <a
            href="#home"
            onClick={(e) => { e.preventDefault(); setSlide(0); }}
            className="flex items-center justify-center hover:opacity-80 transition-opacity cursor-pointer group shrink-0"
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

          <motion.div 
            layout 
            initial={false}
            className="flex items-center gap-4 shrink-0 overflow-hidden whitespace-nowrap transform-gpu"
            style={{ willChange: 'transform, opacity' }}
          >
            <div className="w-2 h-2 rounded-full bg-accent-gold shadow-[0_0_10px_2px_var(--color-accent-glow)] shrink-0" />
            
            <motion.div
              initial={false}
              animate={{ 
                width: isPastHero ? 0 : "auto",
                opacity: isPastHero ? 0 : 1,
                x: isPastHero ? -10 : 0
              }}
              transition={ANIMATION_CONFIG.NAVBAR.SCROLL_TRANSITION}
              className="flex flex-col overflow-hidden origin-left"
            >
              <span className="text-[min(11px,0.8vw)] font-bold tracking-widest text-[#94A3B8] uppercase leading-tight font-mono">
                FULL-STACK DEVELOPER
              </span>
              <span className="text-[min(10px,0.75vw)] font-bold tracking-widest uppercase leading-tight font-mono h-[14px]">
                <Typewriter phrases={TYPEWRITER_PHRASES} isActive={!isPastHero} />
              </span>
            </motion.div>
          </motion.div>
        </div>

        {/* ── ZONE 2: DYNAMIC MENU (GLIDE FROM RIGHT TO CENTER) ── */}
        <div className={cn(
          "absolute inset-y-0 left-0 h-full flex items-center transition-colors duration-300",
          isPastHero 
            ? "w-full justify-center" 
            : "w-[calc(100%-80px)] lg:w-[calc(100%-120px)] justify-end pr-2 md:pr-4 lg:pr-6"
        )}>
          <motion.div
            layout="position"
            initial={false}
            transition={{ 
              layout: { type: "tween", ease: [0.43, 0.13, 0.23, 0.96], duration: 1.0 } 
            }}
            className="pointer-events-auto flex items-center transform-gpu"
            style={{ 
              WebkitTransform: 'translateZ(0)', 
              transform: 'translateZ(0)',
              backfaceVisibility: 'hidden', 
              WebkitFontSmoothing: 'antialiased'
            }}
          >
            <div
              className="flex items-center bg-bg-card/80 backdrop-blur-md border border-border-subtle rounded-full shadow-2xl"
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
                      "relative text-[min(15px,1.2vw)] font-medium transition-colors duration-300 z-10 rounded-full cursor-pointer tracking-wide whitespace-nowrap shrink-0 flex items-center justify-center will-change-transform",
                      isIndicator ? "text-bg-primary" : "text-text-secondary hover:text-text-primary"
                    )}
                    style={{ padding: '0.8vw 1.8vw' }}
                  >
                    {isIndicator && (
                      <motion.div
                        layoutId="activePill"
                        className="absolute inset-0 rounded-full bg-text-primary -z-10 shadow-shadow-gold"
                        transition={ANIMATION_CONFIG.NAVBAR.SCROLL_TRANSITION}
                        style={{ willChange: 'transform, opacity' }}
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
        </div>

        {/* ── ZONE 3: LOCKED THEME TOGGLE (FAR RIGHT) ── */}
        <div className="absolute right-6 lg:right-10 top-1/2 -translate-y-1/2 pointer-events-auto flex items-center z-[110]">
          <ThemeToggle />
        </div>
      </motion.nav>
    </LayoutGroup>
  );
});

Navbar.displayName = 'Navbar';
export default Navbar;
