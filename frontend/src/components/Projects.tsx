"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { projects as fallback } from "@/data/projects";
import { deductions } from "@/data/deductions";
import { observe, recordInterest } from "@/lib/visit";
import { fetchProjects } from "@/lib/api";
import Architecture, { studies, type Selection } from "./Architecture";
import { Magnetic, TiltCard } from "./Motion";

const filters = ["All", "AI", "Commerce"] as const;
const collaborations = ["Team of 4 · Collaborative", "Open-Source · AI Workflow"];
const standards = ["490+ Automated Tests", "Docker & CI/CD", "Security-First (RBAC / Argon2id)", "Bilingual RTL/LTR"];

function Analysis({ index, active }: { index: number; active: boolean }) {
  const reduce = useReducedMotion();
  return (
    <AnimatePresence initial={false}>
      {active && <motion.div className="overflow-hidden" initial={{ height: 0, opacity: 0 }}
        animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}
        transition={{ duration: reduce ? 0 : 0.26 }}>
        <dl className="mb-5 space-y-3 border-l-2 border-accent bg-[var(--wash)] p-4 text-sm">
          {deductions[index].map((line, i) => (
            <div key={line}>
              <dt className="font-mono text-xs text-accent">{["Symptom", "Deduction", "Fix"][i]} {i < 2 ? "→" : "✓"}</dt>
              <dd className="mt-1 first-letter:uppercase">{line}</dd>
            </div>
          ))}
        </dl>
      </motion.div>}
    </AnimatePresence>
  );
}

export default function Projects() {
  const [projects, setProjects] = useState(fallback);
  const [filter, setFilter] = useState<typeof filters[number]>("All");
  const [deduce, setDeduce] = useState(false);
  const [selection, select] = useState<Selection | null>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    let active = true;
    fetchProjects().then(rows => { if (active) setProjects(rows); });
    return () => { active = false; };
  }, []);

  return (
    <section id="projects" data-analysis={deduce} aria-labelledby="work-title" className="relative isolate mx-auto max-w-6xl px-6 py-16 lg:px-8 lg:py-24">
      <p className="font-mono text-xs tracking-widest text-accent">SELECTED WORK / 2027</p>
      <h2 id="work-title" className="mt-3 text-4xl font-bold tracking-tight">Projects</h2>
      <div className="my-7 flex flex-wrap items-center justify-between gap-4">
        <div role="group" aria-label="Filter flagship projects" className="flex flex-wrap gap-1">
          {filters.map(item => (
            <button type="button" key={item} aria-pressed={filter === item} onClick={() => setFilter(item)}
              className="min-h-11 cursor-pointer rounded-full px-3 text-sm text-muted hover:text-foreground aria-pressed:bg-surface aria-pressed:text-accent aria-pressed:ring-1 aria-pressed:ring-accent">
              {item}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <span className="text-sm italic text-muted">See how I think</span>
        <button type="button" aria-pressed={deduce} onClick={() => {
          if (!deduce) observe("deduction");
          setDeduce(!deduce);
        }}
          className="analysis-toggle relative flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-accent px-4 text-sm font-medium text-accent aria-pressed:bg-accent aria-pressed:text-background">
          <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
            <path d="M2 12Q12 -3 22 12Q12 27 2 12Z"/><circle cx="12" cy="12" r="3"/>
          </svg>
          Deduction Mode
          <motion.span key={String(deduce)} aria-hidden="true" className="w-6 font-mono text-xs"
            initial={{ opacity: 0, scale: 0.7 }} animate={{ opacity: 1, scale: 1 }}
            transition={{ type: "spring", stiffness: 420, damping: 22 }}>{deduce ? "ON" : "OFF"}</motion.span>
        </button>
        </div>
      </div>
      <div className="grid gap-5 lg:grid-cols-3">
        {projects.slice(0, studies.length).map((project, index) => {
          const info = studies[index];
          if (filter !== "All" && filter !== info.type) return null;
          return (
            <motion.article key={info.name}
              initial={reduce ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ duration: reduce ? 0 : 0.45, delay: reduce ? 0 : index * 0.07 }}>
              <TiltCard beam className="flex flex-col p-6">
                <div className="flex items-center justify-between font-mono text-xs text-accent">
                  <span>0{index + 1} / {info.type}</span><span>{info.tests}</span>
                </div>
                <h3 className="mt-5 text-2xl font-semibold tracking-tight">
                  {project.title.split(" — ")[0]}
                  <span className="mt-1 block text-base font-medium tracking-normal text-accent">{project.title.split(" — ")[1]}</span>
                </h3>
                <p className="my-5 text-sm leading-6 text-muted">{info.problem}</p>
                <Analysis index={index} active={deduce} />
                <ul className="mt-auto flex flex-wrap gap-1.5">
                  {project.stack.map(tool => <li key={tool} className="rounded-md border border-line px-2 py-1 text-xs text-muted">{tool}</li>)}
                </ul>
                <div className="mt-5 flex flex-col items-start gap-3 border-t border-line pt-4 text-sm">
                  <Magnetic>
                    <button type="button" aria-haspopup="dialog"
                      className="min-h-11 cursor-pointer rounded-full bg-accent px-5 font-semibold text-background hover:bg-accent-hover"
                      onClick={event => {
                        const trigger = event.currentTarget;
                        const rect = trigger.getBoundingClientRect();
                        recordInterest(info.type === "Commerce" ? "Commerce" : "AI");
                        select({ study: info, trigger, x: (rect.left + rect.width / 2 - innerWidth / 2) * 0.35,
                          y: (rect.top + rect.height / 2 - innerHeight / 2) * 0.35 });
                      }}>View Architecture</button>
                  </Magnetic>
                  {project.githubUrl ?
                    <a className="inline-flex min-h-11 items-center font-semibold text-accent hover:underline" href={project.githubUrl} aria-label={info.name + " on GitHub"}>GitHub ↗</a> :
                    <span className="rounded-lg border border-line px-3 py-2 text-xs text-muted">Client Project · Private Repository</span>}
                </div>
              </TiltCard>
            </motion.article>
          );
        })}
      </div>
      <h3 className="mt-14 mb-6 text-2xl font-semibold">Collaborative &amp; Open-Source</h3>
      <div className="grid gap-5 md:grid-cols-2">
        {projects.slice(studies.length).map((project, i) => (
          <motion.article key={project.githubUrl} initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ delay: i * 0.08 }}>
            <TiltCard className="flex flex-col p-6">
              <p className="font-mono text-xs text-accent">{collaborations[i]}</p>
              <h4 className="mt-3 text-lg font-semibold">{project.title}</h4>
              <p className="my-4 grow text-sm leading-6 text-muted">{project.description}</p>
              <Analysis index={studies.length + i} active={deduce} />
              <p className="text-xs text-muted">{project.stack.join(" · ")}</p>
              <a className="mt-2 inline-flex min-h-11 w-fit items-center text-sm font-semibold text-accent hover:underline"
                href={project.githubUrl} aria-label={project.title + " on GitHub"}>GitHub ↗</a>
            </TiltCard>
          </motion.article>
        ))}
      </div>
      <ul aria-label="Engineering standards" className="mt-12 grid gap-5 border-y border-line py-6 text-center text-sm font-medium text-accent sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-line">
        {standards.map(item => <li key={item}>{item}</li>)}
      </ul>
      <AnimatePresence>
        {selection && <Architecture selection={selection} dismiss={() => select(null)} />}
      </AnimatePresence>
    </section>
  );
}
