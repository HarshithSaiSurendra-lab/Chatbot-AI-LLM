export const EASE = {
  standard: [0.4, 0, 0.2, 1] as const,
  decelerate: [0, 0, 0.2, 1] as const,
  accelerate: [0.4, 0, 1, 1] as const,
  expressive: [0.22, 1, 0.36, 1] as const,
} as const;

export const REVEAL = {
  fadeInUp: {
    initial: { opacity: 0, y: 24 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.5 },
    transition: { duration: 0.5, ease: EASE.expressive },
  },
  stagger: {
    parent: {
      initial: "hidden" as const,
      whileInView: "visible" as const,
      viewport: { once: true, amount: 0.3 },
      variants: {
        hidden: {},
        visible: { transition: { staggerChildren: 0.075 } },
      },
    },
    child: {
      variants: {
        hidden: { opacity: 0, y: 24 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.5, ease: EASE.expressive },
        },
      },
    },
  },
  fadeIn: {
    initial: { opacity: 0 },
    whileInView: { opacity: 1 },
    viewport: { once: true, amount: 0.5 },
    transition: { duration: 0.4, ease: EASE.decelerate },
  },
  scaleIn: {
    initial: { opacity: 0, scale: 0.96 },
    whileInView: { opacity: 1, scale: 1 },
    viewport: { once: true, amount: 0.4 },
    transition: { duration: 0.5, ease: EASE.expressive },
  },
  ctaEntry: {
    initial: { opacity: 0, scale: 0.96 },
    whileInView: { opacity: 1, scale: 1 },
    viewport: { once: true, amount: 0.6 },
    transition: { duration: 0.5, ease: EASE.expressive },
  },
} as const;

export const HOVER = {
  lift: {
    whileHover: { y: -2, transition: { duration: 0.2, ease: EASE.standard } },
    whileTap: { scale: 0.98, transition: { duration: 0.08 } },
  },
  metricScale: {
    whileHover: { scale: 1.03, transition: { duration: 0.15, ease: EASE.standard } },
    whileTap: { scale: 0.98, transition: { duration: 0.08 } },
  },
  buttonPress: {
    whileTap: { scale: 0.98, transition: { duration: 0.08 } },
  },
} as const;
