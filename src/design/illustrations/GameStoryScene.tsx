import { AnimatePresence, motion } from "motion/react";
import { Character, centered } from "./Character";

/**
 * One person living through a story in 4 beats (S → C → Q → A).
 * Generic drawings in the deck's style, no characters from the film.
 * - 0 Situation:    bills with red "หนี้" stamps rain down, empty wallet
 * - 1 Complication: a pile of prize money, but a danger sign
 * - 2 Question:     a traffic light flips red/green, a big "?"
 * - 3 Answer:       holds a trophy, but with tears and a broken heart
 * Pass the current step (0–3); props swap with a pop.
 */
const S = 0.62;
const Y = 440 - 520 * S;
const CX = 240;
const textStyle = { fontFamily: "var(--f-display)", fontWeight: 800 } as const;

const LABELS = [
  "คนหนึ่งโดนบิลหนี้ตกใส่ กระเป๋าตังค์ว่างเปล่า",
  "มีกองเงินรางวัล แต่มีป้ายอันตราย",
  "ไฟแดงไฟเขียวสลับกัน พร้อมเครื่องหมายคำถาม",
  "ชูถ้วยรางวัล แต่น้ำตาไหล หัวใจแตก",
];

export function GameStoryScene({ step }: { step: number }) {
  const s = Math.max(0, Math.min(3, step));
  return (
    <svg viewBox="0 0 480 440" className="ds-illustration" style={{ overflow: "visible" }} role="img" aria-label={LABELS[s]}>
      {/* ground */}
      <ellipse cx={CX} cy={432} rx={170} ry={10} fill="var(--c-surface)" />

      <Character
        cx={CX}
        y={Y}
        scale={S}
        dir={1}
        hair="short"
        sweater={s === 3 ? "var(--c-accent)" : "var(--c-teal)"}
        sweaterShade={s === 3 ? "var(--il-accent-shade)" : "var(--il-teal-shade)"}
        talking={s === 2}
        hop={s}
        bobDelay={0}
      />

      <AnimatePresence mode="wait">
        <motion.g
          key={s}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          transition={{ duration: 0.3 }}
          style={centered}
        >
          {s === 0 && <Debt />}
          {s === 1 && <Prize />}
          {s === 2 && <Risk />}
          {s === 3 && <BitterWin />}
        </motion.g>
      </AnimatePresence>
    </svg>
  );
}

/* ---------- S: debt ---------- */

function Bill({ x, delay }: { x: number; delay: number }) {
  return (
    <motion.g
      initial={{ y: 0, rotate: -20, opacity: 0 }}
      animate={{ y: [0, 170], rotate: [-20, 20], opacity: [0, 1, 1, 0] }}
      transition={{ duration: 2.2, repeat: Infinity, delay, ease: "easeIn" }}
      style={centered}
    >
      <rect x={x - 30} y={0} width={60} height={74} rx={6} fill="var(--il-paper)" stroke="var(--c-ink)" strokeWidth={3} />
      <line x1={x - 18} y1={16} x2={x + 18} y2={16} stroke="var(--c-ink-muted)" strokeWidth={3} />
      <line x1={x - 18} y1={28} x2={x + 10} y2={28} stroke="var(--c-ink-muted)" strokeWidth={3} />
      <rect x={x - 22} y={40} width={44} height={22} rx={4} fill="none" stroke="var(--c-bad)" strokeWidth={3} />
      <text x={x} y={52} textAnchor="middle" dominantBaseline="central" fill="var(--c-bad)" style={{ fontFamily: "var(--f-text)", fontWeight: 700, fontSize: 15 }}>
        หนี้
      </text>
    </motion.g>
  );
}

function Debt() {
  return (
    <>
      <Bill x={70} delay={0} />
      <Bill x={410} delay={0.7} />
      <Bill x={120} delay={1.4} />
      <Bill x={370} delay={1.9} />

      {/* empty wallet with a moth */}
      <g transform="translate(420 380)">
        <rect x={-44} y={-28} width={88} height={56} rx={10} fill="var(--il-hair-warm)" stroke="var(--c-ink)" strokeWidth={3} />
        <rect x={-44} y={-28} width={88} height={18} rx={8} fill="var(--il-hair-dark)" />
        <motion.g animate={{ y: [-30, -70, -40], x: [0, 14, -6] }} transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}>
          <ellipse cx={-8} cy={0} rx={9} ry={6} fill="var(--il-grey-light)" stroke="var(--c-ink)" strokeWidth={2} />
          <ellipse cx={8} cy={0} rx={9} ry={6} fill="var(--il-grey-light)" stroke="var(--c-ink)" strokeWidth={2} />
        </motion.g>
      </g>
    </>
  );
}

/* ---------- C: prize, but danger ---------- */

