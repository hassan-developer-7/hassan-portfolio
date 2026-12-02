# AGENTS.md — Workspace Rules for AI Coding Agents

> These rules apply to every agent (Kiro, Copilot, or otherwise) working in
> this repository. Read this file before writing or modifying any code.
> `PLAN.md` in the same directory is the authoritative architectural reference;
> cross-check it whenever you are uncertain about structure or intent.

---

## 1. Project Overview & Tech Stack

**Purpose:** Personal developer portfolio for Hassan — a full-stack developer
specialising in MERN, Next.js, and NestJS. The site showcases live projects,
certificates, and a contact form to hiring managers and clients.

**Monorepo layout:**

```
My-portfolio/                  ← repo root (this directory)
├── frontend/                  ← Next.js 16 App Router (TypeScript, Tailwind CSS 4)
│   └── src/
│       ├── app/               ← layouts, pages, globals.css
│       ├── components/        ← all UI components (DotGrid, Navbar, Hero, Projects, …)
│       └── data/              ← static typed seed data (projects.ts, etc.)
├── backend/                   ← NestJS 10 (TypeScript, Prisma, PostgreSQL)
│   ├── src/
│   │   ├── auth/
│   │   ├── projects/
│   │   ├── certificates/
│   │   ├── contact/
│   │   └── prisma/
│   └── prisma/
│       ├── schema.prisma
│       └── seed.ts
├── docker-compose.yml         ← local Postgres + pgAdmin
├── .env.example
├── PLAN.md                    ← architecture reference
└── AGENTS.md                  ← this file
```

**Core technologies:**

| Layer | Technology |
|---|---|
| Frontend framework | Next.js 16 (App Router) |
| Frontend language | TypeScript (strict mode) |
| Styling | Tailwind CSS 4 — utility-first, no external component libraries |
| Animation | `framer-motion` (UI transitions), `three` (3D WebGL scenes) |
| Backend framework | NestJS 10 |
| Backend language | TypeScript (strict mode) |
| ORM | Prisma |
| Database | PostgreSQL 16 |
| Auth | JWT (`@nestjs/jwt` + Passport `jwt` strategy) |
| Local dev DB | Docker Compose |
| Frontend deploy | Vercel (root directory: `frontend/`) |
| Backend deploy | Render or Railway (root directory: `backend/`) |

---

## 2. Frontend Rules

### Design language — never deviate without explicit approval

| Token | Value |
|---|---|
| Background | `#0a0a0a` |
| Surface cards | `#111113` |
| Primary gold accent | `#C5A46D` |
| Light gold / hover | `#D8BD8A` |
| Body text (muted) | `zinc-400` / `zinc-500` |
| Font | Geist Sans (loaded via `next/font/google`) |
| Brand handle | `hassan developer` (GitHub + Instagram) |

- Dark mode is the **only** supported mode. Do not add `prefers-color-scheme`
  media queries or light-mode variants.
- All accent touches (borders, glows, gradients, button fills) must use the
  gold palette (`#C5A46D` primary, `#D8BD8A` hover/highlight) at appropriate
  opacities. Indigo and violet are **retired** from the design — do not
  reintroduce them.
- Gold values are set via inline `style` props or CSS custom properties
  (`--gold`, `--gold-light` in `globals.css`), not Tailwind color utilities,
  since these are custom hex values outside the default Tailwind scale.

### Tailwind-first styling + Framer Motion

- Write all styles as Tailwind utility classes directly on JSX elements.
- For custom hex values outside the Tailwind scale (gold palette), use inline
  `style` props rather than arbitrary Tailwind values.
- **Custom CSS is strictly limited to `src/app/globals.css`** and only for:
  - CSS custom properties (`--gold`, `--gold-light`, `--surface`).
  - `@keyframes` declarations.
  - Named animation utility classes that consume those keyframes.
  - Stagger delay helpers and `.opacity-0-init`.
- Do **not** add component-scoped CSS files, CSS Modules, or `styled-jsx`.
- **`framer-motion` is the approved animation library** for the frontend.
  Use it for entrance animations (`motion.*` variants), scroll reveals
  (`whileInView`), layout transitions (`layout`, `layoutId`, `AnimatePresence`),
  and spring-based hover/tap feedback (`whileHover`, `whileTap`).
  Do not install any other animation library.
- Keep all Framer Motion animations GPU-accelerated: prefer animating
  `opacity`, `x`, `y`, `scale`, and `rotate`. Never animate `width`,
  `height`, `top`, `left`, or `margin` as they trigger layout.

### Three.js (3D WebGL scenes)

- **`three` is the approved 3D library.** Use vanilla `three` only — do not
  install wrapper libraries (`@react-three/fiber`, `@react-three/drei`, etc.).
- Every Three.js component must be a `"use client"` component imported via
  Next.js `dynamic(() => import(…), { ssr: false })` to prevent server-side
  rendering of WebGL code.
- **Performance constraints (non-negotiable):**
  - Cap pixel ratio: `renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))`.
  - Keep geometry low-poly (icosahedron detail ≤ 1, torus segments ≤ 32).
  - Particle counts must stay ≤ 200.
  - Use a single `requestAnimationFrame` loop per scene; never nest RAF calls.
