"use client";
import { motion, AnimatePresence } from 'framer-motion';
import { PROJECTS } from '../../data/constants';
import { useCarouselStore } from '../../store/useCarouselStore';

/**
 * Projects section — Fullscreen snap scrolling with stacked cards effect.
 * Perfect centering, no overflow, 100vh fit.
 */
export default function Projects() {
  const { projectIndex, direction } = useCarouselStore();

  return (
    <section id="projects" className="relative w-full h-full flex items-center justify-center px-6 overflow-hidden">
      <div className="relative w-full max-w-6xl h-[85vh] max-h-[800px] flex items-center justify-center perspective-[1000px]">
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
                className="absolute w-full h-full bg-[#0a0a0f] border border-[var(--color-border-subtle)] rounded-3xl p-8 md:p-16 flex flex-col md:flex-row gap-8 md:gap-16 overflow-hidden"
                style={{
                  boxShadow: offset === 0 ? '0 30px 60px -15px rgba(0,0,0,0.8)' : 'none',
                  // Fallback dark color for the stacked effect depth
                  backgroundColor: `rgba(10, 10, 15, ${1 - Math.abs(offset) * 0.15})` 
                }}
              >
                {/* Left Column: Content */}
                <div className="w-full md:w-1/2 flex flex-col justify-center h-full">
                  <div className="flex items-center gap-3 mb-6">
                    <span className="px-3 py-1 bg-[var(--color-bg-glass)] border border-[var(--color-border-subtle)] rounded-full text-xs font-mono text-[var(--color-text-muted)] tracking-widest">
                      {project.number}
                    </span>
                    <span className="text-sm font-mono text-[var(--color-accent-primary)] tracking-[0.2em] uppercase">
                      • {project.subtitle}
                    </span>
                  </div>
                  
                  <h3 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tighter mb-8 leading-[1.1]">
                    {project.title}
                  </h3>
                  
                  <p className="text-[var(--color-text-secondary)] text-base md:text-lg leading-relaxed mb-12 max-w-lg font-light">
                    {project.description}
                  </p>
                  
                  <div className="flex flex-wrap items-center gap-4 mt-auto">
                    <button className="px-8 py-3.5 bg-[#f0f0f5] text-[#0a0a0f] rounded-full font-medium transition-transform hover:scale-105 active:scale-95 text-sm">
                      Live Demo
                    </button>
                    <button className="px-8 py-3.5 bg-[#111118] text-[#f0f0f5] border border-[var(--color-border-subtle)] rounded-full font-medium transition-all hover:border-[var(--color-text-muted)] hover:bg-[var(--color-bg-glass)] active:scale-95 text-sm">
                      GitHub
                    </button>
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
}

