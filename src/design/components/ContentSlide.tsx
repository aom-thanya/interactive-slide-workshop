import type { ReactNode } from "react";
import { motion } from "motion/react";
import { fadeUp, stagger } from "../motion";

interface ContentSlideProps {
  /** Main heading. Thai or English. Can contain <Mark>. */
  title?: ReactNode;
  /** Small line above the title, e.g. "Example A" or "ข้อ 1". */
  kicker?: ReactNode;
  /** Explanation under the title. */
  lead?: ReactNode;
  /** "left" (default) for normal content; "center" for a single big idea. */
  align?: "left" | "center";
  /** Title in the big English display font (like "HELLO!"). Use for short English titles. */
  displayTitle?: boolean;
  children?: ReactNode;
}

/**
 * Standard slide: header (kicker / title / lead) plus a body area.
 * Everything in it fades up in order. Put Grid, Card, Figure, Reveal… inside.
 */
export function ContentSlide({
  title,
  kicker,
  lead,
  align = "left",
  displayTitle = false,
  children,
}: ContentSlideProps) {
  return (
    <motion.div
      className="ds-slide ds-content"
      data-align={align}
      variants={stagger(0.1, 0.12)}
      initial="hidden"
      animate="show"
    >
      {(kicker || title || lead) && (
        <header className="ds-header">
          {kicker && (
            <motion.p className="ds-kicker" variants={fadeUp}>
              {kicker}
            </motion.p>
          )}
          {title && (
            <motion.h2 className="ds-title" data-display={displayTitle || undefined} variants={fadeUp}>
              {title}
            </motion.h2>
          )}
          {lead && (
            <motion.p className="ds-lead" variants={fadeUp}>
              {lead}
            </motion.p>
          )}
        </header>
      )}
      {children && (
        <motion.div className="ds-body" variants={stagger(0, 0.12)}>
          {children}
        </motion.div>
      )}
    </motion.div>
  );
}

/** A big centred statement or question, e.g. "อะไรทำให้คุณรู้สึกแบบนั้น?" */
export function StatementSlide({ children }: { children: ReactNode }) {
  return (
    <motion.div className="ds-slide ds-statement" initial="hidden" animate="show" variants={stagger(0.15)}>
      <motion.p className="ds-statement-text" variants={fadeUp}>
        {children}
      </motion.p>
    </motion.div>
  );
}
