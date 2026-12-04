"use client";

import { useState, useEffect } from "react";
import {
  motion,
  AnimatePresence,
  LayoutGroup,
  type Variants,
} from "framer-motion";
import DotGrid from "@/components/DotGrid";
import { projects as staticProjects } from "@/data/projects";
import { fetchProjects } from "@/lib/api";
import type { Project, ProjectCategory } from "@/data/projects";

/* ── Types ────────────────────────────────────────────────────────────── */
type FilterOption = "All" | ProjectCategory;
const FILTERS: FilterOption[] = ["All", "Frontend", "Backend", "Full-Stack"];

/* ── Cubic bezier typed for framer-motion ────────────────────────────── */
const EASE_OUT: [number, number, number, number] = [0.25, 0.46, 0.45, 0.94];

/* ── Inline SVG icons ────────────────────────────────────────────────── */
function ExternalLinkIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="h-3.5 w-3.5" aria-hidden="true">
      <path fillRule="evenodd" d="M4.25 5.5a.75.75 0 00-.75.75v8.5c0 .414.336.75.75.75h8.5a.75.75 0 00.75-.75v-4a.75.75 0 011.5 0v4A2.25 2.25 0 0112.75 17h-8.5A2.25 2.25 0 012 14.75v-8.5A2.25 2.25 0 014.25 4h5a.75.75 0 010 1.5h-5z" clipRule="evenodd" />
      <path fillRule="evenodd" d="M6.194 12.753a.75.75 0 001.06.053L16.5 4.44v2.81a.75.75 0 001.5 0v-4.5a.75.75 0 00-.75-.75h-4.5a.75.75 0 000 1.5h2.553l-9.056 8.194a.75.75 0 00-.053 1.06z" clipRule="evenodd" />
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-3.5 w-3.5" aria-hidden="true">
      <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
    </svg>
  );
}

/* ── Category badge colours — gold toned ─────────────────────────────── */
const CATEGORY_STYLES: Record<ProjectCategory, { text: string; border: string; bg: string }> = {
  "Frontend":   { text: "var(--gold-light)", border: "rgba(216,189,138,0.25)", bg: "rgba(216,189,138,0.08)" },
  "Backend":    { text: "var(--gold)", border: "rgba(197,164,109,0.25)", bg: "rgba(197,164,109,0.08)" },
  "Full-Stack": { text: "var(--gold-light)", border: "rgba(226,207,160,0.25)", bg: "rgba(226,207,160,0.06)" },
};

/* ── SVG animated preview header ─────────────────────────────────────── */

/*
 * Each category gets a distinct line-art pattern:
 *   Frontend   → grid lines (UI layout mockup)
 *   Backend    → stacked horizontal server-rack lines
 *   Full-Stack → layered diagonal mesh
 *
 * The SVG uses only <defs>, <linearGradient>, <line>, and <rect> —
 * no external resources. Animation is driven by CSS keyframes already
 * defined in globals.css (animate-gradient shimmer via backgroundSize trick).
 */
