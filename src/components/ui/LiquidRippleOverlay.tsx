"use client";

import React, { useState, useEffect, memo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useThemeStore } from '../../store/useThemeStore';
import { ANIMATION_CONFIG, THEME_COLORS } from '../../config/theme';

/**
 * LiquidRippleOverlay — The Perfected Theme Reveal Engine.
 * Features an anti-stutter mechanism and explicit target theme coloring.
 * Spatially unveils the target theme using a high-performance circular expansion.
 */
const LiquidRippleOverlay = memo(({ children }: { children: React.ReactNode }) => {
  const { isTransitioning, targetTheme, originX, originY, endTransition } = useThemeStore();
  const [currentTheme, setCurrentTheme] = useState<'light' | 'dark'>('dark');

  useEffect(() => {
    if (!isTransitioning) {
      const isDark = document.documentElement.classList.contains('dark');
      setCurrentTheme(isDark ? 'dark' : 'light');
    }
  }, [isTransitioning]);

  const handleComplete = () => {
    if (!targetTheme) return;

    // ANTI-STUTTER: Wait for animation to fully settle, then toggle with tiny buffer
    setTimeout(() => {
      if (targetTheme === 'dark') {
        document.documentElement.classList.add('dark');
        localStorage.setItem('theme', 'dark');
      } else {
        document.documentElement.classList.remove('dark');
        localStorage.setItem('theme', 'light');
      }

      // Briefly keep overlay to hide the state-swap snap, then cleanup
      setTimeout(() => {
        endTransition();
      }, ANIMATION_CONFIG.RIPPLE.STUTTER_BUFFER);
    }, ANIMATION_CONFIG.RIPPLE.STUTTER_BUFFER);
  };

  // Determine ripple color based on TARGET theme
  const rippleColor = targetTheme === 'light' ? THEME_COLORS.BG_APP : THEME_COLORS.BG_APP;
  // Note: Since both point to var(--bg-app), they will use the correct theme value automatically
  // if the class is correctly applied to the container.

  return (
    <div className="relative w-full h-full min-h-screen bg-[var(--bg-primary)] overflow-hidden">
      {/* Layer 1: Current Theme (Static Bottom - Always Mounted) */}
      <div className={`relative z-0 ${currentTheme} will-change-auto`}>
        <div className="min-h-screen w-full bg-app text-text-primary">
          {children}
        </div>
      </div>

      {/* Layer 2: Target Theme Ripple Overlay */}
      <AnimatePresence>
        {isTransitioning && (
          <motion.div
            key="liquid-reveal"
            initial={{ clipPath: `circle(0px at ${originX}px ${originY}px)` }}
            animate={{ clipPath: `circle(150vmax at ${originX}px ${originY}px)` }}
            transition={{ 
              duration: ANIMATION_CONFIG.RIPPLE.DURATION, 
              ease: ANIMATION_CONFIG.RIPPLE.EASE 
            }}
            onAnimationComplete={handleComplete}
            className="absolute inset-0 z-[9998] pointer-events-none overflow-hidden"
            style={{ 
              backgroundColor: rippleColor,
              willChange: 'clip-path',
              transform: 'translateZ(0)',
              backfaceVisibility: 'hidden'
            }}
          >
             <div className={`min-h-screen w-full ${targetTheme} text-text-primary`}>
                {children}
             </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
});

LiquidRippleOverlay.displayName = 'LiquidRippleOverlay';

export default LiquidRippleOverlay;
