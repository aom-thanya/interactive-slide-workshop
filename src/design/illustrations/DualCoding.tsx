import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { fadeUp } from "../motion";
import { centered } from "./Character";

/**
 * Dual coding: reading the word "DOG" lights one spot in the brain;
 * seeing a dog lights two (picture + word), so it is easier to remember.
 * Click the dog to make it bark.
 */
export function DualCoding({ height = 600 }: { height?: number }) {
  const [barks, setBarks] = useState<number[]>([]);
  const bark = () => {
    const id = Date.now();
    setBarks((b) => [...b, id]);
    window.setTimeout(() => setBarks((b) => b.filter((x) => x !== id)), 1000);
  };

  const rowLabel = { fontFamily: "var(--f-text)", fontWeight: 700, fontSize: 34, fill: "var(--c-ink)" } as const;
  const wordStyle = { fontFamily: "var(--f-display)", fontWeight: 800, fontSize: 52, fill: "var(--c-ink)" } as const;

  return (
    <motion.svg viewBox="0 0 1400 640" style={{ height, width: "auto", overflow: "visible" }} variants={fadeUp} role="img" aria-label="อ่านคำ vs ดูภาพ: ภาพทำให้สมองจำได้สองทาง">
      <defs>
        <marker id="dc-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
          <path d="M0 0 L10 5 L0 10 Z" fill="var(--c-ink)" />
        </marker>
      </defs>

      {/* Row 1: word */}
      <text x={40} y={40} style={rowLabel}>
        1 · อ่านคำ
      </text>
      <g transform="translate(200 170)">
        <rect x={-110} y={-70} width={220} height={140} rx={18} fill="var(--il-paper)" stroke="var(--c-ink)" strokeWidth={5} />
        <text textAnchor="middle" dominantBaseline="central" y={4} style={wordStyle}>
          DOG
        </text>
      </g>
      <Arrow y={170} />
      <Brain x={640} y={170} glows={[{ x: -40, y: -10, color: "var(--c-accent)" }]} />
      <Arrow y={170} offset={440} />
      <Cloud x={1150} y={170}>
        <Tag x={0} y={0} />
      </Cloud>

      <line x1={40} y1={322} x2={1360} y2={322} stroke="var(--c-line)" strokeWidth={4} />

      {/* Row 2: picture */}
      <text x={40} y={370} style={rowLabel}>
        2 · ดูภาพ (Dual coding)
      </text>
      <g transform="translate(200 500)" style={{ cursor: "pointer" }} onClick={bark}>
        <rect x={-110} y={-80} width={220} height={160} rx={18} fill="var(--il-paper)" stroke="var(--c-ink)" strokeWidth={5} />
        <Dog x={0} y={6} scale={1.15} />
        <AnimatePresence>
          {barks.map((id) => (
            <motion.text
              key={id}
              x={70}
              y={-70}
              textAnchor="middle"
              style={{ fontFamily: "var(--f-text)", fontWeight: 700, fontSize: 36, fill: "var(--c-accent)" }}
              initial={{ opacity: 0, y: -60 }}
              animate={{ opacity: [0, 1, 0], y: -110 }}
              transition={{ duration: 0.9 }}
            >
              โฮ่ง!
            </motion.text>
          ))}
        </AnimatePresence>
      </g>
      <Arrow y={500} />
      <Brain
        x={640}
        y={500}
        glows={[
          { x: -40, y: -10, color: "var(--c-teal)" },
          { x: 42, y: 22, color: "var(--c-teal)" },
        ]}
      />
      <Arrow y={500} offset={440} />
      <Cloud x={1150} y={500}>
        <Dog x={-62} y={0} scale={0.75} />
        <Tag x={62} y={0} />
      </Cloud>
    </motion.svg>
  );
}

function Arrow({ y, offset = 0 }: { y: number; offset?: number }) {
  return <line x1={350 + offset} y1={y} x2={480 + offset} y2={y} stroke="var(--c-ink)" strokeWidth={7} markerEnd="url(#dc-arrow)" />;
}