function Prize() {
  const coins = [
    [60, 400], [96, 400], [132, 400], [78, 378], [114, 378], [96, 356],
  ];
  return (
    <>
      {/* coin pile */}
      {coins.map(([x, y], k) => (
        <g key={k}>
          <circle cx={x} cy={y} r={18} fill="var(--il-yellow)" stroke="var(--c-ink)" strokeWidth={3} />
          <text x={x} y={y + 1} textAnchor="middle" dominantBaseline="central" fill="var(--c-accent)" style={{ ...textStyle, fontSize: 18 }}>
            $
          </text>
        </g>
      ))}
      {/* sparkle on the money */}
      <motion.path
        d="M140 330 l5 12 l12 5 l-12 5 l-5 12 l-5 -12 l-12 -5 l12 -5 Z"
        fill="var(--il-yellow)"
        style={centered}
        animate={{ scale: [0, 1.2, 0], rotate: [0, 90] }}
        transition={{ duration: 1.4, repeat: Infinity }}
      />

      {/* danger sign, wobbling */}
      <motion.g
        style={{ transformBox: "fill-box", originX: 0.5, originY: 1 }}
        animate={{ rotate: [-5, 5, -5] }}
        transition={{ duration: 0.8, repeat: Infinity, ease: "easeInOut" }}
      >
        <rect x={396} y={300} width={10} height={132} rx={4} fill="var(--il-grey)" />
        <path d="M401 222 L450 306 L352 306 Z" fill="var(--il-yellow)" stroke="var(--c-ink)" strokeWidth={4} strokeLinejoin="round" />
        <text x={401} y={278} textAnchor="middle" dominantBaseline="central" fill="var(--c-ink)" style={{ ...textStyle, fontSize: 52 }}>
          !
        </text>
      </motion.g>
    </>
  );
}

/* ---------- Q: will they survive? ---------- */

function Risk() {
  return (
    <>
      {/* traffic light */}
      <rect x={76} y={300} width={10} height={132} rx={4} fill="var(--il-grey)" />
      <rect x={52} y={190} width={58} height={118} rx={16} fill="var(--c-ink)" />
      <circle cx={81} cy={222} r={18} fill="var(--il-grey-shade)" />
      <circle cx={81} cy={276} r={18} fill="var(--il-grey-shade)" />
      <motion.circle cx={81} cy={222} r={18} fill="var(--c-bad)" animate={{ opacity: [1, 1, 0, 0] }} transition={{ duration: 2, repeat: Infinity, times: [0, 0.5, 0.5, 1] }} />
      <motion.circle cx={81} cy={276} r={18} fill="var(--c-teal-mid)" animate={{ opacity: [0, 0, 1, 1] }} transition={{ duration: 2, repeat: Infinity, times: [0, 0.5, 0.5, 1] }} />

      {/* big question mark */}
      <motion.text
        x={400}
        y={110}
        textAnchor="middle"
        dominantBaseline="central"
        fill="var(--c-accent)"
        style={{ ...textStyle, fontSize: 130, ...centered }}
        animate={{ rotate: [-10, 10, -10], scale: [1, 1.1, 1] }}
        transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
      >
        ?
      </motion.text>
    </>
  );
}

/* ---------- A: won, at a great cost ---------- */

function BitterWin() {
  const headTop = Y + 140 * S;
  return (
    <>
      {/* trophy */}
      <motion.g
        style={centered}
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
      >
        <path d="M360 70 h80 v20 a40 40 0 0 1 -80 0 Z" fill="var(--il-yellow)" stroke="var(--c-ink)" strokeWidth={4} strokeLinejoin="round" />
        <path d="M360 82 h-16 a14 14 0 0 0 16 24 M440 82 h16 a14 14 0 0 1 -16 24" fill="none" stroke="var(--c-ink)" strokeWidth={4} />
        <rect x={392} y={128} width={16} height={22} fill="var(--il-yellow)" stroke="var(--c-ink)" strokeWidth={4} />
        <rect x={374} y={148} width={52} height={16} rx={4} fill="var(--il-hair-warm)" stroke="var(--c-ink)" strokeWidth={4} />
      </motion.g>

      {/* tears */}
      {[0, 1].map((k) => (
        <motion.path
          key={k}
          d={`M${CX + (k ? 36 : -36)} ${headTop + 64} q8 13 0 20 q-8 -7 0 -20 Z`}
          fill="var(--c-teal-soft)"
          stroke="var(--c-teal)"
          strokeWidth={2}
          animate={{ y: [0, 30], opacity: [1, 0] }}
          transition={{ duration: 1.2, repeat: Infinity, delay: k * 0.6 }}
        />
      ))}

      {/* broken heart */}
      <g transform="translate(90 110)">
        <motion.path
          d="M0 -10 C-6 -30 -40 -30 -40 -4 C-40 18 -14 32 0 46 L-6 18 L6 6 Z"
          fill="var(--c-bad)"
          animate={{ x: [0, -8, 0], rotate: [0, -10, 0] }}
          transition={{ duration: 1.6, repeat: Infinity }}
        />
        <motion.path
          d="M0 -10 C6 -30 40 -30 40 -4 C40 18 14 32 0 46 L-6 18 L6 6 Z"
          fill="var(--c-bad)"
          animate={{ x: [0, 8, 0], rotate: [0, 10, 0] }}
          transition={{ duration: 1.6, repeat: Infinity }}
        />
      </g>
    </>
  );
}
