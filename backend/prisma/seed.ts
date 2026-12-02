import { PrismaClient, Category } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main(): Promise<void> {
  // ── Admin user ────────────────────────────────────────────────────────────
  const email    = process.env.ADMIN_EMAIL    ?? 'admin@hassan.dev';
  const password = process.env.ADMIN_PASSWORD ?? 'changeme123';

  const passwordHash = await bcrypt.hash(password, 12);

  await prisma.adminUser.upsert({
    where:  { email },
    update: { passwordHash },
    create: { email, passwordHash },
  });

  console.log(`Admin user upserted: ${email}`);

  // ── Real projects ─────────────────────────────────────────────────────────
  const projects = [
    {
      title:       'Wathiq — Volunteering & NGO Platform',
      description: 'Full-stack volunteering and NGO management platform featuring authentication, event discovery & management, notifications, volunteering CV generation, and admin analytics.',
      category:    Category.FullStack,
      stack:       ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'REST API'],
      liveUrl:     'https://205.234.170.167.sslip.io/events',
      githubUrl:   'https://github.com/hassan-developer-7/Wathiq',
      featured:    true,
      order:       0,
    },
    {
      title:       'Hassan Developer — Luxury Full-Stack Portfolio',
      description: 'High-craft dark-and-gold portfolio architecture with interactive 3D hero visuals, NestJS REST API, JWT-protected admin routes, and PostgreSQL persistence on Neon.',
      category:    Category.FullStack,
      stack:       ['Next.js', 'Three.js', 'Framer Motion', 'NestJS', 'Prisma', 'PostgreSQL'],
      liveUrl:     'https://hassan-portfolio-ayv.pages.dev/',
      githubUrl:   'https://github.com/hassan-developer-7/hassan-portfolio',
      featured:    true,
      order:       1,
    },
    {
      title:       'Mystery Room — Interactive Full-Stack Game',
      description: 'Interactive mystery web game with server-owned progression, clue & hint state management, keyboard accessibility, and full Arabic RTL support.',
      category:    Category.FullStack,
      stack:       ['React', 'TypeScript', 'Redux Toolkit', 'Node.js', 'Express'],
      liveUrl:     'https://hamidalhaj.github.io/mystery-room-b4f/',
      githubUrl:   'https://github.com/hassan-developer-7/mystery-room-b4f',
      featured:    true,
      order:       2,
    },
    {
      title:       'Football Pitch Booking Platform',
      description: 'Collaborative sports facility booking application featuring real-time pitch availability views, modular shared UI components, and streamlined reservation flows.',
      category:    Category.Frontend,
      stack:       ['React', 'TypeScript', 'Context API', 'Tailwind CSS'],
      liveUrl:     '',
      githubUrl:   'https://github.com/hassan-developer-7/Football-Pitch-Booking',
      featured:    false,
      order:       3,
    },
    {
      title:       'B4F Hub — Community & Opportunities Platform',
      description: 'Full-stack community hub connecting a modular React/TypeScript client with an Express REST API for posts, saved opportunities, and client-side state persistence.',
      category:    Category.FullStack,
      stack:       ['React', 'TypeScript', 'Redux Toolkit', 'Node.js', 'Express'],
      liveUrl:     '',
      githubUrl:   'https://github.com/hassan-developer-7/b4f-cohort8-salamiyah-react-node-bootcamp-2026',
      featured:    false,
      order:       4,
    },
    {
      title:       'Next.js & NestJS Full-Stack Architecture',
      description: 'Production-oriented full-stack monorepo combining Next.js App Router with modular NestJS backend services, DTO validation, and database integration.',
      category:    Category.FullStack,
      stack:       ['Next.js', 'NestJS', 'TypeScript', 'PostgreSQL', 'MongoDB'],
      liveUrl:     '',
      githubUrl:   'https://github.com/hassan-developer-7/b4f-cohort8-salamiyah-next-nest-bootcamp-2026',
      featured:    false,
      order:       5,
    },
  ];

  for (const [i, project] of projects.entries()) {
    await prisma.project.upsert({
      where:  { id: i + 1 },
      update: project,
      create: project,
    });
  }

  console.log(`Seeded ${projects.length} projects`);
}

main()
  .catch((err) => {
    console.error(err);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
