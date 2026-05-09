"use client";

import React, { useEffect, useRef } from "react";

/**
 * GlobalMouseTracker — Optimizes mouse tracking for the entire application.
 * Updates CSS Custom Properties (--mouse-x, --mouse-y) on documentElement
 * using requestAnimationFrame to bypass React re-renders.
 */
export default function GlobalMouseTracker() {
  const mousePos = useRef({ x: -100, y: -100 });
  const rafId = useRef<number | null>(null);

  useEffect(() => {
    const updateCSSVariables = () => {
      if (typeof document !== 'undefined' && document.documentElement) {
        document.documentElement.style.setProperty("--mouse-x", `${mousePos.current.x}px`);
        document.documentElement.style.setProperty("--mouse-y", `${mousePos.current.y}px`);
      }
      rafId.current = requestAnimationFrame(updateCSSVariables);
    };

    const handleMouseMove = (e: MouseEvent) => {
      mousePos.current = { x: e.clientX, y: e.clientY };
    };

    if (typeof window !== 'undefined') {
      window.addEventListener("mousemove", handleMouseMove, { passive: true });
      rafId.current = requestAnimationFrame(updateCSSVariables);
    }

    return () => {
      if (typeof window !== 'undefined') {
        window.removeEventListener("mousemove", handleMouseMove);
      }
      if (rafId.current) {
        cancelAnimationFrame(rafId.current);
      }
    };
  }, []);

  return null;
}
