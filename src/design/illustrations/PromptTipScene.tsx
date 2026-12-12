import { useState } from "react";
import { motion } from "motion/react";
import { Character, centered } from "./Character";

/**
 * Small scenes for the prompt tips (480×200). Click to make the person hop (where there is one).
 * - "context": a speech bubble listing what / how it looks / what for
 * - "attach":  a file flies into the chat box
 * - "steps":   a person climbs a staircase one step at a time
 * - "rules":   one stamp makes every slide look the same
 * - "symptom": a broken button on screen, "กดแล้วไม่ขึ้น!"
 * - "specific": a vague cloud vs a clear picture
 */
export type PromptTipKind = "context" | "attach" | "steps" | "rules" | "symptom" | "specific";

const S = 0.36;
const Y = 200 - 520 * S;
const textStyle = { fontFamily: "var(--f-display)", fontWeight: 800 } as const;
const thaiStyle = { fontFamily: "var(--f-text)", fontWeight: 600 } as const;

const LABELS: Record<PromptTipKind, string> = {
  context: "คนพูดบอกครบ ใช้อะไร หน้าตาแบบไหน เอาไปทำอะไร",
  attach: "ไฟล์ PDF ลอยเข้าไปในกล่องแชต",
  steps: "คนเดินขึ้นบันไดทีละขั้น",
  rules: "ตราประทับทำให้ทุกสไลด์หน้าตาเหมือนกัน",
  symptom: "หน้าจอที่กดปุ่มแล้วไม่มีอะไรขึ้น คนชี้บอกอาการ",
  specific: "เมฆความคิดที่คลุมเครือ เทียบกับภาพที่ชัดเจน",
};

export function PromptTipScene({ kind }: { kind: PromptTipKind }) {
  const [hop, setHop] = useState(0);
  return (
    <svg
      viewBox="0 0 480 200"
      className="ds-illustration"
      style={{ cursor: "pointer", overflow: "visible", height: 230 }}
      onClick={() => setHop((h) => h + 1)}
      role="img"
      aria-label={LABELS[kind]}
    >
      {kind === "context" && <Context hop={hop} />}
      {kind === "attach" && <Attach hop={hop} />}
      {kind === "steps" && <Steps hop={hop} />}
      {kind === "rules" && <Rules />}
      {kind === "symptom" && <Symptom hop={hop} />}
      {kind === "specific" && <Specific />}
    </svg>
  );
}

function Person({ cx, dir, hop, sweater = "teal", talking = true }: { cx: number; dir: 1 | -1; hop: number; sweater?: "teal" | "accent"; talking?: boolean }) {
  return (
    <Character
      cx={cx}
      y={Y}
      scale={S}
      dir={dir}
      hair="bun"
      sweater={sweater === "teal" ? "var(--c-teal)" : "var(--c-accent)"}
      sweaterShade={sweater === "teal" ? "var(--il-teal-shade)" : "var(--il-accent-shade)"}
      talking={talking}
      hop={hop}
      bobDelay={0}
    />
  );
}

/* ---------- 1. full context ---------- */

const CHIPS = [
  { icon: "🛠️", text: "React + TypeScript" },
  { icon: "🎨", text: "พื้นหลังสีขาว" },
  { icon: "🧒", text: "เอาไปสอนเด็ก" },
];

function Context({ hop }: { hop: number }) {
  return (
    <>
      <Person cx={80} dir={1} hop={hop} />
      <path d="M150 120 L128 140 L166 132 Z" fill="var(--il-paper)" stroke="var(--c-ink)" strokeWidth={3} strokeLinejoin="round" />
      <rect x={150} y={8} width={310} height={170} rx={24} fill="var(--il-paper)" stroke="var(--c-ink)" strokeWidth={3} />
      <rect x={148} y={118} width={8} height={18} fill="var(--il-paper)" />
      {CHIPS.map((c, k) => (
        <motion.g
          key={k}
          initial={{ opacity: 0, x: -16 }}
          animate={{ opacity: [0, 1, 1, 0], x: [-16, 0, 0, 0] }}
          transition={{ duration: 4, times: [0, 0.1, 0.85, 1], repeat: Infinity, delay: k * 0.4 }}
        >
          <rect x={172} y={24 + k * 50} width={266} height={40} rx={20} fill="var(--c-teal-soft)" />
          <text x={190} y={45 + k * 50} dominantBaseline="central" style={{ fontSize: 20 }}>
            {c.icon}
          </text>
          <text x={222} y={45 + k * 50} dominantBaseline="central" fill="var(--c-teal)" style={{ ...thaiStyle, fontSize: 20 }}>
            {c.text}
          </text>
        </motion.g>
      ))}
    </>
  );
}

