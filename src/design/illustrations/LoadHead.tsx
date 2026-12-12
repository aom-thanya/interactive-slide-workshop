import { motion } from "motion/react";
import { fadeUp } from "../motion";
import { centered } from "./Character";

/**
 * A head with an open top (brain showing).
 * - "overload": lots of things keep pouring in; wide eyes, wobbly mouth, steam.
 * - "calm": one glowing idea drops in gently; closed happy eyes.
 */
export function LoadHead({ mode, height = 400 }: { mode: "overload" | "calm"; height?: number }) {
  const overload = mode === "overload";
  return (
    <motion.svg
      viewBox="0 0 400 440"
      style={{ height, width: "auto", overflow: "hidden", display: "block", margin: "0 auto" }}
      variants={fadeUp}
      role="img"
      aria-label={overload ? "หัวที่รับข้อมูลมากเกินไป" : "หัวที่รับข้อมูลทีละนิด สบาย ๆ"}
    >
      {/* ears + face */}
      <circle cx={82} cy={300} r={20} fill="var(--il-skin)" />
      <circle cx={318} cy={300} r={20} fill="var(--il-skin)" />
      <circle cx={200} cy={295} r={120} fill="var(--il-skin)" />
      {/* hair band around the opening */}
      <path d="M92 250 C100 196 150 172 200 172 C250 172 300 196 308 250 C290 214 250 200 200 200 C150 200 110 214 92 250 Z" fill="var(--il-hair-dark)" />
      {/* open top: brain */}
      <ellipse cx={200} cy={190} rx={96} ry={26} fill="var(--il-brain)" />
      <path d="M130 186 q14 -10 28 0 t28 0 M214 186 q14 -10 28 0 t28 0" fill="none" stroke="var(--il-brain-shade)" strokeWidth={4} strokeLinecap="round" />

      {overload ? <Overload /> : <Calm />}
    </motion.svg>
  );
}

const ITEMS = ["paper", "chart", "question", "mail", "paper", "chart", "question", "mail"] as const;

function Overload() {
  return (
    <>
      {/* steam */}
      {[
        [62, 180],
        [338, 180],
      ].map(([x, y], i) => (
        <motion.g key={x} animate={{ y: [0, -24], opacity: [0, 1, 0], scale: [0.6, 1.2] }} transition={{ duration: 1.4, repeat: Infinity, delay: i * 0.5 }} style={centered}>
          <circle cx={x} cy={y} r={20} fill="var(--il-grey-light)" />
          <circle cx={x + 18 * (i ? 1 : -1)} cy={y - 16} r={14} fill="var(--il-grey-light)" />
        </motion.g>
      ))}

      {/* things pouring in */}
      {ITEMS.map((kind, i) => (
        <motion.g
          key={i}
          initial={{ x: 130 + ((i * 47) % 150), y: 0, opacity: 0 }}
          animate={{ y: [0, 180], opacity: [0, 1, 1, 0], rotate: [0, (i % 2 ? 1 : -1) * 40] }}
          transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.22, ease: "easeIn" }}
        >
          <Item kind={kind} />
        </motion.g>
      ))}

      {/* wide, wobbling eyes */}
      {[155, 245].map((x, i) => (
        <g key={x}>
          <circle cx={x} cy={292} r={26} fill="var(--il-paper)" stroke="var(--c-ink)" strokeWidth={4} />
          <motion.circle
            cx={x}
            cy={292}
            r={9}
            fill="var(--c-ink)"
            animate={{ cx: [x - 8, x + 8, x - 8], cy: [286 + i * 8, 298 - i * 8, 286 + i * 8] }}
            transition={{ duration: 0.7, repeat: Infinity }}
          />
        </g>
      ))}
      {/* wobbly mouth + sweat */}
      <path d="M160 360 q10 -12 20 0 t20 0 t20 0 t20 0" fill="none" stroke="var(--c-ink)" strokeWidth={5} strokeLinecap="round" />
      <motion.path
        d="M312 236 q12 20 0 30 q-12 -10 0 -30 Z"
        fill="var(--c-teal-soft)"
        stroke="var(--c-teal)"
        strokeWidth={3}
        animate={{ y: [0, 16], opacity: [1, 0] }}
        transition={{ duration: 1.2, repeat: Infinity }}
      />
    </>
  );
}

function Item({ kind }: { kind: (typeof ITEMS)[number] }) {
  switch (kind) {
    case "paper":
      return (
        <g>
          <rect x={-18} y={-22} width={36} height={44} rx={4} fill="var(--il-paper)" stroke="var(--c-ink)" strokeWidth={3} />
          <path d="M-10 -10 h20 M-10 0 h20 M-10 10 h12" stroke="var(--c-ink-muted)" strokeWidth={3} />
        </g>
      );
    case "chart":
      return (
        <g>
          <rect x={-22} y={-20} width={44} height={40} rx={4} fill="var(--il-paper)" stroke="var(--c-ink)" strokeWidth={3} />
          <rect x={-14} y={0} width={7} height={12} fill="var(--c-teal)" />
          <rect x={-3} y={-8} width={7} height={20} fill="var(--c-accent)" />
          <rect x={8} y={-4} width={7} height={16} fill="var(--c-teal-mid)" />
        </g>
      );
    case "question":
      return (
        <g>
          <circle r={20} fill="var(--c-bad)" />
          <text textAnchor="middle" dominantBaseline="central" fill="var(--il-paper)" style={{ fontFamily: "var(--f-display)", fontWeight: 800, fontSize: 28 }}>
            ?
          </text>
        </g>
      );
    case "mail":
      return (
        <g>
          <rect x={-22} y={-15} width={44} height={30} rx={4} fill="var(--c-teal-soft)" stroke="var(--c-teal)" strokeWidth={3} />
          <path d="M-20 -12 L0 4 L20 -12" fill="none" stroke="var(--c-teal)" strokeWidth={3} />
        </g>
      );
  }
}

function Calm() {
  return (
    <>
      {/* glow on the brain */}
      <motion.ellipse
        cx={200}
        cy={190}
        rx={96}
        ry={26}
        fill="var(--il-yellow)"
        animate={{ opacity: [0, 0.45, 0] }}
        transition={{ duration: 2.4, repeat: Infinity, delay: 1.4 }}
      />
      {/* one idea drop, falling slowly */}
      <motion.g
        initial={{ x: 200, y: 20, opacity: 0 }}
        animate={{ y: [20, 150], opacity: [0, 1, 1, 0] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
      >
        <path d="M0 -44 C18 -18 30 -2 30 14 A30 30 0 0 1 -30 14 C-30 -2 -18 -18 0 -44 Z" fill="var(--c-teal-soft)" stroke="var(--c-teal)" strokeWidth={3} />
        <circle cx={0} cy={12} r={11} fill="var(--il-yellow)" />
        <rect x={-6} y={22} width={12} height={8} rx={2} fill="var(--c-ink-soft)" />
      </motion.g>
      {/* happy closed eyes, smile, blush */}
      <path d="M138 296 q17 14 34 0 M228 296 q17 14 34 0" fill="none" stroke="var(--c-ink)" strokeWidth={5} strokeLinecap="round" />
      <ellipse cx={128} cy={330} rx={18} ry={11} fill="var(--il-blush)" opacity={0.55} />
      <ellipse cx={272} cy={330} rx={18} ry={11} fill="var(--il-blush)" opacity={0.55} />
      <path d="M172 352 q28 24 56 0" fill="none" stroke="var(--c-ink)" strokeWidth={5} strokeLinecap="round" />
    </>
  );
}
