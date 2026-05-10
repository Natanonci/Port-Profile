"use client";

import React, { useState, useMemo, memo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  SKILLS, 
  SKILL_DESCRIPTIONS, 
  UI_CONFIG 
} from '../../constants';
import { 
  skillHeaderVariants, 
  skillContentVariants, 
  TRANSITIONS 
} from '../../animations/variants';
import SkillIcon from '../ui/SkillIcon';
import { cn } from '../../utils/cn';

// ─── SUB-COMPONENTS ─────────────────────────────────────────────────────────

// ─── SUB-COMPONENTS ─────────────────────────────────────────────────────────

const Keycap = memo(({ skill, isActive, onHover }: { 
  skill: any; 
  isActive: boolean; 
  onHover: (hovering: boolean) => void 
}) => {
  const brandColor = skill.color || '#A1A1AA';
  const darkerColor = brandColor === '#FFFFFF' ? '#333333' : `${brandColor}cc`;
  const randomDelay = useMemo(() => Math.random() * 0.8, []);

  return (
    <div className="relative transform-style-3d">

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
          transition: { ...TRANSITIONS.SPRING_MECHANICAL, delay: randomDelay }
        }}
        viewport={{ once: true }}
        animate={{
          y: isActive ? -10 : 0,
          x: isActive ? 4 : 0,
        }}
        transition={TRANSITIONS.SPRING_SNAPPY}
        className="relative w-14 h-14 md:w-16 md:h-16 rounded-xl cursor-pointer outline-none"
        style={{ transformStyle: 'preserve-3d' }}
      >
        <div className="absolute inset-4 rounded opacity-20" style={{ backgroundColor: '#ff4444', transform: 'translateZ(-6px)' }} />
        <div className={cn("absolute inset-0 blur-2xl transition-opacity duration-500", isActive ? "opacity-60" : "opacity-0")}
             style={{ background: `radial-gradient(circle at center, ${brandColor}, transparent 70%)`, transform: 'translateZ(-15px)' }} />
        <div className="absolute inset-0 rounded-xl border-b-[4px] border-r-[4px] border-black/40"
             style={{
               backgroundColor: brandColor,
               filter: 'brightness(0.6)',
               transform: `translateZ(-${UI_CONFIG.SKILLS.KEY_DEPTH}px)`,
               boxShadow: isActive ? 'none' : `-1px 1px 0 ${darkerColor}, -2px 2px 0 ${darkerColor}, -3px 3px 0 ${darkerColor}, -4px 4px 15px rgba(0,0,0,0.5)`,
             }} />
        <div className="absolute inset-0 rounded-xl flex items-center justify-center border-t border-l border-white/20"
             style={{ backgroundColor: brandColor, backgroundImage: `radial-gradient(circle at center, rgba(0,0,0,0) 0%, rgba(0,0,0,0.2) 100%)` }}>
          <div className="scale-75 md:scale-90 flex items-center justify-center">
            <SkillIcon icon={skill.icon} size={28} color={brandColor === '#FFFFFF' ? '#000' : '#fff'} />
          </div>
        </div>
      </motion.button>
    </div>
  );
});

Keycap.displayName = 'Keycap';

const DisplayHeader = memo(({ hoveredSkill }: { hoveredSkill: any }) => (
  <motion.div 
    variants={skillHeaderVariants}
    initial="initial"
    whileInView="animate"
    viewport={{ once: true }}
    className="h-[200px] flex flex-col items-center justify-center text-center mb-16"
  >
    <AnimatePresence mode="wait">
      {hoveredSkill ? (
        <motion.div
          key={hoveredSkill.name}
          variants={skillContentVariants}
          initial="initial"
          animate="animate"
          exit="exit"
          className="flex flex-col items-center"
        >
          <h3 className="text-6xl md:text-8xl font-black italic tracking-tighter mb-4" style={{ color: hoveredSkill.color || '#fff' }}>
            {hoveredSkill.name}
          </h3>
          <p className="text-xl md:text-2xl font-medium text-white/50 italic font-serif max-w-2xl">
            {SKILL_DESCRIPTIONS[hoveredSkill.name] || "Technical infrastructure engineering."}
          </p>
        </motion.div>
      ) : (
        <motion.div
          key="default"
          variants={skillContentVariants}
          initial="initial"
          animate="animate"
          exit="exit"
          className="flex flex-col items-center"
        >
          <h2 className="text-7xl md:text-9xl font-black tracking-[0.5em] text-white/90 uppercase font-mono leading-none">
            {UI_CONFIG.SKILLS.TITLE}
          </h2>
          <p className="mt-8 text-white/20 font-mono text-xs tracking-[0.4em] uppercase animate-pulse">
            {UI_CONFIG.SKILLS.HINT}
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  </motion.div>
));

DisplayHeader.displayName = 'DisplayHeader';

// ─── MAIN SKILLS COMPONENT ──────────────────────────────────────────────────

const Skills = memo(() => {
  const allSkills = useMemo(() => SKILLS.flatMap(cat => cat.items), []);
  const [hovered, setHovered] = useState<any>(null);
  const bgLines = useMemo(() => Array.from({ length: 25 }), []);

  return (
    <section id="skills" className="relative min-h-screen w-full flex flex-col items-center justify-center bg-transparent py-24 px-6 overflow-hidden">
      <div className="absolute inset-0 z-0 pointer-events-none opacity-[0.03]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,#000_100%)]" />
        <div className="flex flex-col gap-8 p-10 font-mono text-[9px] text-cyan-500 overflow-hidden">
           {bgLines.map((_, i) => (
             <div key={i} className="whitespace-nowrap animate-pulse" style={{ animationDelay: `${i * 0.2}s`, opacity: 0.5 }}>
               {`SYS_DEBUG: 0x${(i*512).toString(16)} | RENDER_KEYBOARD_ISOMETRIC | STATUS: [ACTIVE] | USER: ${SKILLS[0].category}`}
             </div>
           ))}
        </div>
      </div>

      <div className="relative z-10 w-full max-w-[1200px] mx-auto flex flex-col items-center">
        <DisplayHeader hoveredSkill={hovered} />

        <div 
          className="relative flex items-center justify-center py-10 transform-gpu"
          style={{ transform: 'rotateX(55deg) rotateZ(-22deg)', transformStyle: 'preserve-3d', perspective: '2000px' }}
          onMouseLeave={() => setHovered(null)}
        >
          <div className="flex flex-wrap justify-center items-center gap-x-8 gap-y-12 max-w-[900px] p-8 md:p-16 bg-white/[0.01] rounded-[3.5rem] border border-white/5 shadow-2xl backdrop-blur-3xl"
               style={{ transformStyle: 'preserve-3d' }}>
            {allSkills.map((skill) => (
              <Keycap key={skill.name} skill={skill} isActive={hovered?.name === skill.name} onHover={(h) => setHovered(h ? skill : null)} />
            ))}
            <div className="absolute inset-[-10%] z-[-1] bg-indigo-500/5 blur-[120px] rounded-full" />
          </div>
        </div>
      </div>

      <div className="absolute bottom-10 left-10 opacity-10 pointer-events-none select-none">
         <span className="font-mono text-4xl font-black text-white">N</span>
      </div>

      <style jsx global>{`
        .transform-style-3d { transform-style: preserve-3d; }
      `}</style>
    </section>
  );
});

Skills.displayName = 'Skills';
export default Skills;
