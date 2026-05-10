import { Variants } from 'framer-motion';

// ─── Global Transitions ─────────────────────────────────
export const TRANSITIONS = {
  SMOOTH_EXPONENTIAL: [0.22, 1, 0.36, 1],
  BUTTERY_FLUID: [0.16, 1, 0.3, 1],
  SPRING_MECHANICAL: { type: "spring" as const, stiffness: 260, damping: 20 },
  SPRING_SNAPPY: { type: "spring" as const, stiffness: 400, damping: 25 },
  SPRING_SOFT: { type: "spring" as const, stiffness: 300, damping: 30 },
};

// ─── Skills Section Variants ────────────────────────────
export const skillHeaderVariants: Variants = {
  initial: { opacity: 0, y: -20 },
  animate: { 
    opacity: 1, 
    y: 0, 
    transition: { 
      duration: 0.8, 
      ease: TRANSITIONS.SMOOTH_EXPONENTIAL, 
      delay: 0.2 
    } 
  }
};

export const skillContentVariants: Variants = {
  initial: { opacity: 0, y: 10 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.3, ease: "easeOut" } },
  exit: { opacity: 0, y: -5, transition: { duration: 0.2 } }
};

export const tooltipVariants: Variants = {
  initial: (side: 'left' | 'right') => ({
    opacity: 0, scale: 0.9, x: side === 'left' ? -20 : 20, y: 20
  }),
  animate: (side: 'left' | 'right') => ({
    opacity: 1, scale: 1, x: side === 'left' ? -320 : 320, y: -40,
    transition: { duration: 0.5, ease: TRANSITIONS.SMOOTH_EXPONENTIAL }
  }),
  exit: { opacity: 0, scale: 0.9, transition: { duration: 0.2 } }
};

// ─── Navbar Variants ────────────────────────────────────
export const navbarContainerVariants: Variants = {
  initial: { x: 100, opacity: 0 },
  animate: (isLoaded: boolean) => ({
    x: isLoaded ? 0 : 100,
    opacity: isLoaded ? 1 : 0,
    transition: { duration: 0.8, ease: TRANSITIONS.BUTTERY_FLUID, delay: 0.5 }
  })
};

// ─── Preloader Variants ─────────────────────────────────
export const preloaderTextVariants: Variants = {
  initial: { opacity: 0, y: 10 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  exit: { opacity: 0, y: -10, transition: { duration: 0.4 } }
};

// ─── 3D Carousel Variants ───────────────────────────────
export const slideVariants: Variants = {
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
