import { AnimatePresence, motion } from "motion/react";
import { Character, centered } from "./Character";

/**
 * Rehearsing a presentation with an AI "audience", in 4 beats (480×440).
 * - 0 persona:  a persona card being filled in next to the audience member
 * - 1 send:     a slide and a script fly to the audience member
 * - 2 feedback: the audience member reads, "?" and questions pop up
 * - 3 revise:   slides get added (+) and removed (−)
 */
const S = 0.62;
const Y = 440 - 520 * S;
const textStyle = { fontFamily: "var(--f-display)", fontWeight: 800 } as const;
const thaiStyle = { fontFamily: "var(--f-text)", fontWeight: 600 } as const;

const LABELS = [
  "การ์ดตัวละครผู้ฟัง ระบุว่าเป็นใคร ทำงานอะไร รู้เรื่องอะไร",
  "สไลด์กับสคริปต์ลอยไปหาผู้ฟัง",
  "ผู้ฟังอ่านแล้วมีเครื่องหมายคำถามและคำถามเด้งขึ้นมา",
  "สไลด์ถูกเพิ่มและตัดออก",
];

export function RehearsalScene({ step }: { step: number }) {
  const s = Math.max(0, Math.min(3, step));
  return (
    <svg viewBox="0 0 480 440" className="ds-illustration" style={{ overflow: "visible" }} role="img" aria-label={LABELS[s]}>
      <ellipse cx={240} cy={432} rx={190} ry={10} fill="var(--c-surface)" />
      {s !== 3 && (
        <Character
          cx={350}
          y={Y}
          scale={S}
          dir={-1}
          hair="short"
          sweater="var(--il-grey)"
          sweaterShade="var(--il-grey-shade)"
          talking={s === 2}
          hop={s}
          bobDelay={0}
        />
      )}
      <AnimatePresence mode="wait">
        <motion.g
          key={s}
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.85 }}
          transition={{ duration: 0.3 }}
          style={centered}
        >
          {s === 0 && <Persona />}
          {s === 1 && <Send />}
          {s === 2 && <Feedback />}
          {s === 3 && <Revise />}
        </motion.g>
      </AnimatePresence>
    </svg>
  );
}

/* ---------- 0: set up the persona ---------- */

const FIELDS = ["ใคร", "ทำงานอะไร", "รู้เรื่องอะไร", "สไตล์ไหน"];

function Persona() {
  return (
    <>
      <rect x={20} y={60} width={220} height={300} rx={18} fill="var(--il-paper)" stroke="var(--c-ink)" strokeWidth={4} />
      <rect x={20} y={60} width={220} height={60} rx={18} fill="var(--c-accent)" />
      <rect x={20} y={100} width={220} height={20} fill="var(--c-accent)" />
      <text x={130} y={92} textAnchor="middle" dominantBaseline="central" fill="var(--il-paper)" style={{ ...thaiStyle, fontSize: 24 }}>
        ผู้ฟังของเรา
      </text>
      {FIELDS.map((f, k) => (
        <motion.g
          key={f}
          initial={{ opacity: 0, x: -14 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 + k * 0.25, type: "spring", stiffness: 300, damping: 20 }}
        >
          <circle cx={48} cy={150 + k * 52} r={11} fill="var(--c-teal)" />
          <path d={`M42 ${150 + k * 52} l4 5 l8 -9`} fill="none" stroke="var(--il-paper)" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />
          <text x={68} y={151 + k * 52} dominantBaseline="central" fill="var(--c-ink)" style={{ ...thaiStyle, fontSize: 21 }}>
            {f}
          </text>
        </motion.g>
      ))}
    </>
  );
}

/* ---------- 1: send slides + script ---------- */

function Send() {
  return (
    <>
      {/* slide */}
      <motion.g
        animate={{ x: [0, 150, 150], y: [0, -10, -10], opacity: [1, 1, 0] }}
        transition={{ duration: 2.4, repeat: Infinity, times: [0, 0.6, 1], ease: "easeInOut" }}
      >
        <rect x={20} y={110} width={170} height={110} rx={10} fill="var(--il-paper)" stroke="var(--c-ink)" strokeWidth={4} />
        <rect x={38} y={128} width={90} height={14} rx={4} fill="var(--c-ink)" />
        <rect x={38} y={154} width={60} height={50} rx={6} fill="var(--c-teal-soft)" />
        <rect x={108} y={160} width={64} height={10} rx={5} fill="var(--il-grey-light)" />
        <rect x={108} y={180} width={44} height={10} rx={5} fill="var(--il-grey-light)" />
        <text x={105} y={250} textAnchor="middle" dominantBaseline="central" fill="var(--c-ink-soft)" style={{ ...thaiStyle, fontSize: 20 }}>
          สไลด์
        </text>
      </motion.g>
      {/* script */}
      <motion.g
        animate={{ x: [0, 150, 150], y: [0, -60, -60], opacity: [1, 1, 0] }}
        transition={{ duration: 2.4, repeat: Infinity, times: [0, 0.6, 1], ease: "easeInOut", delay: 0.3 }}
      >
        <path d="M40 280 H130 L150 300 V420 H40 Z" fill="var(--il-paper)" stroke="var(--c-ink)" strokeWidth={4} strokeLinejoin="round" />
        {[0, 1, 2, 3, 4].map((k) => (
          <line key={k} x1={56} y1={312 + k * 20} x2={k === 4 ? 100 : 134} y2={312 + k * 20} stroke="var(--c-ink-muted)" strokeWidth={4} strokeLinecap="round" />
        ))}
        <text x={190} y={360} textAnchor="middle" dominantBaseline="central" fill="var(--c-ink-soft)" style={{ ...thaiStyle, fontSize: 20 }}>
          script
        </text>
      </motion.g>
    </>
  );
}

