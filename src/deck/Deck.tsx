import { useCallback, useEffect, useLayoutEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import type { SlideDef } from "./types";

const STAGE_W = 1920;
const STAGE_H = 1080;

function toggleFullscreen() {
  if (document.fullscreenElement) void document.exitFullscreen();
  else void document.documentElement.requestFullscreen();
}

function FullscreenIcon({ exit }: { exit: boolean }) {
  // four corner brackets: pointing out = enter, pointing in = exit
  const d = exit
    ? "M9 3v6H3 M15 3v6h6 M9 21v-6H3 M15 21v-6h6"
    : "M3 9V3h6 M21 9V3h-6 M3 15v6h6 M21 15v6h-6";
  return (
    <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d={d} />
    </svg>
  );
}

function readHashIndex(count: number): number {
  const n = Number.parseInt(window.location.hash.replace("#", ""), 10);
  return Number.isFinite(n) && n >= 1 && n <= count ? n - 1 : 0;
}

/** Keeps the 16:9 stage as large as possible inside the window. */
function useStageScale(): number {
  const [scale, setScale] = useState(1);
  useLayoutEffect(() => {
    const update = () =>
      setScale(Math.min(window.innerWidth / STAGE_W, window.innerHeight / STAGE_H));
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);
  return scale;
}

export function Deck({ slides }: { slides: SlideDef[] }) {
  const [index, setIndex] = useState(() => readHashIndex(slides.length));
  const [direction, setDirection] = useState(1);
  const scale = useStageScale();

  const goTo = useCallback(
    (target: number) => {
      const clamped = Math.max(0, Math.min(slides.length - 1, target));
      if (clamped === index) return;
      setDirection(clamped > index ? 1 : -1);
      setIndex(clamped);
    },
    [slides.length, index],
  );
  const next = useCallback(() => goTo(index + 1), [goTo, index]);
  const prev = useCallback(() => goTo(index - 1), [goTo, index]);

  // Keep the URL in sync so a refresh stays on the same slide (#3 = slide 3).
  useEffect(() => {
    window.history.replaceState(null, "", `#${index + 1}`);
  }, [index]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      switch (e.key) {
        case "ArrowRight":
        case "PageDown":
        case " ":
          e.preventDefault();
          next();
          break;
        case "ArrowLeft":
        case "PageUp":
          e.preventDefault();
          prev();
          break;
        case "Home":
          goTo(0);
          break;
        case "End":
          goTo(slides.length - 1);
          break;
        case "f":
        case "F":
          toggleFullscreen();
          break;
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [next, prev, goTo, slides.length]);

  // Fullscreen: track the real state (Esc also leaves fullscreen).
  const [isFullscreen, setIsFullscreen] = useState(false);
  useEffect(() => {
    const onChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener("fullscreenchange", onChange);
    return () => document.removeEventListener("fullscreenchange", onChange);
  }, []);

  // While presenting fullscreen, hide the controls and cursor when the mouse is still.
  const [idle, setIdle] = useState(false);
  useEffect(() => {
    let t = 0;
    const wake = () => {
      setIdle(false);
      window.clearTimeout(t);
      t = window.setTimeout(() => setIdle(true), 2500);
    };
    wake();
    window.addEventListener("mousemove", wake);
    window.addEventListener("mousedown", wake);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener("mousemove", wake);
      window.removeEventListener("mousedown", wake);
    };
  }, []);
  const hideChrome = isFullscreen && idle;

  const Current = slides[index].component;

  return (
    <div className="viewport" data-hide-chrome={hideChrome || undefined}>
      <div style={{ width: STAGE_W * scale, height: STAGE_H * scale }}>
      <div
        className="stage"
        style={{
          width: STAGE_W,
          height: STAGE_H,
          transform: `scale(${scale})`,
          transformOrigin: "top left",
        }}
      >
        <AnimatePresence mode="wait" custom={direction}>
          <motion.section
            key={slides[index].id}
            className="slide"
            custom={direction}
            initial={{ opacity: 0, x: direction * 80 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: direction * -80 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <Current next={next} prev={prev} />
          </motion.section>
        </AnimatePresence>

        <div className="deck-footer">
          <button
            className="deck-fs"
            onClick={toggleFullscreen}
            aria-label={isFullscreen ? "ออกจากโหมดเต็มจอ" : "โหมดเต็มจอ"}
            title={isFullscreen ? "ออกจากโหมดเต็มจอ (F หรือ Esc)" : "โหมดเต็มจอ (F)"}
          >
            <FullscreenIcon exit={isFullscreen} />
          </button>
          <span title={slides[index].title}>
            {index + 1} / {slides.length}
          </span>
        </div>
        <motion.div
          className="deck-progress"
          animate={{ scaleX: (index + 1) / slides.length }}
          transition={{ type: "spring", stiffness: 120, damping: 20 }}
        />
      </div>
      </div>
    </div>
  );
}
