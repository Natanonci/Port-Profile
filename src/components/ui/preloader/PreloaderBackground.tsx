"use client";

import React, { useEffect, useRef, memo } from "react";
import { motion } from "framer-motion";
import { PRELOADER_CONFIG } from "./PreloaderConstants";

// ─── TERMINAL BACKGROUND ──────────────────────────────────────────────────────

export const TerminalBackground = memo(() => {
  const rows = 12;
  const cols = 6;
  
  return (
    <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none opacity-[0.03] select-none">
      <motion.div 
        className="flex flex-col gap-12 p-8"
        initial={{ y: 0 }}
        animate={{ y: "-20%" }}
        transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
      >
        {Array.from({ length: rows + 4 }).map((_, r) => (
          <div key={r} className="flex justify-around gap-12 font-mono text-[9px] tracking-[0.4em] uppercase text-white whitespace-nowrap">
            {Array.from({ length: cols }).map((_, c) => (
              <span key={c} className="opacity-40">
                {PRELOADER_CONFIG.TERMINAL_VOCAB[(r + c) % PRELOADER_CONFIG.TERMINAL_VOCAB.length]}
              </span>
            ))}
          </div>
        ))}
      </motion.div>
    </div>
  );
});

TerminalBackground.displayName = 'TerminalBackground';

// ─── SUBTLE DOTS BACKGROUND ───────────────────────────────────────────────────

export const SubtleBackground = memo(() => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    const dots = Array.from({ length: 30 }).map(() => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      r: Math.random() * 0.7 + 0.1,
      vx: (Math.random() - 0.5) * 0.15,
      vy: (Math.random() - 0.5) * 0.15,
    }));

    let raf: number;
    const animateFrame = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = "rgba(255, 255, 255, 0.05)";
      
      dots.forEach(d => {
        d.x += d.vx; d.y += d.vy;
        if (d.x < 0) d.x = canvas.width;
        if (d.x > canvas.width) d.x = 0;
        if (d.y < 0) d.y = canvas.height;
        if (d.y > canvas.height) d.y = 0;
        
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fill();
      });
      raf = requestAnimationFrame(animateFrame);
    };

    window.addEventListener("resize", resize);
    resize();
    animateFrame();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 z-0 pointer-events-none opacity-30" />;
});

SubtleBackground.displayName = 'SubtleBackground';
