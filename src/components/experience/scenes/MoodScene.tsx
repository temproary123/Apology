import { motion } from "motion/react";
import { MOODS, type Mood } from "../types";
import { InkButton, TiltCard } from "../ui";
import { useState } from "react";

export function MoodScene({ onSelect }: { onSelect: (m: Mood) => void }) {
  const [hovered, setHovered] = useState<Mood | null>(null);
  const [picked, setPicked] = useState<Mood | null>(null);

  return (
    <div className="mx-auto flex min-h-dvh max-w-6xl flex-col items-center justify-center px-6 py-24">
      <motion.p
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="mb-3 text-[11px] uppercase tracking-[0.4em] text-ink-soft"
      >
        Before we begin
      </motion.p>
      <motion.h1
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.1 }}
        className="text-center font-serif text-4xl italic leading-tight text-ink sm:text-5xl md:text-6xl"
      >
        How are you feeling right now ?
      </motion.h1>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.9, delay: 0.35 }}
        className="mt-4 max-w-xl text-center text-base text-xl text-ink-soft"
      >
        There's no wrong answer. Choose whatever feels most honest — the archive will meet you there.
      </motion.p>

      <div className="mt-14 grid w-full grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {MOODS.map((m, i) => {
          const isPicked = picked === m.id;
          return (
            <motion.div
              key={m.id}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 + i * 0.08 }}
              onHoverStart={() => setHovered(m.id)}
              onHoverEnd={() => setHovered(null)}
            >
              <TiltCard strength={6}>
                <motion.button
                  onClick={() => {
                    setPicked(m.id);
                    setTimeout(() => onSelect(m.id), 550);
                  }}
                  whileTap={{ scale: 0.98 }}
                  animate={{
                    scale: isPicked ? 1.04 : 1,
                    boxShadow: isPicked
                      ? "0 30px 70px -20px oklch(0.3 0.05 40 / 0.5)"
                      : "0 18px 40px -22px oklch(0.3 0.05 40 / 0.3)",
                  }}
                  className="paper-surface group relative flex aspect-[3/4] w-full flex-col items-start justify-between overflow-hidden rounded-2xl p-6 text-left"
                >
                  <div className="flex w-full items-center justify-between">
                    <span className="font-serif text-3xl text-accent">{m.glyph}</span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-ink-soft">
                      №{String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <div>
                    <div className="font-serif text-2xl italic text-ink">{m.label}</div>
                    <div className="mt-2 font-hand text-lg text-ink-soft handwritten">"{m.hint}"</div>
                  </div>
                  <motion.div
                    aria-hidden
                    className="pointer-events-none absolute inset-x-4 bottom-3 h-px origin-left bg-ink/40"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: hovered === m.id || isPicked ? 1 : 0 }}
                    transition={{ duration: 0.5 }}
                  />
                </motion.button>
              </TiltCard>
            </motion.div>
          );
        })}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1, duration: 0.8 }}
        className="mt-14 text-center"
      >
        <InkButton variant="ghost" onClick={() => onSelect("curious")}>
          I'd rather not say · continue
        </InkButton>
      </motion.div>
    </div>
  );
}
