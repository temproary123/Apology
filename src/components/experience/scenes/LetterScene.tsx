import { motion, useMotionValue, useSpring } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { InkButton } from "../ui";

const LETTER = [
  "Dear you,",
  "",
  "I owe you the truth without ornament: I was careless with something rare, and I have thought about it every day since.",
  "",
  "You never asked me to be perfect — only present. I confused the two, and I chose the harder-to-carry silence.",
  "",
  "So here is the small, unshowy thing: I'm sorry. Not for the version of the story that flatters me. For all of it.",
  "",
  "Whatever you need next — more space, more words, or none — I'll meet you there.",
  "",
  "Always,",
  "— me",
];

export function LetterScene({ onRestart }: { onRestart: () => void }) {
  const [hold, setHold] = useState(false);
  const progress = useMotionValue(0);
  const smooth = useSpring(progress, { stiffness: 60, damping: 22 });
  const [pct, setPct] = useState(0);
  const rafRef = useRef<number | null>(null);
  const lastRef = useRef<number>(0);

  useEffect(() => {
    const tick = (t: number) => {
      if (!lastRef.current) lastRef.current = t;
      const dt = (t - lastRef.current) / 1000;
      lastRef.current = t;
      const cur = progress.get();
      const target = hold ? Math.min(1, cur + dt / 6) : Math.max(0, cur - dt / 10);
      progress.set(target);
      setPct(target);
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      lastRef.current = 0;
    };
  }, [hold, progress]);

  useEffect(() => {
    return smooth.on("change", () => {});
  }, [smooth]);

  const totalChars = LETTER.join("\n").length;
  const revealed = Math.floor(totalChars * pct);
  const full = LETTER.join("\n");
  const shown = full.slice(0, revealed);
  const done = pct >= 1;

  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-3xl flex-col items-center justify-center px-6 py-24">
      <div className="text-center">
        <p className="text-[11px] uppercase tracking-[0.4em] text-ink-soft">Chapter IX · Final</p>
        <h2 className="mt-2 font-serif text-3xl italic text-ink sm:text-4xl">
          The handwritten letter
        </h2>
        <p className="mt-3 text-ink-soft">Press and hold to write the ink.</p>
      </div>

      <div className="paper-surface relative mt-10 min-h-[420px] w-full whitespace-pre-wrap rounded-2xl p-8 sm:p-12">
        <div className="handwritten text-2xl leading-[1.55] text-ink sm:text-3xl">
          {shown}
          {!done && (
            <span className="ml-0.5 inline-block h-6 w-[3px] translate-y-1 animate-pulse bg-ink" />
          )}
        </div>
        {done && (
          <motion.div
            initial={{ scale: 2, opacity: 0, rotate: -25 }}
            animate={{ scale: 1, opacity: 1, rotate: -12 }}
            transition={{ type: "spring", stiffness: 240, damping: 20 }}
            className="pointer-events-none absolute bottom-8 right-8 rounded-md border-4 border-stamp px-4 py-2"
            style={{ color: "var(--color-stamp)" }}
          >
            <div className="font-serif text-2xl font-bold uppercase tracking-widest">Delivered</div>
          </motion.div>
        )}
      </div>

      <div className="mt-8 flex w-full flex-col items-center gap-4">
        <motion.button
          onPointerDown={() => setHold(true)}
          onPointerUp={() => setHold(false)}
          onPointerLeave={() => setHold(false)}
          onPointerCancel={() => setHold(false)}
          whileTap={{ scale: 0.97 }}
          className="relative w-full max-w-xs overflow-hidden rounded-full border border-ink/40 px-8 py-4 text-center font-mono text-[11px] uppercase tracking-[0.32em] text-ink"
        >
          <motion.span
            className="absolute inset-y-0 left-0 bg-ink"
            style={{ width: `${pct * 100}%` }}
          />
          <span className="relative mix-blend-difference text-paper">
            {done ? "Written · thank you" : hold ? "Writing…" : "Press & hold"}
          </span>
        </motion.button>

        {done && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="flex flex-col items-center gap-3 text-center"
          >
            <p className="handwritten text-xl text-ink-soft">That's the whole of it. Thank you for reading.</p>
            <InkButton variant="outline" onClick={onRestart}>
              Begin again
            </InkButton>
          </motion.div>
        )}
      </div>
    </div>
  );
}
