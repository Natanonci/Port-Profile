"use client";
import { motion } from 'framer-motion';

interface SectionDividerProps {
  number: string;
  title: string;
}

/**
 * Crashunix-style horizontal divider with section numbering.
 */
export default function SectionDivider({ number, title }: SectionDividerProps) {
  return (
    <div className="relative w-full mb-24 md:mb-40 flex items-center justify-center">
      {/* Full width line */}
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
        className="absolute left-0 w-full h-[1px] bg-[var(--color-border-subtle)] origin-left"
      />
      
      {/* Centered container for text */}
      <div className="max-w-5xl w-full mx-auto px-6 relative z-10 flex">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="bg-[var(--color-bg-primary)] pr-8 font-mono flex items-center gap-6"
        >
          <span className="text-2xl md:text-3xl font-light text-[var(--color-text-muted)]">
            {number}
          </span>
          <span className="text-sm uppercase tracking-[0.25em] text-[var(--color-text-secondary)] font-medium">
            // {title}
          </span>
        </motion.div>
      </div>
    </div>
  );
}

