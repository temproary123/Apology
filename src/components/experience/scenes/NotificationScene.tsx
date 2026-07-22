import { motion, AnimatePresence } from "motion/react";
import { useEffect, useState } from "react";
import { InkButton } from "../ui";

const NOTES = [
  { app: "Archive", title: "Signal detected", body: "Something's arriving for you." },
  { app: "Memory", title: "Draft merged", body: "Four fragments joined into one letter." },
  { app: "Heart", title: "Weight lifted (0.4kg)", body: "You may feel this in the shoulders." },
  { app: "Post", title: "Envelope sealed", body: "Delivering to your desk shortly." },
];

export function NotificationScene({ onDone }: { onDone: () => void }) {
  const [step, setStep] = useState(0);
  const [merged, setMerged] = useState(false);

  useEffect(() => {
    if (step < NOTES.length) {
      const t = setTimeout(() => setStep((s) => s + 1), 900);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => setMerged(true), 900);
    return () => clearTimeout(t);
  }, [step]);

  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-lg flex-col items-center justify-center px-6 py-24">
      <div className="text-center">
        <p className="text-[11px] uppercase tracking-[0.4em] text-ink-soft">Chapter VI</p>
        <h2 className="mt-2 font-serif text-3xl italic text-ink sm:text-4xl">Signals</h2>
      </div>

      <div className="relative mt-12 h-[420px] w-full">
        <AnimatePresence>
          {!merged &&
            NOTES.slice(0, step).map((n, i) => (
              <motion.div
                key={n.title}
                layout
                initial={{ opacity: 0, y: -30, scale: 0.95 }}
                animate={{
                  opacity: 1,
                  y: i * 14,
                  scale: 1 - (step - 1 - i) * 0.04,
                  x: 0,
                }}
                exit={{ opacity: 0, scale: 0.6 }}
                transition={{ type: "spring", stiffness: 260, damping: 26 }}
                style={{ zIndex: 10 + i }}
                className="paper-surface absolute inset-x-0 mx-auto flex w-full max-w-md items-start gap-3 rounded-2xl px-5 py-4"
              >
                <div className="mt-1 h-8 w-8 shrink-0 rounded-lg bg-ink/85 text-center font-serif text-lg italic leading-8 text-paper">
                  {n.app[0]}
                </div>
                <div className="flex-1">
                  <div className="flex items-baseline justify-between">
                    <div className="font-mono text-[10px] uppercase tracking-[0.28em] text-ink-soft">
                      {n.app}
                    </div>
                    <div className="font-mono text-[10px] text-ink-soft">now</div>
                  </div>
                  <div className="mt-1 font-serif text-lg italic text-ink">{n.title}</div>
                  <div className="text-sm text-ink-soft">{n.body}</div>
                </div>
              </motion.div>
            ))}
        </AnimatePresence>

        <AnimatePresence>
          {merged && (
            <motion.div
              initial={{ opacity: 0, scale: 0.7, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ type: "spring", stiffness: 200, damping: 22 }}
              className="paper-surface absolute inset-0 mx-auto flex max-w-md flex-col items-center justify-center rounded-3xl p-8 text-center"
            >
              <div className="font-mono text-[10px] uppercase tracking-[0.28em] text-ink-soft">
                Consolidated
              </div>
              <div className="mt-3 font-serif text-3xl italic text-ink">One envelope for you.</div>
              <div className="mt-3 text-ink-soft">
                Four signals folded into a single, quiet delivery.
              </div>
              <div className="mt-6">
                <InkButton onClick={onDone}>Open the envelope →</InkButton>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