function SVGPreviewHeader({ category }: { category: ProjectCategory }) {
  const goldA  = "rgba(197,164,109,0.55)";
  const goldB  = "rgba(216,189,138,0.25)";
  const goldC  = "rgba(197,164,109,0.12)";
  const gradId = `grad-${category.replace(/[^a-z]/gi, "")}`;

  return (
    <div
      className="relative mb-5 overflow-hidden rounded-xl"
      style={{
        height: 72,
        background: "linear-gradient(135deg, rgba(197,164,109,0.06) 0%, rgba(197,164,109,0.02) 100%)",
        border: "1px solid rgba(197,164,109,0.1)",
      }}
    >
      {/* Animated shimmer overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(105deg, transparent 40%, rgba(216,189,138,0.07) 50%, transparent 60%)",
          backgroundSize: "200% 100%",
          animation: "gradient-shift 3s ease infinite",
        }}
      />

      <svg
        viewBox="0 0 320 72"
        xmlns="http://www.w3.org/2000/svg"
        className="absolute inset-0 w-full h-full"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%"   stopColor="var(--gold)" stopOpacity="0" />
            <stop offset="30%"  stopColor="var(--gold)" stopOpacity="0.7" />
            <stop offset="70%"  stopColor="var(--gold-light)" stopOpacity="0.5" />
            <stop offset="100%" stopColor="var(--gold)" stopOpacity="0" />
          </linearGradient>
        </defs>

        {category === "Frontend" && (
          /* Grid mockup — 3 columns × 2 rows of boxes */
          <>
            {/* Horizontal rules */}
            {[18, 36, 54].map((y) => (
              <line key={y} x1="12" y1={y} x2="308" y2={y} stroke={goldB} strokeWidth="0.75" />
            ))}
            {/* Vertical rules */}
            {[80, 160, 240].map((x) => (
              <line key={x} x1={x} y1="8" x2={x} y2="64" stroke={goldC} strokeWidth="0.75" />
            ))}
            {/* Accent bar across top */}
            <rect x="12" y="8" width="296" height="1.5" fill={`url(#${gradId})`} rx="1" />
            {/* Fake nav dots */}
            {[24, 36, 48].map((x) => (
              <circle key={x} cx={x} cy="14" r="2.5" fill={goldA} />
            ))}
            {/* Fake content blocks */}
            <rect x="12"  y="24" width="88"  height="8" rx="2" fill={goldC} />
            <rect x="116" y="24" width="88"  height="8" rx="2" fill={goldC} />
            <rect x="220" y="24" width="88"  height="8" rx="2" fill={goldC} />
            <rect x="12"  y="42" width="140" height="6" rx="2" fill="rgba(197,164,109,0.08)" />
            <rect x="168" y="42" width="140" height="6" rx="2" fill="rgba(197,164,109,0.08)" />
          </>
        )}

        {category === "Backend" && (
          /* Server rack — stacked horizontal bars with status dots */
          <>
            {[14, 28, 42, 56].map((y, i) => (
              <g key={y}>
                <rect x="12" y={y} width="296" height="10" rx="2"
                  fill={i % 2 === 0 ? "rgba(197,164,109,0.08)" : "rgba(197,164,109,0.04)"}
                  stroke={goldC} strokeWidth="0.5" />
                {/* Status LED */}
                <circle cx="24" cy={y + 5} r="2" fill={i === 0 ? "#4ade80" : goldA} />
                {/* Bar fill */}
                <rect x="34" y={y + 3} width={80 + i * 30} height="4" rx="2"
                  fill={`url(#${gradId})`} />
              </g>
            ))}
          </>
        )}

        {category === "Full-Stack" && (
          /* Layered diagonal mesh */
          <>
            {/* Diagonal lines — forward slash */}
            {[-40, 0, 40, 80, 120, 160, 200, 240, 280].map((x) => (
              <line key={`f${x}`}
                x1={x} y1="0" x2={x + 72} y2="72"
                stroke={goldC} strokeWidth="0.75" />
            ))}
            {/* Diagonal lines — back slash */}
            {[-40, 0, 40, 80, 120, 160, 200, 240, 280].map((x) => (
              <line key={`b${x}`}
                x1={x + 72} y1="0" x2={x} y2="72"
                stroke="rgba(197,164,109,0.06)" strokeWidth="0.75" />
            ))}
            {/* Horizontal accent lines */}
            {[20, 36, 52].map((y) => (
              <line key={y} x1="12" y1={y} x2="308" y2={y}
                stroke={goldB} strokeWidth="0.5" />
            ))}
            {/* Centre glow rect */}
            <rect x="100" y="20" width="120" height="32" rx="4"
              fill="rgba(197,164,109,0.06)" stroke={goldA} strokeWidth="0.75" />
            <rect x="100" y="20" width="120" height="2"
              fill={`url(#${gradId})`} rx="1" />
          </>
        )}
      </svg>
    </div>
  );
}

