import { projects as staticProjects } from "@/data/projects";
import type { Project, ProjectCategory } from "@/data/projects";

const BASE_URL =
  process.env.NEXT_PUBLIC_API_URL?.trim().replace(/\/$/, "") ||
  (process.env.NODE_ENV === "development" ? "http://localhost:3001" : "");

/* ── API response shapes ──────────────────────────────────────────────── */

/** Category values as stored in the backend DB / Prisma enum. */
type ApiCategory = "Frontend" | "Backend" | "FullStack";

interface ApiProject {
  id:          number;
  title:       string;
  description: string;
  category:    ApiCategory;
  stack:       string[];
  liveUrl:     string | null;
  githubUrl:   string;
  image?:      string | null;
  featured:    boolean;
  order:       number;
  createdAt:   string;
  updatedAt:   string;
}

/** Map `FullStack` (DB enum) → `Full-Stack` (frontend display contract). */
function mapCategory(c: ApiCategory): ProjectCategory {
  return c === "FullStack" ? "Full-Stack" : c;
}

function toProject(raw: ApiProject): Project {
  return {
    id:          raw.id,
    title:       raw.title,
    description: raw.description,
    category:    mapCategory(raw.category),
    stack:       raw.stack,
    liveUrl:     raw.liveUrl || null,
    githubUrl:   raw.githubUrl,
    image:       raw.image,
  };
}

/* ── fetchProjects ────────────────────────────────────────────────────── */

/**
 * Fetches live projects from `GET /projects`.
 * Falls back to the static seed array when the API is unreachable
 * (covers offline dev and Next.js static-generation builds).
 */
export async function fetchProjects(): Promise<Project[]> {
  if (!BASE_URL) return staticProjects;
  try {
    const res = await fetch(`${BASE_URL}/projects`, {
      signal: AbortSignal.timeout(6000),
    });
    if (!res.ok) {
      throw new Error(`GET /projects responded with ${res.status}`);
    }
    const data: ApiProject[] = await res.json() as ApiProject[];
    const live = new Map(data.map(row => [row.githubUrl || row.title, toProject(row)]));
    if (!staticProjects.every(project => live.has(project.githubUrl || project.title))) return staticProjects;
    return staticProjects.map(project => live.get(project.githubUrl || project.title) ?? project);
  } catch {
    // API unreachable or errored — return static fallback
    return staticProjects;
  }
}
