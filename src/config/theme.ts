/**
 * NCBi.ui — Global Design Tokens & Animation Configuration
 * Centralized source of truth for all brand aesthetics and motion physics.
 */

export const THEME_COLORS = {
  GOLD: "var(--color-accent)",
  ORANGE: "var(--color-cta)",
  DARK_BG: "var(--color-bg-main)",
  LIGHT_BG: "var(--color-bg-main)",
  ACCENT_GLOW: "var(--color-accent-glow)",
  BORDER_SUBTLE: "var(--color-border)",
} as const;

export const ANIMATION_CONFIG = {
  // Preloader Settings
  PRELOADER: {
    LOAD_DURATION: 2.8,
    EXIT_DELAY: 500,
    EXIT_DURATION: 0.8,
    EXIT_EASE: [0.76, 0, 0.24, 1],
  },
  
  // Theme Transition Settings
  RIPPLE: {
    DURATION: 0.8,
    EASE: "easeInOut",
    STUTTER_BUFFER: 50,
  },
  
  // Navbar Settings
  NAVBAR: {
    SCROLL_TRANSITION: { 
      layout: { type: "tween", ease: [0.43, 0.13, 0.23, 0.96], duration: 1.0 },
      default: { type: "tween", ease: [0.43, 0.13, 0.23, 0.96], duration: 1.0 }
    },
    CLICK_SCALE: 0.95,
    HOVER_DURATION: 0.3,
  },
} as const;
