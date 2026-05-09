"use client";

import React, { useEffect, useState, useRef, memo } from "react";
import { motion, useMotionValue, useSpring, AnimatePresence } from "framer-motion";

/**
 * Custom Cursor Component — Minimalist RGB Dot + Glitch Hover
 * Normal: RGB Dot.
 * Hover: Rapidly cycling 8-bit numbers (0-9).
 */
const CustomCursor = memo(() => {
  const [isHovered, setIsHovered] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const numberRef = useRef<HTMLSpanElement>(null);

  // Motion values for smooth hardware-accelerated movement
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // Elegant spring physics
  const springConfig = { damping: 35, stiffness: 450, mass: 0.5 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const isClickable = 
        target.tagName === 'A' || 
        target.tagName === 'BUTTON' || 
        target.closest('button') || 
        target.closest('a') ||
        window.getComputedStyle(target).cursor === 'pointer';
      
      setIsHovered(!!isClickable);
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("mouseover", handleMouseOver, { passive: true });
    document.addEventListener("mouseleave", () => setIsVisible(false));
    document.addEventListener("mouseenter", () => setIsVisible(true));

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseover", handleMouseOver);
    };
  }, [mouseX, mouseY, isVisible]);

  // Slowed number cycling (300ms-500ms) with random colors
  useEffect(() => {
    if (!isHovered) return;

    const COLORS = ["#00f2ff", "#ff00ff", "#39ff14", "#0047ff", "#ffae00"];
    let intervalId: ReturnType<typeof setInterval>;
    
    const cycle = () => {
      if (numberRef.current) {
        numberRef.current.innerText = Math.floor(Math.random() * 10).toString();
        numberRef.current.style.color = COLORS[Math.floor(Math.random() * COLORS.length)];
      }
    };

    // Initial value
    cycle();
    
    intervalId = setInterval(cycle, 400);
    return () => clearInterval(intervalId);
  }, [isHovered]);

  return (
    <AnimatePresence>
      {isVisible && isHovered && (
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.5 }}
          className="fixed top-0 left-0 z-[10000] pointer-events-none flex items-center justify-center"
          style={{
            x: smoothX,
            y: smoothY,
            translateX: "-50%",
            translateY: "-50%",
            width: "32px",
            height: "32px",
            backfaceVisibility: 'hidden',
          }}
        >
          <span 
            ref={numberRef}
            className="font-mono text-[18px] font-black"
            style={{ 
              fontSmooth: 'never', 
              WebkitFontSmoothing: 'none',
              textShadow: 'none' // Remove glow/bloom
            }}
          >
            0
          </span>
        </motion.div>
      )}
    </AnimatePresence>
  );
});

CustomCursor.displayName = 'CustomCursor';
export default CustomCursor;
