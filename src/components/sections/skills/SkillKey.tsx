"use client";

import React, { useMemo, memo } from 'react';
import { motion } from 'framer-motion';
import SkillIcon from '../../ui/SkillIcon';
import { cn } from '../../../utils/cn';
import { SKILLS_CONFIG } from './SkillsConstants';

interface SkillKeyProps {
  skill: any;
  isActive: boolean;
  onHover: (hovering: boolean) => void;
}

/**
 * SkillKey — Isometric 3D Keyboard Switch.
 * Optimized with will-change and hardware acceleration.
 */
export const SkillKey = memo(({ skill, isActive, onHover }: SkillKeyProps) => {
  const brandColor = skill.color || 'var(--color-text-muted)';
  const randomDelay = useMemo(() => Math.random() * 0.8, []);

  return (
    <div className="relative transform-style-3d will-change-transform">
      <motion.button
        role="button"
        aria-label={`Skill: ${skill.name}`}
        onMouseEnter={() => onHover(true)}
        onMouseLeave={() => onHover(false)}
        whileTap={{ y: 8, x: -8 }}
        initial={{ opacity: 0, scale: 0, y: 20 }}
        whileInView={{ 
          opacity: 1, 
          scale: 1, 
          y: 0,
          transition: { 
            ...SKILLS_CONFIG.ANIMATION.SPRING_MECHANICAL, 
            delay: randomDelay 
          }
        }}
        viewport={{ once: true }}
        animate={{
          y: isActive ? -10 : 0,
          x: isActive ? 4 : 0,
        }}
        transition={SKILLS_CONFIG.ANIMATION.SPRING_SNAPPY}
        className="relative w-14 h-14 md:w-16 md:h-16 rounded-xl cursor-pointer outline-none will-change-transform"
        style={{ transformStyle: 'preserve-3d', transform: 'translateZ(0)' }}
      >
        <div className="absolute inset-4 rounded opacity-20" style={{ backgroundColor: 'var(--color-accent-gold)', transform: 'translateZ(-6px)' }} />
        <div className={cn("absolute inset-0 blur-2xl transition-opacity duration-500", isActive ? "opacity-60" : "opacity-0")}
             style={{ background: `radial-gradient(circle at center, ${brandColor}, transparent 70%)`, transform: 'translateZ(-15px)' }} />
        <div className="absolute inset-0 rounded-xl border-b-[4px] border-r-[4px] border-black/20"
             style={{
               backgroundColor: 'var(--bg-secondary)',
               transform: `translateZ(-${SKILLS_CONFIG.KEYBOARD.KEY_DEPTH}px)`,
               boxShadow: isActive ? 'none' : `var(--color-shadow-gold)`,
             }} />
        <div className="absolute inset-0 rounded-xl flex items-center justify-center border border-border-subtle"
             style={{ backgroundColor: 'var(--bg-card)' }}>
          <div className="scale-75 md:scale-90 flex items-center justify-center">
            <SkillIcon icon={skill.icon} size={28} color={brandColor} />
          </div>
        </div>
      </motion.button>
    </div>
  );
});

SkillKey.displayName = 'SkillKey';
