"use client";

import React, { memo } from 'react';
import { SkillKey } from './SkillKey';
import { SKILLS_CONFIG } from './SkillsConstants';

interface Keyboard3DProps {
  skills: any[];
  hoveredSkillName: string | undefined;
  onHover: (skill: any | null) => void;
}

/**
 * Keyboard3D — The isometric structural grid of skills.
 * Handles the 3D projection and layout of skill keys.
 */
export const Keyboard3D = memo(({ skills, hoveredSkillName, onHover }: Keyboard3DProps) => {
  return (
    <div 
      className="relative flex items-center justify-center py-10 transform-gpu will-change-transform"
      style={{ 
        transform: `rotateX(${SKILLS_CONFIG.KEYBOARD.ROTATION_X}deg) rotateZ(${SKILLS_CONFIG.KEYBOARD.ROTATION_Z}deg)`, 
        transformStyle: 'preserve-3d', 
        perspective: `${SKILLS_CONFIG.KEYBOARD.PERSPECTIVE}px` 
      }}
      onMouseLeave={() => onHover(null)}
    >
      <div 
        className="flex flex-wrap justify-center items-center gap-x-8 gap-y-12 p-8 md:p-16 bg-bg-card/40 rounded-[3.5rem] border border-border-subtle shadow-2xl backdrop-blur-3xl will-change-transform"
        style={{ 
          transformStyle: 'preserve-3d', 
          transform: 'translateZ(0)',
          maxWidth: `${SKILLS_CONFIG.KEYBOARD.MAX_WIDTH}px`
        }}
      >
        {skills.map((skill) => (
          <SkillKey 
            key={skill.name} 
            skill={skill} 
            isActive={hoveredSkillName === skill.name} 
            onHover={(isHovering) => onHover(isHovering ? skill : null)} 
          />
        ))}
        {/* Glow effect under the keyboard */}
        <div className="absolute inset-[-10%] z-[-1] bg-accent-gold/5 blur-[120px] rounded-full" />
      </div>
    </div>
  );
});

Keyboard3D.displayName = 'Keyboard3D';
