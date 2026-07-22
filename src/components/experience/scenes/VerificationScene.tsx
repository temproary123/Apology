import { motion, AnimatePresence } from "motion/react";
import { useState } from "react";
import { InkButton } from "../ui";

const PASSWORDS = ["thankyou",'forgive','I am here for you', "sorry"];

export function VerificationScene({ onDone }: { onDone: () => void }) {
  const [value, setValue] = useState("");
  const [verified, setVerified] = useState(false);
  const [wrong, setWrong] = useState(false);
  const [tries, setTries] = useState(0);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const v = value.trim().toLowerCase();
    if (PASSWORDS.includes(v)) {
      setVerified(true);
      setTimeout(onDone, 1600);
    } else {
      setWrong(true);
      setTries((t) => t + 1);
      setTimeout(() => setWrong(false), 900);
    }
  };

  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-2xl flex-col items-center justify-center px-6 py-24">
      <div className="text-center">
        <p className="text-[11px] uppercase tracking-[0.4em] text-ink-soft">Chapter V</p>
        <h2 className="mt-2 font-serif text-3xl italic text-ink sm:text-4xl">Verification</h2>
        <p className="mt-3 max-w-md text-ink-soft text-[20px]">
          <span className="font-bold mr-2 text-[20px]">Hint:-</span>A single word — I should have said to you earlier!
        </p>
      </div>

      <motion.form
        onSubmit={submit}
        animate={wrong ? { x: [0, -8, 8, -6, 6, -2, 0] } : { x: 0 }}
        transition={{ duration: 0.5 }}
        className="paper-surface relative mt-10 w-full rounded-2xl p-8"
      >
        <label className="font-mono text-[10px] uppercase tracking-[0.28em] text-ink-soft">
          Password
        </label>
        <div className="mt-3 flex items-center gap-3 border-b border-ink/40 pb-3">
          <input
            autoFocus
            value={value}
            onChange={(e) => setValue(e.target.value)}
            disabled={verified}
            placeholder="type here…"
            className="w-full bg-transparent font-hand handwritten text-3xl italic outline-none placeholder:text-ink-soft/50"
          />
          <InkButton type="submit" disabled={!value || verified}>
            Verify
          </InkButton>
        </div>

        <div className="mt-3 flex min-h-6 items-center justify-between text-sm">
          <AnimatePresence>
            {wrong && (
              <motion.span
                key={tries}
                initial={{ opacity: 0, y: -4, rotate: -2 }}
                animate={{ opacity: 1, y: 0, rotate: -3 }}
                exit={{ opacity: 0 }}
                className="handwritten text-accent"
              >
                — not quite. try another one you know.
              </motion.span>
            )}
          </AnimatePresence>
          {tries >= 2 && !verified && (
            <button
              type="button"
              onClick={onDone}
              className="ml-auto font-mono text-[10px] uppercase tracking-[0.28em] text-ink-soft underline underline-offset-4 hover:text-ink"
            >
              Proceed anyway →
            </button>
          )}
        </div>

        <AnimatePresence>
          {verified && (
            <motion.div
              initial={{ scale: 2, opacity: 0, rotate: -25 }}
              animate={{ scale: 1, opacity: 1, rotate: -14 }}
              transition={{ type: "spring", stiffness: 260, damping: 18 }}
              className="pointer-events-none absolute right-8 top-8 rounded-md border-4 border-stamp px-4 py-2"
              style={{ color: "var(--color-stamp)" }}
            >
              <div className="font-serif text-3xl font-bold uppercase tracking-widest">Verified</div>
              <div className="text-center font-mono text-[10px] uppercase tracking-[0.3em]">
                {new Date().toISOString().slice(0, 10)}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.form>
    </div>
  );
}
