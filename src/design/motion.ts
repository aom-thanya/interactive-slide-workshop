import type { Transition, Variants } from "motion/react";

/**
 * Shared motion presets. Every slide animates with these so the deck feels
 * like one piece. Pattern: the slide root has initial="hidden" animate="show"
 * and children use variants={fadeUp} (or popIn) — they appear one by one.
 */

export const ease = [0.22, 1, 0.36, 1] as const;

export const spring: Transition = { type: "spring", stiffness: 260, damping: 20 };
export const springBouncy: Transition = { type: "spring", stiffness: 300, damping: 14 };

/** Container that reveals its children one after another. */
export const stagger = (delayChildren = 0.1, staggerChildren = 0.12): Variants => ({
  hidden: {},
  show: { transition: { delayChildren, staggerChildren } },
});

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease } },
};

export const popIn: Variants = {
  hidden: { opacity: 0, scale: 0.7 },
  show: { opacity: 1, scale: 1, transition: springBouncy },
};

/** Hover lift for anything clickable / explorable. */
export const hoverLift = { y: -8, boxShadow: "var(--shadow-hover)" };
