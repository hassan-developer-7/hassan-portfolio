export type ProjectCategory = "Frontend" | "Backend" | "Full-Stack";

export interface Project {
  id:          number;
  title:       string;
  description: string;
  category:    ProjectCategory;
  stack:       string[];
  liveUrl:     string;
  githubUrl:   string;
}

export const projects: Project[] = [
  {
    id: 1,
    title: "DevBoard",
    description:
      "A project management dashboard for developer teams. Real-time task tracking, kanban boards, and sprint analytics built for speed.",
    category: "Full-Stack",
    stack: ["Next.js", "TypeScript", "NestJS", "MongoDB", "Tailwind CSS"],
    liveUrl:   "https://devboard.demo",
    githubUrl: "https://github.com/hassan/devboard",
  },
  {
    id: 2,
    title: "ShopNest",
    description:
      "A fully-featured e-commerce REST API with JWT auth, role-based access control, Stripe payments, and product search.",
    category: "Backend",
    stack: ["NestJS", "TypeScript", "PostgreSQL", "Stripe", "Docker"],
    liveUrl:   "https://shopnest.demo/api",
    githubUrl: "https://github.com/hassan/shopnest-api",
  },
  {
    id: 3,
    title: "Portfoliofy",
    description:
      "A drag-and-drop portfolio builder for creatives. Generates a deployable Next.js site from a visual editor with live preview.",
    category: "Full-Stack",
    stack: ["React", "Next.js", "MongoDB", "Tailwind CSS", "Vercel"],
    liveUrl:   "https://portfoliofy.demo",
    githubUrl: "https://github.com/hassan/portfoliofy",
  },
  {
    id: 4,
    title: "ChartPulse",
    description:
      "An interactive data visualisation SPA that fetches live market data and renders animated charts with filtering and export.",
    category: "Frontend",
    stack: ["React", "TypeScript", "Chart.js", "TanStack Query", "Tailwind CSS"],
    liveUrl:   "https://chartpulse.demo",
    githubUrl: "https://github.com/hassan/chartpulse",
  },
  {
    id: 5,
    title: "AuthForge",
    description:
      "A plug-and-play authentication microservice supporting OAuth 2.0, magic links, TOTP 2FA, and session management.",
    category: "Backend",
    stack: ["NestJS", "Redis", "PostgreSQL", "Passport.js", "Docker"],
    liveUrl:   "https://authforge.demo/docs",
    githubUrl: "https://github.com/hassan/authforge",
  },
  {
    id: 6,
    title: "NoteFlow",
    description:
      "A minimal Markdown note-taking app with offline support, tag-based organisation, and cloud sync via a lightweight REST API.",
    category: "Frontend",
    stack: ["React", "TypeScript", "IndexedDB", "Tailwind CSS", "Vite"],
    liveUrl:   "https://noteflow.demo",
    githubUrl: "https://github.com/hassan/noteflow",
  },
];
