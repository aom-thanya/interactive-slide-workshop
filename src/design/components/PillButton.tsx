import { motion } from "motion/react";

/** Outlined pill with an arrow: the "go on" button from slide 1. */
export function PillButton({ onClick, label = "ไปสไลด์ถัดไป" }: { onClick: () => void; label?: string }) {
  return (
    <motion.button
      className="ds-pill"
      aria-label={label}
      onClick={onClick}
      whileHover="hover"
      whileTap={{ scale: 0.92 }}
    >
      <motion.svg
        width="90"
        height="14"
        viewBox="0 0 90 14"
        variants={{ hover: { x: 10 } }}
        transition={{ type: "spring", stiffness: 400, damping: 15 }}
      >
        <line x1="0" y1="7" x2="86" y2="7" stroke="currentColor" strokeWidth="2" />
        <polyline points="78,1 86,7 78,13" fill="none" stroke="currentColor" strokeWidth="2" />
      </motion.svg>
    </motion.button>
  );
}
