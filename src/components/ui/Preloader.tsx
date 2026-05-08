import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

/**
 * Neo-Gaming Cyberpunk Preloader — Abyssal Lotus Theme.
 */
export default function Preloader() {
  const [progress, setProgress] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [isGlitching, setIsGlitching] = useState(false);

  useEffect(() => {
    // Fake glitch interval
    const glitchInterval = setInterval(() => {
      setIsGlitching(true);
      setTimeout(() => setIsGlitching(false), 150);
    }, 900);

    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          clearInterval(glitchInterval);
          setTimeout(() => setIsLoading(false), 800);
          return 100;
        }
        // Random rapid progression for gaming feel
        return prev + Math.floor(Math.random() * 15) + 1;
      });
    }, 150);

    return () => {
      clearInterval(timer);
      clearInterval(glitchInterval);
    };
  }, []);

  if (!isLoading) return null;

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#030305] overflow-hidden"
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.1, filter: 'blur(10px)' }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
    >
      {/* Background Grid */}
      <div 
        className="absolute inset-0 opacity-20 pointer-events-none"
        style={{
          backgroundImage: 'linear-gradient(rgba(183, 0, 255, 0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(183, 0, 255, 0.2) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
          transform: 'perspective(500px) rotateX(60deg) translateY(-100px) translateZ(-200px)',
        }}
      />

      <div className="relative z-10 flex flex-col items-center">
        {/* Main Text */}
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

        {/* Progress Bar Container */}
        <div className="w-64 md:w-96 h-1 bg-[#0A0A12] relative overflow-hidden border-t border-b border-[rgba(183, 0, 255, 0.1)]">
          <motion.div
            className="absolute top-0 left-0 h-full bg-[#B700FF]"
            style={{ width: `${progress}%`, boxShadow: '0 0 20px #B700FF' }}
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ ease: "linear", duration: 0.2 }}
          />
        </div>

        {/* System Loading Text */}
        <div className="mt-4 flex justify-between w-64 md:w-96 text-[#B700FF] font-mono text-[10px] tracking-widest uppercase opacity-70">
          <span>SYS.INIT // {Math.floor(progress)}%</span>
          <span>INITIALIZING</span>
        </div>
      </div>
    </motion.div>
  );
}
