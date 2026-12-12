import { useEffect, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { fadeUp, spring } from "../motion";

const TONES = ["teal", "accent", "plain"] as const;

/**
 * Class answer board: the teacher types what students say, presses Enter, and
 * each answer pops up as a sticky note. Click a note to remove it.
 * Answers are saved in the browser (per `id`), so a refresh keeps them.
 */
export function IdeaBoard({
  id,
  placeholder = "พิมพ์คำตอบของเพื่อน ๆ แล้วกด Enter",
  empty = "ยังไม่มีคำตอบ ลองถามเพื่อน ๆ ดู 🙋",
}: {
  id: string;
  placeholder?: string;
  empty?: string;
}) {
  const key = `ideaboard:${id}`;
  const [notes, setNotes] = useState<{ id: number; text: string }[]>(() => {
    try {
      return JSON.parse(localStorage.getItem(key) ?? "[]");
    } catch {
      return [];
    }
  });
  const [draft, setDraft] = useState("");

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(notes));
  }, [key, notes]);

  const add = (e: FormEvent) => {
    e.preventDefault();
    const text = draft.trim();
    if (!text) return;
    setNotes((n) => [...n, { id: Date.now(), text }]);
    setDraft("");
  };

  return (
    <motion.div className="ds-board" variants={fadeUp}>
      <form className="ds-board-form" onSubmit={add}>
        <input
          className="ds-board-input"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder={placeholder}
          aria-label={placeholder}
        />
        {notes.length > 0 && (
          <button type="button" className="ds-board-clear" onClick={() => setNotes([])}>
            ล้างทั้งหมด
          </button>
        )}
      </form>

      <div className="ds-notes">
        <AnimatePresence>
          {notes.length === 0 && (
            <motion.p key="empty" className="ds-hint" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              {empty}
            </motion.p>
          )}
          {notes.map((note, i) => (
            <motion.button
              key={note.id}
              layout
              className="ds-note"
              data-tone={TONES[i % TONES.length]}
              title="กดเพื่อลบ"
              initial={{ opacity: 0, scale: 0.3, rotate: -20 }}
              animate={{ opacity: 1, scale: 1, rotate: ((i % 3) - 1) * 3 }}
              exit={{ opacity: 0, scale: 0.3 }}
              whileHover={{ scale: 1.08, rotate: 0 }}
              transition={spring}
              onClick={() => setNotes((n) => n.filter((x) => x.id !== note.id))}
            >
              {note.text}
            </motion.button>
          ))}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
