import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { Character, centered } from "./Character";

/**
 * An AI helper reviews a slide: a sparkly magnifying glass sweeps over the slide
 * while a checklist (ลำดับ / สี / ตัวอักษร) ticks itself off, then starts over.
 * Canvas 640×300. Click to make the person hop.
 */
const S = 0.5;
const Y = 300 - 520 * S;
const CHECKS = ["ลำดับ", "สี", "ตัวอักษร"];
const thaiStyle = { fontFamily: "var(--f-text)", fontWeight: 600 } as const;

export function CritiqueScene() {
  const [hop, setHop] = useState(0);
  const [ticks, setTicks] = useState(0);
  useEffect(() => {
    const t = window.setInterval(() => setTicks((n) => (n + 1) % (CHECKS.length + 2)), 900);
    return () => window.clearInterval(t);
  }, []);

  return (
    <svg
      viewBox="0 0 640 300"
      className="ds-illustration"
      style={{ cursor: "pointer", overflow: "visible", height: 250 }}
      onClick={() => setHop((h) => h + 1)}
      role="img"
      aria-label="ผู้ช่วย AI ส่องตรวจสไลด์ แล้วติ๊กเช็กลิสต์ ลำดับ สี ตัวอักษร"
    >
      {/* the slide on a stand */}
      <rect x={140} y={250} width={10} height={44} fill="var(--il-grey)" />
      <rect x={90} y={290} width={110} height={8} rx={4} fill="var(--il-grey)" />
      <rect x={20} y={30} width={270} height={220} rx={14} fill="var(--il-paper)" stroke="var(--c-ink)" strokeWidth={4} />
      <rect x={44} y={56} width={150} height={20} rx={6} fill="var(--c-ink)" />
      <rect x={44} y={92} width={100} height={80} rx={8} fill="var(--c-teal-soft)" />
      <circle cx={78} cy={120} r={12} fill="var(--il-yellow)" />
      <path d="M52 166 L86 134 L106 152 L120 140 L138 166 Z" fill="var(--c-teal-mid)" />
      {[0, 1, 2].map((k) => (
        <rect key={k} x={162} y={100 + k * 26} width={k === 2 ? 70 : 104} height={12} rx={6} fill="var(--il-grey-light)" />
      ))}
      <rect x={44} y={196} width={90} height={28} rx={14} fill="var(--c-accent)" />

      {/* sparkly magnifying glass sweeping the slide */}
      <motion.g
        animate={{ x: [0, 120, 60, 0], y: [0, 10, 100, 0] }}
        transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut" }}
      >
        <line x1={128} y1={128} x2={160} y2={164} stroke="var(--il-hair-dark)" strokeWidth={10} strokeLinecap="round" />
        <circle cx={108} cy={106} r={32} fill="var(--c-teal-soft)" fillOpacity={0.55} stroke="var(--c-ink)" strokeWidth={5} />
        <motion.path
          d="M140 62 L145 74 L157 79 L145 84 L140 96 L135 84 L123 79 L135 74 Z"
          fill="var(--c-accent)"
          style={centered}
          animate={{ scale: [0.6, 1.2, 0.6], rotate: [0, 90] }}
          transition={{ duration: 1.2, repeat: Infinity }}
        />
      </motion.g>

      {/* checklist */}
      <rect x={320} y={60} width={170} height={170} rx={14} fill="var(--il-paper)" stroke="var(--c-ink)" strokeWidth={4} />
      {CHECKS.map((label, k) => {
        const on = ticks > k;
        const cy = 100 + k * 46;
        return (
          <g key={label}>
            <rect
              x={338}
              y={cy - 15}
              width={30}
              height={30}
              rx={8}
              fill={on ? "var(--c-teal)" : "var(--il-paper)"}
              stroke={on ? "var(--c-teal)" : "var(--c-ink-muted)"}
              strokeWidth={3}
            />
            {on && (
              <motion.path
                d={`M345 ${cy} L351 ${cy + 7} L362 ${cy - 7}`}
                fill="none"
                stroke="var(--il-paper)"
                strokeWidth={4}
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.25 }}
              />
            )}
            <text x={380} y={cy + 1} dominantBaseline="central" fill={on ? "var(--c-ink)" : "var(--c-ink-muted)"} style={{ ...thaiStyle, fontSize: 22 }}>
              {label}
            </text>
          </g>
        );
      })}

      <Character cx={570} y={Y} scale={S} dir={-1} hair="bun" sweater="var(--c-accent)" sweaterShade="var(--il-accent-shade)" talking={ticks > CHECKS.length - 1} hop={hop} bobDelay={0} />
    </svg>
  );
}