/* ---------- 2: what confuses them? what will they ask? ---------- */

const QUESTIONS = ["Recall คืออะไร?", "ประหยัดเงินได้เท่าไหร่?", "ข้อมูลเก่าไปไหม?"];

function Feedback() {
  return (
    <>
      {QUESTIONS.map((q, k) => (
        <motion.g
          key={q}
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 + k * 0.45, type: "spring", stiffness: 320, damping: 16 }}
          style={centered}
        >
          <rect x={10 + (k % 2) * 30} y={40 + k * 88} width={260} height={64} rx={22} fill="var(--c-accent-soft)" stroke="var(--c-accent)" strokeWidth={3} />
          <text x={140 + (k % 2) * 30} y={73 + k * 88} textAnchor="middle" dominantBaseline="central" fill="var(--c-ink)" style={{ ...thaiStyle, fontSize: 21 }}>
            {q}
          </text>
        </motion.g>
      ))}
      <motion.text
        x={400}
        y={70}
        textAnchor="middle"
        dominantBaseline="central"
        fill="var(--c-accent)"
        style={{ ...textStyle, fontSize: 90, ...centered }}
        animate={{ rotate: [-10, 10, -10] }}
        transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
      >
        ?
      </motion.text>
    </>
  );
}

/* ---------- 3: add or cut slides ---------- */

function MiniSlide({ x, y, tone }: { x: number; y: number; tone: "keep" | "add" | "cut" }) {
  const stroke = tone === "add" ? "var(--c-teal)" : tone === "cut" ? "var(--c-bad)" : "var(--c-ink)";
  return (
    <g>
      <rect x={x} y={y} width={130} height={84} rx={10} fill="var(--il-paper)" stroke={stroke} strokeWidth={4} strokeDasharray={tone === "cut" ? "10 8" : undefined} />
      <rect x={x + 14} y={y + 14} width={64} height={12} rx={4} fill={tone === "cut" ? "var(--il-grey-light)" : "var(--c-ink)"} />
      <rect x={x + 14} y={y + 36} width={40} height={34} rx={6} fill={tone === "cut" ? "var(--il-grey-light)" : "var(--c-teal-soft)"} />
      <rect x={x + 64} y={y + 42} width={50} height={8} rx={4} fill="var(--il-grey-light)" />
      <rect x={x + 64} y={y + 58} width={34} height={8} rx={4} fill="var(--il-grey-light)" />
    </g>
  );
}

function Badge({ x, y, tone }: { x: number; y: number; tone: "add" | "cut" }) {
  return (
    <motion.g style={centered} animate={{ scale: [1, 1.2, 1] }} transition={{ duration: 1.2, repeat: Infinity }}>
      <circle cx={x} cy={y} r={22} fill={tone === "add" ? "var(--c-teal)" : "var(--c-bad)"} />
      <text x={x} y={y + 2} textAnchor="middle" dominantBaseline="central" fill="var(--il-paper)" style={{ ...textStyle, fontSize: 34 }}>
        {tone === "add" ? "+" : "−"}
      </text>
    </motion.g>
  );
}

function Revise() {
  return (
    <>
      <MiniSlide x={30} y={60} tone="keep" />
      <motion.g initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4, type: "spring", stiffness: 260, damping: 18 }}>
        <MiniSlide x={190} y={60} tone="add" />
        <Badge x={318} y={62} tone="add" />
      </motion.g>
      <MiniSlide x={350} y={60} tone="keep" />
      <motion.g animate={{ y: [0, 30], opacity: [1, 0.25] }} transition={{ delay: 0.8, duration: 1, repeat: Infinity, repeatType: "reverse", repeatDelay: 0.8 }}>
        <MiniSlide x={110} y={200} tone="cut" />
        <Badge x={238} y={202} tone="cut" />
      </motion.g>
      <text x={110} y={360} textAnchor="middle" dominantBaseline="central" fill="var(--c-teal)" style={{ ...thaiStyle, fontSize: 22 }}>
        + เพิ่มสไลด์อธิบาย
      </text>
      <text x={360} y={360} textAnchor="middle" dominantBaseline="central" fill="var(--c-bad)" style={{ ...thaiStyle, fontSize: 22 }}>
        − ตัดที่ไม่จำเป็น
      </text>
    </>
  );
}

/** A small round avatar of the pretend audience member, for a persona card. */
export function PersonaAvatar() {
  return (
    <svg viewBox="-130 90 260 260" className="ds-illustration" style={{ width: 120, height: 120 }} role="img" aria-label="ผู้ฟังจำลอง">
      <defs>
        <clipPath id="persona-avatar-clip">
          <circle cx={0} cy={220} r={128} />
        </clipPath>
      </defs>
      <circle cx={0} cy={220} r={128} fill="var(--c-teal-soft)" />
      <g clipPath="url(#persona-avatar-clip)">
        <Character cx={0} y={0} scale={1} dir={1} hair="short" sweater="var(--il-grey)" sweaterShade="var(--il-grey-shade)" talking={false} hop={0} bobDelay={0} />
      </g>
    </svg>
  );
}
