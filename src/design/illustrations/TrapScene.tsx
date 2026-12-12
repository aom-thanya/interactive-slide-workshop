import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Character, centered } from "./Character";
import { Dog } from "./DualCoding";

/**
 * Small scenes for the "3 กับดัก" cards.
 * - "curse":  speaker rattles off jargon, listener only has "???"
 * - "load":   a person balancing a wobbly tower of documents
 * - "misread": speaker thinks of a cat, listener pictures a dog
 * Click the scene to make the characters hop.
 */
export type TrapKind = "curse" | "load" | "misread";

const S = 0.42; // character scale inside the 480×260 scene
const Y = 260 - 520 * S; // so feet sit on the bottom edge

export function TrapScene({ kind }: { kind: TrapKind }) {
  const [hop, setHop] = useState(0);
  return (
    <svg
      viewBox="0 0 480 260"
      className="ds-illustration"
      style={{ cursor: "pointer", overflow: "visible", height: 180 }}
      onClick={() => setHop((h) => h + 1)}
      role="img"
      aria-label={
        kind === "curse"
          ? "คนพูดใช้ศัพท์เฉพาะ คนฟังงง"
          : kind === "load"
            ? "คนแบกเอกสารกองสูงจนโยกเยก"
            : "คนพูดนึกถึงแมว แต่คนฟังนึกถึงหมา"
      }
    >
      {kind === "curse" && <Curse hop={hop} />}
      {kind === "load" && <Load hop={hop} />}
      {kind === "misread" && <Misread hop={hop} />}
    </svg>
  );
}

const textStyle = { fontFamily: "var(--f-display)", fontWeight: 800 } as const;

function Speech({ x, w, color, tailTo, children }: { x: number; w: number; color: string; tailTo: number; children: React.ReactNode }) {
  return (
    <g>
      <path d={`M${tailTo - 14} 60 L${tailTo} 90 L${tailTo + 14} 60 Z`} fill={color} />
      <rect x={x} y={4} width={w} height={64} rx={32} fill={color} />
      {children}
    </g>
  );
}

/* ---------- Curse of Knowledge ---------- */

const JARGON = ["KPI!", "ROI!", "API!", "MVP!", "SLA!"];

function Curse({ hop }: { hop: number }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = window.setInterval(() => setI((n) => (n + 1) % JARGON.length), 900);
    return () => window.clearInterval(t);
  }, []);
  return (
    <>
      <Character cx={110} y={Y} scale={S} dir={1} hair="short" sweater="var(--c-accent)" sweaterShade="var(--il-accent-shade)" talking hop={hop} bobDelay={0} />
      <Character cx={370} y={Y} scale={S} dir={-1} hair="bun" sweater="var(--c-teal)" sweaterShade="var(--il-teal-shade)" talking={false} hop={hop} bobDelay={0.6} />

      <Speech x={30} w={160} color="var(--c-accent)" tailTo={130}>
        <AnimatePresence mode="wait">
          <motion.text
            key={i}
            x={110}
            y={38}
            textAnchor="middle"
            dominantBaseline="central"
            fill="var(--il-paper)"
            style={{ ...textStyle, fontSize: 32, ...centered }}
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5 }}
            transition={{ duration: 0.2 }}
          >
            {JARGON[i]}
          </motion.text>
        </AnimatePresence>
      </Speech>

      <Speech x={300} w={140} color="var(--il-grey-light)" tailTo={350}>
        {[0, 1, 2].map((k) => (
          <motion.text
            key={k}
            x={338 + k * 32}
            y={38}
            textAnchor="middle"
            dominantBaseline="central"
            fill="var(--c-ink)"
            style={{ ...textStyle, fontSize: 34 }}
            animate={{ y: [0, -8, 0], rotate: [0, k % 2 ? 12 : -12, 0] }}
            transition={{ duration: 1, repeat: Infinity, delay: k * 0.15 }}
          >
            ?
          </motion.text>
        ))}
      </Speech>
    </>
  );
}

/* ---------- Cognitive Load ---------- */

const STACK = [
  { w: 120, fill: "var(--il-paper)" },
  { w: 104, fill: "var(--c-teal-soft)" },
  { w: 116, fill: "var(--c-accent-soft)" },
  { w: 96, fill: "var(--il-paper)" },
  { w: 110, fill: "var(--c-teal-soft)" },
];

