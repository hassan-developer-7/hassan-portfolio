"use client";

import { useState } from "react";
import DotGrid from "@/components/DotGrid";
import { projects } from "@/data/projects";
import type { Project, ProjectCategory } from "@/data/projects";

/* ── Filter tab definitions ───────────────────────────────────────────── */
type FilterOption = "All" | ProjectCategory;

const FILTERS: FilterOption[] = ["All", "Frontend", "Backend", "Full-Stack"];

/* ── Inline SVG icons (no icon library) ──────────────────────────────── */
function ExternalLinkIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 20 20"
      fill="currentColor"
      className="h-3.5 w-3.5"
      aria-hidden="true"
    >
      <path
        fillRule="evenodd"
        d="M4.25 5.5a.75.75 0 00-.75.75v8.5c0 .414.336.75.75.75h8.5a.75.75 0 00.75-.75v-4a.75.75 0 011.5 0v4A2.25 2.25 0 0112.75 17h-8.5A2.25 2.25 0 012 14.75v-8.5A2.25 2.25 0 014.25 4h5a.75.75 0 010 1.5h-5z"
        clipRule="evenodd"
      />
      <path
        fillRule="evenodd"
        d="M6.194 12.753a.75.75 0 001.06.053L16.5 4.44v2.81a.75.75 0 001.5 0v-4.5a.75.75 0 00-.75-.75h-4.5a.75.75 0 000 1.5h2.553l-9.056 8.194a.75.75 0 00-.053 1.06z"
        clipRule="evenodd"
      />
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      className="h-3.5 w-3.5"
      aria-hidden="true"
    >
      <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
    </svg>
  );
}

/* ── Category badge colour map ────────────────────────────────────────── */
const CATEGORY_COLOURS: Record<ProjectCategory, string> = {
  "Frontend":   "text-sky-400   border-sky-500/20   bg-sky-500/10",
  "Backend":    "text-violet-400 border-violet-500/20 bg-violet-500/10",
  "Full-Stack": "text-indigo-400 border-indigo-500/20 bg-indigo-500/10",
};

/* ── Single project card ──────────────────────────────────────────────── */
function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="group relative flex flex-col rounded-2xl border border-white/[0.07] bg-[#111118] p-6 shadow-lg transition-all duration-300 hover:-translate-y-1.5 hover:border-indigo-500/40 hover:shadow-indigo-950/60">

      {/* Top gradient accent line */}
      <div className="absolute inset-x-0 top-0 h-px rounded-t-2xl bg-gradient-to-r from-transparent via-indigo-500/50 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

      {/* Category badge */}
      <div className="mb-4 flex items-center justify-between">
        <span
          className={[
            "inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-medium",
            CATEGORY_COLOURS[project.category],
          ].join(" ")}
        >
          {project.category}
        </span>

        {/* Subtle card index glow dot */}
        <span className="h-1.5 w-1.5 rounded-full bg-indigo-500/40 group-hover:bg-indigo-400 transition-colors duration-300" />
      </div>

      {/* Title */}
      <h3 className="mb-2 text-base font-semibold text-white transition-colors duration-200 group-hover:text-indigo-300">
        {project.title}
      </h3>

      {/* Description */}
      <p className="mb-5 flex-1 text-sm leading-relaxed text-zinc-500 group-hover:text-zinc-400 transition-colors duration-200">
        {project.description}
      </p>

      {/* Stack badges */}
      <div className="mb-6 flex flex-wrap gap-1.5">
        {project.stack.map((tech) => (
          <span
            key={tech}
            className="rounded-full border border-white/[0.06] bg-white/[0.03] px-2.5 py-0.5 text-[11px] font-medium text-zinc-500"
          >
            {tech}
          </span>
        ))}
      </div>

      {/* Links */}
      <div className="mt-auto flex items-center gap-3">
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-full bg-indigo-600 px-4 py-1.5 text-xs font-semibold text-white shadow-md shadow-indigo-950/50 transition-all duration-200 hover:bg-indigo-500 hover:-translate-y-0.5 active:translate-y-0"
        >
          <ExternalLinkIcon />
          Live Demo
        </a>
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.10] bg-white/[0.04] px-4 py-1.5 text-xs font-semibold text-zinc-400 transition-all duration-200 hover:border-indigo-500/40 hover:bg-indigo-500/10 hover:text-white hover:-translate-y-0.5 active:translate-y-0"
        >
          <GitHubIcon />
          GitHub
        </a>
      </div>
    </article>
  );
}

