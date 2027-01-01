"use client";

import { useRef, useEffect, useState } from "react";
import { GoldOrbFallback } from "./GoldOrbFallback";
import { Magnetic } from "./Motion";
import QuickContact from "./QuickContact";
import { deductions } from "@/data/deductions";
import dynamic from "next/dynamic";
import Image from "next/image";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  type Variants,
} from "framer-motion";
import DotGrid from "@/components/DotGrid";

/* ── Three.js scene — SSR disabled ───────────────────────────────────── */
const Hero3DScene = dynamic(() => import("@/components/Hero3DScene"), {
  ssr: false,
  loading: GoldOrbFallback,
});

function DeferredScene() {
  const ref = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const device = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };
    if (!ref.current || device.connection?.saveData || (device.deviceMemory ?? 8) <= 2 ||
        navigator.hardwareConcurrency <= 2 || !("IntersectionObserver" in window)) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    let near = false;
    const sync = () => setReady(near && !reduce.matches);
    const observer = new IntersectionObserver(([entry]) => {
      near = entry.isIntersecting;
      sync();
    }, { rootMargin: "160px" });
    observer.observe(ref.current);
    reduce.addEventListener("change", sync);
    return () => {
      observer.disconnect();
      reduce.removeEventListener("change", sync);
    };
  }, []);
  return <div aria-hidden="true" ref={ref} className="absolute inset-0">
    {ready ? <Hero3DScene /> : <GoldOrbFallback />}
  </div>;
}

const STACK_BADGES = ["Next.js", "NestJS", "TypeScript", "PostgreSQL", "Three.js"];

/* ── Cubic bezier typed correctly for framer-motion ─────────────────── */
const EASE_OUT: [number, number, number, number] = [0.25, 0.46, 0.45, 0.94];

/* ── Framer Motion variants ───────────────────────────────────────────── */
const containerVariants: Variants = {
  hidden:  {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
};

const itemVariants: Variants = {
  hidden:  { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE_OUT } },
};

const loops = [deductions[2], deductions[0], deductions[1]];

function Terminal() {
  const ref = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    const allowed = matchMedia("(min-width: 1024px) and (prefers-reduced-motion: no-preference)");
    if (paused || !ref.current || !("IntersectionObserver" in window)) return;
    let visible = false;
    let timer: number | undefined;
    function sync() {
      window.clearInterval(timer);
      if (visible && allowed.matches && !document.hidden) {
        timer = window.setInterval(() => setIndex(i => (i + 1) % loops.length), 6800);
      }
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(ref.current);
    allowed.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      observer.disconnect();
      window.clearInterval(timer);
      allowed.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
    };
  }, [paused]);

  return (
    <div ref={ref} className="absolute -bottom-8 left-0 z-10 hidden w-[21rem] rounded-2xl border border-accent/30 bg-surface/95 px-4 pb-4 font-mono shadow-2xl lg:block">
      <div className="mb-3 flex items-center justify-between border-b border-line text-[11px] text-accent">
        <span>Live Deduction Terminal</span>
        <span>0{index + 1} / 03</span>
        <button type="button" className="min-h-11 cursor-pointer motion-reduce:hidden"
          onClick={() => setPaused(!paused)}>{paused ? "Resume" : "Pause"}</button>
        <button type="button" className="hidden min-h-11 motion-reduce:block"
          onClick={() => setIndex(i => (i + 1) % loops.length)}>Next</button>
      </div>
      <div key={index} className="terminal-lines text-[11px] leading-6">
        {loops[index].map((line, i) => (
          <p key={line} className={["text-muted", "text-foreground", "text-accent"][i]}>
            {"> " + ["Observing", "Deduced", "Engineered"][i] + ": " + line + (i === 2 ? " ✓" : "")}
          </p>
        ))}
      </div>
    </div>
  );
}

