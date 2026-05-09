"use client";

import { useEffect, useRef } from "react";

/**
 * MouseTrail Component — Fluid Neon Dust Edition
 * High-performance canvas system spawning soft, glowing particles that drift upwards.
 * Features 'lighter' composite mode and faint trailing fill for a ghosting effect.
 */
export default function MouseTrail() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particles = useRef<any[]>([]);

  // Professional Neon Palette
  const colors = ["#EF4444", "#22C55E", "#3B82F6", "#A855F7"];
  const MAX_PARTICLES = 150;
  const particlePool = useRef<any[]>([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    const spawnParticles = (x: number, y: number) => {
      if (particles.current.length >= MAX_PARTICLES) return;

      for (let i = 0; i < 2; i++) {
        const p = particlePool.current.pop() || {};
        p.x = x;
        p.y = y;
        p.vx = (Math.random() - 0.5) * 1.5;
        p.vy = (Math.random() - 0.5) * 1.5;
        p.size = Math.random() * 2 + 1;
        p.color = colors[Math.floor(Math.random() * colors.length)];
        p.life = 1;
        p.decay = Math.random() * 0.01 + 0.005;
        p.driftY = -0.1;
        
        particles.current.push(p);
      }
    };

    let rafId: number;

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.globalCompositeOperation = 'lighter';

      const activeParticles = particles.current;
      for (let i = 0; i < activeParticles.length; i++) {
        const p = activeParticles[i];
        
        p.vy += p.driftY * 0.05;
        p.x += p.vx;
        p.y += p.vy;
        p.life -= p.decay;

        if (p.life <= 0) {
          const removed = activeParticles.splice(i, 1)[0];
          particlePool.current.push(removed);
          i--;
          continue;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.shadowBlur = 6;
        ctx.shadowColor = p.color;
        ctx.globalAlpha = p.life;
        ctx.fill();
        ctx.closePath();
      }

      ctx.globalCompositeOperation = 'source-over';
      rafId = requestAnimationFrame(animate);
    };

    const handleMouseMove = (e: MouseEvent) => spawnParticles(e.clientX, e.clientY);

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
}
