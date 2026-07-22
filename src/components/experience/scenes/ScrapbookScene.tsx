import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { InkButton } from "../ui";
interface Page {
  date: string;
  title: string;
  body: string;
  caption: string;
  image: string;
  imageSize?: "cover" | "contain";
  imagePosition?: string;
}

const PAGES: Page[] = [
  {
    date: "2023",
    title: "Our 1st photo together",
    body: "We were thinking of not getting caught by anyone clicking photot otherwise we will be moked the whole day.",
    caption: "We were so cautious that day.",
    image: "/FirstPhoto.jpg",
  },
  {
    date: "2025",
    title: "Ending of regular meetup",
    body: "We all were dressed up in our best way and enjoyed the last day of our school. The day after which meetups are more plaaned than random",
    caption: "Nothing was ever burnt with you.",
    image: "/Farewell.jpg",
  },
  {
    date: "Coming soon · Memory five",
    title: "The hidden stair photo",
    body: "The one we took secretly in ending after the party.",
    caption: "Remeber the ice-cream you have taken 😂",
    image: "/Bday.jpg",
    imageSize: "contain",
    imagePosition: "center",
  },
  {
    date: "Vibe Matching",
    title: "The playlist we created together",
    body: "Eighteen songs. No skips. Mixing the songs of our choices. Trying to match our vibe.",
    caption: "The song ' Give me some sunshine ' ",
    image: "/Playlist.png",
    imageSize: "contain",
    imagePosition: "center",
  },
  {
    date: "13 September 2025",
    title: "The unexpected meetup",
    body: "We both have our exams next day , having no chance to meet but all of a sudden we got a chance. The ending was not good , we have to rush back!",
    caption: "That day I was soo happy to see you.",
    image: "/LongTime.jpeg",
  },
  {
    date: "Memory six",
    title: "Scribbling",
    body: "At the end the scribblind day , many things were written on our T-shirts.",
    caption: "Remember 'SPACE SHIP' ",
    image: "/Scribble.jpg",
    imageSize: "contain",
    imagePosition: "center",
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
        <p className="text-[15px] font-md uppercase tracking-[0.4em] text-ink-soft">Chapter II</p>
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
                <div
                  className="absolute inset-0 bg-no-repeat"
                  style={{
                    backgroundImage: `url(${page.image})`,
                    backgroundSize: page.imageSize ?? "cover",
                    backgroundPosition: page.imagePosition ?? "center",
                  }}
                />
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