/* ---------- 2. attach the file ---------- */

function FileIcon() {
  return (
    <g>
      <path d="M-26 -34 H12 L26 -20 V34 H-26 Z" fill="var(--il-paper)" stroke="var(--c-ink)" strokeWidth={3} strokeLinejoin="round" />
      <path d="M12 -34 V-20 H26" fill="none" stroke="var(--c-ink)" strokeWidth={3} strokeLinejoin="round" />
      <rect x={-20} y={-2} width={40} height={20} rx={4} fill="var(--c-bad)" />
      <text x={0} y={9} textAnchor="middle" dominantBaseline="central" fill="var(--il-paper)" style={{ ...textStyle, fontSize: 13 }}>
        PDF
      </text>
      <line x1={-16} y1={-20} x2={6} y2={-20} stroke="var(--c-ink-muted)" strokeWidth={3} strokeLinecap="round" />
    </g>
  );
}

function Attach({ hop }: { hop: number }) {
  return (
    <>
      {/* chat box */}
      <rect x={20} y={30} width={250} height={150} rx={18} fill="var(--il-paper)" stroke="var(--c-ink)" strokeWidth={3} />
      <rect x={20} y={30} width={250} height={34} rx={18} fill="var(--c-surface)" />
      <line x1={20} y1={64} x2={270} y2={64} stroke="var(--c-line)" strokeWidth={2} />
      {[0, 1, 2].map((k) => (
        <circle key={k} cx={42 + k * 16} cy={47} r={5} fill="var(--il-grey-light)" />
      ))}
      <rect x={36} y={136} width={218} height={30} rx={15} fill="var(--c-surface)" stroke="var(--c-line)" strokeWidth={2} />
      <text x={52} y={151} dominantBaseline="central" style={{ fontSize: 18 }}>
        📎
      </text>

      {/* the file, flying in again and again */}
      <motion.g
        initial={{ x: 360, y: 60, rotate: 0 }}
        animate={{ x: [360, 150], y: [60, 100], rotate: [0, -360], scale: [1, 0.8] }}
        transition={{ duration: 1.6, repeat: Infinity, repeatDelay: 1, ease: "easeInOut" }}
        style={centered}
      >
        <FileIcon />
      </motion.g>

      <Person cx={410} dir={-1} hop={hop} sweater="accent" />
    </>
  );
}

/* ---------- 3. one small step at a time ---------- */

const STAIRS = [0, 1, 2, 3];

