import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { fadeUp } from "../motion";
import { Character, centered } from "./Character";

/**
 * Two cute 2D characters chatting (for the "กฎ" slide).
 * - Bubbles show typing dots; characters bob and blink.
 * - Click a character (or their bubble): they hop and say their line.
 * Colors come from tokens (--c-* and --il-*), so it follows the theme.
 */

type Side = "left" | "right";

const SAY: Record<Side, string> = {
  left: "คิดว่าไง?",
  right: "แชร์เลย!",
};

export function TalkingPeople({ height = 540 }: { height?: number }) {
  const [talking, setTalking] = useState<Record<Side, boolean>>({ left: false, right: false });
  const [hops, setHops] = useState<Record<Side, number>>({ left: 0, right: 0 });

  const poke = (side: Side) => {
    setTalking((t) => ({ ...t, [side]: !t[side] }));
    setHops((h) => ({ ...h, [side]: h[side] + 1 }));
  };

  return (
    <motion.svg
      viewBox="0 0 900 520"
      style={{ height, width: "auto", overflow: "visible" }}
      variants={fadeUp}
      role="img"
      aria-label="คนสองคนกำลังคุยกัน"
    >
      <Character
        cx={250}
        dir={1}
        hair="short"
        sweater="var(--c-accent)"
        sweaterShade="var(--il-accent-shade)"
        talking={talking.left}
        hop={hops.left}
        bobDelay={0}
        onClick={() => poke("left")}
      />
      <Character
        cx={650}
        dir={-1}
        hair="bun"
        sweater="var(--c-teal)"
        sweaterShade="var(--il-teal-shade)"
        talking={talking.right}
        hop={hops.right}
        bobDelay={0.8}
        onClick={() => poke("right")}
      />

      <Bubble
        x={300}
        y={40}
        w={220}
        h={96}
        color="var(--c-teal)"
        tail="M330 122 L300 168 L372 132 Z"
        text={talking.left ? SAY.left : undefined}
        delay={0}
        onClick={() => poke("left")}
      />
      <Bubble
        x={350}
        y={176}
        w={185}
        h={90}
        color="var(--c-accent)"
        tail="M512 194 L556 200 L524 240 Z"
        text={talking.right ? SAY.right : undefined}
        delay={0.6}
        onClick={() => poke("right")}
      />
    </motion.svg>
  );
}

function Bubble({
  x,
  y,
  w,
  h,
  color,
  tail,
  text,
  delay,
  onClick,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  color: string;
  tail: string;
  text?: string;
  delay: number;
  onClick: () => void;
}) {
  const cx = x + w / 2;
  const cy = y + h / 2;
  return (
    <motion.g
      style={{ cursor: "pointer" }}
      onClick={onClick}
      animate={{ y: [0, -5, 0] }}
      transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut", delay }}
    >
      <path d={tail} fill={color} />
      <rect x={x} y={y} width={w} height={h} rx={h / 2} fill={color} />
      <AnimatePresence mode="wait" initial={false}>
        {text ? (
          <motion.text
            key="text"
            x={cx}
            y={cy + 2}
            textAnchor="middle"
            dominantBaseline="central"
            fill="var(--c-bg)"
            style={{ fontFamily: "var(--f-text)", fontWeight: 700, fontSize: 36, ...centered }}
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.6 }}
            transition={{ type: "spring", stiffness: 400, damping: 18 }}
          >
            {text}
          </motion.text>
        ) : (
          <motion.g key="dots" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            {[-34, 0, 34].map((dx, i) => (
              <motion.circle
                key={dx}
                cx={cx + dx}
                cy={cy}
                r={11}
                fill="var(--c-bg)"
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 0.9, repeat: Infinity, delay: i * 0.15, ease: "easeInOut" }}
              />
            ))}
          </motion.g>
        )}
      </AnimatePresence>
    </motion.g>
  );
}
