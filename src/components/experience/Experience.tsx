import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { AmbientLight, SceneChrome, usePointerAmbient } from "./ui";
import { MoodScene } from "./scenes/MoodScene";
import { ClickAnywhereScene } from "./scenes/ClickAnywhereScene";
import { ScrapbookScene } from "./scenes/ScrapbookScene";
import { MissionScene } from "./scenes/MissionScene";
import { ProcessingScene } from "./scenes/ProcessingScene";
import { VerificationScene } from "./scenes/VerificationScene";
import { NotificationScene } from "./scenes/NotificationScene";
import { EnvelopeScene } from "./scenes/EnvelopeScene";
import { ReflectionScene } from "./scenes/ReflectionScene";
import { LetterScene } from "./scenes/LetterScene";
import type { Mood } from "./types";

const TITLES = [
  "Arrival",
  "Hidden notes",
  "Scrapbook",
  "Mission log",
  "Processing",
  "Verification",
  "Signals",
  "Envelope",
  "A pause",
  "The letter",
];

export function Experience() {
  usePointerAmbient();
  const [i, setI] = useState(0);
  const [, setMood] = useState<Mood | null>(null);

  const next = () => setI((v) => Math.min(v + 1, TITLES.length - 1));
  const skip = () => next();
  const restart = () => {
    setMood(null);
    setI(0);
  };

  return (
    <main className="relative min-h-dvh overflow-hidden">
      <AmbientLight />
      <SceneChrome index={i} total={TITLES.length} title={TITLES[i]} onSkip={i < TITLES.length - 1 ? skip : undefined}>
        <AnimatePresence mode="wait">
          <motion.section
            key={i}
            initial={{ opacity: 0, y: 20, filter: "blur(8px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -20, filter: "blur(8px)" }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10"
          >
            {i === 0 && (
              <MoodScene
                onSelect={(m) => {
                  setMood(m);
                  next();
                }}
              />
            )}
            {i === 1 && <ClickAnywhereScene onDone={next} />}
            {i === 2 && <ScrapbookScene onDone={next} />}
            {i === 3 && <MissionScene onDone={next} />}
            {i === 4 && <ProcessingScene onDone={next} />}
            {i === 5 && <VerificationScene onDone={next} />}
            {i === 6 && <NotificationScene onDone={next} />}
            {i === 7 && <EnvelopeScene onDone={next} />}
            {i === 8 && <ReflectionScene onDone={next} />}
            {i === 9 && <LetterScene onRestart={restart} />}
          </motion.section>
        </AnimatePresence>
      </SceneChrome>
    </main>
  );
}