/* ── Mouse-following gold spotlight ──────────────────────────────────── */
function GoldSpotlight() {
  const sectionRef = useRef<HTMLDivElement>(null);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);

  const springConfig = { stiffness: 60, damping: 25, mass: 0.8 };
  const x = useSpring(rawX, springConfig);
  const y = useSpring(rawY, springConfig);

  const translateX = useTransform(x, (v) => `${v - 300}px`);
  const translateY = useTransform(y, (v) => `${v - 300}px`);

  useEffect(() => {
    const section = sectionRef.current?.parentElement;
    if (!section) return;
    const handleMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const rect = section.getBoundingClientRect();
      rawX.set(e.clientX - rect.left);
      rawY.set(e.clientY - rect.top);
    };
    section.addEventListener("pointermove", handleMove);
    return () => section.removeEventListener("pointermove", handleMove);
  }, [rawX, rawY]);

  return (
    <div ref={sectionRef} className="absolute inset-0 pointer-events-none overflow-hidden">
      <motion.div
        className="motion-reduce:hidden hidden lg:block absolute w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(197,164,109,0.07) 0%, rgba(197,164,109,0.03) 40%, transparent 70%)",
          x: translateX,
          y: translateY,
        }}
      />
    </div>
  );
}

/* ── Hero ──────────────────────────────────────────────────────────────── */
export default function Hero() {
  const [avatarFailed, setAvatarFailed] = useState(false);
  return (
    <section
      id="hero"
      className="relative flex lg:min-h-screen items-center overflow-hidden bg-background"
    >
      <DotGrid />
      <GoldSpotlight />

      {/* Static ambient gold glow */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[700px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl"
        style={{ background: "rgba(197,164,109,0.05)" }}
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-6 pb-8 pt-20 lg:pb-20 lg:px-8 lg:pt-24">
        <div className="flex flex-col items-center gap-6 lg:flex-row lg:gap-12 lg:items-center lg:justify-between">

          {/* ── Left: text ────────────────────────────────── */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="flex flex-col items-center text-center lg:items-start lg:text-left lg:max-w-xl"
          >
            <motion.div
              variants={itemVariants}
              className="relative mb-3 grid size-14 place-items-center overflow-hidden rounded-full bg-surface text-lg font-semibold text-accent ring-1 ring-accent/65 shadow-[0_0_26px_rgb(197_164_109_/_25%)] sm:size-24"
            >
              {avatarFailed ? (
                <span aria-hidden="true">HSA</span>
              ) : (
                <Image
                  src="/images/hassan-avatar.jpg"
                  alt="Hassan Samir Alloush"
                  fill
                  unoptimized
                  sizes="(min-width: 640px) 96px, 80px"
                  className="scale-105 object-cover"
                  onError={() => setAvatarFailed(true)}
                />
              )}
            </motion.div>

            {/* Available badge */}
            <motion.div
              variants={itemVariants}
              className="mb-3 inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-medium text-green-800 dark:text-green-400"
              style={{ borderColor: "rgba(74,222,128,0.2)", background: "rgba(74,222,128,0.08)" }}
            >
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500" />
              </span>
              Available for Full-Stack Roles &amp; Freelance Projects
            </motion.div>

            <motion.h1
              variants={itemVariants}
              className="text-balance text-3xl font-bold leading-tight tracking-tight text-foreground sm:text-5xl xl:text-6xl"
            >
              Hassan Samir Alloush
            </motion.h1>
            <motion.p variants={itemVariants} className="mt-2 text-lg font-semibold text-accent sm:text-xl">
              Full-stack developer
            </motion.p>
            <motion.p variants={itemVariants} className="mt-3 flex items-center gap-1.5 text-sm text-muted">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className="size-4 shrink-0 text-accent" aria-hidden="true">
                <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
                <circle cx="12" cy="10" r="2.5" />
              </svg>
              Syria, Hama, Salamiyah
            </motion.p>

            {/* Sub-headline */}
            <motion.p
              variants={itemVariants}
              className="mt-4 max-w-lg text-base leading-relaxed text-muted sm:text-lg"
            >
              I build secure web apps with AI that people control.
              My three production systems are covered by 490+ automated tests.
            </motion.p>

            {/* Stack badges */}
            <motion.div
              variants={itemVariants}
              className="mt-6 hidden lg:flex flex-wrap justify-center gap-2 lg:justify-start"
            >
              {STACK_BADGES.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full px-3 py-1 text-xs font-medium text-muted"
                  style={{
                    border: "1px solid rgba(197,164,109,0.15)",
                    background: "rgba(197,164,109,0.04)",
                  }}
                >
                  {tech}
                </span>
              ))}
            </motion.div>

            {/* CTA buttons */}
            <motion.div
              variants={itemVariants}
              className="mt-5 flex flex-wrap justify-center gap-2 sm:gap-4 lg:justify-start"
            >
              {/* Primary — gold fill */}
              <Magnetic>
              <motion.a
                href="#projects"
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: "spring", stiffness: 400, damping: 20 }}
                className="group inline-flex items-center min-h-11 gap-2 rounded-full px-3 sm:px-5 py-3 text-sm font-semibold text-[#0a0a0a]"
                style={{
                  background: "linear-gradient(135deg, #C5A46D, #D8BD8A)",
                  boxShadow: "0 4px 24px rgba(197,164,109,0.3)",
                }}
              >
                View Projects
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                >
                  <path
                    fillRule="evenodd"
                    d="M3 10a.75.75 0 01.75-.75h10.638L10.23 5.29a.75.75 0 111.04-1.08l5.5 5.25a.75.75 0 010 1.08l-5.5 5.25a.75.75 0 11-1.04-1.08l4.158-3.96H3.75A.75.75 0 013 10z"
                    clipRule="evenodd"
                  />
                </svg>
              </motion.a>
              </Magnetic>

              {/* Download CV — ghost */}
              <Magnetic>
              <motion.a
                href="/Hassan_Alloush_CV.pdf"
                download
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: "spring", stiffness: 400, damping: 20 }}
                className="group inline-flex items-center min-h-11 gap-2 rounded-full px-3 sm:px-5 py-3 text-sm font-semibold text-secondary backdrop-blur-sm"
                style={{
                  border: "1px solid rgba(197,164,109,0.2)",
                  background: "rgba(197,164,109,0.04)",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor = "rgba(197,164,109,0.45)";
                  (e.currentTarget as HTMLElement).style.background   = "rgba(197,164,109,0.08)";
                  (e.currentTarget as HTMLElement).style.color        = "var(--gold-light)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor = "rgba(197,164,109,0.2)";
                  (e.currentTarget as HTMLElement).style.background   = "rgba(197,164,109,0.04)";
                  (e.currentTarget as HTMLElement).style.color        = "";
                }}
              >
                {/* Download icon */}
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor"
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5">
                  <path d="M10.75 2.75a.75.75 0 00-1.5 0v8.614L6.295 8.235a.75.75 0 10-1.09 1.03l4.25 4.5a.75.75 0 001.09 0l4.25-4.5a.75.75 0 00-1.09-1.03l-2.955 3.129V2.75z" />
                  <path d="M3.5 12.75a.75.75 0 00-1.5 0v2.5A2.75 2.75 0 004.75 18h10.5A2.75 2.75 0 0018 15.25v-2.5a.75.75 0 00-1.5 0v2.5c0 .69-.56 1.25-1.25 1.25H4.75c-.69 0-1.25-.56-1.25-1.25v-2.5z" />
                </svg>
                Download CV
              </motion.a>
              </Magnetic>
            </motion.div>
            <motion.div variants={itemVariants} className="mt-2">
              <QuickContact />
            </motion.div>
          </motion.div>

          {/* ── 3D scene + desktop terminal ─────────────── */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.4, ease: EASE_OUT }}
            className="relative aspect-square w-full max-w-[11rem] sm:max-w-[16rem] shrink-0 lg:max-w-[22rem] xl:max-w-[25rem]"
          >
            <div aria-hidden="true" className="scene-halo" />
            <DeferredScene />
            <Terminal />
          </motion.div>
        </div>

        {/* ── Scroll indicator ────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4, duration: 0.6 }}
          className="absolute bottom-3 left-1/2 hidden -translate-x-1/2 flex-col lg:flex items-center gap-1.5"
        >
          <span className="text-[10px] uppercase tracking-widest text-subtle">
            Scroll
          </span>
          <div
            className="flex h-8 w-5 items-start justify-center rounded-full border p-1"
            style={{ borderColor: "rgba(197,164,109,0.25)" }}
          >
            <span
              className="h-1.5 w-1.5 animate-bounce rounded-full"
              style={{ background: "var(--gold)" }}
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
