"use client";

import React, { memo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import SkillIcon from '../../ui/SkillIcon';
import { SKILLS_CONFIG } from './SkillsConstants';

interface LibraryWatermarkProps {
  hovered: any;
}

export const LibraryWatermark = memo(({ hovered }: LibraryWatermarkProps) => {
  return (
    <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
      <AnimatePresence mode="wait">
        {hovered && (
          <motion.div
            key={hovered.name}
            initial={{ 
              opacity: 0, 
              scale: SKILLS_CONFIG.WATERMARK.SCALE_INITIAL, 
              x: -SKILLS_CONFIG.WATERMARK.X_OFFSET 
            }}
            animate={{ 
              opacity: SKILLS_CONFIG.WATERMARK.OPACITY, 
              scale: 1, 
              x: 0 
            }}
            exit={{ 
              opacity: 0, 
              scale: SKILLS_CONFIG.WATERMARK.SCALE_EXIT, 
              x: SKILLS_CONFIG.WATERMARK.X_OFFSET 
            }}
            transition={{ 
              duration: SKILLS_CONFIG.ANIMATION.DURATION_SLOW, 
              ease: SKILLS_CONFIG.ANIMATION.TRANSITION_EASE 
            }}
            className="absolute top-1/2 -translate-y-1/2 will-change-transform watermark-icon"
            style={{ left: SKILLS_CONFIG.WATERMARK.LEFT_POS }}
          >
            <SkillIcon icon={hovered.icon} size={400} color={hovered.color} />
          </motion.div>
        )}
      </AnimatePresence>

      <style jsx global>{`
        .watermark-icon svg {
          width: ${SKILLS_CONFIG.WATERMARK.RESPONSIVE_SIZE} !important;
          height: ${SKILLS_CONFIG.WATERMARK.RESPONSIVE_SIZE} !important;
          max-width: 400px !important;
          max-height: 400px !important;
        }
      `}</style>
    </div>
  );
});

LibraryWatermark.displayName = 'LibraryWatermark';