function Brain({ x, y, glows }: { x: number; y: number; glows: { x: number; y: number; color: string }[] }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <ellipse cx={-44} cy={0} rx={66} ry={78} fill="var(--il-brain)" />
      <ellipse cx={44} cy={0} rx={66} ry={78} fill="var(--il-brain)" />
      <path
        d="M0 -70 V70 M-90 -24 q18 -16 36 0 t36 0 M-86 26 q16 14 32 0 t32 0 M18 -30 q18 -16 36 0 t30 0 M22 34 q16 14 32 0 t32 0"
        fill="none"
        stroke="var(--il-brain-shade)"
        strokeWidth={5}
        strokeLinecap="round"
      />
      {glows.map((g, i) => (
        <g key={i}>
          <motion.circle
            cx={g.x}
            cy={g.y}
            fill={g.color}
            initial={{ r: 16, opacity: 0.5 }}
            animate={{ r: [16, 32, 16], opacity: [0.5, 0.15, 0.5] }}
            transition={{ duration: 1.6, repeat: Infinity, delay: i * 0.3 }}
          />
          <circle cx={g.x} cy={g.y} r={14} fill={g.color} />
        </g>
      ))}
    </g>
  );
}

const CLOUD = [
  [-110, 14, 56],
  [-50, -40, 66],
  [40, -42, 64],
  [110, 6, 58],
  [0, 36, 72],
  [-70, 46, 46],
  [70, 46, 46],
];

function Cloud({ x, y, children }: { x: number; y: number; children: React.ReactNode }) {
  return (
    <g transform={`translate(${x} ${y})`}>
    {/* position on the outer <g>; motion's float on the inner one (motion would overwrite transform) */}
    <motion.g animate={{ y: [0, -6, 0] }} transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}>
      <g transform="translate(0 0)">
        {/* outline trick: big dark circles, then white circles on top */}
        {CLOUD.map(([cx, cy, r], i) => (
          <circle key={`o${i}`} cx={cx} cy={cy} r={r + 5} fill="var(--c-ink)" />
        ))}
        <circle cx={-176} cy={86} r={17} fill="var(--c-ink)" />
        <circle cx={-206} cy={108} r={11} fill="var(--c-ink)" />
        {CLOUD.map(([cx, cy, r], i) => (
          <circle key={`f${i}`} cx={cx} cy={cy} r={r} fill="var(--il-paper)" />
        ))}
        <circle cx={-176} cy={86} r={12} fill="var(--il-paper)" />
        <circle cx={-206} cy={108} r={6} fill="var(--il-paper)" />
      </g>
      {children}
    </motion.g>
    </g>
  );
}

function Tag({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={-56} y={-26} width={112} height={52} rx={12} fill="var(--c-accent-soft)" stroke="var(--c-accent)" strokeWidth={3} />
      <text textAnchor="middle" dominantBaseline="central" y={3} style={{ fontFamily: "var(--f-display)", fontWeight: 800, fontSize: 30, fill: "var(--c-ink)" }}>
        DOG
      </text>
    </g>
  );
}

export function Dog({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      {[-1, 1].map((s) => (
        <motion.ellipse
          key={s}
          cx={40 * s}
          cy={-14}
          rx={17}
          ry={32}
          fill="var(--il-dog-shade)"
          style={{ ...centered, originY: 0 }}
          initial={{ rotate: 20 * s }}
          animate={{ rotate: [20 * s, 32 * s, 20 * s] }}
          transition={{ duration: 1.2, repeat: Infinity }}
        />
      ))}
      <circle cx={0} cy={0} r={46} fill="var(--il-dog)" />
      <ellipse cx={0} cy={20} rx={26} ry={20} fill="var(--il-cream)" />
      <ellipse cx={0} cy={9} rx={9} ry={7} fill="var(--c-ink)" />
      <circle cx={-16} cy={-10} r={5.5} fill="var(--c-ink)" />
      <circle cx={16} cy={-10} r={5.5} fill="var(--c-ink)" />
      <ellipse cx={0} cy={36} rx={7} ry={9} fill="var(--il-blush)" />
    </g>
  );
}
