"use client";

import { motion, MotionConfig, useReducedMotion, useScroll, useSpring } from "framer-motion";
import type { PointerEvent, ReactNode } from "react";

export function MotionProvider({ children }: { children: ReactNode }) {
  const reduce = useReducedMotion();
  return <MotionConfig reducedMotion="user" skipAnimations={!!reduce}><ScrollProgress />{children}</MotionConfig>;
}

export function TiltCard({ children, className, beam = false }: { beam?: boolean; children: ReactNode; className: string }) {
  function follow(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse" || !matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)").matches) return;
    const { left, top, width, height } = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - left) / width;
    const y = (event.clientY - top) / height;
    const style = event.currentTarget.style;
    style.setProperty("--spot", x * 100 + "% " + y * 100 + "%");
    style.setProperty("--pitch", (0.5 - y) * 5 + "deg");
    style.setProperty("--yaw", (x - 0.5) * 5 + "deg");
  }

  return <div data-beam={beam} onPointerMove={follow} className={"tilt-card relative h-full overflow-hidden rounded-2xl border border-line bg-surface " + className}>{children}</div>;
}

function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 30 });
  return <motion.div aria-hidden="true" className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-0.5 origin-left bg-accent motion-reduce:hidden" style={{ scaleX }} />;
}

export function Magnetic({ children, full = false }: { children: ReactNode; full?: boolean }) {
  const reduce = useReducedMotion();
  const x = useSpring(0, { stiffness: 320, damping: 24 });
  const y = useSpring(0, { stiffness: 320, damping: 24 });
  function reset() {
    x.set(0);
    y.set(0);
  }
  return (
    <span className={full ? "block w-full" : "inline-flex"} onPointerLeave={reset} onPointerCancel={reset}
      onPointerMove={event => {
        if (reduce || event.pointerType !== "mouse" || !matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)").matches) return;
        const box = event.currentTarget.getBoundingClientRect();
        x.set(((event.clientX - box.left) / box.width - 0.5) * 10);
        y.set(((event.clientY - box.top) / box.height - 0.5) * 7);
      }}>
      <motion.span className={full ? "block w-full" : "inline-flex"} style={reduce ? {} : { x, y }}>{children}</motion.span>
    </span>
  );
}
