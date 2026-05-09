"use client";

import React, { useEffect, useRef, memo } from "react";

/**
 * GlitchGrid Component — High-Performance Canvas Background
 * Renders a faint grid with random glitches and mouse-reactive binary reveal.
 */
const GlitchGrid = memo(() => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mousePos = useRef({ x: -1000, y: -1000 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    // Grid Configuration
    const CELL_SIZE = 32;
    const GRID_COLOR = "rgba(40, 40, 50, 0.2)";
    const GLITCH_COLORS = ["#B700FF", "#0088D1"];
    const BINARY_COLOR = "rgba(183, 0, 255, 0.3)";
    const REVEAL_RADIUS = 150;

    let rafId: number;
    let width: number;
    let height: number;

    // Glitch State
    const activeGlitches: any[] = [];

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    };

    const drawGrid = (time: number) => {
      ctx.clearRect(0, 0, width, height);
      
      // 1. Draw Base Grid
      ctx.beginPath();
      ctx.strokeStyle = GRID_COLOR;
      ctx.lineWidth = 1;

      for (let x = 0; x <= width; x += CELL_SIZE) {
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
      }
      for (let y = 0; y <= height; y += CELL_SIZE) {
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
      }
      ctx.stroke();

      // 2. Random Glitch Bugs
      if (Math.random() > 0.95 && activeGlitches.length < 5) {
        const isVertical = Math.random() > 0.5;
        activeGlitches.push({
          isVertical,
          pos: isVertical 
            ? Math.floor(Math.random() * (width / CELL_SIZE)) * CELL_SIZE 
            : Math.floor(Math.random() * (height / CELL_SIZE)) * CELL_SIZE,
          color: GLITCH_COLORS[Math.floor(Math.random() * GLITCH_COLORS.length)],
          offset: (Math.random() - 0.5) * 6,
          expiry: time + 100
        });
      }

      // 3. Render and Cleanup Glitches
      activeGlitches.forEach((glitch, i) => {
        if (time > glitch.expiry) {
          activeGlitches.splice(i, 1);
          return;
        }

        ctx.beginPath();
        ctx.strokeStyle = glitch.color;
        ctx.lineWidth = 2;
        if (glitch.isVertical) {
          ctx.moveTo(glitch.pos + glitch.offset, 0);
          ctx.lineTo(glitch.pos + glitch.offset, height);
        } else {
          ctx.moveTo(0, glitch.pos + glitch.offset);
          ctx.lineTo(width, glitch.pos + glitch.offset);
        }
        ctx.stroke();
      });

      // 4. Mouse-Reactive Binary Code
      const mx = mousePos.current.x;
      const my = mousePos.current.y;
      
      const startX = Math.max(0, Math.floor((mx - REVEAL_RADIUS) / CELL_SIZE) * CELL_SIZE);
      const endX = Math.min(width, Math.ceil((mx + REVEAL_RADIUS) / CELL_SIZE) * CELL_SIZE);
      const startY = Math.max(0, Math.floor((my - REVEAL_RADIUS) / CELL_SIZE) * CELL_SIZE);
      const endY = Math.min(height, Math.ceil((my + REVEAL_RADIUS) / CELL_SIZE) * CELL_SIZE);

      ctx.font = "8px monospace";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";

      for (let x = startX; x < endX; x += CELL_SIZE) {
        for (let y = startY; y < endY; y += CELL_SIZE) {
          const dist = Math.sqrt((x + CELL_SIZE/2 - mx)**2 + (y + CELL_SIZE/2 - my)**2);
          if (dist < REVEAL_RADIUS) {
            const opacity = (1 - dist / REVEAL_RADIUS) * 0.4;
            ctx.fillStyle = BINARY_COLOR;
            ctx.globalAlpha = opacity;
            
            // Random moving binary feel
            const seed = Math.floor((time + x + y) / 150);
            const binary = (seed % 2 === 0) ? "1" : "0";
            
            ctx.fillText(binary, x + CELL_SIZE / 2, y + CELL_SIZE / 2);
            
            // Subtle glow
            if (dist < REVEAL_RADIUS * 0.5) {
              ctx.shadowBlur = 10;
              ctx.shadowColor = GLITCH_COLORS[0];
            } else {
              ctx.shadowBlur = 0;
            }
          }
        }
      }
      ctx.globalAlpha = 1.0;
      ctx.shadowBlur = 0;

      rafId = requestAnimationFrame(drawGrid);
    };

    const handleMouseMove = (e: MouseEvent) => {
      mousePos.current = { x: e.clientX, y: e.clientY };
    };

    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    
    resize();
    rafId = requestAnimationFrame(drawGrid);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0 opacity-40"
      style={{ mixBlendMode: 'screen' }}
    />
  );
});

GlitchGrid.displayName = 'GlitchGrid';
export default GlitchGrid;
