"use client";

import React, { memo } from 'react';
import { PERSONAL, UI_CONFIG } from '../../constants';
import RevealSection, { RevealItem } from '../ui/RevealSection';
import { useCarouselStore } from '../../store/useCarouselStore';

/**
 * Hero section — Perfectly centered, spacious, and majestic.
 * Uses staggered RevealItems for a cascading entrance effect.
 */
const Hero = memo(({ show }: { show?: boolean }) => {
  const { nextSlide } = useCarouselStore();

  return (
    <section
      id="home"
      className="relative w-full h-full flex items-center justify-center px-6 md:px-12 lg:px-24 overflow-hidden bg-transparent"
      aria-label="Hero"
    >
      <div className="w-full max-w-[85vw] mx-auto flex flex-col items-center justify-center text-center relative z-10 transform-gpu">
        <RevealSection stagger trigger={show} className="flex flex-col items-center">

          {/* Title Badge */}
          <RevealItem>
            <div className="inline-flex items-center gap-[1.5vw] mb-[4vh]">
              <span className="w-[4vw] max-w-[48px] h-[1px] bg-accent-gold" aria-hidden="true" />
              <p className="text-[min(14px,1vw)] font-mono text-accent-gold tracking-[0.3em] uppercase font-bold">
                {PERSONAL.title}
              </p>
              <span className="w-[4vw] max-w-[48px] h-[1px] bg-accent-gold" aria-hidden="true" />
            </div>
          </RevealItem>

          {/* Main Heading */}
          <RevealItem>
            <h1 className="text-[clamp(2.5rem,8vw,8rem)] font-bold tracking-tighter leading-[1.05] mb-[4vh]">
              {UI_CONFIG.HERO.HEADING_TOP} <span className="gradient-text">{UI_CONFIG.HERO.HEADING_ACCENT}</span>
              <br />
              <span className="italic font-light">{UI_CONFIG.HERO.HEADING_SUB}</span>
            </h1>
          </RevealItem>

          {/* Subheading */}
          <RevealItem>
            <p className="text-[clamp(1rem,2vw,1.8rem)] text-text-secondary font-light max-w-[65vw] mb-[6vh] leading-relaxed">
              I&apos;m{' '}
              <span className="text-text-primary font-semibold">
                {PERSONAL.name}
              </span>
              , a {UI_CONFIG.HERO.SUBHEADING}
            </p>
          </RevealItem>

          {/* CTA Buttons */}
          <RevealItem>
            <div className="flex flex-wrap justify-center items-center gap-8">
              <a
                href="#contact"
                className="inline-flex items-center gap-4 px-12 py-6 rounded-full bg-sunset text-white font-bold hover:scale-105 active:scale-95 text-xl shadow-shadow-gold cursor-pointer"
              >
                {UI_CONFIG.HERO.HIRE_LABEL}
              </a>
              <a
                href="#projects"
                className="px-12 py-6 border border-border-subtle rounded-full font-bold text-text-primary hover:border-accent-gold hover:bg-bg-glass text-xl font-mono"
              >
                {UI_CONFIG.HERO.WORK_LABEL}
              </a>
            </div>
          </RevealItem>
        </RevealSection>
      </div>
    </section>
  );
});

Hero.displayName = 'Hero';
export default Hero;
