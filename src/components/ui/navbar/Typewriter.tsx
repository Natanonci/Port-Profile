"use client";

import React, { useState, useEffect, memo } from 'react';
import { motion } from 'framer-motion';
import { THEME_COLORS } from '../../../config/theme';

const TYPING_SPEED = {
  headerType: 60,
  headerDelete: 30,
  headerPause: 2500,
  headerDeletePause: 400,
};

const CURSOR_ANIMATE = { opacity: [1, 0] };
const CURSOR_TRANSITION = { duration: 0.8, repeat: Infinity };

interface TypewriterProps {
  phrases: readonly string[] | string[];
  isActive: boolean;
}

export const Typewriter = memo(({ phrases, isActive }: TypewriterProps) => {
  const [text, setText] = useState('');
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (!isActive) return;

    const currentPhrase = phrases[phraseIndex];
    let timeoutId: ReturnType<typeof setTimeout>;

    if (isDeleting) {
      if (text.length > 0) {
        timeoutId = setTimeout(
          () => setText(currentPhrase.substring(0, text.length - 1)),
          TYPING_SPEED.headerDelete
        );
      } else {
        setIsDeleting(false);
        setPhraseIndex((prev) => (prev + 1) % phrases.length);
        timeoutId = setTimeout(() => {}, TYPING_SPEED.headerDeletePause);
      }
    } else {
      if (text.length < currentPhrase.length) {
        timeoutId = setTimeout(
          () => setText(currentPhrase.substring(0, text.length + 1)),
          TYPING_SPEED.headerType
        );
      } else {
        timeoutId = setTimeout(() => setIsDeleting(true), TYPING_SPEED.headerPause);
      }
    }

    return () => clearTimeout(timeoutId);
  }, [text, isDeleting, phraseIndex, phrases, isActive]);

  if (!isActive) return null;

  return (
    <span className="inline-flex items-center">
      <span className="bg-gradient-to-r from-brand to-accent bg-clip-text text-transparent font-black">
        {text}
      </span>
      <motion.span
        animate={CURSOR_ANIMATE}
        transition={CURSOR_TRANSITION}
        className="w-[2px] h-[10px] bg-brand ml-[2px] shadow-[0_0_8px_var(--brand)]"
      />
    </span>
  );
});

Typewriter.displayName = 'Typewriter';
