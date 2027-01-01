"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { recall, remember } from "@/lib/visit";

const messages = {
  night: "Late-night code review, or hunting for a developer?",
  projects: "Straight to the Projects—you value proof over promises.",
  deduction: "I knew you'd click that.",
  copy: "Good move. I reply fast.",
};
type Signal = keyof typeof messages;

export default function ColdRead() {
  const [message, show] = useState<Signal | null>(null);
  useEffect(() => {
    let hide: number | undefined;
    let pending: number | undefined;
    let delayed: Signal | undefined;
    function offer(signal: Signal) {
      if (recall("seen." + signal) || document.hidden) return;
      const wait = Number(recall("nextRead") ?? 0) - Date.now();
      if (wait > 0) {
        if (signal === "night" || signal === "projects") return;
        window.clearTimeout(pending);
        delayed = signal;
        pending = window.setTimeout(() => {
          if (delayed && !document.querySelector("dialog[open]")) offer(delayed);
        }, wait);
        return;
      }
      remember("seen." + signal);
      remember("nextRead", String(Date.now() + 9000));
      show(signal);
      window.clearTimeout(hide);
      hide = window.setTimeout(() => show(null), 5200);
    }
    const action = (event: Event) => offer((event as CustomEvent<Signal>).detail);
    window.addEventListener("portfolio:observe", action);
    const hour = new Date().getHours();
    const night = window.setTimeout(() => {
      if ((hour >= 22 || hour < 5) && window.scrollY < 100) offer("night");
    }, 1800);

    const projects = document.getElementById("projects");
    let start: number | undefined;
    function scroll() {
      if (!projects) return;
      start ??= performance.now();
      const top = projects.getBoundingClientRect().top;
      if (performance.now() - start > 1400 || top < -100 || (location.hash && location.hash !== "#projects")) {
        window.removeEventListener("scroll", scroll);
      } else if (top < 120 && window.scrollY > 300) {
        window.removeEventListener("scroll", scroll);
        offer("projects");
      }
    }
    if (window.scrollY < 100 && !location.hash) window.addEventListener("scroll", scroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", scroll);
      window.removeEventListener("portfolio:observe", action);
      window.clearTimeout(night);
      window.clearTimeout(hide);
      window.clearTimeout(pending);
    };
  }, []);

  return (
    <div role="status" className="pointer-events-none fixed inset-x-4 bottom-5 z-40 mx-auto max-w-md sm:right-auto sm:left-6">
      <AnimatePresence>
        {message && <motion.div key={message} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 4 }} transition={{ duration: 0.25 }}
          className="flex items-center gap-3 rounded-3xl border border-accent/35 bg-surface/95 py-1 pr-1 pl-5 text-sm shadow-lg backdrop-blur-md">
          <span aria-hidden="true" className="text-accent">◇</span>
          {messages[message]}
          <button type="button" aria-label="Dismiss observation" onClick={() => show(null)}
            className="pointer-events-auto size-11 shrink-0 cursor-pointer rounded-full text-xl text-accent hover:bg-[var(--wash)]">×</button>
        </motion.div>}
      </AnimatePresence>
    </div>
  );
}
