import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { fadeUp, stagger } from "../motion";
import { ActionButton } from "../components/Interactive";
import { Character, centered } from "./Character";

/**
 * Communication model: ผู้ส่งสาร → สาร → สื่อ → ผู้รับสาร, with feedback back.
 * Press "ส่งสาร" (or click the sender): an envelope travels to the receiver,
 * the receiver hops, then a feedback heart flies back along the arc.
 */

// Feedback arc: quadratic curve from receiver to sender.
const ARC = { from: [1210, 270], ctrl: [700, -60], to: [190, 270] } as const;
const arcPoint = (t: number) => {
  const u = 1 - t;
  return [
    u * u * ARC.from[0] + 2 * u * t * ARC.ctrl[0] + t * t * ARC.to[0],
    u * u * ARC.from[1] + 2 * u * t * ARC.ctrl[1] + t * t * ARC.to[1],
  ];
};
const ARC_PTS = Array.from({ length: 21 }, (_, i) => arcPoint(i / 20));

const SEND_S = 1.6;
const BACK_S = 1.4;

export function CommModel() {
  const [run, setRun] = useState(0);
  const [hopSender, setHopSender] = useState(0);
  const [hopReceiver, setHopReceiver] = useState(0);
  const timers = useRef<number[]>([]);

  useEffect(() => () => timers.current.forEach(window.clearTimeout), []);

  const send = () => {
    timers.current.forEach(window.clearTimeout);
    setRun((r) => r + 1);
    setHopSender((h) => h + 1);
    timers.current = [
      window.setTimeout(() => setHopReceiver((h) => h + 1), SEND_S * 1000),
      window.setTimeout(() => setHopSender((h) => h + 1), (SEND_S + 0.2 + BACK_S) * 1000),
    ];
  };

  const label = { fontFamily: "var(--f-text)", fontWeight: 700, fontSize: 38, fill: "var(--c-ink)" } as const;

  return (
    <motion.div variants={stagger(0, 0.1)} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 24 }}>
      <motion.svg viewBox="0 -20 1400 680" className="ds-illustration" style={{ height: 560, width: "auto" }} variants={fadeUp} role="img" aria-label="แบบจำลองการสื่อสาร ผู้ส่งสาร สาร สื่อ ผู้รับสาร และปฏิกิริยาตอบกลับ">
        <defs>
          <marker id="cm-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
            <path d="M0 0 L10 5 L0 10 Z" fill="var(--c-ink)" />
          </marker>
          <marker id="cm-arrow-teal" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="4" markerHeight="4" orient="auto-start-reverse">
            <path d="M0 0 L10 5 L0 10 Z" fill="var(--c-teal)" />
          </marker>
        </defs>

        {/* feedback arc */}
        <path
          d={`M${ARC.from[0]} ${ARC.from[1]} Q${ARC.ctrl[0]} ${ARC.ctrl[1]} ${ARC.to[0] + 14} ${ARC.to[1] - 8}`}
          fill="none"
          stroke="var(--c-teal)"
          strokeWidth={8}
          strokeLinecap="round"
          markerEnd="url(#cm-arrow-teal)"
        />
        <text x={700} y={70} textAnchor="middle" style={{ ...label, fill: "var(--c-teal)" }}>
          ปฏิกิริยาตอบกลับ (Feedback)
        </text>

        {/* people */}
        <Character cx={190} y={180} scale={0.75} dir={1} hair="short" sweater="var(--c-accent)" sweaterShade="var(--il-accent-shade)" talking={false} hop={hopSender} bobDelay={0} onClick={send} />
        <Character cx={1210} y={180} scale={0.75} dir={-1} hair="bun" sweater="var(--c-teal)" sweaterShade="var(--il-teal-shade)" talking={false} hop={hopReceiver} bobDelay={0.8} />
        <text x={190} y={640} textAnchor="middle" style={label}>ผู้ส่งสาร</text>
        <text x={1210} y={640} textAnchor="middle" style={label}>ผู้รับสาร</text>

        {/* arrows along the middle */}
        {[
          [340, 470],
          [600, 720],
          [880, 1040],
        ].map(([a, b]) => (
          <line key={a} x1={a} y1={430} x2={b} y2={430} stroke="var(--c-ink)" strokeWidth={6} markerEnd="url(#cm-arrow)" />
        ))}

        {/* สาร: a document */}
        <g transform="translate(535 430)">
          <rect x={-46} y={-58} width={92} height={116} rx={12} fill="var(--il-paper)" stroke="var(--c-ink)" strokeWidth={5} />
          <rect x={-10} y={-40} width={20} height={44} rx={6} fill="var(--c-accent)" />
          <circle cx={0} cy={22} r={8} fill="var(--c-accent)" />
        </g>
        <text x={535} y={540} textAnchor="middle" style={label}>สาร</text>

        {/* สื่อ: an antenna with signal waves */}
        <g transform="translate(800 430)">
          <line x1={0} y1={58} x2={0} y2={-20} stroke="var(--c-ink)" strokeWidth={8} strokeLinecap="round" />
          <circle cx={0} cy={-30} r={14} fill="var(--c-teal)" />
          {[1, 2].map((i) => (
            <motion.g key={i} animate={{ opacity: [0.2, 1, 0.2] }} transition={{ duration: 1.4, repeat: Infinity, delay: i * 0.3 }}>
              <path d={`M${-26 * i} ${-30 - 22 * i} A${34 * i} ${34 * i} 0 0 0 ${-26 * i} ${-30 + 22 * i}`} fill="none" stroke="var(--c-teal)" strokeWidth={6} strokeLinecap="round" />
              <path d={`M${26 * i} ${-30 - 22 * i} A${34 * i} ${34 * i} 0 0 1 ${26 * i} ${-30 + 22 * i}`} fill="none" stroke="var(--c-teal)" strokeWidth={6} strokeLinecap="round" />
            </motion.g>
          ))}
        </g>
        <text x={800} y={540} textAnchor="middle" style={label}>สื่อ</text>

        {/* noise: lightning that flickers */}
        <motion.path
          d="M842 250 L812 316 L838 316 L816 372 L870 296 L842 296 L862 250 Z"
          fill="var(--il-yellow)"
          style={centered}
          animate={{ opacity: [1, 0.4, 1, 1], rotate: [0, -6, 4, 0] }}
          transition={{ duration: 1.8, repeat: Infinity }}
        />
        <text x={900} y={300} style={{ ...label, fontSize: 26, fontWeight: 600, fill: "var(--c-ink-soft)" }}>สิ่งรบกวน</text>

        {/* travelling message + feedback heart */}
        {run > 0 && (
          <g key={run}>
            <motion.g
              initial={{ x: 300, y: 430, opacity: 0 }}
              animate={{ x: [300, 1080], opacity: [0, 1, 1, 0] }}
              transition={{ duration: SEND_S, ease: "easeInOut", opacity: { duration: SEND_S, times: [0, 0.1, 0.85, 1] } }}
            >
              <rect x={-26} y={-18} width={52} height={36} rx={6} fill="var(--c-accent)" />
              <path d="M-24 -14 L0 4 L24 -14" fill="none" stroke="var(--il-paper)" strokeWidth={4} />
            </motion.g>
            <motion.text
              textAnchor="middle"
              dominantBaseline="central"
              style={{ fontSize: 44 }}
              initial={{ x: ARC_PTS[0][0], y: ARC_PTS[0][1], opacity: 0 }}
              animate={{ x: ARC_PTS.map((p) => p[0]), y: ARC_PTS.map((p) => p[1]), opacity: [0, 1, 1, 0] }}
              transition={{
                delay: SEND_S + 0.2,
                duration: BACK_S,
                ease: "easeInOut",
                opacity: { delay: SEND_S + 0.2, duration: BACK_S, times: [0, 0.1, 0.85, 1] },
              }}
            >
              💬
            </motion.text>
          </g>
        )}
      </motion.svg>
      <ActionButton onClick={send}>ส่งสาร ✉️</ActionButton>
    </motion.div>
  );
}
