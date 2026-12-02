"use client";

import { useRef, useEffect } from "react";
import dynamic from "next/dynamic";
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
  loading: () => (
    <div
      className="hidden lg:block w-80 h-80 xl:w-96 xl:h-96 rounded-full"
      style={{
        background:
          "radial-gradient(circle, rgba(197,164,109,0.08) 0%, transparent 70%)",
      }}
    />
  ),
});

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

/* ── Floating code badge (desktop overlay on 3D scene) ───────────────── */
function CodeBadge() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: [0, -6, 0] }}
      transition={{
        opacity: { duration: 0.6, delay: 0.9 },
        y:       { duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.9 },
      }}
      className="hidden lg:block absolute -bottom-6 -left-6 z-10"
    >
      <div
        className="rounded-xl p-4 shadow-2xl"
        style={{
          background: "#111113",
          border: "1px solid rgba(197,164,109,0.18)",
          boxShadow: "0 16px 40px rgba(0,0,0,0.5), 0 0 0 1px rgba(197,164,109,0.08)",
          minWidth: "200px",
        }}
      >
        {/* Traffic-light dots */}
        <div className="mb-3 flex gap-1">
          <span className="h-2 w-2 rounded-full bg-red-500/70"    />
          <span className="h-2 w-2 rounded-full bg-yellow-500/70" />
          <span className="h-2 w-2 rounded-full bg-green-500/70"  />
        </div>
        <pre className="font-mono text-[10px] leading-5 text-zinc-300">
          <span style={{ color: "#C5A46D" }}>const</span>
          <span className="text-white"> dev </span>
          <span className="text-zinc-500">= {"{"}</span>{"\n"}
          {"  "}
          <span style={{ color: "#D8BD8A" }}>name</span>
          <span className="text-zinc-500">: </span>
          <span className="text-green-400">&quot;hassan&quot;</span>
          <span className="text-zinc-500">,</span>{"\n"}
          {"  "}
          <span style={{ color: "#D8BD8A" }}>status</span>
          <span className="text-zinc-500">: </span>
          <span className="text-green-400">&quot;open&quot;</span>{"\n"}
          <span className="text-zinc-500">{"}"}</span>
          <span style={{ color: "#C5A46D" }}>;</span>
        </pre>
        <span
          className="inline-block mt-0.5 h-3 w-0.5 animate-blink"
          style={{ background: "#C5A46D" }}
        />
      </div>
    </motion.div>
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
    const section = sectionRef.current;
    if (!section) return;
    const handleMove = (e: MouseEvent) => {
      const rect = section.getBoundingClientRect();
      rawX.set(e.clientX - rect.left);
      rawY.set(e.clientY - rect.top);
    };
    section.addEventListener("mousemove", handleMove);
    return () => section.removeEventListener("mousemove", handleMove);
  }, [rawX, rawY]);

  return (
    <div ref={sectionRef} className="absolute inset-0 pointer-events-none overflow-hidden">
      <motion.div
        className="absolute w-[600px] h-[600px] rounded-full pointer-events-none"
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
  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center overflow-hidden bg-[#0a0a0a]"
    >
      <DotGrid />
      <GoldSpotlight />

      {/* Static ambient gold glow */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[700px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl"
        style={{ background: "rgba(197,164,109,0.05)" }}
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-6 pb-16 pt-32 lg:px-8 lg:pt-24">
        <div className="flex flex-col items-center gap-16 lg:flex-row lg:items-center lg:justify-between">

          {/* ── Left: text ────────────────────────────────── */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="flex flex-col items-center text-center lg:items-start lg:text-left lg:max-w-xl"
          >
            {/* Available badge */}
            <motion.div
              variants={itemVariants}
              className="mb-6 inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-medium text-green-400"
              style={{ borderColor: "rgba(74,222,128,0.2)", background: "rgba(74,222,128,0.08)" }}
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500" />
              </span>
              Available for remote work worldwide
            </motion.div>

            {/* Headline */}
            <motion.h1
              variants={itemVariants}
              className="text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl xl:text-6xl"
            >
              I build scalable{" "}
              <span
                className="animate-gradient bg-clip-text text-transparent"
                style={{
                  backgroundImage: "linear-gradient(90deg, #C5A46D, #D8BD8A, #C5A46D)",
                  backgroundSize: "200% auto",
                }}
              >
                full-stack
              </span>
              <br />
              web products —{" "}
              <span style={{ color: "#C5A46D" }}>end to end.</span>
            </motion.h1>

            {/* Sub-headline */}
            <motion.p
              variants={itemVariants}
              className="mt-6 max-w-lg text-base leading-relaxed text-zinc-400 sm:text-lg"
            >
              From database schema to deployed UI — I own the full delivery
              cycle using{" "}
              <span className="text-zinc-200">Next.js</span>,{" "}
              <span className="text-zinc-200">NestJS</span>, and{" "}
              <span className="text-zinc-200">PostgreSQL</span> so your product
              ships fast and scales further.
            </motion.p>

            {/* Stack badges */}
            <motion.div
              variants={itemVariants}
              className="mt-6 flex flex-wrap justify-center gap-2 lg:justify-start"
            >
              {STACK_BADGES.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full px-3 py-1 text-xs font-medium text-zinc-400"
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
              className="mt-10 flex flex-wrap justify-center gap-4 lg:justify-start"
            >
              {/* Primary — gold fill */}
              <motion.a
                href="#projects"
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: "spring", stiffness: 400, damping: 20 }}
                className="group inline-flex items-center gap-2 rounded-full px-7 py-3 text-sm font-semibold text-[#0a0a0a]"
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

              {/* Download Résumé — ghost */}
              <motion.a
                href="/resume.pdf"
                download
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: "spring", stiffness: 400, damping: 20 }}
                className="group inline-flex items-center gap-2 rounded-full px-7 py-3 text-sm font-semibold text-zinc-200 backdrop-blur-sm"
                style={{
                  border: "1px solid rgba(197,164,109,0.2)",
                  background: "rgba(197,164,109,0.04)",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor = "rgba(197,164,109,0.45)";
                  (e.currentTarget as HTMLElement).style.background   = "rgba(197,164,109,0.08)";
                  (e.currentTarget as HTMLElement).style.color        = "#D8BD8A";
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
                Download Résumé
              </motion.a>
            </motion.div>
          </motion.div>

          {/* ── Right: 3D scene + floating code badge ─────── */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.4, ease: EASE_OUT }}
            className="relative flex items-center justify-center"
          >
            <Hero3DScene />
            <CodeBadge />
          </motion.div>
        </div>

        {/* ── Scroll indicator ────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4, duration: 0.6 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5"
        >
          <span className="text-[10px] uppercase tracking-widest text-zinc-600">
            Scroll
          </span>
          <div
            className="flex h-8 w-5 items-start justify-center rounded-full border p-1"
            style={{ borderColor: "rgba(197,164,109,0.25)" }}
          >
            <span
              className="h-1.5 w-1.5 animate-bounce rounded-full"
              style={{ background: "#C5A46D" }}
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
