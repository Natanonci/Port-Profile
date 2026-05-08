"use client";

import { useEffect, useRef } from 'react';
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

const slides = [
  <Hero key="hero" />,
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
  const glowRef = useMouseGlow();
  const { currentIndex, direction, nextSlide, prevSlide, projectIndex, totalProjects, setProjectIndex } = useCarouselStore();
  const isAnimating = useRef(false);

  // Handle Wheel Event for Infinite Carousel
  useEffect(() => {
    const handleWheel = (e: WheelEvent) => {
      // Check if we are scrolling inside a scrollable slide
      const scrollContainer = document.querySelector('.slide-scroll-container');
      
      if (scrollContainer) {
        const isScrollingDown = e.deltaY > 0;
        const isAtBottom = Math.ceil(scrollContainer.scrollTop + scrollContainer.clientHeight) >= scrollContainer.scrollHeight;
        const isAtTop = scrollContainer.scrollTop <= 0;

        // If we are not at the boundaries, let the normal vertical scroll happen
        if ((isScrollingDown && !isAtBottom) || (!isScrollingDown && !isAtTop)) {
          return; // Do not trigger slide change
        }
      }

      // Prevent default to stop bouncy overscroll effects when changing slides
      if (e.cancelable) e.preventDefault();

      if (isAnimating.current) return;
      
      const threshold = 40; // Sensitivity
      if (Math.abs(e.deltaY) < threshold) return;

      isAnimating.current = true;

      // --- Nested Scroll Logic for Projects (Slide Index 3) ---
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
      // --------------------------------------------------------

      if (e.deltaY > 0) {
        nextSlide();
      } else {
        prevSlide();
      }

      // Lock scrolling during animation duration
      setTimeout(() => {
        isAnimating.current = false;
      }, 1200); 
    };

    window.addEventListener('wheel', handleWheel, { passive: false });
    return () => window.removeEventListener('wheel', handleWheel);
  }, [currentIndex, projectIndex, totalProjects, nextSlide, prevSlide, setProjectIndex]);

  return (
    <div className="relative w-full h-screen overflow-hidden bg-[var(--color-bg-primary)]" style={{ perspective: '1200px' }}>
      <Preloader />
      <BackgroundLines />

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

      <Navbar />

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
            {/* Global Reveal Animation Wrapper */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, filter: 'blur(10px) brightness(2)' }}
              animate={{ opacity: 1, scale: 1, filter: 'blur(0px) brightness(1)' }}
              className="w-full h-full flex items-center justify-center"
            >
              {/* Inner scroll container for each slide */}
              <div className="slide-scroll-container w-full h-full overflow-y-auto overflow-x-hidden custom-scrollbar flex items-center">
                 {slides[currentIndex]}
              </div>
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}
