import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import { fadeUp, hoverLift, popIn, spring, springBouncy, stagger } from "../motion";

/** Pill button with a text label, for actions on a slide ("ส่งสาร", "ถัดไป"). */
export function ActionButton({ children, onClick }: { children: ReactNode; onClick: () => void }) {
  return (
    <motion.button
      className="ds-action"
      variants={fadeUp}
      whileHover={{ y: -3 }}
      whileTap={{ scale: 0.94 }}
      onClick={onClick}
    >
      {children}
    </motion.button>
  );
}

/** Very large text block in the display font, e.g. "THIS IS YOUR ผู้รับสาร". */
export function Display({ children }: { children: ReactNode }) {
  return (
    <motion.h2 className="ds-display-text" variants={fadeUp}>
      {children}
    </motion.h2>
  );
}

/** Card that is a link: opens the site in a new tab. */
export function LinkCard({
  href,
  title,
  icon,
  children,
}: {
  href: string;
  title: ReactNode;
  icon?: ReactNode;
  children?: ReactNode;
}) {
  let host = href;
  try {
    host = new URL(href).hostname.replace(/^www\./, "");
  } catch {
    /* keep href */
  }
  return (
    <motion.a
      className="ds-card ds-linkcard"
      href={href}
      target="_blank"
      rel="noreferrer"
      variants={fadeUp}
      whileHover={hoverLift}
    >
      <div className="ds-linkcard-head">
        {icon && <span className="ds-linkcard-icon">{icon}</span>}
        <h3 className="ds-card-title">{title}</h3>
        <span className="ds-linkcard-arrow" aria-hidden>
          ↗
        </span>
      </div>
      {children && <div className="ds-card-body">{children}</div>}
      <span className="ds-linkcard-host">{host}</span>
    </motion.a>
  );
}

/**
 * Show a list one item at a time: the teacher clicks "ถัดไป" to reveal the next.
 * After the last item the button restarts.
 */
