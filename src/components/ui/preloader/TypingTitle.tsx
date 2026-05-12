"use client";

import React, { useState, useEffect, memo } from "react";
import { motion } from "framer-motion";
import { PRELOADER_CONFIG } from "./PreloaderConstants";

interface TypingTitleProps {
  isComplete: boolean;
  fullText: string;
}

export const TypingTitle = memo(({ isComplete, fullText }: TypingTitleProps) => {
  const [displayText, setDisplayText] = useState("");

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
    }, PRELOADER_CONFIG.TIMING.TYPING_SPEED_TITLE);
    return () => clearInterval(interval);
  }, [fullText]);

  const renderColoredText = () => {
    return displayText.split("").map((char, index) => {
      let isGradient = false;
      
      // "TO " segment (indices 8 to 10)
      if (index >= 8 && index <= 10) isGradient = true;
      // "WORLD" segment (indices 14+)
      if (index >= 14) isGradient = true;
      
      return (
        <span 
          key={index} 
          className={isGradient ? PRELOADER_CONFIG.COLORS.GOLD_GRADIENT_TEXT : "text-white"}
        >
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
