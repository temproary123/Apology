import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { InkButton } from "../ui";

const LINES = [
  "Breathe.",
  "Clam your mind.",
  "Hurting you was not intentional.",
  "I should have mailed you earlier.",
];

export function ReflectionScene({ onDone }: { onDone: () => void }) {
  const [shown, setShown] = useState(0);
  useEffect(() => {
    if (shown >= LINES.length) return;
    const t = setTimeout(() => setShown((s) => s + 1), 1400);
    return () => clearTimeout(t);
  }, [shown]);

  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-3xl flex-col items-center justify-center px-6 py-24 text-center">
      <p className="text-[11px] uppercase tracking-[0.4em] text-ink-soft">Chapter VIII</p>
      <h2 className="mt-2 font-serif text-3xl italic text-ink sm:text-4xl">A pause.</h2>

      <div className="mt-16 space-y-4">
        {LINES.map((l, i) => (
          <motion.p
            key={l}
            initial={{ opacity: 0, y: 12, filter: "blur(6px)" }}
            animate={
              i < shown
                ? { opacity: 1, y: 0, filter: "blur(0px)" }
                : { opacity: 0, y: 12, filter: "blur(6px)" }
            }
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            className="font-serif text-3xl italic leading-relaxed text-ink sm:text-4xl"
          >
            {l}
          </motion.p>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: shown >= LINES.length ? 1 : 0 }}
        transition={{ duration: 1 }}
        className="mt-16"
      >
        <InkButton onClick={onDone}>Turn the last page →</InkButton>
      </motion.div>
    </div>
  );
}
