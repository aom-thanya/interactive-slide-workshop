import { AnimatePresence, motion } from "motion/react";
import { Character, centered } from "./Character";

/**
 * Pictures for the Pyramid Principle levels (480×440, same person every time).
 * - null: waiting, "กดดูสิ" with a pointing hand
 * - 0 Answer:   a big speech bubble with a check mark: the answer, first
 * - 1 Why?:     "เพราะ..." with three reason cards popping up
 * - 2 Evidence: a chart, a document with a check, and a magnifying glass
 */
const S = 0.62;
const Y = 440 - 520 * S;
const textStyle = { fontFamily: "var(--f-display)", fontWeight: 800 } as const;
const thaiStyle = { fontFamily: "var(--f-text)", fontWeight: 700 } as const;

const LABELS = [
  "คนพูดบอกคำตอบก่อน มีเครื่องหมายถูกในกรอบคำพูด",
  "คนพูดอธิบายว่าเพราะอะไร มีการ์ดเหตุผลสามใบ",
  "กราฟ เอกสาร และแว่นขยาย เป็นหลักฐานยืนยัน",
];

export function PyramidScene({ level }: { level: number | null }) {
  const sweater = level === null ? "var(--il-grey)" : level === 0 ? "var(--c-accent)" : "var(--c-teal)";
  const shade = level === null ? "var(--il-grey-shade)" : level === 0 ? "var(--il-accent-shade)" : "var(--il-teal-shade)";
  return (
    <svg
      viewBox="0 0 480 440"
      className="ds-illustration"
      style={{ overflow: "visible" }}
      role="img"
      aria-label={level === null ? "คนรอให้กดดูแต่ละชั้นของพีระมิด" : LABELS[level]}
    >
      <ellipse cx={240} cy={432} rx={190} ry={10} fill="var(--c-surface)" />
      <Character cx={300} y={Y} scale={S} dir={-1} hair="bun" sweater={sweater} sweaterShade={shade} talking={level !== null} hop={level === null ? 0 : level + 1} bobDelay={0} />
      <AnimatePresence mode="wait">
        <motion.g
          key={String(level)}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          transition={{ duration: 0.25 }}
          style={centered}
        >
          {level === null && <Idle />}
          {level === 0 && <AnswerBubble />}
          {level === 1 && <Reasons />}
          {level === 2 && <Evidence />}
        </motion.g>
      </AnimatePresence>
    </svg>
  );
}

function Bubble({ x, y, w, h, tailX }: { x: number; y: number; w: number; h: number; tailX: number }) {
  return (
    <>
      <path d={`M${tailX - 16} ${y + h - 2} L${tailX + 14} ${y + h + 34} L${tailX + 18} ${y + h - 2} Z`} fill="var(--il-paper)" stroke="var(--c-ink)" strokeWidth={4} strokeLinejoin="round" />
      <rect x={x} y={y} width={w} height={h} rx={h / 2.4} fill="var(--il-paper)" stroke="var(--c-ink)" strokeWidth={4} />
      <rect x={tailX - 14} y={y + h - 8} width={30} height={8} fill="var(--il-paper)" />
    </>
  );
}

/* ---------- nothing picked yet ---------- */

function Idle() {
  return (
    <>
      <motion.text
        x={110}
        y={170}
        textAnchor="middle"
        dominantBaseline="central"
        style={{ fontSize: 80 }}
        animate={{ y: [0, -14, 0] }}
        transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
      >
        👆
      </motion.text>
      <text x={110} y={250} textAnchor="middle" dominantBaseline="central" fill="var(--c-ink-soft)" style={{ ...thaiStyle, fontSize: 30 }}>
        กดดูทีละชั้น
      </text>
    </>
  );
}

/* ---------- 0: the answer first ---------- */

