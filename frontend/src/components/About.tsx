"use client";

import { Fragment, useState, useRef, useEffect } from "react";
import { TiltCard } from "./Motion";
import { animate, useInView, useReducedMotion, motion, type Variants } from "framer-motion";

/* ── Shared ease ─────────────────────────────────────────────────────── */
const EASE_OUT: [number, number, number, number] = [0.25, 0.46, 0.45, 0.94];

/* ── Variants ────────────────────────────────────────────────────────── */
const fadeUp: Variants = {
  hidden:  { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: EASE_OUT } },
};

const stagger: Variants = {
  hidden:  {},
  visible: { transition: { staggerChildren: 0.13, delayChildren: 0.05 } },
};

/* ── Stat / value cards ──────────────────────────────────────────────── */
interface StatCard {
  value: string;
  label: string;
  sub:   string;
}

const STATS: StatCard[] = [
  { value: "490+", label: "Automated tests", sub: "Unit, integration and E2E" },
  { value: "3", label: "Production full-stack systems", sub: "Product, commerce and careers" },
  { value: "4", label: "AI tools", sub: "Human approval in Product Copilot" },
  { value: "AI & security", label: "Engineering focus", sub: "Permissions and data isolation" },
];

function StatCard({ value, label, sub }: StatCard) {
  const ref = useRef<HTMLSpanElement>(null);
  const visible = useInView(ref, { once: true });
  const reduce = useReducedMotion();
  useEffect(() => {
    const target = parseInt(value, 10);
    const node = ref.current;
    if (!node || !visible || reduce || !Number.isFinite(target)) return;
    const animation = animate(0, target, {
      duration: 0.9, ease: "easeOut",
      onUpdate: n => { node.textContent = Math.round(n) + (value.endsWith("+") ? "+" : ""); },
    });
    return () => { animation.stop(); node.textContent = value; };
  }, [visible, reduce, value]);

  return (
    <motion.div variants={fadeUp}>
      <TiltCard className="p-4 sm:p-6">
        <p className="text-xl font-bold tracking-tight text-accent tabular-nums sm:text-2xl">
          <span className="sr-only">{value}</span><span aria-hidden="true" ref={ref}>{value}</span>
        </p>
        <p className="mt-2 text-sm font-semibold">{label}</p>
        <p className="mt-1 text-xs text-muted">{sub}</p>
      </TiltCard>
    </motion.div>
  );
}

/* ── About section ───────────────────────────────────────────────────── */
const steps = [
  ["Observe", "OLEA", "Two checkout requests can read the same stock count before either order commits."],
  ["Deduce", "OLEA", "Both requests see one item left. The gap between reading and updating stock lets both customers buy it."],
  ["Engineer", "OLEA", "Lock the inventory row inside the order transaction. The second checkout waits, then checks the updated quantity."],
];

function Pipeline() {
  const [step, setStep] = useState(0);
  return (
    <div className="my-7">
      <div role="group" aria-label="How I solve problems" className="pipeline flex flex-col sm:flex-row sm:items-center">
        {steps.map(([label], i) => (
          <Fragment key={label}>
          {i > 0 && <span aria-hidden="true" className="pulse-link" />}
          <button type="button" aria-pressed={i === step} aria-controls="example"
            onClick={() => setStep(i)} onFocus={() => setStep(i)}
            className="min-h-11 cursor-pointer rounded-full border border-line bg-surface px-3 font-mono text-xs text-muted aria-pressed:border-accent aria-pressed:text-accent">
            0{i + 1}. {label}
          </button>
          </Fragment>
        ))}
      </div>
      <div id="example" aria-live="polite" className="mt-4 min-h-24 border-l border-accent pl-4 text-sm leading-6 text-muted">
        <motion.p key={step} initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }}>
          <strong className="text-accent">{steps[step][1]} · </strong>{steps[step][2]}
        </motion.p>
      </div>
    </div>
  );
}

export default function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-background py-16 sm:py-24 lg:py-32"
    >
      {/* Subtle left-side ambient glow */}
      <div
        className="pointer-events-none absolute -left-40 top-1/2 -z-10 h-[500px] w-[500px] -translate-y-1/2 rounded-full blur-3xl"
        style={{ background: "rgba(197,164,109,0.04)" }}
        aria-hidden="true"
      />

      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid gap-16 lg:grid-cols-2 lg:gap-24 lg:items-center">

          {/* ── Left: editorial copy ──────────────────────── */}
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
          >
            {/* Section eyebrow */}
            <motion.span
              variants={fadeUp}
              className="mb-4 inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-medium"
              style={{
                color: "var(--gold)",
                borderColor: "rgba(197,164,109,0.2)",
                background: "rgba(197,164,109,0.07)",
              }}
            >
              <span
                className="h-1.5 w-1.5 rounded-full"
                style={{ background: "var(--gold)" }}
              />
              About
            </motion.span>

            {/* Headline */}
            <motion.h2
              variants={fadeUp}
              className="text-3xl font-bold leading-tight tracking-tight text-foreground sm:text-4xl"
            >
              How I approach a problem
            </motion.h2>
            <motion.p variants={fadeUp} className="mt-6 text-lg font-medium text-accent">
              Observe the patterns. Deduce the bottlenecks. Engineer the solution.
            </motion.p>
            <Pipeline />
            <motion.p variants={fadeUp} className="mt-5 leading-relaxed text-muted">
              I’m Hassan Samir Alloush, a full-stack developer based in Salamiyah, Syria.
              I build web products with Next.js, NestJS and Laravel, from the first
              database model to the interface people use every day.
            </motion.p>
            <motion.p variants={fadeUp} className="mt-4 leading-relaxed text-muted">
              I start with the moments where timing matters. What happens when two
              customers order the last item, or an AI response arrives after someone
              edits a job listing? I work those cases into the design and write tests
              to keep them covered.
            </motion.p>

            {/* Inline tech list */}
            <motion.div
              variants={fadeUp}
              className="mt-8 flex flex-wrap gap-2"
            >
              {[
                "Next.js", "React", "NestJS", "Node.js",
                "TypeScript", "PostgreSQL", "Prisma", "Laravel", "Gemini AI",
              ].map((t) => (
                <span
                  key={t}
                  className="rounded-full px-3 py-1 text-xs font-medium text-muted"
                  style={{
                    border: "1px solid rgba(197,164,109,0.15)",
                    background: "rgba(197,164,109,0.04)",
                  }}
                >
                  {t}
                </span>
              ))}
            </motion.div>
          </motion.div>

          {/* ── Right: stat cards ─────────────────────────── */}
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="grid grid-cols-2 gap-4"
          >
            {STATS.map((s) => (
              <StatCard key={s.label} {...s} />
            ))}
          </motion.div>

        </div>
      </div>
    </section>
  );
}
