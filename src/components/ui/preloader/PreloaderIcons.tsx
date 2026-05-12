"use client";

import React, { memo } from "react";
import { motion } from "framer-motion";
import { PRELOADER_CONFIG } from "./PreloaderConstants";

// ─── ICON SVGS ──────────────────────────────────────────────────────────────

export const GoldGradientDef = memo(() => (
  <svg width="0" height="0" className="absolute">
    <defs>
      <linearGradient id="gold-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor={PRELOADER_CONFIG.COLORS.GOLD_PRIMARY} />
        <stop offset="100%" stopColor={PRELOADER_CONFIG.COLORS.GOLD_SECONDARY} />
      </linearGradient>
    </defs>
  </svg>
));

export const CodeBracketIcon = memo(() => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="url(#gold-gradient)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" />
  </svg>
));

export const UserIcon = memo(() => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="url(#gold-gradient)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" />
  </svg>
));

export const GithubIcon = memo(() => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="url(#gold-gradient)">
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
  </svg>
));

export const GlobeIcon = memo(() => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="url(#gold-gradient)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" /><line x1="2" y1="12" x2="22" y2="12" /><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
  </svg>
));

// ─── ICON GROUP ─────────────────────────────────────────────────────────────

interface IconGroupProps {
  variants: any;
}

export const PreloaderIconGroup = memo(({ variants }: IconGroupProps) => {
  const icons = [CodeBracketIcon, UserIcon, GithubIcon];
  
  return (
    <motion.div className="flex items-center gap-8">
      {icons.map((Icon, i) => (
        <motion.div 
          key={i} 
          variants={variants} 
          className="w-14 h-14 flex items-center justify-center rounded-full border border-white/10"
          style={{ background: "rgba(255,255,255,0.02)" }}
        >
          <Icon />
        </motion.div>
      ))}
    </motion.div>
  );
});

PreloaderIconGroup.displayName = 'PreloaderIconGroup';
