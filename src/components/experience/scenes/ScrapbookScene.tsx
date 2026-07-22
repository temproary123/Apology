import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { InkButton } from "../ui";

interface Page {
  date: string;
  title: string;
  body: string;
  caption: string;
  gradient: string;
  motif: string;
}

const PAGES: Page[] = [
  {
    date: "Spring · Year One",
    title: "The bus stop, in the rain",
    body: "You said the umbrella was too small. I said we'd share anyway. We got equally wet and laughed the whole way home.",
    caption: "We were terrible at planning.",
    gradient: "linear-gradient(135deg, oklch(0.78 0.08 60), oklch(0.62 0.11 40))",
    motif: "☂",
  },
  {
    date: "Summer · Kitchen light",
    title: "The 2am pasta",
    body: "You cooked. I sat on the counter. The tomato sauce burned a little and you called it 'flavor'. It was the best meal I've ever had.",
    caption: "Nothing was ever burnt with you.",
    gradient: "linear-gradient(135deg, oklch(0.82 0.09 80), oklch(0.7 0.12 50))",
    motif: "✿",
  },
  {
    date: "Autumn · Rooftop",
    title: "The playlist we never named",
    body: "Seventeen songs. No skips. You closed your eyes on the fifth one and I remember thinking: I don't want to look away.",
    caption: "You hummed off-key. I loved it.",
    gradient: "linear-gradient(135deg, oklch(0.74 0.1 45), oklch(0.55 0.14 30))",
    motif: "♪",
  },
  {
    date: "Winter · Last light",
    title: "The morning I got it wrong",
    body: "I chose pride over you. I've replayed that morning enough times to memorize the wallpaper. I'm sorry. Fully.",
    caption: "This is where I owe you.",
    gradient: "linear-gradient(135deg, oklch(0.72 0.06 250), oklch(0.55 0.08 260))",
    motif: "❄",
  },
];

export function ScrapbookScene({ onDone }: { onDone: () => void }) {
  const [i, setI] = useState(0);
  const [dir, setDir] = useState(1);
  const page = PAGES[i];

  const next = () => {
    if (i < PAGES.length - 1) {
      setDir(1);
      setI(i + 1);
    } else onDone();
  };
  const prev = () => {
    if (i > 0) {
      setDir(-1);
      setI(i - 1);
    }
  };

  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-6xl flex-col items-center justify-center px-6 py-24">
      <div className="mb-6 text-center">
        <p className="text-[11px] uppercase tracking-[0.4em] text-ink-soft">Chapter II</p>
        <h2 className="mt-2 font-serif text-3xl italic text-ink sm:text-4xl">The scrapbook</h2>
      </div>

      <div className="relative w-full max-w-4xl [perspective:1800px]">
        <div className="pointer-events-none absolute inset-x-6 -bottom-6 h-8 rounded-full bg-ink/25 blur-2xl" />
        <div className="relative min-h-[520px] w-full">
          <AnimatePresence initial={false} mode="popLayout" custom={dir}>
            <motion.article
              key={i}
              custom={dir}
              initial={{ rotateY: dir > 0 ? 90 : -90, opacity: 0, x: dir > 0 ? 60 : -60 }}
              animate={{ rotateY: 0, opacity: 1, x: 0 }}
              exit={{ rotateY: dir > 0 ? -90 : 90, opacity: 0, x: dir > 0 ? -60 : 60 }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformStyle: "preserve-3d", transformOrigin: dir > 0 ? "left center" : "right center" }}
              className="paper-surface absolute inset-0 grid grid-cols-1 gap-6 rounded-2xl p-6 md:grid-cols-[1.1fr_1fr] md:p-10"
            >
              <div className="relative overflow-hidden rounded-xl">
                <div className="absolute inset-0" style={{ background: page.gradient }} />
                <div
                  aria-hidden
                  className="absolute inset-0 opacity-40 mix-blend-overlay"
                  style={{
                    background:
                      "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='300' height='300'><filter id='n'><feTurbulence baseFrequency='0.9'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")",
                  }}
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <motion.span
                    initial={{ scale: 0.7, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.35, duration: 0.9 }}
                    className="font-serif text-[8rem] text-white/85 drop-shadow-lg"
                  >
                    {page.motif}
                  </motion.span>
                </div>
                <div className="absolute inset-x-4 bottom-4 rounded-md bg-paper/90 px-3 py-2 text-center">
                  <span className="font-hand handwritten text-lg">{page.caption}</span>
                </div>
                <div className="absolute -left-3 top-6 h-6 w-14 rotate-[-8deg] bg-accent/70" />
                <div className="absolute -right-3 bottom-10 h-6 w-14 rotate-[6deg] bg-accent/70" />
              </div>
              <div className="flex flex-col justify-between">
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.28em] text-ink-soft">
                    {page.date}
                  </div>
                  <h3 className="mt-3 font-serif text-3xl italic leading-tight text-ink sm:text-4xl">
                    {page.title}
                  </h3>
                  <motion.p
                    key={page.body}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4, duration: 0.7 }}
                    className="mt-5 font-serif text-lg leading-relaxed text-ink/85"
                  >
                    {page.body}
                  </motion.p>
                </div>
                <div className="mt-8 flex items-center justify-between border-t border-border/70 pt-5">
                  <span className="font-mono text-[10px] uppercase tracking-[0.28em] text-ink-soft">
                    Leaf {String(i + 1).padStart(2, "0")} / {String(PAGES.length).padStart(2, "0")}
                  </span>
                  <div className="flex items-center gap-2">
                    <InkButton variant="ghost" onClick={prev} disabled={i === 0}>
                      ← Back
                    </InkButton>
                    <InkButton onClick={next}>
                      {i === PAGES.length - 1 ? "Close book" : "Next leaf"} →
                    </InkButton>
                  </div>
                </div>
              </div>
            </motion.article>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
