import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import type { PropsWithChildren, ReactNode } from "react";
import { useEffect, useRef } from "react";

export function SceneChrome({
  index,
  total,
  title,
  onSkip,
  children,
}: PropsWithChildren<{ index: number; total: number; title: string; onSkip?: () => void }>) {
  return (
    <div className="relative flex min-h-dvh w-full flex-col">
      <header className="pointer-events-none absolute inset-x-0 top-0 z-40 flex items-center justify-between px-6 py-5 sm:px-10">
        <div className="pointer-events-auto flex items-center gap-3 text-[11px] uppercase tracking-[0.28em] text-ink-soft">
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-accent" />
          <span>Archive · Vol. I</span>
        </div>
        <div className="pointer-events-auto flex items-center gap-4 text-[11px] uppercase tracking-[0.28em] text-ink-soft">
          <span className="tabular-nums">
            {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
          </span>
          <span className="hidden sm:inline text-muted-foreground/70">·</span>
          <span className="hidden sm:inline text-ink/80">{title}</span>
          {onSkip && (
            <button
              onClick={onSkip}
              className="rounded-full border border-border/60 px-3 py-1 text-[10px] tracking-[0.24em] text-ink/70 transition hover:bg-paper-dark/50"
            >
              Skip →
            </button>
          )}
        </div>
      </header>
      <div className="flex-1">{children}</div>
      <ProgressRail index={index} total={total} />
    </div>
  );
}

function ProgressRail({ index, total }: { index: number; total: number }) {
  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-6 z-40 flex justify-center">
      <div className="flex items-center gap-1.5">
        {Array.from({ length: total }).map((_, i) => (
          <span
            key={i}
            className={`h-[3px] rounded-full transition-all duration-500 ${
              i === index ? "w-8 bg-accent" : i < index ? "w-4 bg-ink/40" : "w-4 bg-ink/15"
            }`}
          />
        ))}
      </div>
    </div>
  );
}

export function TiltCard({
  children,
  className = "",
  strength = 8,
}: PropsWithChildren<{ className?: string; strength?: number }>) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rx = useSpring(useTransform(y, [-0.5, 0.5], [strength, -strength]), {
    stiffness: 220,
    damping: 22,
  });
  const ry = useSpring(useTransform(x, [-0.5, 0.5], [-strength, strength]), {
    stiffness: 220,
    damping: 22,
  });
  const glowX = useTransform(x, [-0.5, 0.5], ["0%", "100%"]);
  const glowY = useTransform(y, [-0.5, 0.5], ["0%", "100%"]);

  return (
    <motion.div
      ref={ref}
      onPointerMove={(e) => {
        const el = ref.current;
        if (!el) return;
        const r = el.getBoundingClientRect();
        x.set((e.clientX - r.left) / r.width - 0.5);
        y.set((e.clientY - r.top) / r.height - 0.5);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
      style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}
      className={`relative [perspective:1200px] ${className}`}
    >
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-70 mix-blend-soft-light"
        style={{
          background: useTransform(
            [glowX, glowY],
            ([gx, gy]) =>
              `radial-gradient(600px circle at ${gx} ${gy}, oklch(1 0 0 / 0.55), transparent 45%)`,
          ),
        }}
      />
      {children}
    </motion.div>
  );
}

export function InkButton({
  children,
  onClick,
  variant = "solid",
  className = "",
  disabled,
  type = "button",
}: {
  children: ReactNode;
  onClick?: () => void;
  variant?: "solid" | "ghost" | "outline";
  className?: string;
  disabled?: boolean;
  type?: "button" | "submit";
}) {
  const styles =
    variant === "solid"
      ? "bg-ink text-paper hover:bg-ink/90"
      : variant === "outline"
        ? "border border-ink/40 text-ink hover:bg-ink/5"
        : "text-ink/80 hover:text-ink";
  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      whileTap={{ scale: 0.96 }}
      whileHover={{ y: -1 }}
      transition={{ type: "spring", stiffness: 400, damping: 28 }}
      className={`inline-flex items-center gap-2 rounded-full px-6 py-3 text-[12px] font-medium uppercase tracking-[0.28em] transition-colors disabled:opacity-40 ${styles} ${className}`}
    >
      {children}
    </motion.button>
  );
}

export function usePointerAmbient() {
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      document.documentElement.style.setProperty("--px", `${(e.clientX / window.innerWidth) * 100}%`);
      document.documentElement.style.setProperty("--py", `${(e.clientY / window.innerHeight) * 100}%`);
    };
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, []);
}

export function AmbientLight() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-0 transition-opacity duration-500"
      style={{
        background:
          "radial-gradient(600px circle at var(--px,50%) var(--py,40%), oklch(1 0 0 / 0.28), transparent 55%)",
      }}
    />
  );
}
