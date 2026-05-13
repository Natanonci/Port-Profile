"use client";

import React, { memo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { UI_CONFIG, SKILL_DESCRIPTIONS } from '../../../constants';
import { skillHeaderVariants, skillContentVariants } from '../../../animations/variants';

interface DisplayHeaderProps {
  hoveredSkill: any;
}

/**
 * DisplayHeader — Central status indicator for hovered skills.
 */
export const DisplayHeader = memo(({ hoveredSkill }: DisplayHeaderProps) => (
  <motion.div 
    variants={skillHeaderVariants}
    initial="initial"
    whileInView="animate"
    viewport={{ once: true }}
    className="h-[180px] flex flex-col items-center justify-center text-center mb-20 will-change-[opacity,transform]"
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
          <h3 
            className="text-6xl md:text-8xl font-black italic tracking-tighter mb-4 uppercase"
            style={{ color: hoveredSkill.color || 'var(--text-primary)' }}
          >
            {hoveredSkill.name}
          </h3>
          <p className="text-lg md:text-xl font-medium text-text-secondary italic font-serif max-w-2xl uppercase tracking-widest opacity-60">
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
          <h2 className="text-6xl md:text-8xl font-black tracking-[0.4em] text-text-primary uppercase font-mono leading-none">
            {UI_CONFIG.SKILLS.TITLE}
          </h2>
          <p className="mt-6 text-text-secondary font-mono text-[10px] tracking-[0.4em] uppercase animate-pulse opacity-50">
            {UI_CONFIG.SKILLS.HINT}
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  </motion.div>
));

DisplayHeader.displayName = 'DisplayHeader';
