"use client";

import React, { useEffect, useRef, memo } from "react";

/**
 * CyberGlitchTrail Component — Hybrid Pixel & Binary Debris
 * Combines sharp 8-bit square bursts with floating binary data fragments.
 */
const CyberGlitchTrail = memo(() => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particles = useRef<any[]>([]);
  const particlePool = useRef<any[]>([]);
  const mousePos = useRef({ x: -100, y: -100 });

  // Configuration
  const COLORS = {
    PIXEL: ["#00f2ff", "#ff00ff"],
    BINARY: ["#ffffff", "rgba(0, 242, 255, 0.6)"],
  };
  const MAX_PARTICLES = 250;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    const spawnDebris = (x: number, y: number) => {
      if (particles.current.length >= MAX_PARTICLES) return;

      // Spawn Pixel Burst (Effect A)
      for (let i = 0; i < 3; i++) {
        const p = particlePool.current.pop() || {};
        const size = [2, 4, 6][Math.floor(Math.random() * 3)];
        p.type = "pixel";
        p.x = x;
        p.y = y;
        p.vx = (Math.random() - 0.5) * 8;
        p.vy = (Math.random() - 0.5) * 8;
        p.size = size;
        p.color = COLORS.PIXEL[Math.floor(Math.random() * COLORS.PIXEL.length)];
        p.life = 1;
        p.decay = Math.random() * 0.02 + 0.015;
        p.gravity = 0.15;
        particles.current.push(p);
      }

      // Spawn Binary Fragment (Effect B)
      if (Math.random() > 0.6) {
        const p = particlePool.current.pop() || {};
        p.type = "binary";
        p.x = x;
        p.y = y;
        p.vx = (Math.random() - 0.5) * 2;
        p.vy = (Math.random() - 0.5) * 2 - 1; // Slight upward float
        p.text = Math.random() > 0.5 ? "1" : "0";
        p.color = COLORS.BINARY[Math.floor(Math.random() * COLORS.BINARY.length)];
        p.life = 1;
        p.decay = Math.random() * 0.01 + 0.01;
        p.gravity = 0; // Floating
        particles.current.push(p);
      }
    };

    let rafId: number;

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.globalCompositeOperation = "screen";

      const activeParticles = particles.current;
      for (let i = 0; i < activeParticles.length; i++) {
        const p = activeParticles[i];

        // Apply Physics
        p.vy += p.gravity;
        p.x += p.vx;
        p.y += p.vy;
        p.life -= p.decay;

        if (p.life <= 0) {
          const removed = activeParticles.splice(i, 1)[0];
          particlePool.current.push(removed);
          i--;
          continue;
        }

        ctx.globalAlpha = p.life;
        ctx.fillStyle = p.color;

        if (p.type === "pixel") {
          // Sharp 8-bit square
          const currentSize = p.size * p.life;
          ctx.fillRect(p.x - currentSize / 2, p.y - currentSize / 2, currentSize, currentSize);
        } else {
          // Pixelated character
          ctx.font = `${Math.floor(10 * p.life + 4)}px 'Courier New', monospace`;
          ctx.fillText(p.text, p.x, p.y);
        }
      }

      rafId = requestAnimationFrame(animate);
    };

    const handleMouseMove = (e: MouseEvent) => {
      spawnDebris(e.clientX, e.clientY);
      mousePos.current = { x: e.clientX, y: e.clientY };
    };

    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("mousemove", handleMouseMove, { passive: true });

    resize();
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-[9999]"
    />
  );
});

CyberGlitchTrail.displayName = "CyberGlitchTrail";
export default CyberGlitchTrail;
