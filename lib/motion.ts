export const duration = {
  micro: 0.18,
  fast: 0.32,
  base: 0.55,
  slow: 0.9,
} as const;

export const ease = [0.16, 1, 0.3, 1] as const;

export const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
} as const;

export const stagger = 0.08;
