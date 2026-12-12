import { useState } from "react";
import { motion } from "motion/react";
import { Character, centered } from "./Character";

/**
 * Small scenes for "เริ่มจากเรื่องที่อยากเล่า" (3 questions before making slides).
 * - "audience": a committee of three behind a desk, wondering "?"
 * - "message":  a person with a glowing light bulb idea
 * - "evidence": a person presenting a bar chart that grows, with a check mark
 * Same 480×260 canvas as TrapScene. Click to make the characters hop.
 */
export type StoryKind = "audience" | "message" | "evidence";

const textStyle = { fontFamily: "var(--f-display)", fontWeight: 800 } as const;

export function StoryScene({ kind }: { kind: StoryKind }) {
  const [hop, setHop] = useState(0);
  return (
    <svg
      viewBox="0 0 480 260"
      className="ds-illustration"
      style={{ cursor: "pointer", overflow: "visible", height: 180 }}
      onClick={() => setHop((h) => h + 1)}
      role="img"
      aria-label={
        kind === "audience"
          ? "กรรมการสามคนนั่งหลังโต๊ะ สงสัยว่าจะได้ฟังอะไร"
          : kind === "message"
            ? "คนที่มีหลอดไฟไอเดียสว่างอยู่เหนือหัว"
            : "คนกำลังนำเสนอกราฟแท่งที่สูงขึ้น พร้อมเครื่องหมายถูก"
      }
    >
      {kind === "audience" && <Audience hop={hop} />}
      {kind === "message" && <Message hop={hop} />}
      {kind === "evidence" && <Evidence hop={hop} />}
    </svg>
  );
}

/* ---------- Audience: the committee ---------- */

function Audience({ hop }: { hop: number }) {
  const S = 0.34;
  const Y = 64; // faces above the desk, bodies tucked behind it
  const people = [
    { cx: 120, hair: "bun", sweater: "var(--c-teal)", shade: "var(--il-teal-shade)", dir: 1 },
    { cx: 240, hair: "short", sweater: "var(--c-accent)", shade: "var(--il-accent-shade)", dir: 1 },
    { cx: 360, hair: "bun", sweater: "var(--il-grey)", shade: "var(--il-grey-shade)", dir: -1 },
  ] as const;
  return (
    <>
      {people.map((p, k) => (
        <Character key={k} cx={p.cx} y={Y} scale={S} dir={p.dir} hair={p.hair} sweater={p.sweater} sweaterShade={p.shade} talking={false} hop={hop} bobDelay={k * 0.4} />
      ))}

      {/* desk with name plates */}
      <rect x={40} y={196} width={400} height={60} rx={10} fill="var(--il-paper)" stroke="var(--c-ink)" strokeWidth={3} />
      {people.map((p, k) => (
        <rect key={k} x={p.cx - 30} y={208} width={60} height={18} rx={4} fill="var(--c-accent-soft)" stroke="var(--c-ink)" strokeWidth={2} />
      ))}

      {/* "what do they want to know?" bubbles */}
      {people.map((p, k) => (
        <motion.g
          key={k}
          style={centered}
          animate={{ y: [0, -8, 0], opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 1.6, repeat: Infinity, delay: k * 0.35 }}
        >
          <circle cx={p.cx + 34} cy={56} r={22} fill="var(--il-grey-light)" />
          <text x={p.cx + 34} y={57} textAnchor="middle" dominantBaseline="central" fill="var(--c-ink)" style={{ ...textStyle, fontSize: 30 }}>
            ?
          </text>
        </motion.g>
      ))}
    </>
  );
}

/* ---------- Key message: the idea bulb ---------- */

