"use client";

import React, { useState, useEffect, useRef, memo } from "react";
import { 
  motion, 
  AnimatePresence, 
  useMotionValue, 
  useTransform, 
  animate, 
} from "framer-motion";
import { PERSONAL, UI_CONFIG } from "../../constants";
import { preloaderTextVariants } from "../../animations/variants";
import { useThemeStore } from "../../store/useThemeStore";
import { ANIMATION_CONFIG } from "../../config/theme";

// ─── CONFIGURATION & CONSTANTS ────────────────────────────────────────────────

const CONFIG = {
  STRINGS: {
    ...UI_CONFIG.PRELOADER,
    WELCOME_FULL: "WELCOME TO MY WORLD",
    VERSION: "[N] v5.2.0",
  },
  COLORS: {
    CYAN: "#00FFFF",
    MAGENTA: "#FF00FF",
    GREEN: "#22c55e",
    BG_MAIN: "#050508",
  },
  TIMING: {
    LOAD_DURATION: 3.5, 
    EXIT_DELAY: 600,    
    EXIT_DURATION: 0.8,
    TYPING_SPEED: 60,   
  },
  PHYSICS: {
    SPRING_GENTLE: { type: "spring" as const, stiffness: 100, damping: 20 },
    BEZIER_EXIT: [0.87, 0, 0.13, 1] as [number, number, number, number],
    EASE_OUT: [0.25, 0.1, 0.25, 1] as [number, number, number, number],
  },
};

const TERMINAL_VOCAB = [
  "SYS.INIT_", "LOADING_ASSETS...", "WASD", "GLHF", 
  "[NULL_POINTER]", "0x00F9", "CONNECTING_TO_SERVER", "<GRID_BUG/>",
  "ROOT_ACCESS", "AUTH_TOKEN_VALID", "RENDER_BUFFER", "PING_12MS"
];

// ─── SUB-COMPONENTS ───────────────────────────────────────────────────────────

const TypingTitle = memo(({ isComplete }: { isComplete: boolean }) => {
  const [displayText, setDisplayText] = useState("");
  const fullText = CONFIG.STRINGS.WELCOME_FULL;

  useEffect(() => {
    let current = "";
    let i = 0;
    const interval = setInterval(() => {
      if (i < fullText.length) {
        current += fullText[i];
        setDisplayText(current);
        i++;
      } else {
        clearInterval(interval);
      }
    }, CONFIG.TIMING.TYPING_SPEED);
    return () => clearInterval(interval);
  }, [fullText]);

  const renderColoredText = () => {
    return displayText.split("").map((char, index) => {
      let color = "#FFFFFF";
      // " TO MY" segment (indices 7 to 12)
      if (index >= 7 && index <= 12) color = CONFIG.COLORS.CYAN;
      // " WORLD" segment (indices 13+)
      if (index >= 13) color = CONFIG.COLORS.MAGENTA;
      
      return (
        <span key={index} style={{ color }}>
          {char === " " ? "\u00A0" : char}
        </span>
      );
    });
  };

  return (
    <h1 className="text-xl md:text-3xl font-mono tracking-[0.25em] uppercase font-bold flex items-center h-10 whitespace-nowrap">
      <span className="flex items-center">
        {renderColoredText()}
      </span>
      {!isComplete && (
        <motion.span
          animate={{ opacity: [1, 0] }}
          transition={{ duration: 0.6, repeat: Infinity }}
          className="ml-1 text-white"
        >
          _
        </motion.span>
      )}
    </h1>
  );
});

TypingTitle.displayName = 'TypingTitle';

const TypingEmail = memo(({ isComplete }: { isComplete: boolean }) => {
  const [displayText, setDisplayText] = useState("");
  const fullText = PERSONAL.email.toUpperCase();

  useEffect(() => {
    // Immediate typing for email
    let current = "";
    let i = 0;
    const interval = setInterval(() => {
      if (i < fullText.length) {
        current += fullText[i];
        setDisplayText(current);
        i++;
      } else {
        clearInterval(interval);
      }
    }, 40);
    return () => clearInterval(interval);
  }, [fullText]);

  return (
    <div className="flex items-center gap-3 px-6 py-2.5 rounded-full font-mono text-[10px] tracking-[0.2em] uppercase text-white/40 border border-white/5 bg-white/[0.01]">
      <GlobeIcon />
      <span className="whitespace-pre">
        {displayText}
        {(!isComplete || displayText.length < fullText.length) && (
          <motion.span
            animate={{ opacity: [1, 0] }}
            transition={{ duration: 0.8, repeat: Infinity }}
            className="ml-0.5 text-white/40"
          >
            _
          </motion.span>
        )}
      </span>
    </div>
  );
});

TypingEmail.displayName = 'TypingEmail';

// ─── ANIMATION VARIANTS ───────────────────────────────────────────────────────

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
    transition: CONFIG.PHYSICS.SPRING_GENTLE,
  },
};

// ─── ICON COMPONENTS ──────────────────────────────────────────────────────────

const CodeBracketIcon = memo(() => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" />
  </svg>
));

const UserIcon = memo(() => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" />
  </svg>
));

