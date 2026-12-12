import { motion } from "motion/react";

/**
 * The deck's cartoon person (flat 2D, round head, dot eyes, blush).
 * Drawn around x = 0, from y ≈ 100 (hair) to y = 520 (bottom of the body).
 * Place it with cx / y / scale.
 */

export const centered = { transformBox: "fill-box", transformOrigin: "center" } as const;

export function Character({
  cx,
  dir,
  hair,
  sweater,
  sweaterShade,
  talking,
  hop,
  bobDelay,
  onClick,
  y = 0,
  scale = 1,
}: {
  cx: number;
  dir: 1 | -1;
  hair: "short" | "bun";
  sweater: string;
  sweaterShade: string;
  talking: boolean;
  hop: number;
  bobDelay: number;
  onClick?: () => void;
  y?: number;
  scale?: number;
}) {
  return (
    <g
      transform={`translate(${cx} ${y}) scale(${scale})`}
      style={{ cursor: onClick ? "pointer" : undefined }}
      onClick={onClick}
    >
      {/* gentle idle bob */}
      <motion.g
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: bobDelay }}
      >
        {/* hop when clicked */}
        <motion.g
          key={hop}
          animate={hop ? { y: [0, -34, 0, -10, 0] } : undefined}
          transition={{ duration: 0.6 }}
        >
          {/* body */}
          <path d="M-110 520 C-110 400 -80 340 0 340 C80 340 110 400 110 520 Z" fill={sweater} />
          <path d="M-36 343 Q0 378 36 343" fill="none" stroke={sweaterShade} strokeWidth={6} strokeLinecap="round" />
          <rect x={-16} y={295} width={32} height={52} rx={12} fill="var(--il-skin-shade)" />

          {/* gesturing arm */}
          <motion.g
            style={centered}
            animate={talking ? { rotate: [0, -10 * dir, 6 * dir, 0] } : { rotate: 0 }}
            transition={talking ? { duration: 1, repeat: Infinity } : { duration: 0.3 }}
          >
            <path
              d={`M${60 * dir} 392 L${138 * dir} 332`}
              stroke={sweater}
              strokeWidth={46}
              strokeLinecap="round"
            />
            <circle cx={150 * dir} cy={318} r={25} fill="var(--il-skin)" />
          </motion.g>

          {/* head */}
          <circle cx={-86} cy={238} r={16} fill="var(--il-skin)" />
          <circle cx={86} cy={238} r={16} fill="var(--il-skin)" />
          {hair === "bun" && <circle cx={52} cy={136} r={36} fill="var(--il-hair-warm)" />}
          <circle cx={0} cy={230} r={88} fill="var(--il-skin)" />
          {hair === "short" ? (
            <path
              d="M-92 238 C-104 150 -40 118 10 124 C72 130 108 176 92 238 C84 200 56 176 18 174 C-4 196 -44 206 -92 238 Z"
              fill="var(--il-hair-dark)"
            />
          ) : (
            <path
              d="M-92 240 C-98 160 -45 128 5 130 C60 132 100 170 92 240 C86 206 62 186 30 182 C10 182 -10 192 -26 200 C-52 206 -76 216 -92 240 Z"
              fill="var(--il-hair-warm)"
            />
          )}

          {/* eyes (blink) */}
          {[-30, 30].map((ex) => (
            <motion.ellipse
              key={ex}
              cx={ex}
              cy={246}
              rx={7}
              ry={10}
              fill="var(--c-ink)"
              style={centered}
              animate={{ scaleY: [1, 1, 0.1, 1] }}
              transition={{ duration: 3.6, times: [0, 0.9, 0.95, 1], repeat: Infinity, delay: bobDelay }}
            />
          ))}
          <ellipse cx={-52} cy={274} rx={14} ry={9} fill="var(--il-blush)" opacity={0.55} />
          <ellipse cx={52} cy={274} rx={14} ry={9} fill="var(--il-blush)" opacity={0.55} />

          {/* mouth: smile, or open + moving while talking */}
          {talking ? (
            <motion.ellipse
              cx={0}
              cy={286}
              rx={12}
              fill="var(--c-ink)"
              initial={{ ry: 6 }}
              animate={{ ry: [6, 12, 6] }}
              transition={{ duration: 0.4, repeat: Infinity }}
            />
          ) : (
            <path d="M-16 280 Q0 297 16 280" fill="none" stroke="var(--c-ink)" strokeWidth={5} strokeLinecap="round" />
          )}
        </motion.g>
      </motion.g>
    </g>
  );
}

