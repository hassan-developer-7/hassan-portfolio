"use client";

import { useState } from "react";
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
const proof = {
  "Next.js": "Product Copilot · shared UI contracts / ApplyFlow · eight routes / Wathiq · volunteer CV",
  React: "Wathiq · reusable Arabic interface components / ApplyFlow · application views",
  TypeScript: "Product Copilot · Zod contracts / ApplyFlow · typed application data / Wathiq · UI components",
  "TanStack Query": "ApplyFlow · server state for job applications",
  "Tailwind CSS": "Wathiq · RTL layouts / OLEA · café storefront",
  "Alpine.js": "OLEA · interactive ordering interface",
  "Three.js": "This portfolio · pointer-reactive WebGL hero with a mobile rendering budget",
  "Node.js": "Product Copilot · tool execution / ApplyFlow · NestJS API runtime",
  NestJS: "Product Copilot · tool approvals / ApplyFlow · ownership checks",
  "PHP 8.3": "OLEA · order processing and loyalty workflows",
  "Laravel 12": "OLEA · transactional checkout covered by a 376-test PHPUnit suite",
  PostgreSQL: "Product Copilot · optimistic updates / ApplyFlow · analysis leases",
  MySQL: "OLEA · row locks protect inventory at checkout",
  Prisma: "Product Copilot · PostgreSQL persistence / ApplyFlow · application records and leases",
  Eloquent: "OLEA · Laravel’s model layer for café orders and inventory",
  "Gemini AI": "Product Copilot · four approved tools / ApplyFlow · job analysis with revision checks",
  Argon2id: "Product Copilot · password hashing / ApplyFlow · password verification",
  JWT: "ApplyFlow · HttpOnly session cookies / This portfolio · admin authorization",
  RBAC: "Product Copilot · two roles / OLEA · four roles",
  Docker: "Product Copilot · non-root multi-stage builds / ApplyFlow and OLEA · containerized environments",
  "GitHub Actions": "Product Copilot · ApplyFlow · OLEA — continuous integration workflows",
  Jest: "Product Copilot · API tests run with Jest and ts-jest",
  PHPUnit: "OLEA · 376 automated tests",
  Playwright: "ApplyFlow · 11 end-to-end tests / OLEA · nine ordering and café scenarios",
};

type Skill = keyof typeof proof;

interface SkillRow {
  category: string;
  skills:   Skill[];
}

const SKILL_ROWS: SkillRow[] = [
  { category: "Frontend", skills: ["Next.js", "React", "TypeScript", "TanStack Query", "Tailwind CSS", "Alpine.js", "Three.js"] },
  { category: "Backend", skills: ["Node.js", "NestJS", "PHP 8.3", "Laravel 12"] },
  { category: "Data", skills: ["PostgreSQL", "MySQL", "Prisma", "Eloquent"] },
  { category: "AI & Security", skills: ["Gemini AI", "Argon2id", "JWT", "RBAC"] },
  { category: "Delivery", skills: ["Docker", "GitHub Actions", "Jest", "PHPUnit", "Playwright"] },
];

/* ── Single skill chip ───────────────────────────────────────────────── */
function SkillGroup({ row }: { row: SkillRow }) {
  const [active, setActive] = useState<Skill | null>(null);
  return (
    <div className="min-w-0 flex-1">
      <div className="flex flex-wrap gap-2">
        {row.skills.map((skill, index) => (
          <motion.button key={skill} type="button"
            onPointerMove={event => { if (event.pointerType === "mouse" && active !== skill) setActive(skill); }}
            onFocus={() => setActive(skill)}
            onClick={() => setActive(skill)} aria-pressed={active === skill}
            aria-describedby={"proof-" + skill.replaceAll(" ", "-")}
            variants={{
              hidden: { opacity: 0, y: 7 },
              visible: { opacity: 1, y: 0, transition: { delay: index * 0.045, duration: 0.32 } },
            }}
            className="skill-pill min-h-11 cursor-pointer rounded-lg border border-line bg-[var(--wash)] px-3.5 py-1.5 text-sm font-medium text-muted aria-pressed:border-accent aria-pressed:text-accent">
            {skill}
            <span hidden id={"proof-" + skill.replaceAll(" ", "-")}>{proof[skill]}</span>
          </motion.button>
        ))}
      </div>
      <div className="mt-3 min-h-16 border-l border-accent/40 pl-3 text-sm leading-5 sm:min-h-12" aria-hidden="true">
        <span className="font-mono text-xs text-accent">Memory Palace · </span>
        {active ? <motion.span key={active} initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          transition={{ duration: 0.18 }} className="text-secondary">{proof[active]}</motion.span>
          : <span className="text-muted">Select a skill to see where I used it.</span>}
      </div>
    </div>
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

              <SkillGroup row={row} />
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