function AnswerBubble() {
  return (
    <>
      <Bubble x={20} y={40} w={230} h={130} tailX={200} />
      <motion.path
        d="M80 104 L118 140 L190 70"
        fill="none"
        stroke="var(--c-teal)"
        strokeWidth={16}
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      />
      {[
        [40, 20],
        [250, 30],
        [30, 200],
      ].map(([x, y], k) => (
        <motion.path
          key={k}
          d={`M${x} ${y - 12} L${x + 4} ${y - 4} L${x + 12} ${y} L${x + 4} ${y + 4} L${x} ${y + 12} L${x - 4} ${y + 4} L${x - 12} ${y} L${x - 4} ${y - 4} Z`}
          fill="var(--il-yellow)"
          style={centered}
          animate={{ scale: [0, 1.2, 0], rotate: [0, 90] }}
          transition={{ duration: 1.4, repeat: Infinity, delay: k * 0.4 }}
        />
      ))}
    </>
  );
}

/* ---------- 1: why? reasons ---------- */

function Reasons() {
  return (
    <>
      <Bubble x={30} y={20} w={200} h={80} tailX={190} />
      <text x={130} y={60} textAnchor="middle" dominantBaseline="central" fill="var(--c-ink)" style={{ ...thaiStyle, fontSize: 32 }}>
        เพราะ...
      </text>
      {[0, 1, 2].map((k) => (
        <motion.g
          key={k}
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.25 + k * 0.2, type: "spring", stiffness: 300, damping: 18 }}
        >
          <rect x={20} y={160 + k * 82} width={150} height={64} rx={12} fill="var(--c-teal-soft)" stroke="var(--c-teal)" strokeWidth={3} />
          <circle cx={52} cy={192 + k * 82} r={18} fill="var(--c-teal)" />
          <text x={52} y={194 + k * 82} textAnchor="middle" dominantBaseline="central" fill="var(--il-paper)" style={{ ...textStyle, fontSize: 22 }}>
            {k + 1}
          </text>
          <line x1={84} y1={184 + k * 82} x2={150} y2={184 + k * 82} stroke="var(--c-teal-mid)" strokeWidth={5} strokeLinecap="round" />
          <line x1={84} y1={202 + k * 82} x2={130} y2={202 + k * 82} stroke="var(--c-teal-mid)" strokeWidth={5} strokeLinecap="round" />
        </motion.g>
      ))}
    </>
  );
}

/* ---------- 2: how do we know? evidence ---------- */

const BARS = [50, 85, 120];

function Evidence() {
  return (
    <>
      {/* chart */}
      <rect x={20} y={40} width={180} height={170} rx={12} fill="var(--il-paper)" stroke="var(--c-ink)" strokeWidth={4} />
      <line x1={40} y1={190} x2={180} y2={190} stroke="var(--c-ink)" strokeWidth={3} strokeLinecap="round" />
      {BARS.map((h, k) => (
        <motion.rect
          key={k}
          x={52 + k * 42}
          width={28}
          rx={5}
          fill={k === 2 ? "var(--c-accent)" : "var(--c-teal-mid)"}
          initial={{ y: 190, height: 0 }}
          animate={{ y: 190 - h, height: h }}
          transition={{ duration: 0.6, delay: 0.2 + k * 0.15, ease: "easeOut" }}
        />
      ))}

      {/* document with a check */}
      <g transform="rotate(-6 100 320)">
        <rect x={40} y={250} width={120} height={150} rx={8} fill="var(--il-paper)" stroke="var(--c-ink)" strokeWidth={4} />
        {[0, 1, 2, 3].map((k) => (
          <line key={k} x1={58} y1={276 + k * 22} x2={k === 3 ? 110 : 142} y2={276 + k * 22} stroke="var(--c-ink-muted)" strokeWidth={4} strokeLinecap="round" />
        ))}
        <circle cx={140} cy={380} r={22} fill="var(--c-teal)" />
        <path d="M130 380 L138 388 L151 372" fill="none" stroke="var(--il-paper)" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
      </g>

      {/* magnifying glass checking the chart */}
      <motion.g
        animate={{ x: [0, -50, -20, 0], y: [0, 10, 40, 0] }}
        transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
      >
        <line x1={190} y1={150} x2={222} y2={186} stroke="var(--il-hair-dark)" strokeWidth={10} strokeLinecap="round" />
        <circle cx={172} cy={128} r={30} fill="var(--c-teal-soft)" fillOpacity={0.6} stroke="var(--c-ink)" strokeWidth={5} />
      </motion.g>
    </>
  );
}
