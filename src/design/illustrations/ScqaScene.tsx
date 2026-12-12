import { useState } from "react";
import { motion } from "motion/react";
import { Character, centered } from "./Character";

/**
 * A 4-panel mini story for SCQA, with the same person in every panel.
 * - "situation":    a calm sunny day next to a little tree
 * - "complication": a storm cloud with lightning appears, sweat drops
 * - "question":     thinking hard, "?" marks pop up
 * - "answer":       a light bulb idea, confetti, the person cheers
 * Canvas 300×260 (narrow, for 4 columns). Click to make the person hop.
 */
export type ScqaKind = "situation" | "complication" | "question" | "answer";

const S = 0.42;
const Y = 260 - 520 * S;
const CX = 150;
const textStyle = { fontFamily: "var(--f-display)", fontWeight: 800 } as const;

const LABELS: Record<ScqaKind, string> = {
  situation: "วันปกติ แดดดี มีต้นไม้",
  complication: "เมฆฝนฟ้าผ่ามาแล้ว เกิดปัญหา",
  question: "คิดหนัก มีเครื่องหมายคำถามเต็มหัว",
  answer: "ได้ไอเดีย หลอดไฟสว่าง ดีใจ",
};

export function ScqaScene({ kind }: { kind: ScqaKind }) {
  const [hop, setHop] = useState(0);
  const sweater = kind === "answer" ? "var(--c-accent)" : "var(--c-teal)";
  const shade = kind === "answer" ? "var(--il-accent-shade)" : "var(--il-teal-shade)";
  return (
    <svg
      viewBox="0 0 300 260"
      className="ds-illustration"
      style={{ cursor: "pointer", overflow: "visible", height: 190 }}
      onClick={() => setHop((h) => h + 1)}
      role="img"
      aria-label={LABELS[kind]}
    >
      {kind === "situation" && <Situation />}
      {kind === "complication" && <Complication />}
      {kind === "question" && <Question />}
      {kind === "answer" && <Answer />}
      <Character
        cx={CX}
        y={Y}
        scale={S}
        dir={1}
        hair="short"
        sweater={sweater}
        sweaterShade={shade}
        talking={kind === "answer"}
        hop={hop}
        bobDelay={0}
      />
      {kind === "complication" && <Sweat />}
    </svg>
  );
}

/* ---------- S: sunny day ---------- */

