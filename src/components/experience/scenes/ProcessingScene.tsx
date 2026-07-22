import { motion, AnimatePresence } from "motion/react";
import { useEffect, useState } from "react";
import { InkButton } from "../ui";

const DOCS = [
  { id: "MEM-001", label: "Our 1st photo together", size: "12KB" },
  { id: "MEM-002", label: "Ending of regular meetup", size: "1.4MB" },
  { id: "MEM-003", label: "Hidden Stair.txt", size: "3KB" },
  { id: "MEM-004", label: "The playlist.song", size: "8KB" },
  { id: "MEM-005", label: "Unexpected meetup", size: "820KB" },
  { id: "MEM-006", label: "Scribble and doodle", size: "62KB" },
];

export function ProcessingScene({ onDone }: { onDone: () => void }) {
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (step >= DOCS.length) return;
    const t = setTimeout(() => setStep((s) => s + 1), 550);
    return () => clearTimeout(t);
  }, [step]);

  const done = step >= DOCS.length;

  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-4xl flex-col items-center justify-center px-6 py-24">
      <div className="text-center">
        <p className="text-[11px] uppercase tracking-[0.4em] text-ink-soft">Chapter IV</p>
        <h2 className="mt-2 font-serif text-3xl italic text-ink sm:text-4xl">Memory Processing</h2>
        <p className="mt-3 text-ink-soft">Indexing memories · assigning weight · filing tenderly.</p>
      </div>

      <div className="mt-10 grid w-full gap-6 lg:grid-cols-[1fr_1.1fr]">
        <div className="paper-surface rounded-2xl p-6">
          <div className="mb-4 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.28em] text-ink-soft">
            <span>Inbox · unsorted</span>
            <span>{Math.max(0, DOCS.length - step)} files</span>
          </div>
          <div className="space-y-2">
            <AnimatePresence>
              {DOCS.slice(step).map((d) => (
                <motion.div
                  key={d.id}
                  layout
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: 60, transition: { duration: 0.5 } }}
                  className="flex items-center justify-between rounded-md border border-border/60 bg-paper/70 px-3 py-2"
                >
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-[10px] text-ink-soft">{d.id}</span>
                    <span className="font-serif italic text-ink">{d.label}</span>
                  </div>
                  <span className="font-mono text-[10px] text-ink-soft">{d.size}</span>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>

        <div className="paper-surface rounded-2xl p-6">
          <div className="mb-4 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.28em] text-ink-soft">
            <span>Archive · filed</span>
            <span>{step} / {DOCS.length}</span>
          </div>
          <div className="space-y-2">
            <AnimatePresence>
              {DOCS.slice(0, step).map((d, i) => (
                <motion.div
                  key={d.id}
                  layout
                  initial={{ opacity: 0, x: -60 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ type: "spring", stiffness: 260, damping: 26 }}
                  className="flex items-center justify-between rounded-md border border-ink/25 bg-ink/[0.04] px-3 py-2"
                >
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-[10px] text-accent">
                      §{String(i + 1).padStart(3, "0")}
                    </span>
                    <span className="font-serif italic text-ink">{d.label}</span>
                  </div>
                  <span className="font-mono text-[10px] text-ink-soft">indexed</span>
                </motion.div>
              ))}
            </AnimatePresence>
            {step === 0 && (
              <div className="rounded-md border border-dashed border-border/70 px-3 py-6 text-center font-serif italic text-ink-soft">
                waiting for files…
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="mt-10">
        <InkButton onClick={onDone} disabled={!done}>
          {done ? "Continue to verification" : "Filing…"} →
        </InkButton>
      </div>
    </div>
  );
}
