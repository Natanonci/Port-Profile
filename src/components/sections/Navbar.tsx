"use client";

import { useState } from 'react';
import { motion } from 'framer-motion';
import { NAV_LINKS } from '../../data/constants';
import { useCarouselStore } from '../../store/useCarouselStore';
import { cn } from '../../utils/cn';

/**
 * Exact replica of parthh.in navbar layout.
 */
export default function Navbar() {
  const { currentIndex, setSlide } = useCarouselStore();
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, index: number) => {
    e.preventDefault();
    setSlide(index);
  };

  const activeId = NAV_LINKS[currentIndex]?.id || NAV_LINKS[0].id;
  const currentIndicatorId = hoveredId || activeId;

  return (
    <motion.header 
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.5 }}
      className="fixed top-6 left-0 right-0 z-50 px-6 md:px-12 flex justify-center pointer-events-none"
    >
      <div 
        className="w-full max-w-7xl flex items-center justify-between px-6 py-3 rounded-full pointer-events-auto"
        style={{ 
          background: 'rgba(10, 10, 10, 0.7)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          border: '1px solid rgba(255, 255, 255, 0.05)',
          boxShadow: '0 10px 40px -10px rgba(0,0,0,0.5)'
        }}
      >
        {/* LEFT SIDE: Logo & Status */}
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2 cursor-pointer hover:opacity-80 transition-opacity">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white">
              <path d="M12 2L2 7l10 5 10-5-10-5z" />
              <path d="M2 17l10 5 10-5" />
              <path d="M2 12l10 5 10-5" />
            </svg>
          </div>
          
          <div className="w-[1px] h-8 bg-[var(--color-border-subtle)]" />
          
          <div className="flex items-center gap-3">
            <div className="relative flex items-center justify-center">
              <div className="w-1.5 h-1.5 rounded-full bg-[var(--color-accent-primary)] relative z-10" />
              <div className="absolute w-3 h-3 rounded-full bg-[var(--color-accent-primary)] opacity-40 animate-ping" />
            </div>
            <div className="flex flex-col">
              <span className="text-[9px] font-bold tracking-widest text-[#94A3B8] uppercase leading-tight font-mono">
                Creative Engineer
              </span>
              <span className="text-[9px] font-bold tracking-widest text-[var(--color-accent-primary)] uppercase leading-tight font-mono">
                Building the Future
              </span>
            </div>
          </div>
        </div>

        {/* CENTER / RIGHT SIDE: Navigation Pill & Buttons */}
        <div className="flex items-center gap-4">
          
          {/* Navigation Pill Container */}
          <nav
            className="hidden md:flex items-center p-1 rounded-full border border-[var(--color-border-subtle)] bg-[rgba(255,255,255,0.03)]"
            onMouseLeave={() => setHoveredId(null)}
          >
            {NAV_LINKS.map((link, index) => {
              const isActive = activeId === link.id;
              
              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={(e) => handleClick(e, index)}
                  onMouseEnter={() => setHoveredId(link.id)}
                  className={cn(
                    "relative px-5 py-2 text-xs font-semibold transition-colors duration-300 z-10 rounded-full cursor-pointer tracking-wide",
                    isActive ? "text-black" : "text-[#A1A1AA] hover:text-white"
                  )}
                >
                  {currentIndicatorId === link.id && (
                    <motion.div
                      layoutId="nav-indicator-pill"
                      className="absolute inset-0 rounded-full bg-white -z-10"
                      transition={{
                        type: "spring",
                        stiffness: 500,
                        damping: 35,
                        mass: 0.8
                      }}
                    />
                  )}
                  {link.label}
                </a>
              );
            })}
          </nav>

          <div className="w-[1px] h-6 bg-[var(--color-border-subtle)] hidden md:block mx-2" />

          {/* Far Right: Actions */}
          <div className="flex items-center gap-3">
            <button className="w-10 h-10 rounded-full border border-[var(--color-border-subtle)] bg-[rgba(255,255,255,0.03)] flex items-center justify-center text-[#A1A1AA] hover:text-white neon-glow-hover transition-colors">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
              </svg>
            </button>
            <a 
              href="mailto:Natanon.ci@gmail.com"
              className="px-6 py-2.5 rounded-full border border-[var(--color-border-subtle)] bg-gradient-to-b from-[rgba(255,255,255,0.1)] to-[rgba(255,255,255,0.02)] text-white text-xs font-semibold tracking-wide neon-glow-hover transition-all"
            >
              Book a Call
            </a>
            <button className="w-10 h-10 rounded-full bg-[#111] border border-[var(--color-border-subtle)] flex items-center justify-center text-white neon-glow-hover transition-colors">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 3a3 3 0 0 0-3 3v12a3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3H6a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3V6a3 3 0 0 0-3-3 3 3 0 0 0-3 3 3 3 0 0 0 3 3h12a3 3 0 0 0 3-3 3 3 0 0 0-3-3z"/>
              </svg>
            </button>
          </div>
        </div>

      </div>
    </motion.header>
  );
}
