"use client";

import React, { memo } from 'react';
import { motion, Variants } from 'framer-motion';

// Clean, unified configuration schema for easily customizable copy, paths, and timing offsets
const HERO_CONFIG = {
  SIGNATURE: {
    PATHS: {
      BODY: "M 80,130 C 80,60 110,35 130,35 C 150,35 135,135 135,135 Q 160,55 175,55 C 190,55 190,135 190,135 Q 200,105 210,95 C 220,85 230,85 235,95 C 240,105 235,135 235,135 Q 248,70 262,35 Q 272,10 268,135 Q 278,105 288,95 C 298,85 308,85 313,95 C 318,105 313,135 313,135 Q 323,105 333,95 C 343,85 353,85 358,95 C 363,105 358,135 358,135 Q 375,95 390,95 C 405,95 400,135 400,135 Q 410,105 420,95 C 430,85 440,85 445,95 C 450,105 445,135 445,135 Q 470,140 510,138",
      CROSSBAR: "M 235,65 Q 255,62 275,60",
      FLOURISH: "M 90,165 C 160,175 320,175 480,152 C 505,148 520,143 530,135"
    },
    STROKES: {
      BODY: 8,
      CROSSBAR: 6.5,
      FLOURISH: 5
    },
    TIMING: {
      INITIAL_DELAY: 0.6,
      BODY_DURATION: 3.0,
      CROSSBAR_DELAY: 3.8, // 0.6s initial + 3.0s body + 0.2s pen-lift pause
      CROSSBAR_DURATION: 0.5,
      FLOURISH_DELAY: 4.5, // 3.8s crossbar + 0.5s stroke + 0.2s pen-lift pause
      FLOURISH_DURATION: 1.0
    }
  },
  TYPEWRITER: {
    PART1: "I design and build products that ",
    PART2: "deliver real impact.",
    TIMING: {
      START_DELAY: 5.5,   // 4.5s flourish + 1.0s stroke
      KEY_SPEED: 0.045
    }
  }
} as const;

// 60FPS hardware-accelerated draw variants (tweens are highly optimized for path drawing)
const pathVariants: Variants = {
  hidden: { pathLength: 0, opacity: 0 },
  visible: {
    pathLength: 1,
    opacity: 1,
    transition: {
      pathLength: { 
        type: "tween" as const, 
        delay: HERO_CONFIG.SIGNATURE.TIMING.INITIAL_DELAY, 
        duration: HERO_CONFIG.SIGNATURE.TIMING.BODY_DURATION, 
        ease: [0.43, 0.13, 0.23, 0.96] as const
      },
      opacity: { delay: HERO_CONFIG.SIGNATURE.TIMING.INITIAL_DELAY, duration: 0.01 }
    }
  }
};

const crossbarVariants: Variants = {
  hidden: { pathLength: 0, opacity: 0 },
  visible: {
    pathLength: 1,
    opacity: 1,
    transition: {
      pathLength: { 
        type: "tween" as const, 
        delay: HERO_CONFIG.SIGNATURE.TIMING.CROSSBAR_DELAY, 
        duration: HERO_CONFIG.SIGNATURE.TIMING.CROSSBAR_DURATION, 
        ease: [0.43, 0.13, 0.23, 0.96] as const
      },
      opacity: { delay: HERO_CONFIG.SIGNATURE.TIMING.CROSSBAR_DELAY, duration: 0.01 }
    }
  }
};

const flourishVariants: Variants = {
  hidden: { pathLength: 0, opacity: 0 },
  visible: {
    pathLength: 1,
    opacity: 1,
    transition: {
      pathLength: { 
        type: "tween" as const, 
        delay: HERO_CONFIG.SIGNATURE.TIMING.FLOURISH_DELAY, 
        duration: HERO_CONFIG.SIGNATURE.TIMING.FLOURISH_DURATION, 
        ease: [0.43, 0.13, 0.23, 0.96] as const
      },
      opacity: { delay: HERO_CONFIG.SIGNATURE.TIMING.FLOURISH_DELAY, duration: 0.01 }
    }
  }
};

// Typewriter reveal container orchestrator
const typewriterContainerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: HERO_CONFIG.TYPEWRITER.TIMING.KEY_SPEED,
      delayChildren: HERO_CONFIG.TYPEWRITER.TIMING.START_DELAY,
    }
  }
};

// Typewriter character reveal
const characterVariants: Variants = {
  hidden: { display: "none" },
  visible: { 
    display: "inline-block",
    transition: { duration: 0.01 }
  }
};

// Blinking typist cursor (flawless hardware-accelerated opacity pulse)
const cursorVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: [1, 0, 1],
    transition: {
      duration: 0.8,
      repeat: Infinity,
      ease: "easeInOut" as const
    }
  }
};

