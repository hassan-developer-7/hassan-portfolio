import { projects as staticProjects } from "@/data/projects";
import type { Project, ProjectCategory } from "@/data/projects";

const BASE_URL =
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3001";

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
  };
}

/* ── fetchProjects ────────────────────────────────────────────────────── */

/**
 * Fetches live projects from `GET /projects`.
 * Falls back to the static seed array when the API is unreachable
 * (covers offline dev and Next.js static-generation builds).
 */
export async function fetchProjects(): Promise<Project[]> {
  try {
    const res = await fetch(`${BASE_URL}/projects`, {
      next: { revalidate: 60 },
    });
    if (!res.ok) {
      throw new Error(`GET /projects responded with ${res.status}`);
    }
    const data: ApiProject[] = await res.json() as ApiProject[];
    return data.map(toProject);
  } catch {
    // API unreachable or errored — return static fallback
    return staticProjects;
  }
}

/* ── submitContact ────────────────────────────────────────────────────── */

export interface ContactPayload {
  name:    string;
  email:   string;
  subject: string;
  body:    string;
}

export interface ContactResponse {
  id:        number;
  createdAt: string;
}

/**
 * Posts a contact form submission to `POST /contact`.
 * Throws a descriptive `Error` on HTTP errors so the caller can display it.
 */
export async function submitContact(
  payload: ContactPayload,
): Promise<ContactResponse> {
  const res = await fetch(`${BASE_URL}/contact`, {
    method:  "POST",
    headers: { "Content-Type": "application/json" },
    body:    JSON.stringify(payload),
  });

  if (!res.ok) {
    let message = `Request failed (${res.status})`;
    try {
      const body = await res.json() as { message?: string | string[] };
      if (body.message) {
        message = Array.isArray(body.message)
          ? body.message.join(" ")
          : body.message;
      }
    } catch {
      /* ignore JSON parse failure — keep the status-code message */
    }
    throw new Error(message);
  }

  return res.json() as Promise<ContactResponse>;
}
