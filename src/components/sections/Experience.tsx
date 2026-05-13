"use client";

import React, { memo } from 'react';
import { TIMELINE } from '../../constants';
import RevealSection, { RevealItem } from '../ui/RevealSection';

/**
 * Experience / Education timeline section.
 */
const Experience = memo(() => {
  return (
    <section id="experience" className="relative w-full h-full flex flex-col items-center justify-center px-6 md:px-12 lg:px-24">
      <div className="w-full max-w-[80vw] mx-auto flex flex-col items-center justify-center text-center">
        
        <RevealSection stagger className="w-full flex flex-col items-center">
          <RevealItem>
            <div className="inline-flex items-center gap-4 mb-12">
              <span className="text-sm font-mono text-text-muted tracking-[0.3em]">04</span>
              <span className="w-16 h-[1px] bg-border-subtle" />
              <span className="text-sm uppercase tracking-[0.3em] text-text-secondary font-bold">
                Workflow
              </span>
            </div>
          </RevealItem>

          <RevealItem>
            <h2 className="text-[clamp(2.5rem,7vw,7rem)] font-bold tracking-tight leading-[1.1] mb-[8vh] text-text-primary">
              Experience & <br />
              <span className="gradient-text">Education</span>.
            </h2>
          </RevealItem>

          <div className="w-full space-y-16 text-left">
            {TIMELINE.map((item) => (
              <RevealItem key={item.id}>
                <div className="flex flex-col md:flex-row gap-8 md:gap-16 border-t border-border-subtle pt-12 group hover:border-accent-gold transition-colors duration-500">
                  
                  <div className="w-full md:w-1/3 shrink-0 flex flex-col justify-between">
                    <span className="text-sm font-mono tracking-widest uppercase text-text-muted group-hover:text-text-secondary transition-colors duration-500 mb-4">
                      {item.period}
                    </span>
                    <span
                      className="inline-flex self-start px-4 py-2 rounded-full text-[10px] font-bold uppercase tracking-[0.2em] transition-colors duration-500"
                      style={{
                        fontFamily: 'var(--font-mono)',
                        background: item.type === 'experience' ? 'var(--color-accent-glow)' : 'var(--color-bg-tertiary)',
                        color: item.type === 'experience' ? 'var(--color-accent-gold)' : 'var(--color-text-muted)',
                      }}
                    >
                      {item.type}
                    </span>
                  </div>

                  <div className="w-full md:w-2/3">
                    <h3 className="text-[clamp(1.5rem,3vw,2.5rem)] font-bold tracking-tight mb-[1vh] text-text-primary">
                      {item.title}
                    </h3>
                    <p className="text-[min(14px,1vw)] text-accent-gold font-semibold mb-[2vh] font-mono tracking-wider uppercase">
                      {item.organization}
                    </p>
                    <p className="text-[clamp(0.9rem,1.4vw,1.2rem)] text-text-secondary leading-relaxed font-light">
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
