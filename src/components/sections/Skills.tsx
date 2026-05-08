"use client";
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SKILLS } from '../../data/constants';
import RevealSection, { RevealItem } from '../ui/RevealSection';
import SkillIcon from '../ui/SkillIcon';
import { useCarouselStore } from '../../store/useCarouselStore';

/**
 * Skills section — real brand icons, centered layout.
 */
export default function Skills() {
  const { direction } = useCarouselStore();
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const filteredSkills =
    activeCategory === 'all'
      ? SKILLS
      : SKILLS.filter((s) => s.category === activeCategory);

  return (
    <section id="skills" className="relative w-full h-full flex flex-col items-center justify-center px-6 md:px-12 lg:px-24">
      <div className="w-full max-w-6xl mx-auto flex flex-col items-center justify-center text-center">

        <RevealSection stagger className="w-full flex flex-col items-center">
          <RevealItem>
            <div className="inline-flex items-center gap-4 mb-12">
              <span className="text-sm font-mono text-[var(--color-text-muted)] tracking-[0.3em]">02</span>
              <span className="w-16 h-[1px] bg-[var(--color-border-subtle)]" />
              <span className="text-sm uppercase tracking-[0.3em] text-[var(--color-text-secondary)] font-bold">
                Tech Stack
              </span>
            </div>
          </RevealItem>

          <RevealItem>
            <h2 className="text-6xl md:text-8xl font-bold tracking-tight leading-[1.1] mb-16">
              Tools I <span className="gradient-text">Work With</span>.
            </h2>
          </RevealItem>

          {/* Category Filter */}
          <RevealItem>
            <div className="flex flex-wrap justify-center gap-3 mb-20">
              {['all', ...SKILLS.map((s) => s.category)].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className="relative px-6 py-3 rounded-full text-xs font-bold uppercase tracking-[0.2em] transition-colors duration-300 z-10 font-mono"
                  style={{
                    color: activeCategory === cat ? '#FFFFFF' : 'var(--color-text-secondary)',
                  }}
                >
                  {activeCategory === cat && (
                    <motion.div
                      layoutId="skill-filter-indicator"
                      className="absolute inset-0 rounded-full -z-10"
                      style={{ background: 'var(--color-accent-primary)', boxShadow: '0 0 12px var(--color-accent-primary)' }}
                      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                    />
                  )}
                  {cat === 'all' ? 'All' : SKILLS.find((s) => s.category === cat)?.label}
                </button>
              ))}
            </div>
          </RevealItem>
        </RevealSection>

        {/* Skill Pills Grid */}
        <div className="w-full max-w-5xl">
          <div className="space-y-12">
            <AnimatePresence mode="popLayout">
              {filteredSkills.map((group, gIdx) => (
                <motion.div
                  key={group.category}
                  initial={{ opacity: 0, x: direction > 0 ? 100 : -100 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: direction > 0 ? -100 : 100, scale: 0.98 }}
                  transition={{ duration: 1.2, delay: gIdx * 0.15, ease: [0.16, 1, 0.3, 1] }}
                  className="flex flex-col items-center"
                >
                  <p className="text-xs font-bold uppercase tracking-[0.3em] font-mono text-[var(--color-text-muted)] mb-6">
                    {group.label}
                  </p>
                  <div className="flex flex-wrap justify-center gap-3">
                    {group.items.map((skill) => (
                      <span
                        key={skill.name}
                        className="px-5 py-3.5 rounded-full border border-[var(--color-border-subtle)] bg-[var(--color-bg-glass)] text-sm font-semibold text-[var(--color-text-secondary)] hover:text-white hover:border-[var(--color-accent-primary)] transition-all duration-300 flex items-center gap-2.5 cursor-default hover:-translate-y-1 hover:shadow-[0_0_12px_var(--color-accent-primary)]"
                      >
                        <SkillIcon icon={skill.icon} color={skill.color} size={16} />
                        {skill.name}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>

      </div>
    </section>
  );
}

