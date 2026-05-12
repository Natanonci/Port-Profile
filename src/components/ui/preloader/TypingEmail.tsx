"use client";

import React, { useState, useEffect, memo } from "react";
import { motion } from "framer-motion";
import { PRELOADER_CONFIG } from "./PreloaderConstants";
import { GlobeIcon } from "./PreloaderIcons";

interface TypingEmailProps {
  isComplete: boolean;
  email: string;
}

export const TypingEmail = memo(({ isComplete, email }: TypingEmailProps) => {
  const [displayText, setDisplayText] = useState("");
  const fullText = email.toUpperCase();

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
    }, PRELOADER_CONFIG.TIMING.TYPING_SPEED_EMAIL);
    return () => clearInterval(interval);
  }, [fullText]);

  return (
    <div className="flex items-center gap-3 px-6 py-2.5 rounded-full font-mono text-[10px] tracking-[0.2em] uppercase border border-white/5 bg-white/[0.01]">
      <GlobeIcon />
      <span className={`whitespace-pre ${PRELOADER_CONFIG.COLORS.GOLD_GRADIENT_TEXT}`}>
        {displayText}
      </span>
      {(!isComplete || displayText.length < fullText.length) && (
        <motion.span
          animate={{ opacity: [1, 0] }}
          transition={{ duration: 0.8, repeat: Infinity }}
          className="ml-0.5 text-[#FFD700]"
        >
          _
        </motion.span>
      )}
    </div>
  );
});

TypingEmail.displayName = 'TypingEmail';
