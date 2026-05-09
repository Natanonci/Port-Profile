"use client";

import { useEffect } from 'react';

/**
 * Global Spotlight Component
 * Implements a persistent 'Sathwiky' flashlight effect across all pages.
 * Optimized with CSS Custom Properties to avoid React re-renders.
 */
export default function GlobalSpotlight() {
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      // Update CSS variables on the document root for global access
      document.documentElement.style.setProperty('--mouse-x', `${e.clientX}px`);
      document.documentElement.style.setProperty('--mouse-y', `${e.clientY}px`);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div 
      className="pointer-events-none fixed inset-0 z-[9998] transition-opacity duration-300"
      style={{
        background: `radial-gradient(600px circle at var(--mouse-x, 50vw) var(--mouse-y, 50vh), rgba(167, 139, 250, 0.05), transparent 40%)`
      }}
    />
  );
}