function Load({ hop }: { hop: number }) {
  const headTop = Y + 140 * S; // just above the hair
  return (
    <>
      <Character cx={240} y={Y} scale={S} dir={1} hair="short" sweater="var(--c-accent)" sweaterShade="var(--il-accent-shade)" talking={false} hop={hop} bobDelay={0} />

      {/* wobbly tower of documents, rotating around its bottom */}
      <motion.g
        style={{ transformBox: "fill-box", originX: 0.5, originY: 1 }}
        animate={{ rotate: [-7, 7, -7] }}
        transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
      >
        {STACK.map((b, k) => (
          <g key={k}>
            <rect x={240 - b.w / 2} y={headTop - (k + 1) * 17} width={b.w} height={16} rx={4} fill={b.fill} stroke="var(--c-ink)" strokeWidth={2.5} />
            <line x1={240 - b.w / 2 + 12} y1={headTop - (k + 1) * 17 + 8} x2={240 + b.w / 2 - 30} y2={headTop - (k + 1) * 17 + 8} stroke="var(--c-ink-muted)" strokeWidth={2.5} />
          </g>
        ))}
      </motion.g>

      {/* a paper sliding off, again and again */}
      <motion.g
        initial={{ x: 300, y: headTop - 80, opacity: 0 }}
        animate={{ x: [300, 380], y: [headTop - 80, 230], rotate: [0, 70], opacity: [0, 1, 1, 0] }}
        transition={{ duration: 1.4, repeat: Infinity, repeatDelay: 0.6, ease: "easeIn" }}
      >
        <rect x={-14} y={-18} width={28} height={36} rx={3} fill="var(--il-paper)" stroke="var(--c-ink)" strokeWidth={2.5} />
      </motion.g>

      {/* sweat drops */}
      {[0, 1].map((k) => (
        <motion.path
          key={k}
          d={`M${190 - k * 12} ${headTop + 30 + k * 16} q8 13 0 20 q-8 -7 0 -20 Z`}
          fill="var(--c-teal-soft)"
          stroke="var(--c-teal)"
          strokeWidth={2}
          animate={{ y: [0, 14], opacity: [1, 0] }}
          transition={{ duration: 1, repeat: Infinity, delay: k * 0.5 }}
        />
      ))}
    </>
  );
}

/* ---------- Misinterpretation ---------- */

function ThoughtCloud({ cx, children }: { cx: number; children: React.ReactNode }) {
  const blobs = [
    [-44, 38, 26],
    [-16, 24, 30],
    [18, 24, 30],
    [46, 38, 26],
    [0, 48, 30],
  ];
  return (
    <g>
      {blobs.map(([x, y, r], k) => (
        <circle key={`o${k}`} cx={cx + x} cy={y} r={r + 3} fill="var(--c-ink)" />
      ))}
      {blobs.map(([x, y, r], k) => (
        <circle key={`f${k}`} cx={cx + x} cy={y} r={r} fill="var(--il-paper)" />
      ))}
      <circle cx={cx} cy={92} r={6} fill="var(--il-paper)" stroke="var(--c-ink)" strokeWidth={3} />
      {children}
    </g>
  );
}

function Cat({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M-20 -8 L-16 -30 L-4 -16 Z M20 -8 L16 -30 L4 -16 Z" fill="var(--il-hair-warm)" />
      <circle r={21} fill="var(--il-hair-warm)" />
      <circle cx={-7} cy={-3} r={3} fill="var(--c-ink)" />
      <circle cx={7} cy={-3} r={3} fill="var(--c-ink)" />
      <path d="M-3 5 L3 5 L0 9 Z" fill="var(--il-blush)" />
      <path d="M-8 9 L-24 6 M-8 12 L-24 14 M8 9 L24 6 M8 12 L24 14" stroke="var(--c-ink)" strokeWidth={1.5} />
    </g>
  );
}

function Misread({ hop }: { hop: number }) {
  return (
    <>
      <Character cx={110} y={Y} scale={S} dir={1} hair="short" sweater="var(--c-accent)" sweaterShade="var(--il-accent-shade)" talking hop={hop} bobDelay={0} />
      <Character cx={370} y={Y} scale={S} dir={-1} hair="bun" sweater="var(--c-teal)" sweaterShade="var(--il-teal-shade)" talking={false} hop={hop} bobDelay={0.6} />

      <ThoughtCloud cx={110}>
        <Cat x={110} y={38} />
      </ThoughtCloud>
      <ThoughtCloud cx={370}>
        <Dog x={370} y={38} scale={0.42} />
      </ThoughtCloud>

      <motion.text
        x={240}
        y={46}
        textAnchor="middle"
        dominantBaseline="central"
        fill="var(--c-bad)"
        style={{ ...textStyle, fontSize: 56, ...centered }}
        animate={{ scale: [1, 1.25, 1] }}
        transition={{ duration: 1.2, repeat: Infinity }}
      >
        ≠
      </motion.text>
    </>
  );
}
