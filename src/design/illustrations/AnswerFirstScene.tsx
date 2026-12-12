import { AnimatePresence, motion } from "motion/react";
import { Character, centered } from "./Character";

/**
 * "Drama hides the answer, IS opens with it", in 3 beats.
 * - 0 drama:     a clue board with "?" notes and a magnifying glass (keeps you guessing)
 * - 1 committee: a listener waiting, a clock ticking, "z z z"
 * - 2 answer:    a pyramid with the answer glowing on top, the presenter points at it
 * Same 480×440 canvas as GameStoryScene. Pass the step (0–2).
 */
const S = 0.62;
const Y = 440 - 520 * S;
const textStyle = { fontFamily: "var(--f-display)", fontWeight: 800 } as const;

const LABELS = [
  "บอร์ดคำใบ้ที่มีแต่เครื่องหมายคำถาม กับแว่นขยาย",
  "คนฟังรอจนง่วง นาฬิกาเดินไปเรื่อย ๆ",
  "พีระมิดที่มีคำตอบอยู่บนสุด คนนำเสนอชี้ให้ดู",
];

export function AnswerFirstScene({ step }: { step: number }) {
  const s = Math.max(0, Math.min(2, step));
  return (
    <svg viewBox="0 0 480 440" className="ds-illustration" style={{ overflow: "visible" }} role="img" aria-label={LABELS[s]}>
      <ellipse cx={240} cy={432} rx={190} ry={10} fill="var(--c-surface)" />
      <AnimatePresence mode="wait">
        <motion.g
          key={s}
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.85 }}
          transition={{ duration: 0.3 }}
          style={centered}
        >
          {s === 0 && <Drama />}
          {s === 1 && <Waiting />}
          {s === 2 && <AnswerOnTop />}
        </motion.g>
      </AnimatePresence>
    </svg>
  );
}

/* ---------- 0: the drama keeps you guessing ---------- */

const NOTES = [
  { x: 50, y: 150, r: -6 },
  { x: 120, y: 220, r: 5 },
  { x: 46, y: 290, r: 4 },
];

function Drama() {
  return (
    <>
      {/* clue board */}
      <rect x={20} y={120} width={170} height={250} rx={12} fill="var(--il-hair-warm)" stroke="var(--c-ink)" strokeWidth={4} />
      <polyline
        points={NOTES.map((n) => `${n.x + 30} ${n.y + 10}`).join(" ")}
        fill="none"
        stroke="var(--c-bad)"
        strokeWidth={3}
      />
      {NOTES.map((n, k) => (
        <motion.g
          key={k}
          style={centered}
          animate={{ rotate: [n.r, -n.r, n.r] }}
          transition={{ duration: 2, repeat: Infinity, delay: k * 0.3 }}
        >
          <rect x={n.x} y={n.y} width={60} height={56} rx={4} fill="var(--il-paper)" stroke="var(--c-ink)" strokeWidth={3} />
          <circle cx={n.x + 30} cy={n.y + 10} r={6} fill="var(--c-bad)" />
          <text x={n.x + 30} y={n.y + 36} textAnchor="middle" dominantBaseline="central" fill="var(--c-ink)" style={{ ...textStyle, fontSize: 30 }}>
            ?
          </text>
        </motion.g>
      ))}

      <Character cx={320} y={Y} scale={S} dir={-1} hair="bun" sweater="var(--c-teal)" sweaterShade="var(--il-teal-shade)" talking={false} hop={0} bobDelay={0} />

      {/* magnifying glass, searching */}
      <motion.g
        animate={{ x: [0, -40, 10, 0], y: [0, 20, 40, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      >
        <line x1={236} y1={130} x2={270} y2={170} stroke="var(--il-hair-dark)" strokeWidth={10} strokeLinecap="round" />
        <circle cx={220} cy={110} r={30} fill="var(--c-teal-soft)" fillOpacity={0.6} stroke="var(--c-ink)" strokeWidth={5} />
      </motion.g>
    </>
  );
}

/* ---------- 1: the committee has to wait ---------- */

function Waiting() {
  return (
    <>
      {/* clock */}
      <g transform="translate(100 130)">
        <circle r={56} fill="var(--il-paper)" stroke="var(--c-ink)" strokeWidth={5} />
        {Array.from({ length: 12 }, (_, k) => {
          const a = (k / 12) * Math.PI * 2;
          return <circle key={k} cx={Math.cos(a) * 44} cy={Math.sin(a) * 44} r={3} fill="var(--c-ink-muted)" />;
        })}
        <motion.g
          style={{ transformBox: "fill-box", originX: 0.5, originY: 1 }}
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
        >
          <line x1={0} y1={0} x2={0} y2={-38} stroke="var(--c-accent)" strokeWidth={5} strokeLinecap="round" />
        </motion.g>
        <line x1={0} y1={0} x2={24} y2={0} stroke="var(--c-ink)" strokeWidth={6} strokeLinecap="round" />
        <circle r={6} fill="var(--c-ink)" />
      </g>

      <Character cx={280} y={Y} scale={S} dir={1} hair="short" sweater="var(--il-grey)" sweaterShade="var(--il-grey-shade)" talking={false} hop={0} bobDelay={0} />

      {/* z z z */}
      {[0, 1, 2].map((k) => (
        <motion.text
          key={k}
          x={370 + k * 26}
          y={150 - k * 34}
          textAnchor="middle"
          dominantBaseline="central"
          fill="var(--c-teal)"
          style={{ ...textStyle, fontSize: 28 + k * 10 }}
          animate={{ opacity: [0, 1, 0], y: [10, -10] }}
          transition={{ duration: 2.4, repeat: Infinity, delay: k * 0.6 }}
        >
          z
        </motion.text>
      ))}
    </>
  );
}

/* ---------- 2: answer first ---------- */

const LEVELS = [
  { y: 176, w: 90, fill: "var(--c-accent)" },
  { y: 248, w: 160, fill: "var(--c-teal)" },
  { y: 320, w: 230, fill: "var(--c-teal-mid)" },
];

function AnswerOnTop() {
  const px = 140;
  return (
    <>
      {LEVELS.map((l, k) => (
        <motion.rect
          key={k}
          x={px - l.w / 2}
          y={l.y}
          width={l.w}
          height={62}
          rx={10}
          fill={l.fill}
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 * k, type: "spring", stiffness: 300, damping: 18 }}
        />
      ))}
      <text x={px} y={208} textAnchor="middle" dominantBaseline="central" fill="var(--il-paper)" style={{ ...textStyle, fontSize: 34 }}>
        !
      </text>

      {/* glow around the answer */}
      <motion.g
        style={centered}
        animate={{ scale: [0.85, 1.15, 0.85], opacity: [0.4, 1, 0.4] }}
        transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
      >
        {[-60, -30, 0, 30, 60].map((deg, k) => {
          const a = ((deg - 90) * Math.PI) / 180;
          return (
            <line
              key={k}
              x1={px + Math.cos(a) * 60}
              y1={200 + Math.sin(a) * 60}
              x2={px + Math.cos(a) * 82}
              y2={200 + Math.sin(a) * 82}
              stroke="var(--il-yellow)"
              strokeWidth={6}
              strokeLinecap="round"
            />
          );
        })}
      </motion.g>

      <Character cx={360} y={Y} scale={S} dir={-1} hair="bun" sweater="var(--c-accent)" sweaterShade="var(--il-accent-shade)" talking hop={0} bobDelay={0} />
    </>
  );
}
