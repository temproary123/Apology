import { motion, AnimatePresence } from "motion/react";
import { useState } from "react";
import { InkButton } from "../ui";

export function EnvelopeScene({ onDone }: { onDone: () => void }) {
  const [opened, setOpened] = useState(false);
  const [unfolded, setUnfolded] = useState(false);

  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-3xl flex-col items-center justify-center px-6 py-24">
      <div className="text-center">
        <p className="text-[11px] uppercase tracking-[0.4em] text-ink-soft">Chapter VII</p>
        <h2 className="mt-2 font-serif text-3xl italic text-ink sm:text-4xl">The envelope</h2>
      </div>

      <div className="relative mt-14 h-[420px] w-full max-w-xl [perspective:1600px]">
        <motion.button
          onClick={() => !opened && setOpened(true)}
          className="absolute inset-0 mx-auto block cursor-pointer"
          initial={false}
          animate={{ y: opened ? -20 : 0 }}
          transition={{ duration: 0.6 }}
          aria-label="Open envelope"
        >
          <div className="relative mx-auto h-full w-full">
            {/* body */}
            <div
              className="absolute inset-x-4 bottom-0 top-16 rounded-b-md"
              style={{
                background: "linear-gradient(180deg, oklch(0.9 0.04 75), oklch(0.82 0.06 65))",
                boxShadow: "inset 0 0 30px oklch(0.5 0.06 50 / 0.25), 0 30px 60px -30px oklch(0.3 0.05 40 / 0.6)",
              }}
            />
            {/* front V */}
            <div
              className="absolute inset-x-4 top-16 h-56"
              style={{
                background:
                  "linear-gradient(180deg, oklch(0.88 0.05 70), oklch(0.78 0.07 60))",
                clipPath: "polygon(0 0, 100% 0, 50% 90%)",
                opacity: 0.55,
              }}
            />
            {/* letter peeking / unfolding */}
            <AnimatePresence>
              {opened && (
                <motion.div
                  key="letter"
                  initial={{ y: 40, opacity: 0, rotateX: -20 }}
                  animate={{ y: unfolded ? -140 : -20, opacity: 1, rotateX: unfolded ? 0 : -6 }}
                  transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                  onAnimationComplete={() => !unfolded && setUnfolded(true)}
                  className="paper-surface absolute inset-x-8 top-24 rounded-md p-6 text-center"
                  style={{ transformOrigin: "top center" }}
                >
                  <div className="font-mono text-[10px] uppercase tracking-[0.28em] text-ink-soft">
                    Enclosed
                  </div>
                  <div className="mt-2 font-serif text-2xl italic text-ink">
                    Every word I should've said sooner.
                  </div>
                  <div className="mt-3 text-sm text-ink-soft">
                    Unfold when you're ready — no rush.
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
            {/* flap */}
            <motion.div
              className="absolute inset-x-4 top-16 h-40 origin-top"
              style={{
                background:
                  "linear-gradient(180deg, oklch(0.86 0.05 70), oklch(0.72 0.08 55))",
                clipPath: "polygon(0 0, 100% 0, 50% 100%)",
                transformStyle: "preserve-3d",
                zIndex: opened ? 5 : 20,
              }}
              animate={{ rotateX: opened ? -170 : 0 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            />
            <div className="absolute left-1/2 top-[190px] -translate-x-1/2">
              <motion.div
                animate={{ scale: opened ? 0 : 1 }}
                transition={{ duration: 0.4 }}
                className="h-10 w-10 rounded-full bg-stamp/90 shadow-md"
              />
            </div>
            {!opened && (
              <div className="absolute inset-x-0 -bottom-8 text-center font-mono text-[11px] uppercase tracking-[0.28em] text-ink-soft">
                click to open
              </div>
            )}
          </div>
        </motion.button>
      </div>

      <div className="mt-12">
        <InkButton onClick={onDone} disabled={!unfolded}>
          {unfolded ? "Read on →" : "Waiting…"}
        </InkButton>
      </div>
    </div>
  );
}
