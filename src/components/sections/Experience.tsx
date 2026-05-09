"use client";

import React, { memo } from 'react';
import { TIMELINE } from '../../data/constants';
import RevealSection, { RevealItem } from '../ui/RevealSection';

/**
 * Experience / Education timeline section.
 * Centered layout.
 */
const Experience = memo(() => {
  return (
    <section id="experience" className="relative w-full h-full flex flex-col items-center justify-center px-6 md:px-12 lg:px-24">
      <div className="w-full max-w-4xl mx-auto flex flex-col items-center justify-center text-center">
        
        <RevealSection stagger className="w-full flex flex-col items-center">
          <RevealItem>
            <div className="inline-flex items-center gap-4 mb-12">
              <span className="text-sm font-mono text-[var(--color-text-muted)] tracking-[0.3em]">04</span>
              <span className="w-16 h-[1px] bg-[var(--color-border-subtle)]" />
              <span className="text-sm uppercase tracking-[0.3em] text-[var(--color-text-secondary)] font-bold">
                Workflow
              </span>
            </div>
          </RevealItem>

          <RevealItem>
            <h2 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-[1.1] mb-24">
              Experience & <br />
              <span className="gradient-text">Education</span>.
            </h2>
          </RevealItem>

          <div className="w-full space-y-16 text-left">
            {TIMELINE.map((item) => (
              <RevealItem key={item.id}>
                <div className="flex flex-col md:flex-row gap-8 md:gap-16 border-t border-[var(--color-border-subtle)] pt-12 group hover:border-[var(--color-accent-primary)] transition-colors duration-500">
                  
                  <div className="w-full md:w-1/3 shrink-0 flex flex-col justify-between">
                    <span className="text-sm font-mono tracking-widest uppercase text-[var(--color-text-muted)] group-hover:text-[var(--color-text-secondary)] transition-colors duration-500 mb-4">
                      {item.period}
                    </span>
                    <span
                      className="inline-flex self-start px-4 py-2 rounded-full text-[10px] font-bold uppercase tracking-[0.2em] transition-colors duration-500"
                      style={{
                        fontFamily: 'var(--font-mono)',
                        background: item.type === 'experience' ? 'var(--color-accent-glow)' : 'rgba(255,255,255,0.05)',
                        color: item.type === 'experience' ? 'var(--color-accent-primary)' : 'var(--color-text-secondary)',
                      }}
                    >
                      {item.type}
                    </span>
                  </div>

                  <div className="w-full md:w-2/3">
                    <h3 className="text-3xl lg:text-4xl font-bold tracking-tight mb-4 text-white">
                      {item.title}
                    </h3>
                    <p className="text-lg text-[var(--color-accent-primary)] font-semibold mb-6 font-mono tracking-wider uppercase text-sm">
                      {item.organization}
                    </p>
                    <p className="text-lg text-[var(--color-text-secondary)] leading-relaxed font-light">
                      {item.description}
                    </p>
                  </div>

                </div>
              </RevealItem>
            ))}
          </div>
        </RevealSection>

      </div>
    </section>
  );
});

Experience.displayName = 'Experience';
export default Experience;

