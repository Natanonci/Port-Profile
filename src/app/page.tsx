"use client";

import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import BackgroundLines from '../components/ui/BackgroundLines';
import Preloader from '../components/ui/Preloader';
import Navbar from '../components/sections/Navbar';
import Hero from '../components/sections/Hero';
import About from '../components/sections/About';
import Skills from '../components/sections/Skills';
import Projects from '../components/sections/Projects';
import Experience from '../components/sections/Experience';
import Contact from '../components/sections/Contact';

import { useMouseGlow } from '../hooks/useAnimations';
import { useCarouselStore } from '../store/useCarouselStore';

const getSlides = (isLoaded: boolean) => [
  <Hero key="hero" show={isLoaded} />,
  <About key="about" />,
  <Skills key="skills" />,
  <Projects key="projects" />,
  <Experience key="experience" />,
  <Contact key="contact" />,
];

// 3D Carousel variants
const slideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? '100%' : '-100%',
    rotateY: direction > 0 ? -30 : 30,
    opacity: 0,
    scale: 0.85,
  }),
  center: {
    zIndex: 1,
    x: 0,
    rotateY: 0,
    opacity: 1,
    scale: 1,
  },
  exit: (direction: number) => ({
    zIndex: 0,
    x: direction < 0 ? '100%' : '-100%',
    rotateY: direction < 0 ? -30 : 30,
    opacity: 0,
    scale: 0.85,
  }),
};

export default function Home() {
  const [isLoaded, setIsLoaded] = useState(false);
  const glowRef = useMouseGlow();
  const { currentIndex, direction, nextSlide, prevSlide, projectIndex, totalProjects, setProjectIndex } = useCarouselStore();
  const isAnimating = useRef(false);

  // Handle Wheel Event for Infinite Carousel
  useEffect(() => {
    const handleWheel = (e: WheelEvent) => {
      const scrollContainer = document.querySelector('.slide-scroll-container');
      
      if (scrollContainer) {
        const isScrollingDown = e.deltaY > 0;
        const isAtBottom = Math.ceil(scrollContainer.scrollTop + scrollContainer.clientHeight) >= scrollContainer.scrollHeight;
        const isAtTop = scrollContainer.scrollTop <= 0;

        if ((isScrollingDown && !isAtBottom) || (!isScrollingDown && !isAtTop)) {
          return;
        }
      }

      if (e.cancelable) e.preventDefault();
      if (isAnimating.current) return;
      
      const threshold = 40;
      if (Math.abs(e.deltaY) < threshold) return;

      isAnimating.current = true;

      if (currentIndex === 3) {
        if (e.deltaY > 0) {
          if (projectIndex < totalProjects - 1) {
            setProjectIndex(projectIndex + 1);
            setTimeout(() => { isAnimating.current = false; }, 800);
            return;
          }
        } else {
          if (projectIndex > 0) {
            setProjectIndex(projectIndex - 1);
            setTimeout(() => { isAnimating.current = false; }, 800);
            return;
          }
        }
      }

      if (e.deltaY > 0) {
        nextSlide();
      } else {
        prevSlide();
      }

      setTimeout(() => {
        isAnimating.current = false;
      }, 1200); 
    };

    window.addEventListener('wheel', handleWheel, { passive: false });
    return () => window.removeEventListener('wheel', handleWheel);
  }, [currentIndex, projectIndex, totalProjects, nextSlide, prevSlide, setProjectIndex]);

  return (
    <div className="relative w-full h-screen overflow-hidden bg-[var(--color-bg-primary)]" style={{ perspective: '1200px' }}>
      <Preloader onComplete={() => setIsLoaded(true)} />
      
      {/* Background Lines reveal */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={isLoaded ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 1, delay: 0.8 }}
      >
        <BackgroundLines />
      </motion.div>

      {/* Mouse-following ambient glow */}
      <div
        ref={glowRef}
        className="fixed pointer-events-none z-0"
        style={{
          width: '300px',
          height: '300px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, var(--color-accent-glow), transparent 70%)',
          filter: 'blur(60px)',
          opacity: 0.5,
        }}
        aria-hidden="true"
      />

      {/* Navbar Reveal - Glide UP */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={isLoaded ? { opacity: 1, y: 0 } : { opacity: 0, y: -20 }}
        transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
      >
        <Navbar />
      </motion.div>

      {/* Main 3D Carousel Container */}
      <main className="relative z-10 w-full h-full flex items-center justify-center">
        <AnimatePresence initial={true} custom={direction}>
          <motion.div
            key={currentIndex}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{
              x: { type: "spring", stiffness: 200, damping: 25 },
              opacity: { duration: 0.4 },
              rotateY: { duration: 0.8, ease: "easeOut" },
              scale: { duration: 0.8, ease: "easeOut" }
            }}
            className="absolute w-full h-full flex items-center justify-center will-change-transform"
          >
            {/* Global Staggered Reveal Wrapper */}
            <motion.div
              initial={{ opacity: 0, x: direction > 0 ? 100 : -100 }}
              animate={isLoaded ? { opacity: 1, x: 0 } : { opacity: 0, x: direction > 0 ? 100 : -100 }}
              transition={{ 
                duration: 1.2, 
                delay: 0.4, 
                ease: [0.16, 1, 0.3, 1]
              }}
              className="w-full h-full flex items-center justify-center"
            >
              {/* Inner scroll container for each slide */}
              <div className="slide-scroll-container w-full h-full overflow-y-auto overflow-x-hidden custom-scrollbar flex items-center">
                 {getSlides(isLoaded)[currentIndex]}
              </div>
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}
