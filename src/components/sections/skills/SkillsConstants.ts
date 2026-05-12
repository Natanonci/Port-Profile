export const SKILLS_CONFIG = {
  WATERMARK: {
    OPACITY: 0.25,
    SCALE_INITIAL: 0.8,
    SCALE_EXIT: 1.1,
    X_OFFSET: 100,
    LEFT_POS: "20%",
    RESPONSIVE_SIZE: "25vw",
  },
  KEYBOARD: {
    ROTATION_X: 55,
    ROTATION_Z: -22,
    PERSPECTIVE: 2000,
    GAP_X: 2, // Matches gap-x-8 (2rem)
    GAP_Y: 3, // Matches gap-y-12 (3rem)
    MAX_WIDTH: 900,
    KEY_DEPTH: 10,
  },
  ANIMATION: {
    SPRING_SNAPPY: { type: "spring" as const, stiffness: 400, damping: 25 },
    SPRING_MECHANICAL: { type: "spring" as const, stiffness: 260, damping: 20 },
    TRANSITION_EASE: "easeOut",
    DURATION_FAST: 0.1,
    DURATION_SLOW: 0.55,
  }
} as const;
