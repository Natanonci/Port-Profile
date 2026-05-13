export const PRELOADER_CONFIG = {
  COLORS: {
    GOLD_GRADIENT: "bg-gradient-to-r from-accent to-cta",
    GOLD_GRADIENT_TEXT: "bg-gradient-to-r from-accent to-cta bg-clip-text text-transparent",
    GOLD_PRIMARY: "var(--color-accent)",
    GOLD_SECONDARY: "var(--color-cta)",
    GREEN: "#22c55e",
    BG_MAIN: "var(--color-bg-main)",
  },
  TIMING: {
    LOAD_DURATION: 3.5,
    EXIT_DELAY: 600,
    EXIT_DURATION: 0.8,
    TYPING_SPEED_TITLE: 60,
    TYPING_SPEED_EMAIL: 40,
  },
  PHYSICS: {
    SPRING_GENTLE: { type: "tween", ease: [0.43, 0.13, 0.23, 0.96], duration: 1.0 },
    BEZIER_EXIT: [0.87, 0, 0.13, 1] as [number, number, number, number],
  },
  TERMINAL_VOCAB: [
    "SYS.INIT_", "LOADING_ASSETS...", "WASD", "GLHF", 
    "[NULL_POINTER]", "0x00F9", "CONNECTING_TO_SERVER", "<GRID_BUG/>",
    "ROOT_ACCESS", "AUTH_TOKEN_VALID", "RENDER_BUFFER", "PING_12MS"
  ]
} as const;
