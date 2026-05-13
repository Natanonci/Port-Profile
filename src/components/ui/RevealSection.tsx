"use client";

import React, { memo } from 'react';
import { motion } from 'framer-motion';
import type { ReactNode } from 'react';
import { cn } from '../../utils/cn';
import { useCarouselStore } from '../../store/useCarouselStore';

// ─── Animation Constants ─────────────────────────────────
const EASE_ORGANIC = [0.25, 0.1, 0.25, 1] as const;
const EASE_EXIT = [0.4, 0, 1, 1] as const; // easeIn equivalent as cubic-bezier
const DURATION_REVEAL = 1.6;
const DURATION_EXIT = 0.8;
const STAGGER_INTERVAL = 0.2;

// ─── Types ───────────────────────────────────────────────

interface RevealSectionProps {
  children: ReactNode;
  className?: string;
  /** Delay in milliseconds before animation starts */
  delay?: number;
  /** Vertical offset for the initial hidden state */
  yOffset?: number;
  /** Horizontal offset for the initial hidden state */
  xOffset?: number;
  /** Enable staggered children animation */
  stagger?: boolean;
  /** External trigger — if undefined, uses IntersectionObserver */
  trigger?: boolean;
}

interface RevealItemProps {
  children: ReactNode;
  className?: string;
  /** Horizontal offset for the initial hidden state */
  xOffset?: number;
  /** Vertical offset for the initial hidden state */
  yOffset?: number;
}

// ─── RevealSection ───────────────────────────────────────

/**
 * Wrapper that applies smooth directional reveal animation using Framer Motion.
 * Respects global carousel direction for horizontal slide-in/out.
 *
 * @example
 * // Staggered children (each child uses <RevealItem>)
 * <RevealSection stagger trigger={isVisible}>
 *   <RevealItem>First</RevealItem>
 *   <RevealItem>Second</RevealItem>
 * </RevealSection>
 *
 * @example
 * // Single block reveal
 * <RevealSection xOffset={80}>
 *   <div>Content</div>
 * </RevealSection>
 */
const RevealSection = memo(({
  children,
  className = '',
  delay = 0,
  yOffset = 0,
  xOffset = 100,
  stagger = false,
  trigger,
}: RevealSectionProps) => {
  const { direction } = useCarouselStore();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: STAGGER_INTERVAL,
        delayChildren: delay / 1000,
      },
    },
  };

  const animationProps =
    trigger !== undefined
      ? { animate: trigger ? 'visible' : 'hidden' }
      : { whileInView: 'visible', viewport: { once: true, margin: '-100px' } };

  if (stagger) {
    return (
      <motion.div
        variants={containerVariants}
        initial="hidden"
        {...animationProps}
        className={cn(className)}
        style={{ willChange: 'opacity' }}
      >
        {children}
      </motion.div>
    );
  }

  // Default: single block reveal with directional slide
  return (
    <motion.div
      initial="hidden"
      {...animationProps}
      variants={{
        hidden: {
          opacity: 0,
          x: direction > 0 ? xOffset : -xOffset,
          y: yOffset,
        },
        visible: {
          opacity: 1,
          x: 0,
          y: 0,
          transition: {
            duration: DURATION_REVEAL,
            ease: EASE_ORGANIC,
            delay: delay / 1000,
          },
        },
        exit: {
          opacity: 0,
          x: direction > 0 ? -xOffset : xOffset,
          transition: { duration: DURATION_EXIT, ease: EASE_EXIT },
        },
      }}
      className={cn(className)}
      style={{ willChange: 'transform, opacity' }}
    >
      {children}
    </motion.div>
  );
});

export default RevealSection;

// ─── RevealItem ──────────────────────────────────────────

/**
 * Child component for staggered reveals.
 * Must be used inside `<RevealSection stagger>`.
 */
export const RevealItem = memo(({
  children,
  className = '',
  xOffset = 100,
  yOffset = 0,
}: RevealItemProps) => {
  const { direction } = useCarouselStore();

  const itemVariants = {
    hidden: {
      opacity: 0,
      x: direction > 0 ? xOffset : -xOffset,
      y: yOffset,
    },
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      transition: { duration: DURATION_REVEAL, ease: EASE_ORGANIC },
    },
    exit: {
      opacity: 0,
      x: direction > 0 ? -xOffset : xOffset,
      transition: { duration: DURATION_EXIT, ease: EASE_EXIT },
    },
  };

  return (
    <motion.div 
      variants={itemVariants} 
      className={className}
      style={{ willChange: 'transform, opacity' }}
    >
      {children}
    </motion.div>
  );
});

RevealSection.displayName = 'RevealSection';
RevealItem.displayName = 'RevealItem';
