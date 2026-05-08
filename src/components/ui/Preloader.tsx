"use client";
import { useState, useEffect, useMemo } from 'react';
import { motion } from 'framer-motion';

/**
 * Neo-Gaming Cyberpunk Preloader — Abyssal Lotus Theme.
 * Updated with continuous background fragmentation and total gravity failure at 100%.
 */
export default function Preloader({ onComplete }: { onComplete?: () => void }) {
  const [progress, setProgress] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [isGlitching, setIsGlitching] = useState(false);

  // ... (rest of configuration)

  // Grid configuration
  const rows = 10;
  const cols = 15;
  const totalBlocks = rows * cols;

  // Generate randomized data for each background block
  // const blocksData = useMemo(() => {
  //   return Array.from({ length: totalBlocks }).map(() => ({
  //     threshold: Math.random() * 100, // Percentage when this block falls
  //     rotation: (Math.random() - 0.5) * 90, // Random tumble
  //     xOffset: (Math.random() - 0.5) * 60, // Slight horizontal drift
  //     fallSpeed: Math.random() * 0.8 + 0.6, // Duration of fall
  //   }));
  // }, [totalBlocks]);

  useEffect(() => {
    // Fake glitch interval for center text
    const glitchInterval = setInterval(() => {
      setIsGlitching(true);
      setTimeout(() => setIsGlitching(false), 150);
    }, 900);

    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          clearInterval(glitchInterval);
          // Wait for the final fall animation to clear the screen
          setTimeout(() => {
            setIsLoading(false);
            if (onComplete) onComplete();
          }, 1500); 
          return 100;
        }
        // Random rapid progression
        const next = prev + Math.floor(Math.random() * 15) + 1;
        return Math.min(next, 100);
      });
    }, 150);

    return () => {
      clearInterval(timer);
      clearInterval(glitchInterval);
    };
  }, []);

  if (!isLoading) return null;

  return (
    <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#030305] overflow-hidden select-none pointer-events-none">
      
      {/* ── CONTINUOUSLY FRAGMENTING BACKGROUND GRID ──
      <div className="absolute inset-0 grid grid-cols-15 grid-rows-10 w-full h-full p-1 gap-1">
        {blocksData.map((block, i) => {
          const hasFallen = progress >= block.threshold || progress === 100;
          
          return (
            <motion.div
              key={i}
              initial={{ opacity: 1, y: 0 }}
              animate={hasFallen ? { 
                y: '120vh', 
                opacity: 0, 
                rotate: block.rotation,
                x: block.xOffset,
                transition: { duration: block.fallSpeed, ease: "easeIn" }
              } : {
                // Subtle "Grid Bug" glitching while waiting to fall
                opacity: isGlitching && Math.random() > 0.8 ? [1, 0.4, 1] : 1,
                filter: isGlitching && Math.random() > 0.9 ? 'brightness(2) contrast(1.5)' : 'brightness(1)',
              }}
              className="bg-[#0A0A12] border border-[rgba(183,0,255,0.05)] rounded-sm"
            />
          );
        })}
      </div> */}

      {/* ── CENTRAL CONTENT (STABLE UNTIL 100%) ── */}
      {/* <motion.div 
        className="relative z-10 flex flex-col items-center"
        initial={{ y: 0 }}
        animate={progress >= 100 ? { 
          y: '120vh', 
          opacity: 0, 
          rotate: -5,
          transition: { duration: 1, ease: "easeIn", delay: 0.2 } 
        } : {}}
      > */}
        {/* Main Text with glitching shadows */}
        <div className="relative mb-8">
          <motion.h1 
            className={`text-2xl md:text-4xl font-mono font-bold tracking-[0.3em] uppercase text-[#E2E2E8] ${isGlitching ? 'opacity-50 translate-x-1' : ''}`}
            animate={{ textShadow: isGlitching ? ['0 0 10px #B700FF', '2px 0 0 #0088D1', '-2px 0 0 #B700FF'] : '0 0 20px rgba(183, 0, 255, 0.5)' }}
            transition={{ duration: 0.1 }}
          >
            Welcome to my world
          </motion.h1>
          {isGlitching && (
            <h1 className="absolute top-0 left-0 text-2xl md:text-4xl font-mono font-bold tracking-[0.3em] uppercase text-[#B700FF] -translate-x-1 opacity-70 mix-blend-screen">
              Welcome to my world
            </h1>
          )}
        </div>

        {/* Dynamic Percentage / Progress Bar Container */}
        <div className="w-64 md:w-96 h-4 bg-[#0A0A12] relative border border-[rgba(183, 0, 255, 0.3)] p-[2px] overflow-hidden rounded-3xl">
          <div className="absolute inset-0 opacity-10 pointer-events-none flex gap-[2px]">
            {Array.from({ length: 20 }).map((_, i) => (
              <div key={i} className="flex-1 bg-[#B700FF]" />
            ))}
          </div>

          <motion.div
            className="h-full bg-gradient-to-r from-[#B700FF] to-[#0088D1] relative"
            style={{ width: `${progress}%` }}
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ ease: "linear", duration: 0.2 }}
          >
            <div className="absolute inset-0 bg-gradient-to-b from-white/20 to-transparent pointer-events-none" />
            <div 
              className="absolute right-0 top-0 bottom-0 w-2 bg-white blur-[4px]"
              style={{ boxShadow: '0 0 15px #B700FF, 0 0 30px #0088D1' }}
            />
          </motion.div>
        </div>

        {/* System Loading Text / Counter */}
        <div className="mt-4 flex justify-between w-64 md:w-96 text-[#B700FF] font-mono text-[11px] tracking-widest uppercase font-bold">
          <span className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#B700FF] animate-pulse" />
            SYS.STATUS // {Math.floor(progress)}%
          </span>
          <span className={progress >= 100 ? 'text-[#0088D1]' : 'animate-pulse'}>
            {progress >= 100 ? 'STARTING WORLD...' : 'INITIALIZING'}
          </span>
        </div>
      

      {/* Atmospheric Glitch Overlay (Flashes occasionally) */}
      <motion.div 
        className="absolute inset-0 bg-[#B700FF] opacity-0 pointer-events-none z-50"
        animate={{ opacity: isGlitching ? [0, 0.05, 0] : 0 }}
        transition={{ duration: 0.1 }}
      />
    </div>
  );
}