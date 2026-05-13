/**
 * NCBi.ui — Global Design Tokens & Animation Configuration
 * Centralized source of truth for all brand aesthetics and motion physics.
 */

export const THEME_COLORS = {
  GOLD: "#FFD700",
  ORANGE: "#FF8C00",
  DARK_BG: "#050505",
  LIGHT_BG: "#F8F9FA",
  ACCENT_GLOW: "rgba(255, 215, 0, 0.2)",
  BORDER_SUBTLE: "rgba(255, 255, 255, 0.1)",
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
