"use client";

import React, { useEffect, useRef, memo } from "react";

/**
 * CyberDebrisTrail Component — Advanced Glitch Variety Edition
 * Features numbers, brand letters (N, C, B, i), and 8-bit squares.
 * High-performance canvas system with particle pooling and zero React state.
 */
const CyberDebrisTrail = memo(() => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particles = useRef<any[]>([]);
  const particlePool = useRef<any[]>([]);
  
  // Cyberpunk Palette
  const COLORS = ["#00f2ff", "#ff00ff", "#39ff14", "#0047ff", "#ffae00", "#ffffff"];
  const CHARS = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "N", "C", "B", "i"];
  const MAX_PARTICLES = 200;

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

      // Spawn 2 particles per move for density
      for (let i = 0; i < 2; i++) {
        const p = particlePool.current.pop() || {};
        const isShape = Math.random() > 0.6;
        
        p.type = isShape ? "shape" : "char";
        p.x = x;
        p.y = y;
        p.vx = (Math.random() - 0.5) * 4;
        p.vy = (Math.random() - 0.5) * 4;
        p.text = CHARS[Math.floor(Math.random() * CHARS.length)];
        p.size = isShape ? Math.random() * 4 + 2 : Math.random() * 6 + 8;
        p.color = COLORS[Math.floor(Math.random() * COLORS.length)];
        p.life = 1;
        p.decay = Math.random() * 0.02 + 0.015;
        p.gravity = 0.08;
        p.rotation = Math.random() * Math.PI * 2;
        p.rotateSpeed = (Math.random() - 0.5) * 0.1;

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
        p.rotation += p.rotateSpeed;
        p.life -= p.decay;

        if (p.life <= 0) {
          const removed = activeParticles.splice(i, 1)[0];
          particlePool.current.push(removed);
          i--;
          continue;
        }

        ctx.globalAlpha = p.life;
        ctx.fillStyle = p.color;
        
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);

        if (p.type === "shape") {
          // Sharp 8-bit square
          ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
        } else {
          // Monospace character
          ctx.font = `bold ${Math.floor(p.size)}px 'JetBrains Mono', monospace`;
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillText(p.text, 0, 0);
        }
        
        ctx.restore();
      }

      rafId = requestAnimationFrame(animate);
    };

    const handleMouseMove = (e: MouseEvent) => {
      spawnDebris(e.clientX, e.clientY);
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

CyberDebrisTrail.displayName = "CyberDebrisTrail";
export default CyberDebrisTrail;
