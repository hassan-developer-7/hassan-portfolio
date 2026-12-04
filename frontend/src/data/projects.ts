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
    title: "Wathiq — Volunteering & NGO Platform",
    description:
      "Full-stack volunteering and NGO management platform featuring authentication, event discovery & management, notifications, volunteering CV generation, and admin analytics.",
    category:  "Full-Stack",
    stack:     ["Next.js", "React", "TypeScript", "Tailwind CSS", "REST API"],
    liveUrl:   "https://205.234.170.167.sslip.io/events",
    githubUrl: "https://github.com/hassan-developer-7/Wathiq",
  },
  {
    id: 2,
    title: "Hassan Developer — Luxury Full-Stack Portfolio",
    description:
      "High-craft dark-and-gold portfolio architecture with interactive 3D hero visuals, NestJS REST API, JWT-protected admin routes, and PostgreSQL persistence on Neon.",
    category:  "Full-Stack",
    stack:     ["Next.js", "Three.js", "Framer Motion", "NestJS", "Prisma", "PostgreSQL"],
    liveUrl:   "https://hassan-portfolio-ayv.pages.dev/",
    githubUrl: "https://github.com/hassan-developer-7/hassan-portfolio",
  },
  {
    id: 3,
    title: "Mystery Room — Interactive Full-Stack Game",
    description:
      "Interactive mystery web game with server-owned progression, clue & hint state management, keyboard accessibility, and full Arabic RTL support.",
    category:  "Full-Stack",
    stack:     ["React", "TypeScript", "Redux Toolkit", "Node.js", "Express"],
    liveUrl:   "https://hamidalhaj.github.io/mystery-room-b4f/",
    githubUrl: "https://github.com/hassan-developer-7/mystery-room-b4f",
  },
  {
    id: 4,
    title: "Football Pitch Booking Platform",
    description:
      "Collaborative sports facility booking application featuring real-time pitch availability views, modular shared UI components, and streamlined reservation flows.",
    category:  "Frontend",
    stack:     ["React", "TypeScript", "Context API", "Tailwind CSS"],
    liveUrl:   null,
    githubUrl: "https://github.com/hassan-developer-7/Football-Pitch-Booking",
  },
  {
    id: 5,
    title: "B4F Hub — Community & Opportunities Platform",
    description:
      "Full-stack community hub connecting a modular React/TypeScript client with an Express REST API for posts, saved opportunities, and client-side state persistence.",
    category:  "Full-Stack",
    stack:     ["React", "TypeScript", "Redux Toolkit", "Node.js", "Express"],
    liveUrl:   null,
    githubUrl: "https://github.com/hassan-developer-7/b4f-cohort8-salamiyah-react-node-bootcamp-2026",
  },
  {
    id: 6,
    title: "Next.js & NestJS Full-Stack Architecture",
    description:
      "Production-oriented full-stack monorepo combining Next.js App Router with modular NestJS backend services, DTO validation, and database integration.",
    category:  "Full-Stack",
    stack:     ["Next.js", "NestJS", "TypeScript", "PostgreSQL", "MongoDB"],
    liveUrl:   null,
    githubUrl: "https://github.com/hassan-developer-7/b4f-cohort8-salamiyah-next-nest-bootcamp-2026",
  },
];
