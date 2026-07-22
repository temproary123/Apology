import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { InkButton } from "../ui";

const MISSIONS = [
  "Locate every unsent message",
  "Cross-reference smiles archived Q3–Q4",
  "Restore inside-jokes from cold storage",
  "Redact excuses. Retain accountability.",
  "Draft one honest sentence, unedited",
  "Assemble apology, hand-stitched",
];

export function MissionScene({ onDone }: { onDone: () => void }) {
  const [done, setDone] = useState<boolean[]>(Array(MISSIONS.length).fill(false));

  useEffect(() => {
    const timers = MISSIONS.map((_, i) =>
      setTimeout(() => {
        setDone((prev) => {
          const next = [...prev];
          next[i] = true;
          return next;
        });
      }, 700 + i * 900),
    );
    return () => timers.forEach(clearTimeout);
  }, []);

  const completed = done.filter(Boolean).length;
  const pct = Math.round((completed / MISSIONS.length) * 100);
  const allDone = completed === MISSIONS.length;

  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-3xl flex-col items-center justify-center px-6 py-24">
      <div className="text-center">
        <p className="text-[11px] uppercase tracking-[0.4em] text-ink-soft">Chapter III</p>
        <h2 className="mt-2 font-serif text-3xl italic text-ink sm:text-4xl">Mission Log</h2>
      </div>

      <div className="paper-surface mt-10 w-full rounded-2xl p-6 sm:p-10">
        <div className="mb-6 flex items-baseline justify-between">
          <span className="font-mono text-[11px] uppercase tracking-[0.28em] text-ink-soft">
            Case №A-0417 · Status
          </span>
          <span className="font-mono text-2xl tabular-nums text-ink">{pct}%</span>
        </div>
        <div className="relative h-1.5 w-full overflow-hidden rounded-full bg-ink/10">
          <motion.div
            className="absolute inset-y-0 left-0 bg-accent"
            animate={{ width: `${pct}%` }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          />
        </div>

        <ul className="mt-8 space-y-2">
          {MISSIONS.map((m, i) => (
            <motion.li
              key={m}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
              className="flex items-center gap-4 rounded-lg border border-border/50 px-4 py-3"
            >
              <motion.span
                className="relative inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-sm border border-ink/40"
                animate={{ backgroundColor: done[i] ? "var(--color-ink)" : "transparent" }}
                transition={{ duration: 0.35 }}
              >
                <motion.svg
                  viewBox="0 0 24 24"
                  className="h-3 w-3"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: done[i] ? 1 : 0 }}
                  transition={{ duration: 0.5 }}
                >
                  <motion.path
                    d="M4 12l5 5L20 6"
                    stroke="var(--color-paper)"
                    strokeWidth={3}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    fill="none"
                  />
                </motion.svg>
              </motion.span>
              <motion.span
                animate={{
                  color: done[i] ? "var(--color-ink-soft)" : "var(--color-ink)",
                  textDecoration: done[i] ? "line-through" : "none",
                }}
                className="font-serif text-lg italic"
              >
                {m}
              </motion.span>
              <span className="ml-auto font-mono text-[10px] uppercase tracking-[0.24em] text-ink-soft">
                {done[i] ? "cleared" : "pending"}
              </span>
            </motion.li>
          ))}
        </ul>

        <div className="mt-8 flex justify-end">
          <InkButton onClick={onDone} disabled={!allDone}>
            {allDone ? "Proceed to archive" : "Working…"} →
          </InkButton>
        </div>
      </div>
    </div>
  );
}
