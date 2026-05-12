"use client";

import React, { memo } from "react";
import { motion, MotionValue } from "framer-motion";
import { PRELOADER_CONFIG } from "./PreloaderConstants";

interface LoadingProgressProps {
  isComplete: boolean;
  loadingWidth: MotionValue<string>;
  displayValue: MotionValue<string>;
  loadingText: string;
  completeText: string;
}

export const LoadingProgress = memo(({ 
  isComplete, 
  loadingWidth, 
  displayValue, 
  loadingText, 
  completeText 
}: LoadingProgressProps) => {
  return (
    <div className="flex flex-col w-64 gap-3">
      {/* Progress Bar Container */}
      <div className="h-[1.5px] bg-white/5 rounded-full overflow-hidden relative">
        <motion.div 
          className={`h-full ${PRELOADER_CONFIG.COLORS.GOLD_GRADIENT}`} 
          style={{ 
            width: loadingWidth, 
            background: isComplete ? PRELOADER_CONFIG.COLORS.GREEN : undefined 
          }} 
        />
      </div>

      {/* Status & Percentage */}
      <div className="flex justify-between items-center font-mono text-[9px] tracking-widest uppercase">
        <motion.div 
          key={isComplete ? "complete" : "loading"} 
          initial={{ opacity: 0, x: -5 }} 
          animate={{ opacity: 1, x: 0 }}
          className={!isComplete ? "animate-pulse" : "font-bold"}
        >
          {!isComplete ? (
            <span className={PRELOADER_CONFIG.COLORS.GOLD_GRADIENT_TEXT}>
              {loadingText}
            </span>
          ) : (
            <span style={{ color: PRELOADER_CONFIG.COLORS.GREEN }}>
              {completeText}
            </span>
          )}
        </motion.div>
        
        <motion.span className={PRELOADER_CONFIG.COLORS.GOLD_GRADIENT_TEXT}>
          {displayValue}
        </motion.span>
      </div>
    </div>
  );
});

LoadingProgress.displayName = 'LoadingProgress';
