"use client";

import React, { memo } from 'react';
import { PERSONAL } from '../../data/constants';
import RevealSection, { RevealItem } from '../ui/RevealSection';

/**
 * Contact slide — Perfectly centered with Abyssal Lotus theme.
 */
const Contact = memo(() => {
  return (
    <footer id="contact" className="relative w-full h-full flex flex-col items-center justify-center px-6 md:px-12 lg:px-24">
      <div className="w-full max-w-4xl mx-auto flex flex-col items-center justify-center text-center">
        
        <RevealSection stagger className="w-full flex flex-col items-center">
          <RevealItem>
            <div className="inline-flex items-center gap-4 mb-12">
              <span className="text-sm font-mono text-[var(--color-text-muted)] tracking-[0.3em]">05</span>
              <span className="w-16 h-[1px] bg-[var(--color-border-subtle)]" />
              <span className="text-sm uppercase tracking-[0.3em] text-[var(--color-text-secondary)] font-bold">
                Connect
              </span>
            </div>
          </RevealItem>

          <RevealItem>
            <h2 className="text-6xl md:text-8xl lg:text-9xl font-bold tracking-tight leading-[1.05] mb-12 text-[var(--color-text-primary)]">
              Let's <span className="gradient-text italic pr-2">Build</span>
              <br />
              Together.
            </h2>
          </RevealItem>

          <RevealItem>
            <p className="text-xl md:text-2xl text-[var(--color-text-secondary)] font-light max-w-2xl mx-auto leading-relaxed mb-20">
              I'm always open to new opportunities, collaborations, and interesting projects.
            </p>
          </RevealItem>

          <RevealItem>
            <a
              href={`mailto:${PERSONAL.email}`}
              className="inline-flex items-center gap-4 px-12 py-6 rounded-full bg-[var(--color-text-primary)] text-[var(--color-bg-primary)] font-bold transition-all hover:scale-105 active:scale-95 text-xl neon-glow-hover"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="4" width="20" height="16" rx="2" />
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
              </svg>
              Say Hello
            </a>
          </RevealItem>

          <RevealItem>
            <div className="flex flex-wrap justify-center items-center gap-12 mt-24 pt-12 border-t border-[var(--color-border-subtle)] w-full text-[var(--color-text-muted)] font-mono text-sm uppercase tracking-widest">
              <a href={`mailto:${PERSONAL.email}`} className="hover:text-[var(--color-text-primary)] transition-colors duration-300">
                {PERSONAL.email}
              </a>
              <a href={`tel:${PERSONAL.phone.replace(/-/g, '')}`} className="hover:text-[var(--color-text-primary)] transition-colors duration-300">
                {PERSONAL.phone}
              </a>
              <span>&copy; {new Date().getFullYear()} {PERSONAL.name}</span>
            </div>
          </RevealItem>
        </RevealSection>

      </div>
    </footer>
  );
});

Contact.displayName = 'Contact';
export default Contact;

