"use client";

import { useState, useEffect, useRef, memo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PERSONAL } from "../../data/constants";

// ─── Minimal Neon Icon Assets ────────────────────────────────────────────────

const CodeBracketIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="22"
    height="22"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <polyline points="16 18 22 12 16 6" />
    <polyline points="8 6 2 12 8 18" />
  </svg>
);

const UserIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="22"
    height="22"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
    <circle cx="12" cy="7" r="4" />
  </svg>
);

const GithubIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="22"
    height="22"
    viewBox="0 0 24 24"
    fill="currentColor"
  >
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
  </svg>
);

const GlobeIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <circle cx="12" cy="12" r="10" />
    <line x1="2" y1="12" x2="22" y2="12" />
    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
  </svg>
);

// ─── Gamer/Terminal Typography Background ────────────────────────────────────

const TerminalBackground = memo(() => {
  const VOCAB = [
    "SYS.INIT_", "LOADING_ASSETS...", "WASD", "GLHF", 
    "[NULL_POINTER]", "0x00F9", "CONNECTING_TO_SERVER", "<GRID_BUG/>",
    "ROOT_ACCESS", "AUTH_TOKEN_VALID", "RENDER_BUFFER", "PING_12MS"
  ];

  // Create a grid of words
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
        {Array.from({ length: rows }).map((_, r) => (
          <div key={r} className="flex justify-around gap-12 font-mono text-[9px] tracking-[0.4em] uppercase text-white whitespace-nowrap">
            {Array.from({ length: cols }).map((_, c) => (
              <span key={c} className="opacity-40">
                {VOCAB[(r + c) % VOCAB.length]}
              </span>
            ))}
          </div>
        ))}
        {/* Repeat for seamless loop */}
        {Array.from({ length: 4 }).map((_, r) => (
          <div key={`loop-${r}`} className="flex justify-around gap-12 font-mono text-[9px] tracking-[0.4em] uppercase text-white whitespace-nowrap">
            {Array.from({ length: cols }).map((_, c) => (
              <span key={`loop-c-${c}`} className="opacity-40">
                {VOCAB[(r + c) % VOCAB.length]}
              </span>
            ))}
          </div>
        ))}
      </motion.div>
    </div>
  );
});

TerminalBackground.displayName = "TerminalBackground";

// ─── Subtle Background Particles ──────────────────────────────────────────────

const SubtleBackground = memo(() => {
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
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = "rgba(255, 255, 255, 0.05)";
      
      dots.forEach(d => {
        d.x += d.vx;
        d.y += d.vy;
        if (d.x < 0) d.x = canvas.width;
        if (d.x > canvas.width) d.x = 0;
        if (d.y < 0) d.y = canvas.height;
        if (d.y > canvas.height) d.y = 0;
        
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fill();
      });
      raf = requestAnimationFrame(animate);
    };

    window.addEventListener("resize", resize);
    resize();
    animate();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 z-0 pointer-events-none opacity-30" />;
});

SubtleBackground.displayName = "SubtleBackground";

// ─── Animation Variants ───────────────────────────────────────────────────────

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2,
    },
  },
};

const iconVariants = {
  hidden: { scale: 0.9, opacity: 0 },
  visible: {
    scale: 1,
    opacity: 1,
    transition: { type: "spring", stiffness: 100, damping: 20 },
  },
};

const textVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.25, 0.1, 0.25, 1] },
  },
};

// ─── Preloader Component ──────────────────────────────────────────────────────

export default function Preloader({ onComplete }: { onComplete?: () => void }) {
  const [isExiting, setIsExiting] = useState(false);

  const DURATION_LOAD = 2.4; 

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsExiting(true);
      // Reveal main site immediately as exit starts
      onComplete?.();
    }, DURATION_LOAD * 1000);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!isExiting && (
        <motion.div
          key="preloader-horizontal-exit"
          className="fixed inset-0 z-[99999] flex flex-col items-center justify-center bg-[#050508] overflow-hidden select-none pointer-events-none"
          initial={{ opacity: 1 }}
          exit={{ x: "-100%" }}
          transition={{ duration: 0.75, ease: [0.76, 0, 0.24, 1] }}
        >
          {/* Faint Background Layers */}
          <div 
            className="absolute inset-0 pointer-events-none opacity-[0.03]" 
            style={{ 
              backgroundImage: "radial-gradient(rgba(255,255,255,0.2) 1px, transparent 1px)", 
              backgroundSize: "60px 60px" 
            }} 
          />
          <TerminalBackground />
          <SubtleBackground />

          {/* ── CONTENT STACK ── */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="relative z-10 flex flex-col items-center gap-14"
          >
            {/* Top Icons */}
            <motion.div className="flex items-center gap-8">
              {[
                { icon: <CodeBracketIcon />, color: "#00f2ff" },
                { icon: <UserIcon />, color: "#ff00ff" },
                { icon: <GithubIcon />, color: "#00f2ff" },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  variants={iconVariants}
                  className="w-14 h-14 flex items-center justify-center rounded-full border"
                  style={{
                    background: "rgba(255,255,255,0.02)",
                    borderColor: "rgba(255,255,255,0.08)",
                    color: item.color,
                  }}
                >
                  {item.icon}
                </motion.div>
              ))}
            </motion.div>

            {/* Middle Text */}
            <motion.div variants={textVariants} className="text-center">
              <h1 className="text-xl md:text-2xl font-mono tracking-[0.25em] uppercase text-white/90 font-medium">
                WELCOME <span style={{ color: "#00f2ff" }}>TO</span> MY <span style={{ color: "#ff00ff" }}>WORLD</span>
              </h1>
            </motion.div>

            {/* Loading Line */}
            <div className="w-56 h-[1.5px] bg-white/5 rounded-full overflow-hidden relative">
              <motion.div
                className="h-full"
                style={{
                  background: "linear-gradient(90deg, #00f2ff, #ff00ff)",
                }}
                initial={{ width: 0 }}
                animate={{ width: "100%" }}
                transition={{ duration: DURATION_LOAD, ease: "easeOut" }}
              />
            </div>

            {/* Bottom Link */}
            <motion.div variants={textVariants}>
              <div
                className="flex items-center gap-3 px-6 py-2.5 rounded-full font-mono text-[10px] tracking-[0.2em] uppercase text-white/40 border border-white/5 bg-white/[0.01]"
              >
                <GlobeIcon />
                <span>{PERSONAL.email.toLowerCase()}</span>
              </div>
            </motion.div>
          </motion.div>

          {/* Minimal N Logo */}
          <div className="absolute bottom-8 left-8 opacity-10 font-mono text-[10px] tracking-widest text-white uppercase">
            [N] v5.2.0
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}