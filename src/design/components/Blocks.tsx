import { useState, type CSSProperties, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import { fadeUp, hoverLift, popIn, spring, stagger } from "../motion";

type Tone = "default" | "accent" | "teal" | "bad" | "solid";

/** Inline emphasis inside any text. Teal by default; wiggles on hover. */
export function Mark({ children, tone = "teal" }: { children: ReactNode; tone?: "teal" | "accent" | "bad" }) {
  return (
    <motion.span
      className="ds-mark"
      data-tone={tone}
      whileHover={{ scale: 1.15, rotate: -3 }}
      transition={spring}
    >
      {children}
    </motion.span>
  );
}

/** Columns that reveal their children one by one. */
export function Grid({
  cols = 3,
  gap = "var(--s-5)",
  align = "stretch",
  children,
}: {
  cols?: number | string;
  gap?: string;
  align?: CSSProperties["alignItems"];
  children: ReactNode;
}) {
  return (
    <motion.div
      className="ds-grid"
      variants={stagger(0, 0.12)}
      style={{
        gridTemplateColumns: typeof cols === "number" ? `repeat(${cols}, minmax(0, 1fr))` : cols,
        gap,
        alignItems: align,
      }}
    >
      {children}
    </motion.div>
  );
}

/** Box for one idea. `tone` colors it; `onClick` makes it a button with a hover lift. */
export function Card({
  title,
  children,
  tone = "default",
  onClick,
  active,
  media,
}: {
  title?: ReactNode;
  children?: ReactNode;
  /** Picture shown above the title (so pictures line up across a row of cards). */
  media?: ReactNode;
  tone?: Tone;
  onClick?: () => void;
  active?: boolean;
}) {
  const Comp = onClick ? motion.button : motion.div;
  return (
    <Comp
      className="ds-card"
      data-tone={tone}
      data-active={active || undefined}
      variants={fadeUp}
      whileHover={onClick ? hoverLift : undefined}
      whileTap={onClick ? { scale: 0.97 } : undefined}
      onClick={onClick}
    >
      {media}
      {title && <h3 className="ds-card-title">{title}</h3>}
      {children && <div className="ds-card-body">{children}</div>}
    </Comp>
  );
}

/** Big letter / number tile (S C Q A, 1 2 3). */
export function Tile({ children, tone = "teal" }: { children: ReactNode; tone?: "teal" | "solid" | "accent" }) {
  return (
    <motion.div className="ds-tile" data-tone={tone} variants={popIn} whileHover={{ y: -6, rotate: -2 }}>
      {children}
    </motion.div>
  );
}

/**
 * Hide an answer until the teacher clicks. Use for questions, quizzes and the
 * "solution" side of a problem.
 */
export function Reveal({ children, label = "กดเพื่อดูคำตอบ" }: { children: ReactNode; label?: ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <motion.div className="ds-reveal" variants={fadeUp}>
      <AnimatePresence mode="wait" initial={false}>
        {open ? (
          <motion.div
            key="answer"
            className="ds-reveal-answer"
            // Use variant labels (not plain objects) so animated children inside,
            // like <List>, also receive "show" when the answer appears.
            variants={{
              hidden: { opacity: 0, y: 16, scale: 0.96 },
              show: { opacity: 1, y: 0, scale: 1, transition: { ...spring, staggerChildren: 0.08 } },
            }}
            initial="hidden"
            animate="show"
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
          >
            {children}
          </motion.div>
        ) : (
          <motion.button
            key="cover"
            className="ds-reveal-cover"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => setOpen(true)}
          >
            {label}
          </motion.button>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

/**
 * Image in a rounded (or circle) frame, with an optional caption and source link.
 * Without `src`, or while the file is missing, it shows a dashed placeholder,
 * so a slide can be built before the picture is ready.
 */
export function Figure({
  src,
  alt = "",
  caption,
  source,
  height = 640,
  fit = "contain",
  framed = true,
  shape = "rect",
  focus = "center",
  zoom = 1,
}: {
  src?: string;
  alt?: string;
  caption?: ReactNode;
  source?: string;
  height?: number | string;
  fit?: "contain" | "cover";
  framed?: boolean;
  /** "circle" for profile photos: the frame becomes a circle `height` wide. */
  shape?: "rect" | "circle";
  /** Which part of the photo stays in view when it is cropped, e.g. "35% 30%" (x y). */
  focus?: string;
  /** Zoom in and centre the `focus` point (given in %), e.g. 1.7 to fill a circle with a face. */
  zoom?: number;
}) {
  const [missing, setMissing] = useState(false);
  const circle = shape === "circle";
  return (
    <motion.figure className="ds-figure" variants={fadeUp}>
      <motion.div
        className="ds-figure-frame"
        data-framed={framed || undefined}
        data-shape={shape}
        style={circle ? { height, width: height } : { height }}
        whileHover={{ scale: 1.02 }}
        transition={spring}
      >
        {src && !missing ? (
          <img
            src={src}
            alt={alt}
            style={{
              objectFit: circle ? "cover" : fit,
              objectPosition: focus,
              ...zoomStyle(focus, zoom),
            }}
            onError={() => setMissing(true)}
          />
        ) : (
          <span className="ds-figure-placeholder">ใส่รูปตรงนี้</span>
        )}
      </motion.div>
      {(caption || source) && (
        <figcaption>
          {caption && <span className="ds-figure-caption">{caption}</span>}
          {source && <SourceLink href={source} />}
        </figcaption>
      )}
    </motion.figure>
  );
}

/** Enlarge the image and slide it so the focus point sits in the middle, without showing edges. */
function zoomStyle(focus: string, zoom: number): CSSProperties {
  if (zoom <= 1) return {};
  const [fx, fy] = focus.split(" ").map((v) => Number.parseFloat(v));
  if (!Number.isFinite(fx) || !Number.isFinite(fy)) return {};
  const size = zoom * 100;
  const clampPos = (f: number) => Math.min(0, Math.max(100 - size, 50 - (f * size) / 100));
  return {
    position: "absolute",
    width: `${size}%`,
    height: `${size}%`,
    left: `${clampPos(fx)}%`,
    top: `${clampPos(fy)}%`,
  };
}

/** Short, underlined source link. Long URLs show only the domain. */
export function SourceLink({ href, label }: { href: string; label?: string }) {
  let text = label;
  if (!text) {
    try {
      const u = new URL(href);
      text = u.hostname.replace(/^www\./, "") + (u.pathname.length > 1 && u.pathname.length < 30 ? u.pathname : "");
    } catch {
      text = href;
    }
  }
  return (
    <a className="ds-source" href={href} target="_blank" rel="noreferrer">
      ที่มา: {text}
    </a>
  );
}

/** Bullet list that reveals line by line. */
export function List({ items }: { items: ReactNode[] }) {
  return (
    <motion.ul className="ds-list" variants={stagger(0, 0.1)}>
      {items.map((item, i) => (
        <motion.li key={i} variants={fadeUp}>
          {item}
        </motion.li>
      ))}
    </motion.ul>
  );
}

/**
 * Emoji that plays a small animation on hover and click.
 * "wave" swings like a waving hand; "bounce" hops.
 */
export function Emoji({ char, play = "wave", label }: { char: string; play?: "wave" | "bounce"; label?: string }) {
  const [n, setN] = useState(0);
  const anim =
    play === "wave"
      ? { rotate: [0, 22, -10, 22, -6, 0] }
      : { y: [0, -24, 0, -10, 0] };
  return (
    <motion.button
      className="ds-inline-emoji"
      aria-label={label ?? char}
      onClick={() => setN((x) => x + 1)}
      onHoverStart={() => setN((x) => x + 1)}
      whileHover={{ scale: 1.15 }}
    >
      <motion.span
        key={n}
        style={{ display: "inline-block", transformOrigin: play === "wave" ? "70% 80%" : "50% 100%" }}
        initial={n === 0 ? { rotate: 0 } : false}
        animate={anim}
        transition={{ duration: 1, delay: n === 0 ? 0.8 : 0 }}
      >
        {char}
      </motion.span>
    </motion.button>
  );
}

/** Small rounded link with an icon, e.g. GitHub / Medium. Without `href` it is plain text. */
export function LinkChip({ icon, children, href }: { icon?: ReactNode; children: ReactNode; href?: string }) {
  const content = (
    <>
      {icon && <span className="ds-chip-icon">{icon}</span>}
      <span>{children}</span>
    </>
  );
  return href ? (
    <motion.a
      className="ds-chip"
      href={href}
      target="_blank"
      rel="noreferrer"
      variants={fadeUp}
      whileHover={{ y: -4 }}
    >
      {content}
    </motion.a>
  ) : (
    <motion.span className="ds-chip" variants={fadeUp}>
      {content}
    </motion.span>
  );
}

/** Small muted helper line, e.g. "ลองกดดูสิ 👆". */
export function Hint({ children }: { children: ReactNode }) {
  return (
    <motion.p className="ds-hint" variants={fadeUp}>
      {children}
    </motion.p>
  );
}

/**
 * Embedded online video (TikTok, YouTube…) in a rounded frame.
 * `height` sets the size; `ratio` is width / height (TikTok 9:16 by default).
 */
export function VideoEmbed({
  src,
  title,
  height = 720,
  ratio = 9 / 16,
  caption,
}: {
  src: string;
  title: string;
  height?: number;
  ratio?: number;
  caption?: ReactNode;
}) {
  return (
    <motion.figure className="ds-figure ds-video" variants={fadeUp}>
      <div className="ds-video-frame" style={{ height, width: Math.round(height * ratio) }}>
        <iframe
          src={src}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; fullscreen; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        />
      </div>
      {caption && (
        <figcaption>
          <span className="ds-figure-caption">{caption}</span>
        </figcaption>
      )}
    </motion.figure>
  );
}
