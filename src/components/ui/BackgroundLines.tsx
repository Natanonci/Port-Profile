"use client";
import { motion } from 'framer-motion';

/**
 * Animated vertical running lines background using Framer Motion.
 * This ensures the animation is visible and smooth across all browsers.
 */
export default function BackgroundLines() {
  const lines = [
    { left: '15%', duration: 6, delay: 0 },
    { left: '85%', duration: 8, delay: 2 },
  ];

  return (
    <div className="bg-lines" style={{ zIndex: 1 }} aria-hidden="true">
      {lines.map((line, i) => (
        <div
          key={i}
          className="bg-line"
          style={{
            left: line.left,
          }}
        >
          {/* Animated glow segment */}
          <motion.div
            initial={{ y: '-100vh' }}
            animate={{ y: '100vh' }}
            transition={{
              duration: line.duration,
              repeat: Infinity,
              ease: "linear",
              delay: line.delay
            }}
            className="absolute left-0 w-[2px] h-[40vh] opacity-100"
            style={{
              background: 'linear-gradient(180deg, transparent, var(--color-accent-primary), #fff, var(--color-accent-primary), transparent)',
              filter: 'blur(1px)'
            }}
          />
        </div>
      ))}
    </div>
  );
}

