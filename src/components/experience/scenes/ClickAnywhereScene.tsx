import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { InkButton } from "../ui";

interface Note {
  id: number;
  x: number;
  y: number;
  rot: number;
  text: string;
}

const LINES = [
  "I've been rehearsing this.",
  "I was wrong. Fully.",
  "I miss the small things — your laugh at bad jokes.",
  "I'm sorry for the version of me that hurt you.",
  "This is not an excuse. It's a beginning.",
  "You mattered then. You matter now.",
  "I kept the receipts of every kindness you gave me.",
  "I owe you softness. Not more noise.",
];

export function ClickAnywhereScene({ onDone }: { onDone: () => void }) {
  const [notes, setNotes] = useState<Note[]>([]);
  const canFinish = notes.length >= 4;

  const drop = (e: React.MouseEvent) => {
    if (notes.length >= LINES.length) return;
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    setNotes((prev) => [
      ...prev,
      {
        id: Date.now() + Math.random(),
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        rot: (Math.random() - 0.5) * 10,
        text: LINES[prev.length % LINES.length],
      },
    ]);
  };

  return (
    <div
      onClick={drop}
      className="relative flex min-h-dvh w-full cursor-crosshair select-none items-center justify-center overflow-hidden px-6"
    >
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: notes.length ? 0.35 : 1 }}
        transition={{ duration: 0.8 }}
        className="pointer-events-none z-10 max-w-xl text-center"
      >
        <p className="mb-3 text-[11px] uppercase tracking-[0.4em] text-ink-soft">Instruction</p>
        <h2 className="font-serif text-4xl italic text-ink sm:text-5xl">
          Click anywhere to uncover a note.
        </h2>
        <p className="mt-4 text-base text-ink-soft">
          Some things were folded up and hidden here for a long time.
        </p>
      </motion.div>

      <AnimatePresence>
        {notes.map((n) => (
          <motion.div
            key={n.id}
            initial={{ opacity: 0, scale: 0.4, rotate: 0, y: -10 }}
            animate={{ opacity: 1, scale: 1, rotate: n.rot, y: 0 }}
            exit={{ opacity: 0, scale: 0.6 }}
            transition={{ type: "spring", stiffness: 260, damping: 22 }}
            style={{ left: n.x, top: n.y }}
            className="paper-surface absolute z-20 max-w-[220px] -translate-x-1/2 -translate-y-1/2 rounded-md px-4 py-3 shadow-lg"
          >
            <div className="font-hand handwritten text-lg leading-snug">{n.text}</div>
          </motion.div>
        ))}
      </AnimatePresence>

      <div className="pointer-events-none absolute inset-x-0 bottom-20 z-30 flex justify-center">
        <motion.div
          animate={{ opacity: canFinish ? 1 : 0.6 }}
          className="pointer-events-auto flex items-center gap-4"
        >
          <span className="font-mono text-[11px] uppercase tracking-[0.28em] text-ink-soft">
            {notes.length} / {LINES.length} uncovered
          </span>
          <InkButton onClick={onDone} disabled={!canFinish} variant="outline">
            Continue →
          </InkButton>
        </motion.div>
      </div>
    </div>
  );
}
