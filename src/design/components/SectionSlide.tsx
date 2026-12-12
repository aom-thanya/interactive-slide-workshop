import { useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import type { Variants } from "motion/react";
import { fadeUp, popIn, springBouncy, stagger } from "../motion";
import { PillButton } from "./PillButton";

/** Same variant, but its "show" starts only after `delay` seconds. */
const after = (v: Variants, delay: number): Variants => ({
  ...v,
  show: { ...(v.show as object), transition: { ...((v.show as { transition?: object }).transition ?? {}), delay } },
});
const SPARKS = ["✨", "💛", "⭐", "🙌", "💡", "🎉"];

interface SectionSlideProps {
  /** English, written in capitals: "STORY BEFORE SLIDES". Animated letter by letter. */
  title: string;
  /** Optional Thai line under the title. Can contain <Mark>. */
  subtitle?: ReactNode;
  /** Clickable emoji above the title. Default 🙏 (same as the PDF's section pages). */
  emoji?: string;
  /** Pill arrow action, usually the slide's `next`. Omit to hide the pill. */
  onNext?: () => void;
}

/**
 * Cover and section-divider slide: BEYOND SLIDES, STORY BEFORE SLIDES,
 * SLIDE GLOW-UP, REFERENCE.
 */
export function SectionSlide({ title, subtitle, emoji = "🙏", onNext }: SectionSlideProps) {
  const lettersDone = 0.4 + title.length * 0.05;
  return (
    <motion.div
      className="ds-slide ds-section"
      variants={stagger(0.1, 0.15)}
      initial="hidden"
      animate="show"
    >
      <motion.div variants={popIn}>
        <BurstEmoji emoji={emoji} />
      </motion.div>

      <h1
        className="ds-display"
        aria-label={title}
        // Long titles shrink so they always fit on one line.
        style={{ fontSize: `min(var(--t-display), ${Math.round(1640 / (title.length * 0.69))}px)` }}
      >
        {title.split("").map((ch, i) => (
          <motion.span
            key={i}
            aria-hidden
            className="ds-display-letter"
            initial={{ opacity: 0, y: -80 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...springBouncy, delay: 0.3 + i * 0.05 }}
            whileHover={{ y: -24, color: "var(--c-accent)" }}
          >
            {ch === " " ? " " : ch}
          </motion.span>
        ))}
      </h1>

      {subtitle && (
        <motion.p
          className="ds-section-subtitle"
          variants={after(fadeUp, lettersDone)}
        >
          {subtitle}
        </motion.p>
      )}

      {onNext && (
        <motion.div className="ds-section-pill" variants={after(popIn, lettersDone + 0.4)}>
          <PillButton onClick={onNext} />
        </motion.div>
      )}
    </motion.div>
  );
}

/** Emoji that bows and throws sparks when clicked. */
function BurstEmoji({ emoji }: { emoji: string }) {
  const [bursts, setBursts] = useState<number[]>([]);
  const [bowKey, setBowKey] = useState(0);

  const burst = () => {
    setBowKey((k) => k + 1);
    const id = Date.now();
    setBursts((b) => [...b, id]);
    window.setTimeout(() => setBursts((b) => b.filter((x) => x !== id)), 1200);
  };

  return (
    <motion.button className="ds-emoji" aria-label={emoji} onClick={burst} whileHover={{ scale: 1.15 }}>
      <motion.span
        key={bowKey}
        style={{ display: "inline-block" }}
        animate={bowKey ? { rotate: [0, 18, -6, 0], y: [0, 10, 0] } : {}}
        transition={{ duration: 0.6 }}
      >
        {emoji}
      </motion.span>
      <AnimatePresence>
        {bursts.map((id) =>
          SPARKS.map((s, i) => {
            const angle = (i / SPARKS.length) * Math.PI * 2;
            return (
              <motion.span
                key={`${id}-${i}`}
                className="ds-spark"
                initial={{ x: 0, y: 0, opacity: 1, scale: 0.4 }}
                animate={{ x: Math.cos(angle) * 140, y: Math.sin(angle) * 140, opacity: 0, scale: 1.2 }}
                transition={{ duration: 1, ease: "easeOut" }}
              >
                {s}
              </motion.span>
            );
          }),
        )}
      </AnimatePresence>
    </motion.button>
  );
}
