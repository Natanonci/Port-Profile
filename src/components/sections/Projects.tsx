"use client";

import React, { memo, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PROJECTS } from '../../data/constants';
import { useCarouselStore } from '../../store/useCarouselStore';

/**
 * Projects section — Fullscreen snap scrolling with stacked cards effect.
 * Perfect centering, no overflow, 100vh fit.
 */
const Projects = memo(() => {
  const { projectIndex, direction } = useCarouselStore();

  return (
    <section id="projects" className="relative w-full h-full flex items-center justify-center px-6 overflow-hidden">
      <div className="relative w-full max-w-5xl h-[75vh] max-h-[700px] flex items-center justify-center perspective-[1000px] top-10">
        <AnimatePresence initial={false}>
          {PROJECTS.map((project, idx) => {
            const offset = idx - projectIndex;

            // Only render active card, stacked cards behind, or the next one sliding in
            if (offset < -3 || offset > 1) return null;

            return (
              <motion.div
                key={project.id}
                initial={{ 
                  x: direction > 0 ? '100%' : '-100%', 
                  opacity: 0,
                  scale: 0.9
                }}
                animate={{
                  y: offset < 0 ? offset * 40 : (offset > 0 ? '100%' : 0),
                  scale: offset < 0 ? 1 - Math.abs(offset) * 0.05 : 1,
                  opacity: offset < -2 ? 0 : (offset > 0 ? 0 : 1),
                  zIndex: 10 - Math.abs(offset),
                }}
                exit={{ 
                  x: direction > 0 ? '-100%' : '100%', 
                  opacity: 0,
                  scale: 0.8
                }}
                transition={{ 
                  type: "spring", 
                  stiffness: 260, 
                  damping: 25,
                  mass: 1.2
                }}
                className="absolute w-full h-full bg-[#0a0a0f] border border-[var(--color-border-subtle)] rounded-3xl p-8 md:p-12 flex flex-col md:flex-row gap-8 md:gap-12 overflow-hidden"
                style={{
                  boxShadow: offset === 0 ? '0 30px 60px -15px rgba(0,0,0,0.8)' : 'none',
                  // Fallback dark color for the stacked effect depth
                  backgroundColor: `rgba(10, 10, 15, ${1 - Math.abs(offset) * 0.15})` 
                }}
              >
                {/* Left Column: Content */}
                <div className="w-full md:w-1/2 flex flex-col justify-center h-full">
                  <div className="flex items-center gap-3 mb-6">
                    <span className="px-3 py-1 bg-[var(--color-bg-glass)] border border-[var(--color-border-subtle)] rounded-full text-[10px] font-mono text-[var(--color-text-muted)] tracking-widest">
                      {project.number}
                    </span>
                    <span className="text-[11px] font-mono text-[var(--color-accent-primary)] tracking-[0.2em] uppercase">
                      • {project.subtitle}
                    </span>
                  </div>
                  
                  <h3 className="text-3xl md:text-5xl lg:text-6xl font-bold tracking-tighter mb-6 leading-[1.1]">
                    {project.title}
                  </h3>
                  
                  <p className="text-[var(--color-text-secondary)] text-sm md:text-base leading-relaxed mb-8 max-w-lg font-light">
                    {project.description}
                  </p>
                  
                  <div className="flex flex-wrap items-center gap-3 mt-4">
                    <a 
                      href={project.githubFrontend} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 text-gray-300 hover:text-white transition-all text-[11px] font-medium"
                    >
                      <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 496 512" className="w-3.5 h-3.5" xmlns="http://www.w3.org/2000/svg"><path d="M165.9 397.4c0 2-2.3 3.6-5.2 3.6-3.3.3-5.6-1.3-5.6-3.6 0-2 2.3-3.6 5.2-3.6 3-.3 5.6 1.3 5.6 3.6zm-31.1-4.5c-.7 2 1.3 4.3 4.3 4.9 2.6 1 5.6 0 6.2-2s-1.3-4.3-4.3-5.2c-2.6-.7-5.5.3-6.2 2.3zm44.2-1.7c-2.9.7-4.9 2.6-4.6 4.9.3 2 2.9 3.3 5.9 2.6 2.9-.7 4.9-2.6 4.6-4.6-.3-1.9-3-3.2-5.9-2.9zM244.8 8C106.1 8 0 113.3 0 252c0 110.9 69.8 205.8 169.5 239.2 12.8 2.3 17.3-5.6 17.3-12.1 0-6.2-.3-40.4-.3-61.4 0 0-70 15-84.7-29.8 0 0-11.4-29.1-27.8-36.6 0 0-22.9-15.7 1.6-15.4 0 0 24.9 2 38.6 25.8 21.9 38.6 58.6 27.5 72.9 20.9 2.3-16 8.8-27.1 16-33.7-55.9-6.2-112.3-14.3-112.3-110.5 0-27.5 7.6-41.3 23.6-58.9-2.6-6.5-11.1-33.3 2.6-67.9 20.9-6.5 69 27 69 27 20-5.6 41.5-8.5 62.8-8.5s42.8 2.9 62.8 8.5c0 0 48.1-33.6 69-27 13.7 34.7 5.2 61.4 2.6 67.9 16 17.7 25.8 31.5 25.8 58.9 0 96.5-58.9 104.2-114.8 110.5 9.2 7.9 17 22.9 17 46.4 0 33.7-.3 75.4-.3 83.6 0 6.5 4.6 14.4 17.3 12.1C428.2 457.8 496 362.9 496 252 496 113.3 383.5 8 244.8 8z"></path></svg>
                      Frontend
                    </a>
                    <a 
                      href={project.githubBackend} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 text-gray-300 hover:text-white transition-all text-[11px] font-medium"
                    >
                      <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 496 512" className="w-3.5 h-3.5" xmlns="http://www.w3.org/2000/svg"><path d="M165.9 397.4c0 2-2.3 3.6-5.2 3.6-3.3.3-5.6-1.3-5.6-3.6 0-2 2.3-3.6 5.2-3.6 3-.3 5.6 1.3 5.6 3.6zm-31.1-4.5c-.7 2 1.3 4.3 4.3 4.9 2.6 1 5.6 0 6.2-2s-1.3-4.3-4.3-5.2c-2.6-.7-5.5.3-6.2 2.3zm44.2-1.7c-2.9.7-4.9 2.6-4.6 4.9.3 2 2.9 3.3 5.9 2.6 2.9-.7 4.9-2.6 4.6-4.6-.3-1.9-3-3.2-5.9-2.9zM244.8 8C106.1 8 0 113.3 0 252c0 110.9 69.8 205.8 169.5 239.2 12.8 2.3 17.3-5.6 17.3-12.1 0-6.2-.3-40.4-.3-61.4 0 0-70 15-84.7-29.8 0 0-11.4-29.1-27.8-36.6 0 0-22.9-15.7 1.6-15.4 0 0 24.9 2 38.6 25.8 21.9 38.6 58.6 27.5 72.9 20.9 2.3-16 8.8-27.1 16-33.7-55.9-6.2-112.3-14.3-112.3-110.5 0-27.5 7.6-41.3 23.6-58.9-2.6-6.5-11.1-33.3 2.6-67.9 20.9-6.5 69 27 69 27 20-5.6 41.5-8.5 62.8-8.5s42.8 2.9 62.8 8.5c0 0 48.1-33.6 69-27 13.7 34.7 5.2 61.4 2.6 67.9 16 17.7 25.8 31.5 25.8 58.9 0 96.5-58.9 104.2-114.8 110.5 9.2 7.9 17 22.9 17 46.4 0 33.7-.3 75.4-.3 83.6 0 6.5 4.6 14.4 17.3 12.1C428.2 457.8 496 362.9 496 252 496 113.3 383.5 8 244.8 8z"></path></svg>
                      Backend
                    </a>
                  </div>
                </div>

                {/* Right Column: Large Wireframe Placeholder */}
                <div className="w-full md:w-1/2 h-full rounded-2xl border border-[var(--color-border-subtle)] bg-[#111118] flex items-center justify-center relative group overflow-hidden shrink-0">
                  <div className="absolute inset-4 border border-[var(--color-border-subtle)] opacity-30 group-hover:opacity-60 transition-opacity duration-700 flex flex-col items-center justify-center bg-[var(--color-bg-glass)]">
                    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" className="text-[var(--color-text-muted)] mb-6 group-hover:text-[var(--color-accent-primary)] group-hover:scale-110 transition-all duration-700">
                      <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                      <circle cx="8.5" cy="8.5" r="1.5" />
                      <polyline points="21 15 16 10 5 21" />
                    </svg>
                    <span className="font-mono text-xs tracking-widest uppercase text-[var(--color-text-muted)] group-hover:text-[var(--color-text-secondary)] transition-colors duration-500">
                      {project.title} Interface
                    </span>
                  </div>
                  
                  {/* Subtle glare effect */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-[rgba(255,255,255,0.02)] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000 transform -translate-x-full group-hover:translate-x-full" />
                </div>
                
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </section>
  );
});

Projects.displayName = 'Projects';
export default Projects;