/**
 * Hero section — A high-performance, 60FPS cinematic masterpiece.
 * Features GPU-accelerated multi-stage drawing of the calligraphy signature,
 * followed by a strategic typewriter statement with dynamic gradient emphasis.
 */
const Hero = memo(({ show = true }: { show?: boolean }) => {
  const animateState = show ? "visible" : "hidden";

  // Build the flat characters array dynamically from the config dictionary
  const part1 = HERO_CONFIG.TYPEWRITER.PART1.split("");
  const part2 = HERO_CONFIG.TYPEWRITER.PART2.split("");
  
  const sentenceCharacters = [
    ...part1.map(char => ({ char, isEmphasis: false })),
    ...part2.map(char => ({ char, isEmphasis: true }))
  ];

  return (
    <section
      id="home"
      className="relative w-full h-full flex items-center justify-center px-6 md:px-12 lg:px-24 overflow-hidden bg-transparent"
      aria-label="Hero"
    >
      <div className="w-full max-w-[85vw] mx-auto flex flex-col items-center justify-center text-center relative z-10 transform-gpu select-none">
        
        {/* Calligraphy Signature (GPU-Accelerated aspect box) */}
        <motion.div 
          initial="hidden"
          animate={animateState}
          className="relative w-full h-[clamp(4.5rem,15vw,11.5rem)] flex items-center justify-center overflow-visible mb-12 md:mb-16 transform-gpu"
          style={{ willChange: "transform" }}
        >
          <svg 
            viewBox="0 0 600 200" 
            fill="none" 
            xmlns="http://www.w3.org/2000/svg"
            className="h-full w-auto overflow-visible font-script filter drop-shadow-[0_4px_12px_rgba(var(--color-brand),0.15)]"
          >
            <defs>
              {/* Midnight Aurora themed Calligraphy Gradient */}
              <linearGradient id="sig-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="var(--brand)" />
                <stop offset="100%" stopColor="var(--accent)" />
              </linearGradient>
            </defs>

            {/* Calligraphic Cursive Signature Body "Natanon" (Stage 1: Main Characters Draw) */}
            <motion.path
              d={HERO_CONFIG.SIGNATURE.PATHS.BODY}
              variants={pathVariants}
              stroke="url(#sig-gradient)"
              strokeWidth={HERO_CONFIG.SIGNATURE.STROKES.BODY}
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{ willChange: "transform" }}
            />

            {/* Stage 2: Crossing the 't' */}
            <motion.path
              d={HERO_CONFIG.SIGNATURE.PATHS.CROSSBAR}
              variants={crossbarVariants}
              stroke="url(#sig-gradient)"
              strokeWidth={HERO_CONFIG.SIGNATURE.STROKES.CROSSBAR}
              strokeLinecap="round"
              style={{ willChange: "transform" }}
            />

            {/* Stage 3: Confident Underline Flourish */}
            <motion.path
              d={HERO_CONFIG.SIGNATURE.PATHS.FLOURISH}
              variants={flourishVariants}
              stroke="url(#sig-gradient)"
              strokeWidth={HERO_CONFIG.SIGNATURE.STROKES.FLOURISH}
              strokeLinecap="round"
              style={{ willChange: "transform" }}
            />
          </svg>
        </motion.div>

        {/* Strategic Typewriter Reveal (GPU-Accelerated container) */}
        <motion.div
          variants={typewriterContainerVariants}
          initial="hidden"
          animate={animateState}
          className="w-full flex justify-center text-center overflow-hidden py-2 transform-gpu"
          style={{ willChange: "transform" }}
        >
          <p className="font-sans font-light text-[clamp(1rem,2vw,1.5rem)] text-text-secondary tracking-[0.2em] sm:tracking-[0.25em] leading-[2.2] select-none flex flex-wrap justify-center items-center max-w-[85vw] md:max-w-4xl">
            {sentenceCharacters.map((item, index) => (
              <motion.span
                key={index}
                variants={characterVariants}
                className={item.isEmphasis ? "font-bold text-[clamp(1.05rem,2.1vw,1.6rem)] gradient-text tracking-widest" : ""}
                style={{ willChange: "opacity" }}
              >
                {item.char === " " ? "\u00A0" : item.char}
              </motion.span>
            ))}
            
            {/* Blinking Typist Cursor */}
            <motion.span
              variants={cursorVariants}
              className="inline-block w-[3px] h-[1.1em] bg-brand ml-1 align-middle"
            />
          </p>
        </motion.div>
      </div>
    </section>
  );
});

Hero.displayName = 'Hero';
export default Hero;