/* ── Card animation variants ─────────────────────────────────────────── */
const cardVariants: Variants = {
  hidden:  { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: EASE_OUT } },
  exit:    { opacity: 0, y: -10, scale: 0.97, transition: { duration: 0.2 } },
};

const gridVariants: Variants = {
  visible: { transition: { staggerChildren: 0.07 } },
};

const headerVariants: Variants = {
  hidden:  { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

/* ── Single project card ─────────────────────────────────────────────── */
function ProjectCard({ project }: { project: Project }) {
  const catStyle = CATEGORY_STYLES[project.category];

  return (
    <motion.article
      layout
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      whileHover={{
        y: -6,
        scale: 1.015,
        boxShadow: "0 16px 48px rgba(197,164,109,0.18), 0 0 0 1px rgba(197,164,109,0.3)",
        transition: { type: "spring", stiffness: 350, damping: 22 },
      }}
      className="relative flex flex-col rounded-2xl p-6"
      style={{
        background: "var(--surface)",
        border: "1px solid var(--line)",
        boxShadow: "0 4px 20px var(--panel-shadow)",
      }}
    >
      {/* ── Animated SVG preview header ───────────────── */}
      <SVGPreviewHeader category={project.category} />

      {/* Category badge + dot */}
      <div className="mb-4 flex items-center justify-between">
        <span
          className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-medium"
          style={{ color: catStyle.text, borderColor: catStyle.border, background: catStyle.bg }}
        >
          {project.category}
        </span>
        <span
          className="h-1.5 w-1.5 rounded-full"
          style={{ background: "rgba(197,164,109,0.35)" }}
        />
      </div>

      {/* Title */}
      <h3 className="mb-2 text-base font-semibold text-foreground">
        {project.title}
      </h3>

      {/* Description */}
      <p className="mb-5 flex-1 text-sm leading-relaxed text-subtle">
        {project.description}
      </p>

      {/* Stack badges */}
      <div className="mb-6 flex flex-wrap gap-1.5">
        {project.stack.map((tech) => (
          <span
            key={tech}
            className="rounded-full px-2.5 py-0.5 text-[11px] font-medium text-subtle"
            style={{ border: "1px solid var(--line)", background: "var(--wash)" }}
          >
            {tech}
          </span>
        ))}
      </div>

      {/* Links */}
      <div className="mt-auto flex flex-wrap items-center gap-3">
        {project.liveUrl && (
          <motion.a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05, y: -1 }}
            whileTap={{ scale: 0.96 }}
            transition={{ type: "spring", stiffness: 400, damping: 20 }}
            className="inline-flex min-h-11 items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold text-[#0a0a0a]"
            style={{
              background: "linear-gradient(135deg, #C5A46D, #D8BD8A)",
              boxShadow: "0 2px 12px rgba(197,164,109,0.25)",
            }}
          >
            <ExternalLinkIcon />
            Live Demo
          </motion.a>
        )}

        <motion.a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ scale: 1.05, y: -1 }}
          whileTap={{ scale: 0.96 }}
          transition={{ type: "spring", stiffness: 400, damping: 20 }}
          className="inline-flex min-h-11 items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold text-muted transition-colors duration-200 hover:text-accent-hover"
          style={{
            border: "1px solid var(--line)",
            background: "var(--wash)",
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLElement).style.borderColor = "rgba(197,164,109,0.35)";
            (e.currentTarget as HTMLElement).style.background   = "rgba(197,164,109,0.07)";
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLElement).style.borderColor = "var(--line)";
            (e.currentTarget as HTMLElement).style.background   = "var(--wash)";
          }}
        >
          <GitHubIcon />
          GitHub
        </motion.a>
      </div>
    </motion.article>
  );
}

