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
      <div className="w-full max-w-[85vw] mx-auto flex flex-col items-center justify-center text-center">
        
        <RevealSection stagger className="flex flex-col items-center">
          <RevealItem>
            <div className="inline-flex items-center gap-4 mb-12">
              <span className="text-sm font-mono text-text-secondary opacity-50 tracking-[0.3em]">01</span>
              <span className="w-16 h-[1px] bg-border" />
              <span className="text-sm uppercase tracking-[0.3em] text-text-secondary font-bold">
                About Me
              </span>
            </div>
          </RevealItem>

          <RevealItem>
            <h2 className="text-[clamp(2.5rem,7vw,7rem)] font-bold tracking-tight leading-[1.1] mb-[6vh] text-text-primary">
              Where <span className="gradient-text font-script font-medium">Culinary Art</span>
              <br />
              Meets Code.
            </h2>
          </RevealItem>

          <RevealItem>
            <p className="text-[clamp(1rem,1.8vw,1.5rem)] text-text-secondary leading-relaxed font-light mb-[8vh] max-w-[70vw] mx-auto">
              {PERSONAL.bio}
            </p>
          </RevealItem>

          {/* Stats perfectly centered */}
          <RevealItem>
            <div className="flex flex-wrap justify-center gap-[6vw] md:gap-[10vw] pt-[6vh] border-t border-border w-full">
              {stats.map((stat) => (
                <div key={stat.label} className="flex flex-col items-center">
                  <p className="text-[clamp(2rem,5vw,5rem)] font-bold mb-[1vh] text-text-primary">
                    {stat.value}
                  </p>
                  <p className="text-[min(12px,0.8vw)] uppercase tracking-[0.3em] font-mono text-brand font-semibold">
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