/* ── Projects section ─────────────────────────────────────────────────── */
export default function Projects() {
  const [activeFilter, setActiveFilter] = useState<FilterOption>("All");
  const [animating,    setAnimating]    = useState(false);

  const filtered =
    activeFilter === "All"
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  const handleFilter = (filter: FilterOption) => {
    if (filter === activeFilter) return;
    /* Brief opacity dip so the grid swap feels intentional */
    setAnimating(true);
    setTimeout(() => {
      setActiveFilter(filter);
      setAnimating(false);
    }, 150);
  };

  return (
    <section
      id="projects"
      className="relative overflow-hidden bg-[#0a0a0a] py-24 sm:py-32"
    >
      {/* Shared dot-grid background */}
      <DotGrid />

      {/* Radial glow — offset to the right to differentiate from Hero */}
      <div
        className="pointer-events-none absolute right-0 top-1/2 -z-10 h-[500px] w-[500px] -translate-y-1/2 translate-x-1/3 rounded-full bg-indigo-700/8 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute left-0 bottom-0 -z-10 h-[300px] w-[300px] translate-y-1/4 -translate-x-1/4 rounded-full bg-violet-700/8 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-6 lg:px-8">

        {/* ── Section header ──────────────────────────────── */}
        <div className="mb-14 flex flex-col items-center text-center">
          <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-indigo-500/20 bg-indigo-500/10 px-4 py-1.5 text-xs font-medium text-indigo-400">
            <span className="h-1.5 w-1.5 rounded-full bg-indigo-400" />
            Live Projects
          </span>

          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl xl:text-5xl">
            Things I&apos;ve{" "}
            <span className="animate-gradient bg-gradient-to-r from-indigo-400 via-violet-400 to-sky-400 bg-clip-text text-transparent">
              Built
            </span>
          </h2>

          <p className="mt-4 max-w-xl text-base leading-relaxed text-zinc-500">
            A selection of real-world projects spanning front-end interfaces,
            back-end services, and full-stack applications.
          </p>
        </div>

        {/* ── Filter tabs ─────────────────────────────────── */}
        <div className="mb-10 flex justify-center">
          <div className="inline-flex gap-1 rounded-full border border-white/[0.08] bg-white/[0.03] p-1">
            {FILTERS.map((filter) => {
              const isActive = filter === activeFilter;
              return (
                <button
                  key={filter}
                  onClick={() => handleFilter(filter)}
                  className={[
                    "rounded-full px-5 py-2 text-sm font-medium transition-all duration-200",
                    isActive
                      ? "bg-indigo-600 text-white shadow-md shadow-indigo-900/50"
                      : "text-zinc-400 hover:text-white hover:bg-white/[0.05]",
                  ].join(" ")}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>

        {/* ── Project grid ────────────────────────────────── */}
        <div
          className={[
            "grid gap-6 sm:grid-cols-2 lg:grid-cols-3 transition-opacity duration-150",
            animating ? "opacity-0" : "opacity-100",
          ].join(" ")}
        >
          {filtered.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

        {/* Empty state (future-proof) */}
        {filtered.length === 0 && (
          <p className="mt-12 text-center text-sm text-zinc-600">
            No projects in this category yet.
          </p>
        )}
      </div>
    </section>
  );
}
