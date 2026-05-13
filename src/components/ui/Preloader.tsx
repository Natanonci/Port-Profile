"use client";

import React, { useState, useEffect, memo } from "react";
import { 
  motion, 
  AnimatePresence, 
  useMotionValue, 
  useTransform, 
  animate, 
} from "framer-motion";

// Internal Modular Components
import { PRELOADER_CONFIG } from "./preloader/PreloaderConstants";
import { GoldGradientDef, PreloaderIconGroup } from "./preloader/PreloaderIcons";
import { TypingTitle } from "./preloader/TypingTitle";
import { TypingEmail } from "./preloader/TypingEmail";
import { LoadingProgress } from "./preloader/LoadingProgress";
import { TerminalBackground, SubtleBackground } from "./preloader/PreloaderBackground";

// External Config & Hooks
import { PERSONAL, UI_CONFIG } from "../../constants";
import { preloaderTextVariants } from "../../animations/variants";
import { useThemeStore } from "../../store/useThemeStore";
import { ANIMATION_CONFIG } from "../../config/theme";

// ─── ANIMATION VARIANTS ───────────────────────────────────────────────────────

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2,
    },
  },
};

const iconAnimationVariants = {
  hidden: { scale: 0.9, opacity: 0 },
  visible: {
    scale: 1,
    opacity: 1,
    transition: PRELOADER_CONFIG.PHYSICS.SPRING_GENTLE,
  },
};

// ─── MAIN PRELOADER ───────────────────────────────────────────────────────────

/**
 * Preloader — Refactored Architectural Core.
 * Follows Principle React patterns: Separation of Concerns & Modular Component Architecture.
 * Maintains 100% Visual Parity with existing high-fidelity design.
 */
const Preloader = memo(() => {
  const { hasPreloaded, setHasPreloaded } = useThemeStore();
  const [isComplete, setIsComplete] = useState(false);

  // Motion values for high-performance loading synchronization
  const count = useMotionValue(0);
  const displayValue = useTransform(count, (v) => `${Math.round(v)}%`);
  const loadingWidth = useTransform(count, (v) => `${v}%`);

  useEffect(() => {
    if (hasPreloaded) return;

    // Orchestrate the loading animation sequence
    const controls = animate(count, 100, {
      duration: ANIMATION_CONFIG.PRELOADER.LOAD_DURATION,
      ease: "easeOut",
      onComplete: () => {
        setIsComplete(true);
        setTimeout(() => {
          setHasPreloaded(true);
        }, ANIMATION_CONFIG.PRELOADER.EXIT_DELAY);
      },
    });

    return () => controls.stop();
  }, [count, hasPreloaded, setHasPreloaded]);

  return (
    <AnimatePresence>
      {!hasPreloaded && (
        <motion.div
          key="preloader-modular"
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={100}
          className="fixed inset-0 z-[99999] flex flex-col items-center justify-center overflow-hidden select-none pointer-events-none"
          style={{ 
            background: PRELOADER_CONFIG.COLORS.BG_MAIN,
            willChange: 'transform, opacity'
          }}
          initial={{ opacity: 1 }}
          exit={{ x: "-100%" }}
          transition={{ 
            duration: ANIMATION_CONFIG.PRELOADER.EXIT_DURATION, 
            ease: ANIMATION_CONFIG.PRELOADER.EXIT_EASE
          }}
        >
          {/* ── Visual Infrastructure ── */}
          <GoldGradientDef />
          
          <div className="absolute inset-0 pointer-events-none opacity-[0.03]" 
               style={{ backgroundImage: "radial-gradient(rgba(255,255,255,0.2) 1px, transparent 1px)", backgroundSize: "60px 60px" }} />
          
          <TerminalBackground />
          <SubtleBackground />

          {/* ── Main Content Layer ── */}
          <motion.div 
            variants={containerVariants} 
            initial="hidden" 
            animate="visible" 
            className="relative z-10 flex flex-col items-center gap-14"
            style={{ willChange: 'opacity' }}
          >
            {/* Branding Icons */}
            <PreloaderIconGroup variants={iconAnimationVariants} />

            {/* Typography Section */}
            <motion.div variants={preloaderTextVariants} className="text-center">
              <TypingTitle 
                isComplete={isComplete} 
                fullText="WELCOME TO MY WORLD" 
              />
            </motion.div>

            {/* Loading Interface */}
            <LoadingProgress 
              isComplete={isComplete}
              loadingWidth={loadingWidth}
              displayValue={displayValue}
              loadingText={UI_CONFIG.PRELOADER.LOADING}
              completeText={UI_CONFIG.PRELOADER.COMPLETE}
            />

            {/* Footer Contact */}
            <motion.div variants={preloaderTextVariants}>
              <TypingEmail isComplete={isComplete} email={PERSONAL.email} />
            </motion.div>
          </motion.div>

          {/* Version Identifier */}
          <div className="absolute bottom-8 left-8 opacity-10 font-mono text-[10px] tracking-widest text-text-secondary uppercase">
            [N] v5.2.0
          </div>
          
          <style jsx global>{`
            @keyframes gradient {
              0% { background-position: 0% 50%; }
              100% { background-position: 200% 50%; }
            }
          `}</style>
        </motion.div>
      )}
    </AnimatePresence>
  );
});

Preloader.displayName = 'Preloader';
export default Preloader;