export function StepList({
  items,
  nextLabel = "ถัดไป",
  onStep,
}: {
  items: ReactNode[];
  nextLabel?: string;
  /** called with the index of the newest visible item (0-based), e.g. to sync a picture */
  onStep?: (step: number) => void;
}) {
  const [shown, setShown] = useState(1);
  const done = shown >= items.length;
  useEffect(() => onStep?.(shown - 1), [shown, onStep]);
  return (
    <motion.div className="ds-steplist" variants={fadeUp}>
      <ul className="ds-list">
        <AnimatePresence initial={false}>
          {items.slice(0, shown).map((item, i) => (
            <motion.li
              key={i}
              initial={{ opacity: 0, x: -24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0 }}
              transition={spring}
            >
              {item}
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
      <motion.button
        className="ds-action"
        whileHover={{ y: -3 }}
        whileTap={{ scale: 0.94 }}
        onClick={() => setShown(done ? 1 : shown + 1)}
      >
        {done ? "↺ เริ่มใหม่" : `${nextLabel} ↓`}
      </motion.button>
    </motion.div>
  );
}

export interface PyramidLevel {
  title: ReactNode;
  sub: ReactNode;
  /** The question this level answers, shown in the row under the pyramid. */
  ask: string;
}

/** Pyramid of stacked bars (top = narrowest). Click a level to highlight its question. */
export function Pyramid({
  levels,
  onSelect,
}: {
  levels: PyramidLevel[];
  /** called with the picked level (or null when unpicked), e.g. to sync a picture */
  onSelect?: (level: number | null) => void;
}) {
  const [active, setActive] = useState<number | null>(null);
  useEffect(() => onSelect?.(active), [active, onSelect]);
  const tones = ["solid", "mid", "soft"];
  return (
    <motion.div className="ds-pyramid" variants={stagger(0, 0.15)}>
      {levels.map((lv, i) => (
        <motion.button
          key={i}
          className="ds-pyramid-level"
          data-tone={tones[i] ?? "soft"}
          data-active={active === i || undefined}
          style={{ width: `${46 + (i * 48) / Math.max(1, levels.length - 1)}%` }}
          variants={popIn}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => setActive(active === i ? null : i)}
        >
          <span className="ds-pyramid-title">{lv.title}</span>
          <span className="ds-pyramid-sub">{lv.sub}</span>
        </motion.button>
      ))}
      <motion.p className="ds-pyramid-asks" variants={fadeUp}>
        {levels.map((lv, i) => (
          <span key={i}>
            {i > 0 && <span className="ds-pyramid-sep"> / </span>}
            <motion.span
              className="ds-pyramid-ask"
              data-active={active === i || undefined}
              animate={{ y: active === i ? -8 : 0 }}
              transition={springBouncy}
            >
              {lv.ask}
            </motion.span>
          </span>
        ))}
      </motion.p>
    </motion.div>
  );
}

export interface ChatMessage {
  from: "user" | "bot";
  text: ReactNode;
}

/**
 * Chat window where messages appear one by one; bot messages "type" first.
 * `manual`: the teacher clicks "ถัดไป" for each message instead of auto-play.
 * `compact`: smaller text, for long messages.
 */
export function ChatMock({
  messages,
  title = "Claude",
  manual = false,
  compact = false,
}: {
  messages: ChatMessage[];
  title?: string;
  manual?: boolean;
  compact?: boolean;
}) {
  const [shown, setShown] = useState(0);
  const [typing, setTyping] = useState(false);
  // in manual mode, how many messages the teacher has asked for
  const [wanted, setWanted] = useState(manual ? 1 : messages.length);

  useEffect(() => {
    if (shown >= Math.min(wanted, messages.length)) return;
    const next = messages[shown];
    if (next.from === "bot") {
      setTyping(true);
      const t = window.setTimeout(() => {
        setTyping(false);
        setShown((s) => s + 1);
      }, manual ? 1100 : 1600);
      return () => window.clearTimeout(t);
    }
    const t = window.setTimeout(() => setShown((s) => s + 1), shown === 0 ? (manual ? 300 : 900) : manual ? 200 : 700);
    return () => window.clearTimeout(t);
  }, [shown, wanted, messages, manual]);

  const done = shown >= messages.length;
  const restart = () => {
    setShown(0);
    setWanted(manual ? 1 : messages.length);
  };

  return (
    <motion.div className="ds-chat" data-compact={compact || undefined} variants={fadeUp}>
      <div className="ds-chat-bar">
        <span className="ds-chat-dot" />
        <span className="ds-chat-dot" />
        <span className="ds-chat-dot" />
        <span className="ds-chat-title">{title}</span>
      </div>
      <div className="ds-chat-body">
        {messages.slice(0, shown).map((m, i) => (
          <motion.div
            key={i}
            className="ds-chat-msg"
            data-from={m.from}
            initial={{ opacity: 0, y: 16, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={spring}
          >
            {m.text}
          </motion.div>
        ))}
        {typing && (
          <motion.div className="ds-chat-msg" data-from="bot" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <span className="ds-chat-typing">
              {[0, 1, 2].map((i) => (
                <motion.span
                  key={i}
                  animate={{ y: [0, -6, 0] }}
                  transition={{ duration: 0.8, repeat: Infinity, delay: i * 0.15 }}
                />
              ))}
            </span>
          </motion.div>
        )}
      </div>
      {manual && !done ? (
        <button className="ds-chat-replay" data-next onClick={() => !typing && setWanted(shown + 1)}>
          ถัดไป →
        </button>
      ) : (
        <button className="ds-chat-replay" onClick={restart}>
          ↺ เล่นใหม่
        </button>
      )}
    </motion.div>
  );
}

/** Wrap anything: each click makes a word float up from where you clicked. */
export function PopOnClick({ words, sound, children }: { words: string[]; /** audio file played on every click, e.g. "/audio/x.mp3" */ sound?: string; children: ReactNode }) {
  const [pops, setPops] = useState<{ id: number; x: number; y: number; text: string }[]>([]);
  const audio = useRef<HTMLAudioElement | null>(null);
  useEffect(() => {
    if (!sound) return;
    const a = new Audio(sound);
    a.preload = "auto";
    audio.current = a;
    return () => {
      a.pause();
      audio.current = null;
    };
  }, [sound]);
  const onClick = (e: MouseEvent<HTMLDivElement>) => {
    if (audio.current) {
      audio.current.currentTime = 0; // restart on rapid clicks
      void audio.current.play().catch(() => {});
    }
    const r = e.currentTarget.getBoundingClientRect();
    const id = Date.now() + Math.random();
    const text = words[Math.floor(Math.random() * words.length)];
    setPops((p) => [
      ...p,
      { id, text, x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 },
    ]);
    window.setTimeout(() => setPops((p) => p.filter((x) => x.id !== id)), 1200);
  };
  return (
    <motion.div className="ds-pop-wrap" variants={fadeUp} onClick={onClick}>
      {children}
      <AnimatePresence>
        {pops.map((p) => (
          <motion.span
            key={p.id}
            className="ds-pop"
            style={{ left: `${p.x}%`, top: `${p.y}%` }}
            initial={{ opacity: 0, y: 0, scale: 0.5 }}
            animate={{ opacity: [0, 1, 1, 0], y: -120, scale: 1.2 }}
            transition={{ duration: 1.1, ease: "easeOut" }}
          >
            {p.text}
          </motion.span>
        ))}
      </AnimatePresence>
    </motion.div>
  );
}

export interface JourneyStep {
  /** short marker on the track, e.g. "S" */
  tag: ReactNode;
  title: ReactNode;
  text: ReactNode;
  /** picture above the track (an illustration) */
  media?: ReactNode;
}

/**
 * A left-to-right journey revealed one stop at a time. Click "ถัดไป" or any stop to jump there.
 * - layout "row" (default): every stop shows its picture and text; future stops are faded.
 * - layout "focus": one big stage shows only the current stop's picture and text, with a
 *   compact track underneath. Use it beside other content (e.g. a poster).
 */
export function Journey({
  steps,
  nextLabel = "ถัดไป",
  layout = "row",
}: {
  steps: JourneyStep[];
  nextLabel?: string;
  layout?: "row" | "focus";
}) {
  const [shown, setShown] = useState(1);
  const done = shown >= steps.length;
  const focus = layout === "focus";
  const current = steps[shown - 1];
  return (
    <motion.div className="ds-journey" data-layout={layout} variants={fadeUp}>
      {focus && (
        <div className="ds-journey-stage">
          <AnimatePresence mode="wait">
            <motion.div
              key={shown}
              className="ds-journey-stage-inner"
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.25 }}
            >
              <div className="ds-journey-media">{current.media}</div>
              <div className="ds-journey-text">
                <strong>{current.title}</strong>
                <span>{current.text}</span>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      )}
      <div className="ds-journey-steps" style={{ gridTemplateColumns: `repeat(${steps.length}, 1fr)` }}>
        {steps.map((s, i) => {
          const state = i < shown - 1 ? "done" : i === shown - 1 ? "current" : "todo";
          return (
            <button key={i} className="ds-journey-step" data-state={state} onClick={() => setShown(i + 1)} aria-label={focus ? String(s.title) : undefined}>
              {!focus && (
                <motion.div
                  className="ds-journey-media"
                  animate={{ opacity: state === "todo" ? 0.18 : 1, scale: state === "current" ? 1.04 : state === "todo" ? 0.92 : 1 }}
                  transition={spring}
                >
                  {s.media}
                </motion.div>
              )}
              <div className="ds-journey-track">
                <motion.span
                  className="ds-journey-dot"
                  animate={{ scale: state === "current" ? 1.15 : 1 }}
                  transition={springBouncy}
                >
                  {s.tag}
                </motion.span>
              </div>
              {focus ? (
                <span className="ds-journey-label">{s.title}</span>
              ) : (
                <motion.div
                  className="ds-journey-text"
                  animate={{ opacity: state === "todo" ? 0 : 1, y: state === "todo" ? 16 : 0 }}
                  transition={spring}
                >
                  <strong>{s.title}</strong>
                  <span>{s.text}</span>
                </motion.div>
              )}
            </button>
          );
        })}
      </div>
      <motion.button
        className="ds-action"
        whileHover={{ y: -3 }}
        whileTap={{ scale: 0.94 }}
        onClick={() => setShown(done ? 1 : shown + 1)}
      >
        {done ? "↺ เริ่มใหม่" : `${nextLabel} →`}
      </motion.button>
    </motion.div>
  );
}

/**
 * One prompt tip: a picture, the tip, then a vague prompt (❌) next to a clear one (✅).
 * Use `bad` / `good` for real example prompts.
 */
export function PromptTip({
  num,
  title,
  media,
  bad,
  good,
}: {
  num: number;
  title: ReactNode;
  media?: ReactNode;
  bad: ReactNode;
  good: ReactNode;
}) {
  return (
    <motion.div className="ds-tip" variants={fadeUp}>
      {media && <div className="ds-tip-media">{media}</div>}
      <div className="ds-tip-title">
        <span className="ds-tip-num">{num}</span>
        {title}
      </div>
      <div className="ds-tip-example" data-tone="bad">
        <span className="ds-tip-tag">❌ งง</span>
        <span>{bad}</span>
      </div>
      <motion.div className="ds-tip-example" data-tone="good" whileHover={{ scale: 1.02 }} transition={spring}>
        <span className="ds-tip-tag">✅ ชัด</span>
        <span>{good}</span>
      </motion.div>
    </motion.div>
  );
}

/** A tiny 16:9 slide drawn inside a slide, for showing good/bad slide examples. */
export function MockSlide({ title, children, footnote }: { title: ReactNode; children?: ReactNode; footnote?: ReactNode }) {
  return (
    <div className="ds-mock">
      <div className="ds-mock-title">{title}</div>
      <div className="ds-mock-body">{children}</div>
      {footnote && <div className="ds-mock-foot">{footnote}</div>}
    </div>
  );
}

export interface MockBar {
  label?: ReactNode;
  value: number;
  /** text shown at the end of the bar */
  text?: ReactNode;
  tone?: "accent" | "teal" | "grey" | "bad" | "yellow";
}

/** Horizontal bars for a MockSlide. `max` is the full width. Leave labels out to show a "bad" chart. */
export function MockBars({ bars, max, axis }: { bars: MockBar[]; max: number; axis?: ReactNode }) {
  return (
    <div className="ds-mock-bars" data-nolabel={bars.every((b) => b.label == null) || undefined}>
      {bars.map((b, i) => (
        <div key={i} className="ds-mock-bar-row">
          {b.label != null && <span className="ds-mock-bar-label">{b.label}</span>}
          <span className="ds-mock-bar-track">
            <motion.span
              className="ds-mock-bar"
              data-tone={b.tone ?? "teal"}
              initial={{ width: 0 }}
              whileInView={{ width: `${(b.value / max) * 100}%` }}
              transition={{ duration: 0.7, delay: 0.2 + i * 0.12, ease: "easeOut" }}
            />
            {b.text && <span className="ds-mock-bar-text">{b.text}</span>}
          </span>
        </div>
      ))}
      {axis && <div className="ds-mock-axis">{axis}</div>}
    </div>
  );
}

export interface CompareSide {
  slide: ReactNode;
  notes: ReactNode[];
}

/**
 * ❌ bad example next to ✅ good example. The good side starts covered so the
 * class can guess first; click to reveal.
 */
export function Compare({ bad, good, coverLabel = "ลองเดาก่อน แล้วกดดูแบบที่ดี ✨" }: { bad: CompareSide; good: CompareSide; coverLabel?: ReactNode }) {
  const [open, setOpen] = useState(false);
  const side = (tone: "bad" | "good", s: CompareSide) => (
    <div className="ds-compare-side" data-tone={tone}>
      <div className="ds-compare-label">{tone === "bad" ? "❌ แบบไม่ดี" : "✅ แบบที่ดี"}</div>
      {s.slide}
      <ul className="ds-compare-notes">
        {s.notes.map((n, i) => (
          <li key={i}>{n}</li>
        ))}
      </ul>
    </div>
  );
  return (
    <motion.div className="ds-compare" variants={fadeUp}>
      {side("bad", bad)}
      <div className="ds-compare-arrow" aria-hidden>
        →
      </div>
      <div className="ds-compare-good-wrap">
        <AnimatePresence mode="wait" initial={false}>
          {open ? (
            <motion.div key="good" initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={springBouncy}>
              {side("good", good)}
            </motion.div>
          ) : (
            <motion.button
              key="cover"
              className="ds-compare-cover"
              onClick={() => setOpen(true)}
              exit={{ opacity: 0, scale: 0.94 }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
            >
              {coverLabel}
            </motion.button>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

export interface ContextItem {
  icon: ReactNode;
  title: ReactNode;
  /** example answer, shown on the card */
  example: ReactNode;
  /** the line this card adds to the prompt */
  line: ReactNode;
}

/**
 * Cards on the left; each click adds its line to a prompt on the right.
 * When every card is in, a "ready" note appears.
 */
export function ContextBuilder({ items, intro, ready }: { items: ContextItem[]; intro: ReactNode; ready: ReactNode }) {
  const [picked, setPicked] = useState<number[]>([]);
  const toggle = (i: number) => setPicked((p) => (p.includes(i) ? p.filter((x) => x !== i) : [...p, i]));
  const all = picked.length === items.length;
  return (
    <motion.div className="ds-ctx" variants={fadeUp}>
      <div className="ds-ctx-cards">
        {items.map((it, i) => (
          <motion.button
            key={i}
            className="ds-ctx-card"
            data-on={picked.includes(i) || undefined}
            onClick={() => toggle(i)}
            whileHover={{ x: 6 }}
            whileTap={{ scale: 0.98 }}
          >
            <span className="ds-ctx-icon">{it.icon}</span>
            <span className="ds-ctx-text">
              <strong>
                {i + 1}. {it.title}
              </strong>
              <span>{it.example}</span>
            </span>
            <span className="ds-ctx-check">{picked.includes(i) ? "✓" : "+"}</span>
          </motion.button>
        ))}
      </div>
      <div className="ds-ctx-prompt">
        <div className="ds-ctx-prompt-bar">💬 prompt ที่ได้</div>
        <div className="ds-ctx-prompt-body">
          <p className="ds-ctx-intro">{intro}</p>
          <AnimatePresence initial={false}>
            {[...picked]
              .sort((a, b) => a - b)
              .map((i) => (
                <motion.p
                  key={i}
                  className="ds-ctx-line"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={spring}
                >
                  {items[i].line}
                </motion.p>
              ))}
          </AnimatePresence>
          {picked.length === 0 && <p className="ds-ctx-empty">กดการ์ดทางซ้ายทีละใบ 👈</p>}
          <AnimatePresence>
            {all && (
              <motion.p
                className="ds-ctx-ready"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={springBouncy}
              >
                {ready}
              </motion.p>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
}