function Situation() {
  return (
    <>
      <motion.g style={centered} animate={{ rotate: 360 }} transition={{ duration: 12, repeat: Infinity, ease: "linear" }}>
        {Array.from({ length: 8 }, (_, k) => {
          const a = (k / 8) * Math.PI * 2;
          return (
            <line
              key={k}
              x1={60 + Math.cos(a) * 30}
              y1={50 + Math.sin(a) * 30}
              x2={60 + Math.cos(a) * 42}
              y2={50 + Math.sin(a) * 42}
              stroke="var(--il-yellow)"
              strokeWidth={5}
              strokeLinecap="round"
            />
          );
        })}
      </motion.g>
      <circle cx={60} cy={50} r={22} fill="var(--il-yellow)" />

      {/* little tree, swaying */}
      <rect x={264} y={200} width={12} height={60} rx={4} fill="var(--il-hair-warm)" />
      <motion.g
        style={{ transformBox: "fill-box", originX: 0.5, originY: 1 }}
        animate={{ rotate: [-4, 4, -4] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      >
        <circle cx={270} cy={180} r={30} fill="var(--c-teal-mid)" />
        <circle cx={254} cy={196} r={20} fill="var(--c-teal-mid)" />
        <circle cx={286} cy={196} r={20} fill="var(--c-teal-mid)" />
      </motion.g>
    </>
  );
}

/* ---------- C: storm ---------- */

function Complication() {
  return (
    <>
      <motion.g animate={{ x: [-6, 6, -6] }} transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}>
        <g fill="var(--il-grey)">
          <circle cx={118} cy={40} r={26} />
          <circle cx={150} cy={28} r={32} />
          <circle cx={184} cy={42} r={24} />
          <rect x={96} y={40} width={110} height={26} rx={13} />
        </g>
        {/* lightning flash */}
        <motion.path
          d="M156 66 L140 96 L154 96 L144 124 L172 88 L158 88 L168 66 Z"
          fill="var(--il-yellow)"
          stroke="var(--c-ink)"
          strokeWidth={2}
          strokeLinejoin="round"
          animate={{ opacity: [0, 1, 0, 1, 0, 0] }}
          transition={{ duration: 2, repeat: Infinity, times: [0, 0.05, 0.1, 0.15, 0.25, 1] }}
        />
        {/* rain */}
        {[110, 196, 124, 182].map((x, k) => (
          <motion.line
            key={k}
            x1={x}
            x2={x - 6}
            y1={74}
            y2={90}
            stroke="var(--c-teal-mid)"
            strokeWidth={4}
            strokeLinecap="round"
            animate={{ y: [0, 40], opacity: [1, 0] }}
            transition={{ duration: 0.8, repeat: Infinity, delay: k * 0.2, ease: "easeIn" }}
          />
        ))}
      </motion.g>
    </>
  );
}

function Sweat() {
  const headTop = Y + 140 * S;
  return (
    <>
      {[0, 1].map((k) => (
        <motion.path
          key={k}
          d={`M${CX + 52 + k * 12} ${headTop + 26 + k * 16} q8 13 0 20 q-8 -7 0 -20 Z`}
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

/* ---------- Q: thinking ---------- */

const MARKS = [
  { x: 84, y: 58, size: 44, color: "var(--c-teal)" },
  { x: 150, y: 34, size: 56, color: "var(--c-accent)" },
  { x: 216, y: 58, size: 44, color: "var(--c-teal)" },
];

function Question() {
  return (
    <>
      {MARKS.map((m, k) => (
        <motion.text
          key={k}
          x={m.x}
          y={m.y}
          textAnchor="middle"
          dominantBaseline="central"
          fill={m.color}
          style={{ ...textStyle, fontSize: m.size, ...centered }}
          animate={{ y: [0, -10, 0], rotate: [0, k % 2 ? 10 : -10, 0], scale: [1, 1.15, 1] }}
          transition={{ duration: 1.2, repeat: Infinity, delay: k * 0.25 }}
        >
          ?
        </motion.text>
      ))}
    </>
  );
}

/* ---------- A: idea + confetti ---------- */

const CONFETTI = [
  { x: 50, c: "var(--c-accent)", d: 0 },
  { x: 90, c: "var(--c-teal)", d: 0.5 },
  { x: 220, c: "var(--il-yellow)", d: 0.25 },
  { x: 255, c: "var(--c-accent)", d: 0.75 },
  { x: 70, c: "var(--il-yellow)", d: 1 },
  { x: 240, c: "var(--c-teal)", d: 1.2 },
];

function Answer() {
  const bx = CX;
  const by = 36;
  return (
    <>
      {CONFETTI.map((p, k) => (
        <motion.rect
          key={k}
          x={p.x}
          y={0}
          width={10}
          height={14}
          rx={2}
          fill={p.c}
          style={centered}
          animate={{ y: [0, 200], rotate: [0, 360], opacity: [0, 1, 1, 0] }}
          transition={{ duration: 2, repeat: Infinity, delay: p.d, ease: "easeIn" }}
        />
      ))}

      <motion.g
        style={centered}
        animate={{ scale: [0.85, 1.15, 0.85], opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
      >
        {Array.from({ length: 8 }, (_, k) => {
          const a = (k / 8) * Math.PI * 2;
          return (
            <line
              key={k}
              x1={bx + Math.cos(a) * 36}
              y1={by + Math.sin(a) * 36}
              x2={bx + Math.cos(a) * 48}
              y2={by + Math.sin(a) * 48}
              stroke="var(--c-accent)"
              strokeWidth={4}
              strokeLinecap="round"
            />
          );
        })}
      </motion.g>
      <circle cx={bx} cy={by} r={25} fill="var(--il-yellow)" stroke="var(--c-ink)" strokeWidth={3} />
      <path d={`M${bx - 8} ${by + 2} q8 -11 16 0`} fill="none" stroke="var(--c-accent)" strokeWidth={3} strokeLinecap="round" />
      <rect x={bx - 11} y={by + 22} width={22} height={12} rx={3} fill="var(--il-grey)" stroke="var(--c-ink)" strokeWidth={3} />
    </>
  );
}
