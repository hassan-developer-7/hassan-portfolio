"use client";

import { motion, type Variants } from "framer-motion";

/* ── Shared ease ─────────────────────────────────────────────────────── */
const EASE_OUT: [number, number, number, number] = [0.25, 0.46, 0.45, 0.94];

/* ── Variants ────────────────────────────────────────────────────────── */
const rowFadeUp: Variants = {
  hidden:  { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: EASE_OUT } },
};

const stagger: Variants = {
  hidden:  {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } },
};

const headerFade: Variants = {
  hidden:  { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

/* ── Skill row data ──────────────────────────────────────────────────── */
interface SkillRow {
  category: string;
  skills:   string[];
}

const SKILL_ROWS: SkillRow[] = [
  {
    category: "Frontend",
    skills:   ["Next.js", "React", "TypeScript", "JavaScript", "Tailwind CSS", "Framer Motion", "Three.js", "Redux Toolkit"],
  },
  {
    category: "Backend",
    skills:   ["NestJS", "Node.js", "Express.js", "REST APIs", "JWT Auth", "Prisma ORM"],
  },
  {
    category: "Databases",
    skills:   ["PostgreSQL", "MongoDB", "SQLite", "Neon"],
  },
  {
    category: "Engineering",
    skills:   ["Git", "GitHub", "Linux", "Vite", "VS Code", "Cloudflare Pages"],
  },
];

/* ── Single skill chip ───────────────────────────────────────────────── */
function SkillChip({ label }: { label: string }) {
  return (
    <motion.span
      whileHover={{
        scale: 1.05,
        borderColor: "rgba(197,164,109,0.45)",
        color: "var(--gold-light)",
        transition: { duration: 0.15 },
      }}
      className="inline-block cursor-default rounded-lg px-3.5 py-1.5 text-sm font-medium text-muted"
      style={{
        border: "1px solid var(--line)",
        background: "var(--wash)",
      }}
    >
      {label}
    </motion.span>
  );
}

/* ── Category label ──────────────────────────────────────────────────── */
function CategoryLabel({ label }: { label: string }) {
  return (
    <span
      className="shrink-0 w-28 rounded-lg px-3 py-1.5 text-xs font-semibold tracking-wide text-center"
      style={{
        color: "var(--gold)",
        border: "1px solid rgba(197,164,109,0.2)",
        background: "rgba(197,164,109,0.06)",
      }}
    >
      {label}
    </span>
  );
}

/* ── Skills section ──────────────────────────────────────────────────── */
export default function Skills() {
  return (
    <section
      id="skills"
      className="relative overflow-hidden bg-background py-16 sm:py-24 lg:py-32"
    >
      {/* Ambient glow — centred */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[400px] w-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl"
        style={{ background: "rgba(197,164,109,0.03)" }}
        aria-hidden="true"
      />

      <div className="mx-auto max-w-6xl px-6 lg:px-8">

        {/* ── Section header ──────────────────────────────── */}
        <motion.div
          variants={headerFade}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="mb-14 flex flex-col items-center text-center"
        >
          <span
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
            Skills
          </span>

          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            The{" "}
            <span
              className="animate-gradient bg-clip-text text-transparent"
              style={{
                backgroundImage: "linear-gradient(90deg, var(--gold), var(--gold-light), var(--gold))",
                backgroundSize: "200% auto",
              }}
            >
              full stack
            </span>
            , no gaps.
          </h2>

          <p className="mt-4 max-w-lg text-base leading-relaxed text-subtle">
            Tools and technologies I use to take products from zero to
            production.
          </p>
        </motion.div>

        {/* ── Skill rows ──────────────────────────────────── */}
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="flex flex-col"
        >
          {SKILL_ROWS.map((row, i) => (
            <motion.div
              key={row.category}
              variants={rowFadeUp}
              className="flex flex-col gap-4 py-6 sm:flex-row sm:items-center sm:gap-8"
              style={{
                borderTop: i === 0
                  ? "1px solid rgba(197,164,109,0.1)"
                  : "1px solid rgba(197,164,109,0.08)",
                borderBottom: i === SKILL_ROWS.length - 1
                  ? "1px solid rgba(197,164,109,0.1)"
                  : "none",
              }}
            >
              {/* Category pill — fixed width on desktop */}
              <div className="flex sm:block">
                <CategoryLabel label={row.category} />
              </div>

              {/* Skill chips */}
              <div className="flex flex-wrap gap-2">
                {row.skills.map((skill) => (
                  <SkillChip key={skill} label={skill} />
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
