"use client";

import React, { useState, useEffect, memo } from 'react';
import { motion } from 'framer-motion';
import { cn } from '../../../utils/cn';

const TYPING_SPEED = {
  navType: 120,
  navDelete: 60,
  navPause: 3000,
  navDeletePause: 800,
};

const CURSOR_ANIMATE = { opacity: [1, 0] };
const CURSOR_TRANSITION = { duration: 0.8, repeat: Infinity };

interface NavLinkContentProps {
  label: string;
  isHovered: boolean;
  isActive: boolean;
}

export const NavLinkContent = memo(({ label, isHovered, isActive }: NavLinkContentProps) => {
  const [typedText, setTypedText] = useState(label);
  const isTypingActive = isActive || isHovered;

  useEffect(() => {
    if (!isTypingActive) {
      setTypedText(label);
      return;
    }

    let i = 0;
    let deleting = false;
    let timeoutId: ReturnType<typeof setTimeout>;

    const step = () => {
      if (!deleting) {
        if (i < label.length) {
          setTypedText(label.substring(0, i + 1));
          i++;
          timeoutId = setTimeout(step, TYPING_SPEED.navType);
        } else if (isActive) {
          timeoutId = setTimeout(() => {
            deleting = true;
            step();
          }, TYPING_SPEED.navPause);
        }
      } else {
        if (i > 0) {
          setTypedText(label.substring(0, i - 1));
          i--;
          timeoutId = setTimeout(step, TYPING_SPEED.navDelete);
        } else {
          deleting = false;
          timeoutId = setTimeout(step, TYPING_SPEED.navDeletePause);
        }
      }
    };

    setTypedText('');
    step();

    return () => clearTimeout(timeoutId);
  }, [isTypingActive, isActive, label]);

  return (
    <span className="relative z-20 flex items-center h-[20px] justify-center">
      <span className="opacity-0 select-none" aria-hidden="true">{label}</span>
      <span className="absolute left-1/2 -translate-x-1/2 flex items-center whitespace-nowrap">
        {typedText}
        {isTypingActive && (
          <motion.span
            animate={CURSOR_ANIMATE}
            transition={CURSOR_TRANSITION}
            className={cn("w-[2px] h-[14px] ml-[2px]", isActive ? "bg-black" : "bg-white")}
          />
        )}
      </span>
    </span>
  );
});

NavLinkContent.displayName = 'NavLinkContent';