function Message({ hop }: { hop: number }) {
  const S = 0.42;
  const Y = 260 - 520 * S;
  const bx = 240;
  const by = 34;
  return (
    <>
      <Character cx={240} y={Y} scale={S} dir={1} hair="bun" sweater="var(--c-teal)" sweaterShade="var(--il-teal-shade)" talking hop={hop} bobDelay={0} />

      {/* rays */}
      <motion.g
        style={centered}
        animate={{ scale: [0.8, 1.15, 0.8], opacity: [0.4, 1, 0.4] }}
        transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
      >
        {Array.from({ length: 8 }, (_, k) => {
          const a = (k / 8) * Math.PI * 2;
          return (
            <line
              key={k}
              x1={bx + Math.cos(a) * 46}
              y1={by + Math.sin(a) * 46}
              x2={bx + Math.cos(a) * 62}
              y2={by + Math.sin(a) * 62}
              stroke="var(--c-accent)"
              strokeWidth={5}
              strokeLinecap="round"
            />
          );
        })}
      </motion.g>

      {/* bulb */}
      <motion.g style={centered} animate={{ rotate: [-6, 6, -6] }} transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}>
        <circle cx={bx} cy={by} r={32} fill="var(--il-yellow)" stroke="var(--c-ink)" strokeWidth={3} />
        <path d={`M${bx - 10} ${by + 2} q10 -14 20 0`} fill="none" stroke="var(--c-accent)" strokeWidth={3} strokeLinecap="round" />
        <rect x={bx - 14} y={by + 28} width={28} height={16} rx={4} fill="var(--il-grey)" stroke="var(--c-ink)" strokeWidth={3} />
        <ellipse cx={bx - 11} cy={by - 12} rx={6} ry={9} fill="var(--il-paper)" opacity={0.7} />
      </motion.g>

      {/* sparkles */}
      {[
        [150, 60],
        [330, 40],
        [340, 120],
      ].map(([x, y], k) => (
        <motion.path
          key={k}
          d={`M${x} ${y - 12} L${x + 4} ${y - 4} L${x + 12} ${y} L${x + 4} ${y + 4} L${x} ${y + 12} L${x - 4} ${y + 4} L${x - 12} ${y} L${x - 4} ${y - 4} Z`}
          fill="var(--c-accent)"
          style={centered}
          animate={{ scale: [0, 1, 0], rotate: [0, 90] }}
          transition={{ duration: 1.6, repeat: Infinity, delay: k * 0.5 }}
        />
      ))}
    </>
  );
}

/* ---------- Evidence: the growing chart ---------- */

const BARS = [50, 80, 115, 150];

function Evidence({ hop }: { hop: number }) {
  const S = 0.42;
  const Y = 260 - 520 * S;
  const base = 240;
  return (
    <>
      {/* chart board */}
      <rect x={30} y={40} width={230} height={214} rx={14} fill="var(--il-paper)" stroke="var(--c-ink)" strokeWidth={3} />
      <line x1={56} y1={base} x2={240} y2={base} stroke="var(--c-ink)" strokeWidth={3} strokeLinecap="round" />
      {BARS.map((h, k) => (
        <motion.rect
          key={`${k}-${hop}`}
          x={66 + k * 44}
          width={30}
          rx={6}
          fill={k === BARS.length - 1 ? "var(--c-accent)" : "var(--c-teal-mid)"}
          initial={{ y: base, height: 0 }}
          animate={{ y: base - h, height: h }}
          transition={{ duration: 0.6, delay: 0.2 + k * 0.15, ease: "easeOut" }}
        />
      ))}

      {/* check badge */}
      <motion.g
        key={`check-${hop}`}
        style={centered}
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 400, damping: 12, delay: 1 }}
      >
        <circle cx={250} cy={50} r={26} fill="var(--c-teal)" />
        <path d="M238 50 L247 59 L263 42" fill="none" stroke="var(--il-paper)" strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
      </motion.g>

      <Character cx={370} y={Y} scale={S} dir={-1} hair="short" sweater="var(--c-accent)" sweaterShade="var(--il-accent-shade)" talking hop={hop} bobDelay={0} />
    </>
  );
}
