import { motion } from "motion/react";

/** Cute flat elephant: flaps its ear and swings its trunk. */
export function Elephant({ height = 300 }: { height?: number }) {
  return (
    <svg viewBox="0 0 420 330" style={{ height, width: "auto", overflow: "visible" }} role="img" aria-label="ช้าง">
      {/* back legs + tail */}
      <rect x={96} y={196} width={36} height={96} rx={14} fill="var(--il-grey-shade)" />
      <rect x={150} y={204} width={36} height={90} rx={14} fill="var(--il-grey-shade)" />
      <motion.path
        d="M66 168 q-26 12 -18 44"
        fill="none"
        stroke="var(--il-grey-shade)"
        strokeWidth={8}
        strokeLinecap="round"
        style={{ transformBox: "fill-box", originX: 1, originY: 0 }}
        animate={{ rotate: [0, 14, 0] }}
        transition={{ duration: 1.2, repeat: Infinity }}
      />
      {/* body */}
      <ellipse cx={170} cy={172} rx={112} ry={82} fill="var(--il-grey)" />
      {/* front legs */}
      <rect x={210} y={206} width={38} height={96} rx={14} fill="var(--il-grey)" />
      <rect x={256} y={200} width={38} height={102} rx={14} fill="var(--il-grey)" />
      {/* trunk */}
      <motion.path
        d="M348 160 C372 196 360 244 392 256"
        fill="none"
        stroke="var(--il-grey)"
        strokeWidth={30}
        strokeLinecap="round"
        style={{ transformBox: "fill-box", originX: 0, originY: 0 }}
        animate={{ rotate: [0, -10, 4, 0] }}
        transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
      />
      {/* head */}
      <circle cx={300} cy={136} r={66} fill="var(--il-grey)" />
      {/* tusk */}
      <path d="M326 188 q18 22 40 12" fill="none" stroke="var(--il-paper)" strokeWidth={10} strokeLinecap="round" />
      {/* ear */}
      <motion.ellipse
        cx={252}
        cy={142}
        rx={48}
        ry={62}
        fill="var(--il-grey-light)"
        stroke="var(--il-grey-shade)"
        strokeWidth={4}
        style={{ transformBox: "fill-box", originX: 0.9, originY: 0.5 }}
        animate={{ rotate: [0, -12, 0] }}
        transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
      />
      {/* face */}
      <circle cx={320} cy={120} r={7} fill="var(--c-ink)" />
      <ellipse cx={334} cy={146} rx={12} ry={7} fill="var(--il-blush)" opacity={0.6} />
    </svg>
  );
}