const GithubIcon = memo(() => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
  </svg>
));

const GlobeIcon = memo(() => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" /><line x1="2" y1="12" x2="22" y2="12" /><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
  </svg>
));

// ─── BACKGROUND COMPONENTS ────────────────────────────────────────────────────

const TerminalBackground = memo(() => {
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
                {TERMINAL_VOCAB[(r + c) % TERMINAL_VOCAB.length]}
              </span>
            ))}
          </div>
        ))}
      </motion.div>
    </div>
  );
});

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

// ─── MAIN PRELOADER ───────────────────────────────────────────────────────────

export default function Preloader() {
  const { hasPreloaded, setHasPreloaded } = useThemeStore();
  const [isComplete, setIsComplete] = useState(false);

  const count = useMotionValue(0);
  const displayValue = useTransform(count, (v) => `${Math.round(v)}%`);
  const loadingWidth = useTransform(count, (v) => `${v}%`);

  useEffect(() => {
    if (hasPreloaded) return;

    const controls = animate(count, 100, {
      duration: ANIMATION_CONFIG.PRELOADER.LOAD_DURATION,
      ease: "easeOut",
      onComplete: () => {
        setIsComplete(true);
        setTimeout(() => {
          setHasPreloaded(true);
        }, ANIMATION_CONFIG.PRELOADER.EXIT_DELAY);
      },
    });

    return () => controls.stop();
  }, [count, hasPreloaded, setHasPreloaded]);

  return (
    <AnimatePresence>
      {!hasPreloaded && (
        <motion.div
          key="preloader-modular"
          className="fixed inset-0 z-[99999] flex flex-col items-center justify-center overflow-hidden select-none pointer-events-none"
          style={{ background: CONFIG.COLORS.BG_MAIN }}
          initial={{ opacity: 1 }}
          exit={{ x: "-100%" }}
          transition={{ 
            duration: ANIMATION_CONFIG.PRELOADER.EXIT_DURATION, 
            ease: ANIMATION_CONFIG.PRELOADER.EXIT_EASE
          }}
        >
          <div className="absolute inset-0 pointer-events-none opacity-[0.03]" 
               style={{ backgroundImage: "radial-gradient(rgba(255,255,255,0.2) 1px, transparent 1px)", backgroundSize: "60px 60px" }} />
          <TerminalBackground />
          <SubtleBackground />

          <motion.div variants={containerVariants} initial="hidden" animate="visible" className="relative z-10 flex flex-col items-center gap-14">
            <motion.div className="flex items-center gap-8">
              {[
                { Icon: CodeBracketIcon, color: CONFIG.COLORS.CYAN },
                { Icon: UserIcon, color: CONFIG.COLORS.MAGENTA },
                { Icon: GithubIcon, color: CONFIG.COLORS.CYAN },
              ].map(({ Icon, color }, i) => (
                <motion.div key={i} variants={iconVariants} className="w-14 h-14 flex items-center justify-center rounded-full border"
                            style={{ background: "rgba(255,255,255,0.02)", borderColor: "rgba(255,255,255,0.08)", color }}>
                  <Icon />
                </motion.div>
              ))}
            </motion.div>

            <motion.div variants={preloaderTextVariants} className="text-center">
              <TypingTitle isComplete={isComplete} />
            </motion.div>

            <div className="flex flex-col w-64 gap-3">
              <div className="h-[1.5px] bg-white/5 rounded-full overflow-hidden relative">
                <motion.div className="h-full" style={{ width: loadingWidth, background: isComplete ? CONFIG.COLORS.GREEN : `linear-gradient(90deg, ${CONFIG.COLORS.CYAN}, ${CONFIG.COLORS.MAGENTA})` }} />
              </div>

              <div className="flex justify-between items-center font-mono text-[9px] tracking-widest uppercase">
                <motion.div key={isComplete ? "complete" : "loading"} initial={{ opacity: 0, x: -5 }} animate={{ opacity: 1, x: 0 }}
                            className={!isComplete ? "animate-pulse" : "font-bold"} style={{ color: isComplete ? CONFIG.COLORS.GREEN : "inherit" }}>
                  {!isComplete ? (
                    <span className="bg-gradient-to-r from-[#00f2ff] via-[#ff00ff] to-[#00f2ff] bg-[length:200%_auto] animate-[gradient_2s_linear_infinite] bg-clip-text text-transparent">
                      {CONFIG.STRINGS.LOADING}
                    </span>
                  ) : CONFIG.STRINGS.COMPLETE}
                </motion.div>
                <motion.span className="text-white/60">{displayValue}</motion.span>
              </div>
            </div>

            <motion.div variants={preloaderTextVariants}>
              <TypingEmail isComplete={isComplete} />
            </motion.div>
          </motion.div>

          <div className="absolute bottom-8 left-8 opacity-10 font-mono text-[10px] tracking-widest text-white uppercase">
            {CONFIG.STRINGS.VERSION}
          </div>
          
          <style jsx global>{`
            @keyframes gradient {
              0% { background-position: 0% 50%; }
              100% { background-position: 200% 50%; }
            }
          `}</style>
        </motion.div>
      )}
    </AnimatePresence>
  );
}