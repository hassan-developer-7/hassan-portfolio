"use client";

import { motion, type Variants } from "framer-motion";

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
  { value: "6+",          label: "Shipped Full-Stack Apps", sub: "across web & API"       },
  { value: "B.Sc. 2026",  label: "Computer Engineering",    sub: "Alwataniah University"  },
  { value: "Full-Stack",  label: "Ownership",               sub: "DB → deployed UI"       },
  { value: "End-to-End",  label: "Architecture",            sub: "schema to production"   },
];

function StatCard({ value, label, sub }: StatCard) {
  return (
    <motion.div
      variants={fadeUp}
      className="relative rounded-xl p-5 overflow-hidden"
      style={{
        background: "#111113",
        border: "1px solid rgba(255,255,255,0.06)",
      }}
    >
      {/* Gold top-edge accent */}
      <div
        className="absolute inset-x-0 top-0 h-px"
        style={{ background: "linear-gradient(90deg, transparent, #C5A46D, transparent)" }}
      />
      <p
        className="text-2xl font-bold tracking-tight"
        style={{ color: "#C5A46D" }}
      >
        {value}
      </p>
      <p className="mt-1 text-sm font-semibold text-white">{label}</p>
      <p className="mt-0.5 text-xs text-zinc-500">{sub}</p>
    </motion.div>
  );
}

/* ── About section ───────────────────────────────────────────────────── */
export default function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#0a0a0a] py-24 sm:py-32"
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
                color: "#C5A46D",
                borderColor: "rgba(197,164,109,0.2)",
                background: "rgba(197,164,109,0.07)",
              }}
            >
              <span
                className="h-1.5 w-1.5 rounded-full"
                style={{ background: "#C5A46D" }}
              />
              About
            </motion.span>

            {/* Headline */}
            <motion.h2
              variants={fadeUp}
              className="text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl"
            >
              Full-Stack Product Builder —{" "}
              <span style={{ color: "#C5A46D" }}>
                available worldwide.
              </span>
            </motion.h2>

            {/* Body paragraphs */}
            <motion.p
              variants={fadeUp}
              className="mt-6 text-base leading-relaxed text-zinc-400"
            >
              I&apos;m Hassan Samir Alloush — a Computer Engineer (graduating
              2026) and full-stack developer based in Syria, open to remote
              work worldwide. I design, build, and ship complete web products
              across the entire stack: relational data modelling in{" "}
              <span className="text-zinc-200">PostgreSQL</span> with{" "}
              <span className="text-zinc-200">Prisma</span>, REST APIs in{" "}
              <span className="text-zinc-200">NestJS</span>, and fast,
              accessible UIs in{" "}
              <span className="text-zinc-200">Next.js</span> with{" "}
              <span className="text-zinc-200">TypeScript</span>.
            </motion.p>

            <motion.p
              variants={fadeUp}
              className="mt-4 text-base leading-relaxed text-zinc-400"
            >
              In 2026 I completed an intensive full-stack bootcamp at{" "}
              <span className="text-zinc-200">Bytes4Future</span>, shipping
              production-ready React, Next.js, and NestJS applications in a
              team environment. I also bring structured programme coordination
              experience from{" "}
              <span className="text-zinc-200">STEP Organization</span> (2022 –
              present), where I manage data, reporting, and cross-team
              workflows. I take ownership of problems and deliver without
              hand-holding.
            </motion.p>

            {/* Inline tech list */}
            <motion.div
              variants={fadeUp}
              className="mt-8 flex flex-wrap gap-2"
            >
              {[
                "Next.js", "React", "NestJS", "Node.js",
                "TypeScript", "PostgreSQL", "Prisma", "MongoDB",
              ].map((t) => (
                <span
                  key={t}
                  className="rounded-full px-3 py-1 text-xs font-medium text-zinc-400"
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
