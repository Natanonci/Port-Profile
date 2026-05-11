"use client";

import React, { memo, useMemo } from 'react';
import { PERSONAL } from '../../constants';
import RevealSection, { RevealItem } from '../ui/RevealSection';

/**
 * About section — Perfectly centered, majestic.
 */
const About = memo(() => {
  const stats = useMemo(() => [
    { value: '100%', label: 'Responsive' },
    { value: '100+', label: 'Concurrent Users' },
    { value: '50+', label: 'API Endpoints' },
  ], []);

  return (
    <section id="about" className="relative w-full h-full flex flex-col items-center justify-center px-6 md:px-12 lg:px-24">
      <div className="w-full max-w-5xl mx-auto flex flex-col items-center justify-center text-center">
        
        <RevealSection stagger className="flex flex-col items-center">
          <RevealItem>
            <div className="inline-flex items-center gap-4 mb-12">
              <span className="text-sm font-mono text-text-muted tracking-[0.3em]">01</span>
              <span className="w-16 h-[1px] bg-border-subtle" />
              <span className="text-sm uppercase tracking-[0.3em] text-text-secondary font-bold">
                About Me
              </span>
            </div>
          </RevealItem>

          <RevealItem>
            <h2 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-[1.1] mb-16 text-text-primary">
              Where <span className="gradient-text">Culinary Art</span>
              <br />
              Meets Code.
            </h2>
          </RevealItem>

          <RevealItem>
            <p className="text-xl md:text-2xl text-text-secondary leading-relaxed font-light mb-24 max-w-4xl mx-auto">
              {PERSONAL.bio}
            </p>
          </RevealItem>

          {/* Stats perfectly centered */}
          <RevealItem>
            <div className="flex flex-wrap justify-center gap-16 md:gap-32 pt-16 border-t border-border-subtle w-full">
              {stats.map((stat) => (
                <div key={stat.label} className="flex flex-col items-center">
                  <p className="text-4xl lg:text-6xl font-bold mb-4 text-text-primary">
                    {stat.value}
                  </p>
                  <p className="text-xs md:text-sm uppercase tracking-[0.3em] font-mono text-accent-gold font-semibold">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </RevealItem>
        </RevealSection>

      </div>
    </section>
  );
});

About.displayName = 'About';
export default About;
