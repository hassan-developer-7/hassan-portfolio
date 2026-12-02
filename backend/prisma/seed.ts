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

  // ── Sample projects ───────────────────────────────────────────────────────
  const projects = [
    {
      title:       'Portfolio API',
      description: 'NestJS REST API powering this portfolio, backed by PostgreSQL via Prisma.',
      category:    Category.Backend,
      stack:       ['NestJS', 'TypeScript', 'Prisma', 'PostgreSQL'],
      liveUrl:     'https://api.hassan.dev',
      githubUrl:   'https://github.com/hassan-developer/portfolio-backend',
      featured:    true,
      order:       0,
    },
    {
      title:       'Portfolio Site',
      description: 'Personal developer portfolio built with Next.js 16 App Router and Tailwind CSS.',
      category:    Category.Frontend,
      stack:       ['Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
      liveUrl:     'https://hassan.dev',
      githubUrl:   'https://github.com/hassan-developer/portfolio-frontend',
      featured:    true,
      order:       1,
    },
    {
      title:       'Task Manager',
      description: 'Full-stack task management app with real-time updates using MERN stack.',
      category:    Category.FullStack,
      stack:       ['React', 'Node.js', 'Express', 'MongoDB'],
      liveUrl:     'https://tasks.hassan.dev',
      githubUrl:   'https://github.com/hassan-developer/task-manager',
      featured:    false,
      order:       2,
    },
  ];

  for (const project of projects) {
    await prisma.project.upsert({
      where:  { id: projects.indexOf(project) + 1 },
      update: project,
      create: project,
    });
  }

  console.log(`Seeded ${projects.length} sample projects`);
}

main()
  .catch((err) => {
    console.error(err);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
