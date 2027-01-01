"use client";

import { motion } from "framer-motion";
import { Magnetic, TiltCard } from "./Motion";

const services = [
  ["Full-Stack Web Systems & Custom Platforms", "From a customer’s first order to the dashboard your team uses to fulfill it, I build SaaS platforms, e-commerce systems, internal tools and REST APIs with Next.js, NestJS, Laravel, PostgreSQL and MySQL.", "Discuss a platform"],
  ["AI Integration & Agentic Workflows", "I connect Gemini to your existing tools with structured function calls. Your team decides which actions need human approval, and per-actor quotas keep usage predictable.", "Plan an integration"],
  ["Custom Personal Portfolios", "I build mobile-first portfolios for engineers and professionals. Case studies show how you work, lightweight 3D adds personality, and clear contact options help visitors take the next step.", "Plan a portfolio"],
];

export default function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="mx-auto max-w-6xl px-6 py-16 lg:px-8 lg:py-24">
      <p className="font-mono text-xs tracking-widest text-accent">SERVICES</p>
      <h2 id="services-title" className="mt-3 mb-8 text-4xl font-bold tracking-tight">What I Build</h2>
      <div className="grid gap-5 lg:grid-cols-3">
        {services.map(([title, body, action], index) => (
          <motion.div key={title} initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ delay: index * 0.08 }}>
            <TiltCard beam className="flex flex-col items-start p-6">
              <svg className="mb-6 size-9 text-accent" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" aria-hidden="true">
                <path d={["M2 10 16 3 30 10 16 17Z M2 16 16 23 30 16 M2 22 16 29 30 22", "M16 3 20 12 29 16 20 20 16 29 12 20 3 16 12 12Z M25 3V9 M22 6H28", "M3 5H29V27H3Z M3 11H29 M7 8H9 M8 16H16 M8 21H22"][index]} />
              </svg>
              <h3 className="text-xl font-semibold">{title}</h3>
              <p className="my-4 grow text-sm leading-6 text-muted">{body}</p>
              <Magnetic><a className="py-3 text-sm font-semibold text-accent hover:underline" href="#contact">{action} →</a></Magnetic>
            </TiltCard>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
