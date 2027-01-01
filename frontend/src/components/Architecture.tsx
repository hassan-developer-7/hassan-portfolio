"use client";

import { useLayoutEffect, useRef } from "react";
import { motion } from "framer-motion";

export const studies = [
  {
    name: "Product Copilot", type: "AI", tests: "85 tests", note: "AI tool approvals",
    problem: "Product teams need help updating plans without giving an AI assistant unrestricted access to their backlog.",
    design: "Next.js 16 and NestJS 11 share Zod contracts in one monorepo. Prisma 7 persists changes in PostgreSQL 17. Multi-stage Docker builds run as a non-root user.",
    reason: "Gemini can propose actions through four allowlisted tools. A person approves the action before it runs.",
    security: "Argon2id protects passwords. Two roles govern access, per-actor quotas limit AI usage and optimistic locking prevents one edit from silently replacing another.",
    metrics: "85 passing tests across 8 suites.",
  },
  {
    name: "ApplyFlow", type: "AI", tests: "29 tests", note: "Concurrency & lease locking",
    problem: "Job seekers need to compare applications without mixing private records or relying on analysis of an outdated job listing.",
    design: "Eight Next.js routes use TanStack Query and a same-origin API proxy. NestJS handles ownership checks and Gemini analysis, with Prisma and PostgreSQL storing application data.",
    reason: "A lease limits duplicate analysis. A freshness check stops a late Gemini response from replacing a newer result.",
    security: "JWTs stay in HttpOnly cookies. Argon2id protects passwords and each request is scoped to the record owner.",
    metrics: "29 passing tests across 14 backend, 4 frontend and 11 Playwright E2E cases.",
  },
  {
    name: "OLEA", type: "Commerce", tests: "376 tests + 9 E2E", note: "Pessimistic stock locking",
    problem: "A café needs online orders, menu updates and QR loyalty to work together when customers order simultaneously.",
    design: "Laravel 12 and MySQL 8 process orders transactionally. Alpine.js powers the storefront and OpenSpout handles CSV and XLSX imports of up to 500 rows per upload.",
    reason: "Two customers can order the last item at once. Locking its row during checkout lets the second transaction see the updated stock.",
    security: "Four roles separate staff and customer permissions. Authentication uses Sanctum, Google OAuth and OTP.",
    metrics: "376 PHPUnit tests and 9 Playwright E2E scenarios.",
  },
];

export type Selection = { study: typeof studies[number]; trigger: HTMLButtonElement; x: number; y: number };

export default function Architecture({ selection, dismiss }: { selection: Selection; dismiss: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const { study, trigger, x, y } = selection;
  useLayoutEffect(() => {
    const dialog = ref.current!;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialog.showModal();
    dialog.querySelector("button")?.focus({ preventScroll: true });
    return () => {
      dialog.close();
      document.body.style.overflow = overflow;
      trigger.focus({ preventScroll: true });
    };
  }, [trigger]);

  return (
    <motion.dialog ref={ref} aria-labelledby="study-title"
      onCancel={event => { event.preventDefault(); dismiss(); }}
      onClick={event => { if (event.target === event.currentTarget) dismiss(); }}
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.18 }}
      className="fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none overflow-hidden bg-black/55 p-4 text-foreground backdrop-blur-md backdrop:bg-transparent open:grid open:place-items-center">
      <motion.div initial={{ x, y, scale: 0.83 }} animate={{ x: 0, y: 0, scale: 1 }} exit={{ x, y, scale: 0.9 }}
        transition={{ type: "spring", stiffness: 370, damping: 32 }}
        className="max-h-[90dvh] w-full max-w-2xl overflow-y-auto overscroll-contain rounded-3xl border border-accent/40 bg-surface/95 shadow-2xl">
        <div className="sticky top-0 flex items-center justify-between gap-2 border-b border-line bg-surface/95 px-6 py-4 backdrop-blur-lg">
          <div>
            <p className="font-mono text-xs tracking-widest text-accent">ARCHITECTURE</p>
            <h2 id="study-title" className="mt-1 text-2xl font-semibold">{study.name}</h2>
          </div>
          <button type="button" className="size-11 cursor-pointer rounded-full border border-line text-2xl hover:text-accent" aria-label="Close architecture" onClick={dismiss}>×</button>
        </div>
        <div className="space-y-5 p-6">
          {[
            ["Business Problem", study.problem],
            ["Architecture & Key Decisions", study.design],
            ["Security & Concurrency", study.security + " " + study.reason],
            ["Verified Test Metrics", study.metrics],
          ].map(([label, body]) => (
            <div key={label}>
              <h3 className="font-semibold text-accent">{label}</h3>
              <p className="mt-1 text-sm leading-6 text-muted">{body}</p>
            </div>
          ))}
        </div>
      </motion.div>
    </motion.dialog>
  );
}
