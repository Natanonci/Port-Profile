"use client";

import React, { useState, useMemo, memo } from 'react';
import { SKILLS } from '../../constants';

// Modular Components
import { LibraryWatermark } from './skills/LibraryWatermark';
import { DisplayHeader } from './skills/DisplayHeader';
import { Keyboard3D } from './skills/Keyboard3D';

/**
 * Skills Section — Refactored Architectural Core.
 * Implements a high-fidelity 3D isometric keyboard interface.
 * Separates concerns into LibraryWatermark, DisplayHeader, and Keyboard3D.
 */
const Skills = memo(() => {
  // Memoize data to prevent unnecessary re-computations
  const allSkills = useMemo(() => SKILLS.flatMap(cat => cat.items), []);
  
  // Single Source of Truth for interactive state
  const [hoveredSkill, setHoveredSkill] = useState<any>(null);

  return (
    <section 
      id="skills" 
      className="relative w-full h-screen flex flex-col items-center justify-center bg-transparent px-6 overflow-hidden"
    >
      {/* ── Background Layer ── */}
      <LibraryWatermark hovered={hoveredSkill} />

      {/* ── Content Layer ── */}
      <div className="relative z-10 w-full max-w-[1200px] mx-auto flex flex-col items-center">
        
        {/* Status indicator for active/hovered skills */}
        <DisplayHeader hoveredSkill={hoveredSkill} />

        {/* Interactive 3D Isometric Keyboard */}
        <Keyboard3D 
          skills={allSkills} 
          hoveredSkillName={hoveredSkill?.name} 
          onHover={setHoveredSkill} 
        />

      </div>

      <style jsx global>{`
        .transform-style-3d { transform-style: preserve-3d; }
      `}</style>
    </section>
  );
});

Skills.displayName = 'Skills';
export default Skills;