function Steps({ hop }: { hop: number }) {
  const stepW = 90;
  const stepH = 34;
  const base = 196;
  // where the person stands on each step (x, top of the step)
  const spots = STAIRS.map((k) => ({ x: 70 + k * stepW, y: base - (k + 1) * stepH }));
  const s = 0.24;
  const h = 520 * s;
  return (
    <>
      {STAIRS.map((k) => (
        <g key={k}>
          <rect
            x={25 + k * stepW}
            y={base - (k + 1) * stepH}
            width={stepW}
            height={(k + 1) * stepH}
            fill={k === 3 ? "var(--c-accent)" : "var(--c-teal-soft)"}
            stroke="var(--c-ink)"
            strokeWidth={3}
          />
          <text
            x={70 + k * stepW}
            y={base - (k + 1) * stepH + 20}
            textAnchor="middle"
            dominantBaseline="central"
            fill={k === 3 ? "var(--il-paper)" : "var(--c-teal)"}
            style={{ ...textStyle, fontSize: 20 }}
          >
            {k + 1}
          </text>
        </g>
      ))}
      <text x={430} y={20} textAnchor="middle" dominantBaseline="central" style={{ fontSize: 30 }}>
        🏁
      </text>
      <motion.g
        animate={{
          x: spots.flatMap((p) => [p.x, p.x]),
          y: spots.flatMap((p) => [p.y - h, p.y - h]),
        }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      >
        <Character
          cx={0}
          y={0}
          scale={s}
          dir={1}
          hair="bun"
          sweater="var(--c-teal)"
          sweaterShade="var(--il-teal-shade)"
          talking={false}
          hop={hop}
          bobDelay={0}
        />
      </motion.g>
    </>
  );
}

/* ---------- 4. set the rules first ---------- */

function MiniSlide({ x }: { x: number }) {
  return (
    <g>
      <rect x={x} y={110} width={120} height={80} rx={10} fill="var(--il-paper)" stroke="var(--c-ink)" strokeWidth={3} />
      <rect x={x + 12} y={122} width={62} height={12} rx={4} fill="var(--c-ink)" />
      <rect x={x + 12} y={142} width={44} height={36} rx={6} fill="var(--c-teal-soft)" />
      <rect x={x + 64} y={146} width={44} height={8} rx={4} fill="var(--il-grey-light)" />
      <rect x={x + 64} y={162} width={30} height={8} rx={4} fill="var(--il-grey-light)" />
      <rect x={x + 88} y={122} width={20} height={12} rx={6} fill="var(--c-accent)" />
    </g>
  );
}

function Rules() {
  const xs = [20, 180, 340];
  return (
    <>
      {xs.map((x) => (
        <MiniSlide key={x} x={x} />
      ))}
      {/* the stamp visits each slide */}
      <motion.g
        animate={{
          x: [xs[0] + 60, xs[0] + 60, xs[1] + 60, xs[1] + 60, xs[2] + 60, xs[2] + 60],
          y: [0, 30, 0, 30, 0, 30],
        }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      >
        <rect x={-12} y={8} width={24} height={40} rx={8} fill="var(--il-hair-warm)" stroke="var(--c-ink)" strokeWidth={3} />
        <circle cx={0} cy={6} r={14} fill="var(--il-hair-warm)" stroke="var(--c-ink)" strokeWidth={3} />
        <rect x={-34} y={46} width={68} height={22} rx={6} fill="var(--c-accent)" stroke="var(--c-ink)" strokeWidth={3} />
      </motion.g>
      <text x={160} y={150} textAnchor="middle" dominantBaseline="central" fill="var(--c-teal)" style={{ ...textStyle, fontSize: 28 }}>
        =
      </text>
      <text x={320} y={150} textAnchor="middle" dominantBaseline="central" fill="var(--c-teal)" style={{ ...textStyle, fontSize: 28 }}>
        =
      </text>
    </>
  );
}

/* ---------- 5. describe what you see ---------- */

function Symptom({ hop }: { hop: number }) {
  return (
    <>
      {/* the screen with a button that does nothing */}
      <rect x={20} y={20} width={250} height={170} rx={16} fill="var(--il-paper)" stroke="var(--c-ink)" strokeWidth={3} />
      <motion.g style={centered} animate={{ scale: [1, 0.92, 1] }} transition={{ duration: 1.2, repeat: Infinity, repeatDelay: 0.6 }}>
        <rect x={60} y={42} width={170} height={44} rx={22} fill="var(--c-accent)" />
        <text x={145} y={64} textAnchor="middle" dominantBaseline="central" fill="var(--il-paper)" style={{ ...thaiStyle, fontSize: 20 }}>
          ทายสิ 👆
        </text>
      </motion.g>
      <rect x={60} y={104} width={170} height={66} rx={12} fill="none" stroke="var(--c-ink-muted)" strokeWidth={3} strokeDasharray="8 8" />
      <motion.text
        x={145}
        y={137}
        textAnchor="middle"
        dominantBaseline="central"
        fill="var(--c-bad)"
        style={{ ...textStyle, fontSize: 34 }}
        animate={{ opacity: [0.2, 1, 0.2] }}
        transition={{ duration: 1.2, repeat: Infinity }}
      >
        ?
      </motion.text>

      {/* person saying what they see */}
      <path d="M330 72 L314 92 L346 80 Z" fill="var(--c-bad-soft)" />
      <rect x={290} y={6} width={180} height={70} rx={20} fill="var(--c-bad-soft)" />
      <text x={380} y={41} textAnchor="middle" dominantBaseline="central" fill="var(--c-bad)" style={{ ...thaiStyle, fontSize: 19 }}>
        กดแล้วไม่ขึ้นอ่ะ!
      </text>
      <Person cx={400} dir={-1} hop={hop} />
    </>
  );
}

/* ---------- 6. say exactly what you want ---------- */

function Specific() {
  return (
    <>
      {/* vague: a scribbly cloud */}
      <g>
        {[
          [70, 80, 34],
          [110, 62, 40],
          [150, 82, 32],
          [110, 100, 34],
        ].map(([x, y, r], k) => (
          <circle key={k} cx={x} cy={y} r={r} fill="var(--il-grey-light)" />
        ))}
        <motion.path
          d="M74 86 q12 -24 24 0 t24 0 t24 0"
          fill="none"
          stroke="var(--il-grey-shade)"
          strokeWidth={4}
          strokeLinecap="round"
          animate={{ x: [-4, 4, -4] }}
          transition={{ duration: 1, repeat: Infinity }}
        />
        <text x={110} y={150} textAnchor="middle" dominantBaseline="central" fill="var(--c-ink-muted)" style={{ ...thaiStyle, fontSize: 20 }}>
          "ทำให้สวยหน่อย"
        </text>
      </g>

      {/* arrow */}
      <motion.path
        d="M196 84 H244 M232 72 L246 84 L232 96"
        fill="none"
        stroke="var(--c-accent)"
        strokeWidth={6}
        strokeLinecap="round"
        strokeLinejoin="round"
        animate={{ x: [0, 8, 0] }}
        transition={{ duration: 1, repeat: Infinity }}
      />

      {/* clear: a framed cute picture */}
      <rect x={262} y={20} width={150} height={124} rx={12} fill="var(--c-teal-soft)" stroke="var(--c-ink)" strokeWidth={3} />
      <circle cx={386} cy={42} r={12} fill="var(--il-yellow)" />
      <path d="M262 132 Q300 92 338 120 Q370 96 412 126 V132 Q412 144 400 144 H274 Q262 144 262 132 Z" fill="var(--c-teal-mid)" />
      <g transform="translate(316 84)">
        <circle r={26} fill="var(--il-skin)" />
        <circle cx={-9} cy={-2} r={3.5} fill="var(--c-ink)" />
        <circle cx={9} cy={-2} r={3.5} fill="var(--c-ink)" />
        <circle cx={-16} cy={8} r={5} fill="var(--il-blush)" />
        <circle cx={16} cy={8} r={5} fill="var(--il-blush)" />
        <path d="M-6 9 Q0 15 6 9" fill="none" stroke="var(--c-ink)" strokeWidth={2.5} strokeLinecap="round" />
      </g>
      <motion.g style={centered} animate={{ scale: [1, 1.15, 1] }} transition={{ duration: 1.2, repeat: Infinity }}>
        <circle cx={412} cy={20} r={18} fill="var(--c-teal)" />
        <path d="M404 20 L410 26 L421 14" fill="none" stroke="var(--il-paper)" strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
      </motion.g>
      <text x={337} y={170} textAnchor="middle" dominantBaseline="central" fill="var(--c-teal)" style={{ ...thaiStyle, fontSize: 20 }}>
        "flat vector น่ารักๆ"
      </text>
    </>
  );
}
