"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { observe } from "@/lib/visit";
import { Magnetic } from "./Motion";

export const EMAIL = "hassan.alloush.dev@gmail.com";

export default function QuickContact({ includeCV = false }: { includeCV?: boolean }) {
  const [status, setStatus] = useState("Copy Email");
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  async function copy() {
    window.clearTimeout(timer.current);
    try {
      await navigator.clipboard.writeText(EMAIL);
      setStatus("Copied ✓");
      observe("copy");
    } catch {
      setStatus("Select email");
    }
    timer.current = window.setTimeout(() => setStatus("Copy Email"), 3500);
  }

  return (
    <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-sm font-medium lg:justify-start">
      <Magnetic>
        <button type="button" onClick={copy} aria-live="polite"
          className={"min-h-11 min-w-24 cursor-pointer rounded-full border border-line px-3 transition-colors " +
            (status === "Copied ✓" ? "bg-green-500/10 text-green-800 dark:text-green-400" : "text-accent hover:bg-[var(--wash)]")}>
          <AnimatePresence mode="wait" initial={false}>
            <motion.span key={status} className="block" initial={{ y: 4, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }} exit={{ y: -4, opacity: 0 }} transition={{ duration: 0.13 }}>
              {status}
            </motion.span>
          </AnimatePresence>
        </button>
      </Magnetic>
      {includeCV && <Magnetic><a className="py-3 text-accent hover:underline" download href="/Hassan_Alloush_CV.pdf">Download CV</a></Magnetic>}
      <a className="py-3 text-muted hover:text-accent" href="https://www.linkedin.com/in/hassan-alloush-58417330b">LinkedIn ↗</a>
      <a className="py-3 text-muted hover:text-accent" href="https://github.com/hassan-developer-7">GitHub ↗</a>
      {includeCV && <a className="py-3 text-muted hover:text-accent" href="https://www.instagram.com/hassan.developer">Instagram ↗</a>}
      {status === "Select email" && <span role="status" className="basis-full select-all text-accent">{EMAIL}</span>}
    </div>
  );
}
