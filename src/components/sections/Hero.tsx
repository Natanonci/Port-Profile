"use client";

import { motion } from 'framer-motion';
import { PERSONAL } from '../../data/constants';
import RevealSection, { RevealItem } from '../ui/RevealSection';
import { useCarouselStore } from '../../store/useCarouselStore';

/**
 * Hero section — Perfectly centered, spacious, and majestic.
 * Uses staggered RevealItems for a cascading entrance effect.
 */
export default function Hero({ show }: { show?: boolean }) {
  const { nextSlide } = useCarouselStore();

  return (
    <section
      id="home"
      className="relative w-full h-full flex items-center justify-center px-6 md:px-12 lg:px-24 overflow-hidden"
      aria-label="Hero"
    >
      {/* Centered Background Glow */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={show ? { opacity: 0.2 } : { opacity: 0 }}
        transition={{ duration: 2, delay: 1 }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vw] max-w-[1000px] max-h-[1000px] rounded-full bg-[var(--color-accent-glow)] blur-[150px] -z-10 pointer-events-none"
        aria-hidden="true"
      />

      <div className="w-full max-w-5xl mx-auto flex flex-col items-center justify-center text-center">
        <RevealSection stagger trigger={show} className="flex flex-col items-center">

          {/* Title Badge */}
          <RevealItem>
            <div className="inline-flex items-center gap-4 mb-12">
              <span className="w-12 h-[1px] bg-[var(--color-accent-primary)]" aria-hidden="true" />
              <p className="text-sm font-mono text-[var(--color-accent-primary)] tracking-[0.3em] uppercase font-bold">
                {PERSONAL.title}
              </p>
              <span className="w-12 h-[1px] bg-[var(--color-accent-primary)]" aria-hidden="true" />
            </div>
          </RevealItem>

          {/* Main Heading */}
          <RevealItem>
            <h1 className="text-6xl md:text-8xl lg:text-9xl font-bold tracking-tighter leading-[1.05] mb-12">
              Building <span className="gradient-text">digital</span>
              <br />
              <span className="italic font-light">experiences.</span>
            </h1>
          </RevealItem>

          {/* Subheading */}
          <RevealItem>
            <p className="text-xl md:text-3xl text-[var(--color-text-secondary)] font-light max-w-3xl mb-20 leading-relaxed">
              I&apos;m{' '}
              <span className="text-[var(--color-text-primary)] font-semibold">
                {PERSONAL.name}
              </span>
              , a full-stack developer transforming complex problems into elegant, user-centric web
              applications.
            </p>
          </RevealItem>

          {/* CTA Buttons */}
          <RevealItem>
            <div className="flex flex-wrap justify-center items-center gap-8">
              <button
                onClick={nextSlide}
                className="px-10 py-5 bg-[var(--color-accent-primary)] text-white rounded-full font-bold transition-transform hover:scale-105 active:scale-95 text-lg neon-glow-hover shadow-[0_0_15px_var(--color-accent-primary)] cursor-pointer"
              >
                Explore Work
              </button>
              <a
                href={`mailto:${PERSONAL.email}`}
                className="px-10 py-5 border border-[var(--color-border-subtle)] rounded-full font-bold text-[var(--color-text-primary)] transition-all hover:border-[var(--color-accent-secondary)] hover:bg-[var(--color-bg-glass)] text-lg neon-glow-hover"
              >
                Let&apos;s Talk
              </a>
            </div>
          </RevealItem>
        </RevealSection>
      </div>
    </section>
  );
}
