"use client";

import React, { useState, useMemo, memo, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SKILLS } from '../../data/constants';
import SkillIcon from '../ui/SkillIcon';

/**
 * HIGH-PERFORMANCE SKILL ITEM
 * Optimized for maximum smoothness by minimizing heavy layout calculations
 * and avoiding expensive CSS filters during transitions.
 */
const SkillItem = memo(({ skill, index, isAllActive }: { skill: any; index: number; isAllActive: boolean }) => {
  return (
    <motion.div
      key={skill.name}
      layout="position" 
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ 
        opacity: 1, 
        scale: 1,
        transition: {
          duration: 0.3,
          ease: [0.23, 1, 0.32, 1],
          // Only stagger on initial entry or large transitions
          delay: isAllActive ? Math.min(index * 0.005, 0.1) : 0
        }
      }}
      exit={{ 
        opacity: 0, 
        scale: 0.9,
        transition: { duration: 0.2, ease: "easeOut" } 
      }}
      className="group relative flex flex-col items-center cursor-pointer"
      style={{ backfaceVisibility: 'hidden', transform: 'translateZ(0)' }}
    >
      {/* Icon wrapper — grayscale default, vivid on hover */}
      <div
        className="relative w-14 h-14 flex items-center justify-center transition-all duration-300
          opacity-40 grayscale scale-100 brightness-90
          group-hover:opacity-100 group-hover:grayscale-0 group-hover:scale-110 group-hover:brightness-100"
        style={{ color: skill.color || '#A1A1AA' }}
      >
        {/* Simplified Glow (Lower Blur for performance) */}
        <div
          className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-lg -z-10"
          style={{
            backgroundColor: skill.color || '#ffffff',
            transform: 'scale(1.3)',
            opacity: 0.08
          }}
        />
        <SkillIcon icon={skill.icon} size={32} color={skill.color} />
      </div>

      {/* Tooltip — Clean reveal */}
      <span
        className="absolute -bottom-8 text-[11px] font-bold tracking-[0.2em] uppercase whitespace-nowrap
          opacity-0 translate-y-1 pointer-events-none
          group-hover:opacity-100 group-hover:translate-y-0
          transition-all duration-200 ease-out"
        style={{ color: skill.color || '#ffffff' }}
      >
        {skill.name}
      </span>
    </motion.div>
  );
});

SkillItem.displayName = 'SkillItem';

/**
 * Skills Section — ULTRA-SMOOTH MATRIX
 * Optimized with hardware acceleration and simplified animation curves.
 */
const Skills = memo(() => {
  const [activeTab, setActiveTab] = useState('All');

  const tabs = useMemo(() => ['All', 'Frontend', 'Backend', 'Tools'], []);

  const categoryMap: Record<string, string> = useMemo(() => ({
    'Frontend': 'frontend',
    'Backend': 'backend',
    'Tools': 'tools',
  }), []);

  const handleTabChange = useCallback((tab: string) => {
    setActiveTab(tab);
  }, []);

  const filteredSkills = useMemo(() => {
    const all = SKILLS.flatMap((cat) => cat.items);
    if (activeTab === 'All') return all;
    const targetCat = categoryMap[activeTab];
    return SKILLS.find((s) => s.category === targetCat)?.items || [];
  }, [activeTab, categoryMap]);

  return (
    <section
      id="skills"
      className="relative min-h-screen flex flex-col justify-center items-center w-full px-8 py-20 bg-transparent overflow-hidden"
    >
      {/* Background Grid */}
      <div 
        className="pointer-events-none absolute inset-0 z-0 opacity-[0.03]"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(255,255,255,0.1) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255,255,255,0.1) 1px, transparent 1px)
          `,
          backgroundSize: '40px 40px',
        }}
      />
      <div className="relative z-10 w-full max-w-[1000px] mx-auto flex flex-col items-center">

        {/* HEADER */}
        <div className="flex flex-col items-center text-center mb-4">
          <span className="text-[10px] tracking-[0.6em] text-white uppercase font-black mb-5 block">
            MY SKILLSET
          </span>
          <h2 className="mt-20 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-5xl md:text-7xl font-bold tracking-tight text-white">
            The Magic{' '}
            <span className="font-serif italic bg-gradient-to-r from-[#8B5CF6] via-[#D946EF] to-[#F43F5E] bg-clip-text text-transparent px-2">
              Behind
            </span>
          </h2>
        </div>

        {/* FILTER TABS */}
        <div className="flex flex-wrap justify-center gap-5">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => handleTabChange(tab)}
              className={`relative px-6 py-2 rounded-full text-[12px] tracking-[0.2em] uppercase font-bold transition-all duration-300 cursor-pointer ${
                activeTab === tab
                  ? 'text-white'
                  : 'text-gray-100 hover:text-gray-300'
              }`}
            >
              {activeTab === tab && (
                <motion.span
                  layoutId="tab-bg"
                  className="absolute inset-0 rounded-full bg-white/10 border border-white/10"
                  transition={{ type: 'spring', bounce: 0, duration: 0.4 }}
                />
              )}
              <span className="relative z-10">{tab}</span>
            </button>
          ))}
        </div>

        {/* GRID CONTAINER */}
        <div className="w-full min-h-[350px] flex items-start justify-center">
          <motion.div
            layout
            className="flex flex-wrap justify-center gap-x-12 gap-y-16 w-full"
            transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }} // Liquid reflow
          >
            <AnimatePresence mode="popLayout" initial={false}>
              {filteredSkills.map((skill, index) => (
                <SkillItem 
                  key={skill.name} 
                  skill={skill} 
                  index={index} 
                  isAllActive={activeTab === 'All'}
                />
              ))}
            </AnimatePresence>
          </motion.div>
        </div>

      </div>
    </section>
  );
});

Skills.displayName = 'Skills';
export default Skills;
