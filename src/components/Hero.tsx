"use client";

import { useEffect, useRef } from "react";

const STACK_BADGES = ["MERN", "Next.js", "NestJS", "TypeScript", "REST & GraphQL"];

/* ── Dot-grid canvas background ───────────────────────────────────────── */
function DotGrid() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx    = canvas.getContext("2d");
    if (!ctx) return;

    let raf: number = 0;

    const draw = () => {
      const { width, height } = canvas;
      ctx.clearRect(0, 0, width, height);

      const gap  = 28;
      const cols = Math.ceil(width  / gap);
      const rows = Math.ceil(height / gap);

      for (let c = 0; c <= cols; c++) {
        for (let r = 0; r <= rows; r++) {
          ctx.beginPath();
          ctx.arc(c * gap, r * gap, 1, 0, Math.PI * 2);
          ctx.fillStyle = "rgba(99,102,241,0.18)"; // indigo-500 at low opacity
          ctx.fill();
        }
      }
    };

    const resize = () => {
      canvas.width  = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
      draw();
    };

    resize();
    window.addEventListener("resize", resize);
    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 h-full w-full pointer-events-none select-none"
      aria-hidden="true"
    />
  );
}

/* ── Orbiting code card decoration ────────────────────────────────────── */
function CodeCard() {
  return (
    <div className="animate-float hidden lg:block">
      <div className="relative w-72 xl:w-80 rounded-2xl border border-white/[0.08] bg-[#111118] p-5 shadow-2xl shadow-indigo-950/60">
        {/* Traffic-light dots */}
        <div className="mb-4 flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-red-500/70"   />
          <span className="h-2.5 w-2.5 rounded-full bg-yellow-500/70"/>
          <span className="h-2.5 w-2.5 rounded-full bg-green-500/70" />
        </div>

        {/* Mock code */}
        <pre className="font-mono text-xs leading-6 text-zinc-300 overflow-hidden">
          <span className="text-indigo-400">const</span>
          <span className="text-white"> developer </span>
          <span className="text-zinc-500">= {"{"}</span>{"\n"}
          {"  "}
          <span className="text-sky-400">name</span>
          <span className="text-zinc-500">: </span>
          <span className="text-green-400">&quot;Hassan&quot;</span>
          <span className="text-zinc-500">,</span>{"\n"}
          {"  "}
          <span className="text-sky-400">stack</span>
          <span className="text-zinc-500">: [</span>
          <span className="text-green-400">&quot;MERN&quot;</span>
          <span className="text-zinc-500">, </span>
          <span className="text-green-400">&quot;Next.js&quot;</span>
          <span className="text-zinc-500">],</span>{"\n"}
          {"  "}
          <span className="text-sky-400">status</span>
          <span className="text-zinc-500">: </span>
          <span className="text-green-400">&quot;open to work&quot;</span>
          <span className="text-zinc-500">,</span>{"\n"}
          {"  "}
          <span className="text-sky-400">coffee</span>
          <span className="text-zinc-500">: </span>
          <span className="text-orange-400">Infinity</span>{"\n"}
          <span className="text-zinc-500">{"}"}</span>
          <span className="text-indigo-400">;</span>
        </pre>

        {/* Blinking cursor */}
        <span className="inline-block mt-1 h-3.5 w-0.5 animate-blink bg-indigo-400" />
      </div>

      {/* Glow halo */}
      <div className="absolute -inset-6 rounded-3xl bg-indigo-600/10 blur-2xl -z-10" />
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
      {/* Dot grid background */}
      <DotGrid />

      {/* Radial glow behind content */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-indigo-700/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-6 pb-16 pt-32 lg:px-8 lg:pt-24">
        <div className="flex flex-col items-center gap-16 lg:flex-row lg:items-center lg:justify-between">

          {/* ── Left: text ──────────────────────────────────── */}
          <div className="flex flex-col items-center text-center lg:items-start lg:text-left lg:max-w-xl">

            {/* Available badge */}
            <div
              className="opacity-0-init animate-fade-in delay-100 mb-6 inline-flex items-center gap-2 rounded-full border border-green-500/20 bg-green-500/10 px-4 py-1.5 text-xs font-medium text-green-400"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500" />
              </span>
              Available for new opportunities
            </div>

            {/* Headline */}
            <h1
              className="opacity-0-init animate-fade-in-up delay-200 text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl xl:text-6xl"
            >
              Building{" "}
              <span
                className="animate-gradient bg-gradient-to-r from-indigo-400 via-violet-400 to-sky-400 bg-clip-text text-transparent"
              >
                Full-Stack
              </span>
              <br />
              Experiences That{" "}
              <span className="text-indigo-400">Scale.</span>
            </h1>

            {/* Sub-headline */}
            <p
              className="opacity-0-init animate-fade-in-up delay-300 mt-6 max-w-lg text-base leading-relaxed text-zinc-400 sm:text-lg"
            >
              I&apos;m a full-stack developer crafting fast, accessible, and
              production-ready web apps with{" "}
              <span className="text-zinc-200">MERN</span>,{" "}
              <span className="text-zinc-200">Next.js</span>, and{" "}
              <span className="text-zinc-200">NestJS</span>.
            </p>

            {/* Stack badges */}
            <div
              className="opacity-0-init animate-fade-in-up delay-400 mt-6 flex flex-wrap justify-center gap-2 lg:justify-start"
            >
              {STACK_BADGES.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-white/[0.08] bg-white/[0.04] px-3 py-1 text-xs font-medium text-zinc-400"
                >
                  {tech}
                </span>
              ))}
            </div>

            {/* CTA buttons */}
            <div
              className="opacity-0-init animate-fade-in-up delay-500 mt-10 flex flex-wrap justify-center gap-4 lg:justify-start"
            >
              {/* Primary */}
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-full bg-indigo-600 px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-900/50 transition-all duration-200 hover:bg-indigo-500 hover:-translate-y-0.5 hover:shadow-indigo-800/60 active:translate-y-0"
              >
                View Projects
                {/* Arrow icon */}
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
              </a>

              {/* Ghost / secondary */}
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full border border-white/[0.12] bg-white/[0.04] px-7 py-3 text-sm font-semibold text-zinc-200 backdrop-blur-sm transition-all duration-200 hover:border-indigo-500/40 hover:bg-indigo-500/10 hover:text-white hover:-translate-y-0.5 active:translate-y-0"
              >
                Contact Me
              </a>
            </div>
          </div>

          {/* ── Right: code card ────────────────────────────── */}
          <div
            className="opacity-0-init animate-fade-in delay-600 relative flex items-center justify-center"
          >
            <CodeCard />
          </div>
        </div>

        {/* ── Scroll indicator ───────────────────────────────── */}
        <div
          className="opacity-0-init animate-fade-in delay-700 absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5"
        >
          <span className="text-[10px] uppercase tracking-widest text-zinc-600">
            Scroll
          </span>
          <div className="flex h-8 w-5 items-start justify-center rounded-full border border-zinc-700 p-1">
            <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-indigo-500" />
          </div>
        </div>
      </div>
    </section>
  );
}