- **Mandatory cleanup on unmount** (memory leak prevention):
  - Cancel the RAF loop with `cancelAnimationFrame`.
  - Call `renderer.dispose()`.
  - Dispose every geometry and material explicitly.
  - Remove the canvas element from its parent.
- **Mobile fallback:** If `window.innerWidth < 768` or if WebGL context
  creation fails, return a CSS-only fallback (gold gradient `<div>`) — never
  force WebGL on low-power devices.

### Component structure

- Every UI component lives in `frontend/src/components/`.
- Components that need browser APIs (`useEffect`, `useRef`, event listeners)
  must carry the `"use client"` directive at the top of the file.
- Server Components are the default for layout and page files in `src/app/`.
- Shared primitive components (e.g. `DotGrid.tsx`) must be placed in
  `src/components/` and imported — never duplicated.
- Data-fetching logic (API calls, `fetch`, React Query hooks) must **not** be
  mixed into presentational components. Place it in a dedicated hook or a
  server component, then pass data down as props.
- Static seed data lives in `src/data/` as typed TypeScript files. These are
  kept as local dev fallbacks and must stay in sync with the Prisma schema
  field names.

### TypeScript

- `strict: true` is enforced. Never use `any` or `@ts-ignore` to silence a
  type error — fix the type instead.
- Shared data types that span frontend and backend should be duplicated with
  identical field names rather than importing across package boundaries.

---

## 3. Backend Rules

### Module architecture

Each resource has exactly one module that owns its controller, service, and
DTOs. The dependency graph is flat:

```
AppModule
  ├── PrismaModule (isGlobal: true)
  ├── AuthModule
  ├── ProjectsModule
  ├── CertificatesModule
  └── ContactModule
```

Never create cross-resource service dependencies (e.g. `ProjectsService`
importing `CertificatesService`). If shared logic is needed, extract it into
a utility function or a dedicated shared module.

### Prisma

- All database access goes through `PrismaService` — never import
  `PrismaClient` directly in a controller or service.
- Run `npx prisma migrate dev --name <description>` for every schema change.
  Never edit the database directly.
- The `AdminUser.passwordHash` field must **never** appear in any API response
  DTO or controller return value.

### DTOs and validation

- Every controller method that accepts a request body must use a typed DTO
  class decorated with `class-validator` decorators.
- The global `ValidationPipe` in `main.ts` is configured with
  `whitelist: true`, `forbidNonWhitelisted: true`, and `transform: true`.
  Do not override or disable it on individual routes.
- Update DTOs extend their create counterpart via `PartialType(CreateXxxDto)`
  — never redefine fields.

### Authentication and authorisation

- All mutating endpoints (`POST`, `PATCH`, `DELETE`) on `projects/`,
  `certificates/`, and `contact/` must be decorated with `@UseGuards(JwtAuthGuard)`.
- Read endpoints (`GET`) on `projects/` and `certificates/` are **public** —
  do not add auth guards to them.
- `GET`, `PATCH status`, and `DELETE` on `contact/` are **protected** (admin only).
- `POST /auth/login` and `POST /contact` are public but rate-limited via
  `@Throttle` decorators as specified in `PLAN.md §5.5`.
- Never log or return the raw JWT secret or any credential.

### Security defaults (all enforced in `main.ts`)

- `helmet()` applied before route registration.
- CORS locked to `process.env.FRONTEND_URL` — no wildcard origins.
- Global `ValidationPipe` as described above.
- Global `ThrottlerGuard` from `@nestjs/throttler`.

---

## 4. Agent Behavioral Rules

These rules apply to every agent action in this workspace without exception.

### Never install packages without approval

Do **not** run `npm install`, `npm ci`, `yarn add`, `pnpm add`, or any
equivalent command to add or upgrade a dependency — in either `frontend/` or
`backend/` — unless the user has explicitly approved the package in the
current conversation. Proposing a package as part of a plan is not approval.

### Always explain before modifying

Before writing or editing any file, state your implementation plan clearly:
which files will be created or changed, what each change does, and why. Wait
for the user to confirm before proceeding. For multi-step tasks, confirm the
plan once up front rather than asking before every file.

### TypeScript check after every edit

After completing any set of file edits, run:

```bash
# Frontend
cd frontend && npx tsc --noEmit

# Backend
cd backend && npx tsc --noEmit
```

Report the result. If there are errors, fix them before declaring the task
done. A clean compiler output is a required exit condition for every task.

### Minimal-footprint changes

- Only modify files that are directly required to fulfil the stated task.
- Do not refactor, rename, or reformat code outside the task scope.
- Do not add comments, console logs, or placeholder TODOs that were not
  requested.
- If a task requires touching a file listed as off-limits in the current
  conversation, stop and ask rather than proceeding.

### Cross-reference PLAN.md

Before designing any API endpoint, database model, or module, re-read the
relevant section of `PLAN.md`. If your implementation would deviate from the
plan, flag the deviation and get explicit approval before writing code.

### Verification gate

Before creating `PLAN.md` or `AGENTS.md` or any other architectural document,
confirm the content with the user via a bullet-point outline and wait for
approval. This same gate applies to any new section added to either document.
