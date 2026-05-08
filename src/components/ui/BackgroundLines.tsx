"use client";

import { motion } from 'framer-motion';

// ─── Line Configuration ──────────────────────────────────
const LINES = [
  { left: '5%', duration: 6, delay: 0 },
  { left: '95%', duration: 8, delay: 2 },
] as const;

/**
 * BackgroundLines — Animated vertical glow lines on both sides of the viewport.
 * Inspired by udayahireexe.vercel.app. Pure decorative, hidden from assistive tech.
 */
export default function BackgroundLines() {
  return (
    <div className="bg-lines" style={{ zIndex: 1 }} aria-hidden="true">
      {LINES.map((line, i) => (
        <div
          key={i}
          className="bg-line"
          style={{ left: line.left }}
        >
          <motion.div
            initial={{ y: '-100vh' }}
            animate={{ y: '100vh' }}
            transition={{
              duration: line.duration,
              repeat: Infinity,
              ease: 'linear',
              delay: line.delay,
            }}
            className="absolute left-0 w-[2px] h-[40vh] opacity-100"
            style={{
              background: 'linear-gradient(180deg, transparent, var(--color-accent-primary), #fff, var(--color-accent-primary), transparent)',
              filter: 'blur(1px)',
            }}
          />
        </div>
      ))}
    </div>
  );
}
