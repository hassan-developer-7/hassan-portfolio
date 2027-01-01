import { PrismaClient, Category } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

const projects = [
  {
    category: Category.FullStack,
    title: "Product Copilot — AI-Assisted Product Management Platform",
    description: "A monorepo shares Zod contracts across the UI and API. Four allowlisted Gemini tools require human approval. Argon2id, two-role RBAC, optimistic locking and per-actor AI quotas protect updates. Multi-stage Docker builds run as non-root. 85 tests pass across 8 suites.",
    stack: ["TypeScript", "Next.js 16", "NestJS 11", "PostgreSQL 17", "Prisma 7", "Gemini AI", "Docker", "GitHub Actions"],
    githubUrl: "https://github.com/hassan-developer-7/product-copilot",
    liveUrl: "",
    featured: true,
    order: 0,
  },
  {
    category: Category.FullStack,
    title: "ApplyFlow — AI-Powered Job Application Tracker",
    description: "Eight Next.js routes use a same-origin API proxy, HttpOnly JWT cookies, Argon2id and strict per-user ownership checks. Lease locking and stale-result detection keep concurrent Gemini job analyses consistent. 29 tests pass across 14 backend, 4 frontend and 11 Playwright E2E cases.",
    stack: ["TypeScript", "Next.js", "NestJS", "TanStack Query", "PostgreSQL", "Prisma", "Gemini AI", "Playwright", "Docker", "GitHub Actions"],
    githubUrl: "https://github.com/hassan-developer-7/applyflow",
    liveUrl: "",
    featured: true,
    order: 1,
  },
  {
    category: Category.FullStack,
    title: "OLEA — Café CMS, Online Ordering & Loyalty Platform",
    description: "Transactional orders use pessimistic row locks to protect stock. Four-role RBAC, Sanctum, Google OAuth and OTP secure access. Staff can import 500 CSV/XLSX rows per upload with OpenSpout and reward customers via QR loyalty. 376 PHPUnit tests and 9 Playwright E2E scenarios.",
    stack: ["PHP 8.3", "Laravel 12", "MySQL 8", "Alpine.js", "Tailwind CSS", "OpenSpout", "Playwright", "Docker", "GitHub Actions"],
    githubUrl: "",
    liveUrl: "",
    featured: true,
    order: 2,
  },
  {
    category: Category.FullStack,
    title: "Wathiq — Volunteering & NGO Platform",
    description: "I built the volunteer CV interface, reusable Arabic RTL components, authentication flows and admin analytics dashboards, and integrated the REST APIs.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "REST APIs"],
    githubUrl: "https://github.com/eyadEbraheem/Wathiq",
    liveUrl: "",
    featured: false,
    order: 3,
  },
  {
    category: Category.FullStack,
    title: "Agent Engineering Skills — AI Developer Tooling",
    description: "A collection of evidence-driven agent skills that help AI coding assistants cite exact files and lines and standardize production full-stack workflows.",
    stack: ["AI agents", "Developer tooling"],
    githubUrl: "https://github.com/hassan-developer-7/agent-engineering-skills",
    liveUrl: "",
    featured: false,
    order: 4,
  }
];

async function main(): Promise<void> {
  const { ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;
  if (ADMIN_EMAIL && ADMIN_PASSWORD) {
    await prisma.adminUser.upsert({
      where: { email: ADMIN_EMAIL },
      update: {},
      create: { email: ADMIN_EMAIL, passwordHash: await bcrypt.hash(ADMIN_PASSWORD, 12) },
    });
  }

  await prisma.$transaction(async (tx) => {
    await tx.project.updateMany({
      where: { githubUrl: { in: [
        'hassan-portfolio', 'mystery-room-b4f', 'Football-Pitch-Booking',
        'b4f-cohort8-salamiyah-react-node-bootcamp-2026',
        'b4f-cohort8-salamiyah-next-nest-bootcamp-2026',
      ].map(repo => 'https://github.com/hassan-developer-7/' + repo) } },
      data: { featured: false, order: 100 },
    });
    for (const project of projects) {
      const existing = await tx.project.findFirst({
        where: { OR: [
          { title: project.title },
          ...(project.githubUrl ? [{ githubUrl: project.githubUrl }] : []),
        ] },
      });
      if (existing) {
        await tx.project.update({ where: { id: existing.id }, data: project });
      } else {
        await tx.project.create({ data: project });
      }
    }
  });
}

main()
  .catch((err) => {
    console.error(err);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
