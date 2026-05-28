import { Variants } from 'framer-motion';
// ─── Global Transitions ─────────────────────────────────
export const TRANSITIONS = {
  SMOOTH_EXPONENTIAL: [0.22, 1, 0.36, 1] as const,
  BUTTERY_FLUID: [0.16, 1, 0.3, 1] as const,
  SPRING_MECHANICAL: { type: "tween", ease: [0.43, 0.13, 0.23, 0.96] as const, duration: 1.0 },
  SPRING_SNAPPY: { type: "tween", ease: [0.43, 0.13, 0.23, 0.96] as const, duration: 0.8 },
  SPRING_SOFT: { type: "tween", ease: [0.43, 0.13, 0.23, 0.96] as const, duration: 1.2 },
} as const;
} as const;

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

// ─── Cinematic Full-Screen Transitions ──────────────────
export const slideVariants: Variants = {
  enter: (direction: number) => ({
    x: direction > 0 ? '100%' : '-100%',
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
    transition: {
      x: { type: "tween", duration: 1.0, ease: [0.43, 0.13, 0.23, 0.96] },
      opacity: { duration: 0.8, ease: "easeInOut" },
    }
  },
  exit: (direction: number) => ({
    x: direction < 0 ? '100%' : '-100%',
    opacity: 0,
    transition: {
      x: { type: "tween", duration: 1.0, ease: [0.43, 0.13, 0.23, 0.96] },
      opacity: { duration: 0.8, ease: "easeInOut" },
    }
  }),
};


