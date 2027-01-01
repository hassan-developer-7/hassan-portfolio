export type ProjectCategory = "Frontend" | "Backend" | "Full-Stack";

export interface Project {
  id:          number;
  title:       string;
  description: string;
  category:    ProjectCategory;
  stack:       string[];
  liveUrl:     string | null;
  githubUrl:   string;
  image?:      string | null;
}

export const projects: Project[] = [
  {
    id: 1,
    category: "Full-Stack",
    title: "Product Copilot — AI-Assisted Product Management Platform",
    description: "A monorepo shares Zod contracts across the UI and API. Four allowlisted Gemini tools require human approval. Argon2id, two-role RBAC, optimistic locking and per-actor AI quotas protect updates. Multi-stage Docker builds run as non-root. 85 tests pass across 8 suites.",
    stack: ["TypeScript", "Next.js 16", "NestJS 11", "PostgreSQL 17", "Prisma 7", "Gemini AI", "Docker", "GitHub Actions"],
    githubUrl: "https://github.com/hassan-developer-7/product-copilot",
    liveUrl: null,
  },
  {
    id: 2,
    category: "Full-Stack",
    title: "ApplyFlow — AI-Powered Job Application Tracker",
    description: "Eight Next.js routes use a same-origin API proxy, HttpOnly JWT cookies, Argon2id and strict per-user ownership checks. Lease locking and stale-result detection keep concurrent Gemini job analyses consistent. 29 tests pass across 14 backend, 4 frontend and 11 Playwright E2E cases.",
    stack: ["TypeScript", "Next.js", "NestJS", "TanStack Query", "PostgreSQL", "Prisma", "Gemini AI", "Playwright", "Docker", "GitHub Actions"],
    githubUrl: "https://github.com/hassan-developer-7/applyflow",
    liveUrl: null,
  },
  {
    id: 3,
    category: "Full-Stack",
    title: "OLEA — Café CMS, Online Ordering & Loyalty Platform",
    description: "Transactional orders use pessimistic row locks to protect stock. Four-role RBAC, Sanctum, Google OAuth and OTP secure access. Staff can import 500 CSV/XLSX rows per upload with OpenSpout and reward customers via QR loyalty. 376 PHPUnit tests and 9 Playwright E2E scenarios.",
    stack: ["PHP 8.3", "Laravel 12", "MySQL 8", "Alpine.js", "Tailwind CSS", "OpenSpout", "Playwright", "Docker", "GitHub Actions"],
    githubUrl: "",
    liveUrl: null,
  },
  {
    id: 4,
    category: "Full-Stack",
    title: "Wathiq — Volunteering & NGO Platform",
    description: "I built the volunteer CV interface, reusable Arabic RTL components, authentication flows and admin analytics dashboards, and integrated the REST APIs.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "REST APIs"],
    githubUrl: "https://github.com/eyadEbraheem/Wathiq",
    liveUrl: null,
  },
  {
    id: 5,
    category: "Full-Stack",
    title: "Agent Engineering Skills — AI Developer Tooling",
    description: "A collection of evidence-driven agent skills that help AI coding assistants cite exact files and lines and standardize production full-stack workflows.",
    stack: ["AI agents", "Developer tooling"],
    githubUrl: "https://github.com/hassan-developer-7/agent-engineering-skills",
    liveUrl: null,
  }
];
