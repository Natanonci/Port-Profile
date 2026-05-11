"use client";

import React, { useState, useEffect, memo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiSun, FiMoon } from 'react-icons/fi';
import { cn } from '../../utils/cn';
import { useThemeStore } from '../../store/useThemeStore';
import { THEME_COLORS } from '../../config/theme';

/**
 * ThemeToggle — Optimized Theme Switcher.
 * Captures click coordinates for the Liquid Ripple reveal engine.
 * Uses will-change to prevent jitter during state swaps.
 */
const ThemeToggle = memo(() => {
  const [isDark, setIsDark] = useState(true);
  const [mounted, setMounted] = useState(false);
  const { startTransition, isTransitioning } = useThemeStore();

  useEffect(() => {
    const isDarkMode = document.documentElement.classList.contains('dark');
    setIsDark(isDarkMode);
    setMounted(true);
  }, []);

  // Sync state with DOM changes
  useEffect(() => {
    const observer = new MutationObserver(() => {
      const isDarkMode = document.documentElement.classList.contains('dark');
      setIsDark(isDarkMode);
    });

    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    return () => observer.disconnect();
  }, []);

  const toggleTheme = (e: React.MouseEvent) => {
    if (isTransitioning) return;
    const targetTheme = isDark ? 'light' : 'dark';
    
    // Capture Click Coordinates for Liquid Ripple
    const x = e.clientX;
    const y = e.clientY;
    
    startTransition(targetTheme, x, y);
  };

  if (!mounted) return (
    <div className="w-12 h-12 rounded-full border border-border-subtle bg-bg-card/80 animate-pulse" />
  );

  return (
    <motion.button
      onClick={toggleTheme}
      animate={{
        scale: isTransitioning ? [1, 1.1, 0.9, 1.05, 1] : 1,
        borderColor: isTransitioning ? THEME_COLORS.GOLD : 'rgba(255, 255, 255, 0.1)',
      }}
      className={cn(
        "relative w-12 h-12 shrink-0 rounded-full border border-border-subtle bg-bg-card/80 backdrop-blur-md flex items-center justify-center text-text-secondary hover:text-accent-gold transition-colors duration-300 shadow-xl cursor-pointer overflow-hidden group will-change-transform",
        "hover:border-accent-gold/40 active:scale-95"
      )}
      aria-label="Toggle Theme"
    >
      {/* Holographic Lens Flare / Energy Glow */}
      <AnimatePresence>
        {isTransitioning && (
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 2.5, opacity: [0, 0.5, 0] }}
            exit={{ scale: 3, opacity: 0 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="absolute inset-0 rounded-full bg-gradient-to-tr from-accent-gold via-accent-orange to-transparent blur-3xl pointer-events-none"
          />
        )}
      </AnimatePresence>

      <AnimatePresence mode="wait" initial={false}>
        {isDark ? (
          <motion.div
            key="moon"
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ 
              scale: [0.5, 1.3, 0.8, 1.1, 1], 
              opacity: [0, 1, 0.4, 0.8, 0.5, 1], // Digital Materialize
            }}
            exit={{ 
              scale: [1, 0.8, 1.2, 0],
              opacity: [1, 0.2, 0.6, 0], // Sputter out
            }}
            transition={{ 
              duration: 0.4,
              times: [0, 0.2, 0.4, 0.6, 0.8, 1],
              ease: "easeInOut"
            }}
            className="will-change-transform"
          >
            <FiMoon className="w-5 h-5 text-accent-gold" />
          </motion.div>
        ) : (
          <motion.div
            key="sun"
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ 
              scale: [0.5, 1.3, 0.8, 1.1, 1], 
              opacity: [0, 1, 0.4, 0.8, 0.5, 1], // Digital Materialize
            }}
            exit={{ 
              scale: [1, 0.8, 1.2, 0],
              opacity: [1, 0.2, 0.6, 0], // Sputter out
            }}
            transition={{ 
              duration: 0.4,
              times: [0, 0.2, 0.4, 0.6, 0.8, 1],
              ease: "easeInOut"
            }}
            className="will-change-transform"
          >
            <FiSun className="w-5 h-5 text-accent-gold" />
          </motion.div>
        )}
      </AnimatePresence>
      
      {/* Gold Dust Shadow */}
      <div className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 shadow-shadow-gold pointer-events-none" />
    </motion.button>
  );
});

ThemeToggle.displayName = 'ThemeToggle';

export default ThemeToggle;