/* ── Projects section ─────────────────────────────────────────────────── */
export default function Projects() {
  const [activeFilter, setActiveFilter] = useState<FilterOption>("All");
  const [projects, setProjects] = useState<Project[]>(staticProjects);

  useEffect(() => {
    fetchProjects().then(setProjects).catch(() => {
      /* fetchProjects never rejects — it returns the static fallback.
         This catch is a final safety net only. */
    });
  }, []);

  const filtered =
    activeFilter === "All"
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  return (
    <section
      id="projects"
      className="relative overflow-hidden bg-background py-16 sm:py-24 lg:py-32"
    >
      <DotGrid />

      {/* Ambient gold glows */}
      <div
        className="pointer-events-none absolute right-0 top-1/2 -z-10 h-[500px] w-[500px] -translate-y-1/2 translate-x-1/3 rounded-full blur-3xl"
        style={{ background: "rgba(197,164,109,0.05)" }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute left-0 bottom-0 -z-10 h-[300px] w-[300px] translate-y-1/4 -translate-x-1/4 rounded-full blur-3xl"
        style={{ background: "rgba(197,164,109,0.04)" }}
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-6 lg:px-8">

        {/* ── Section header ──────────────────────────────── */}
        <motion.div
          variants={headerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="mb-14 flex flex-col items-center text-center"
        >
          <span
            className="mb-4 inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-medium"
            style={{ color: "var(--gold)", borderColor: "rgba(197,164,109,0.2)", background: "rgba(197,164,109,0.07)" }}
          >
            <span className="h-1.5 w-1.5 rounded-full" style={{ background: "var(--gold)" }} />
            Live Projects
          </span>

          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl xl:text-5xl">
            Things I&apos;ve{" "}
            <span
              className="animate-gradient bg-clip-text text-transparent"
              style={{
                backgroundImage: "linear-gradient(90deg, var(--gold), var(--gold-light), var(--gold))",
                backgroundSize: "200% auto",
              }}
            >
              Built
            </span>
          </h2>

          <p className="mt-4 max-w-xl text-base leading-relaxed text-subtle">
            A selection of real-world projects spanning front-end interfaces,
            back-end services, and full-stack applications.
          </p>
        </motion.div>

        {/* ── Filter tabs with sliding gold pill ──────────── */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mb-10 flex justify-center"
        >
          <LayoutGroup>
            <div
              className="inline-flex gap-1 rounded-full p-1"
              style={{ border: "1px solid var(--line)", background: "var(--wash)" }}
            >
              {FILTERS.map((filter) => {
                const isActive = filter === activeFilter;
                return (
                  <button
                    key={filter}
                    onClick={() => setActiveFilter(filter)}
                    className="relative min-h-11 rounded-full px-2.5 py-2 text-xs font-medium focus-visible:outline-2 focus-visible:outline-accent sm:px-5 sm:text-sm"
                  >
                    {/* Sliding gold background pill */}
                    {isActive && (
                      <motion.span
                        layoutId="filter-pill"
                        className="absolute inset-0 rounded-full"
                        style={{ background: "linear-gradient(135deg, #C5A46D, #D8BD8A)" }}
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      />
                    )}
                    <span
                      className="relative z-10 transition-colors duration-200"
                      style={{ color: isActive ? "#0a0a0a" : "var(--text-muted)" }}
                    >
                      {filter}
                    </span>
                  </button>
                );
              })}
            </div>
          </LayoutGroup>
        </motion.div>

        {/* ── Project grid ────────────────────────────────── */}
        <motion.div
          layout
          variants={gridVariants}
          initial="visible"
          animate="visible"
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </AnimatePresence>
        </motion.div>

        {filtered.length === 0 && (
          <p className="mt-12 text-center text-sm text-subtle">
            No projects in this category yet.
          </p>
        )}
      </div>
    </section>
  );
}
