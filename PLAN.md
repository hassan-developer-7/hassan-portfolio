# Portfolio Backend — Architecture Plan

> **Status:** Planning only. No code or packages exist yet.
> Approved decisions are recorded here before implementation begins.

---

## Table of Contents

1. [Monorepo & Folder Structure](#1-monorepo--folder-structure)
2. [Prisma Database Schema](#2-prisma-database-schema)
3. [NestJS Architecture](#3-nestjs-architecture)
4. [REST API Endpoints](#4-rest-api-endpoints)
5. [Security & Authentication](#5-security--authentication)
6. [Environment Variables](#6-environment-variables)
7. [Deployment](#7-deployment)
8. [Phase 2 Enhancements](#8-phase-2-enhancements)

---

## 1. Monorepo & Folder Structure

The repository root is `My-portfolio/`. The existing Next.js app moves into
`frontend/`; the new NestJS service lives in `backend/`. A single
`docker-compose.yml` at the root spins up Postgres locally for development.

```
My-portfolio/                          ← monorepo root
│
├── frontend/                          ← Next.js 16 (App Router, existing code)
│   ├── src/
│   │   ├── app/
│   │   │   ├── layout.tsx
│   │   │   ├── page.tsx
│   │   │   └── globals.css
│   │   ├── components/
│   │   │   ├── DotGrid.tsx
│   │   │   ├── Navbar.tsx
│   │   │   ├── Hero.tsx
│   │   │   └── Projects.tsx
│   │   └── data/
│   │       └── projects.ts            ← static seed kept for local dev fallback
│   ├── package.json
│   ├── next.config.ts
│   └── tsconfig.json
│
├── backend/                           ← NestJS 10
│   ├── src/
│   │   ├── main.ts                    ← bootstrap, global pipe, CORS, throttler
│   │   ├── app.module.ts
│   │   ├── auth/
│   │   │   ├── auth.module.ts
│   │   │   ├── auth.controller.ts
│   │   │   ├── auth.service.ts
│   │   │   ├── jwt.strategy.ts
│   │   │   ├── jwt-auth.guard.ts
│   │   │   └── dto/
│   │   │       └── login.dto.ts
│   │   ├── projects/
│   │   │   ├── projects.module.ts
│   │   │   ├── projects.controller.ts
│   │   │   ├── projects.service.ts
│   │   │   └── dto/
│   │   │       ├── create-project.dto.ts
│   │   │       ├── update-project.dto.ts
│   │   │       └── project-response.dto.ts
│   │   ├── certificates/
│   │   │   ├── certificates.module.ts
│   │   │   ├── certificates.controller.ts
│   │   │   ├── certificates.service.ts
│   │   │   └── dto/
│   │   │       ├── create-certificate.dto.ts
│   │   │       ├── update-certificate.dto.ts
│   │   │       └── certificate-response.dto.ts
│   │   ├── contact/
│   │   │   ├── contact.module.ts
│   │   │   ├── contact.controller.ts
│   │   │   ├── contact.service.ts
│   │   │   └── dto/
│   │   │       ├── create-message.dto.ts
│   │   │       └── message-response.dto.ts
│   │   └── prisma/
│   │       ├── prisma.module.ts       ← global PrismaModule (isGlobal: true)
│   │       └── prisma.service.ts      ← extends PrismaClient, onModuleInit/Destroy
│   ├── prisma/
│   │   ├── schema.prisma
│   │   └── seed.ts                    ← seeds admin user + sample data
│   ├── package.json
│   └── tsconfig.json
│
├── docker-compose.yml                 ← local Postgres + pgAdmin
├── .env.example                       ← committed; lists every required variable
├── .gitignore
└── PLAN.md                            ← this file
```

### Root `docker-compose.yml` (local dev only)

```yaml
services:
  postgres:
    image: postgres:16-alpine
    environment:
      POSTGRES_USER: portfolio
      POSTGRES_PASSWORD: portfolio
      POSTGRES_DB: portfolio_db
    ports:
      - "5432:5432"
    volumes:
      - pgdata:/var/lib/postgresql/data

  pgadmin:
    image: dpage/pgadmin4
    environment:
      PGADMIN_DEFAULT_EMAIL: admin@portfolio.dev
      PGADMIN_DEFAULT_PASSWORD: admin
    ports:
      - "5050:80"
    depends_on:
      - postgres

volumes:
  pgdata:
```

---

## 2. Prisma Database Schema

File: `backend/prisma/schema.prisma`

```prisma
generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

// ── Projects ──────────────────────────────────────────────────────────────────

model Project {
  id          Int       @id @default(autoincrement())
  title       String    @db.VarChar(120)
  description String    @db.Text
  category    Category
  stack       String[]                   // PostgreSQL text[] array
  liveUrl     String    @db.VarChar(500)
  githubUrl   String    @db.VarChar(500)
  featured    Boolean   @default(false)  // pin to top of public listing
  order       Int       @default(0)      // manual sort order
  createdAt   DateTime  @default(now())
  updatedAt   DateTime  @updatedAt
}

enum Category {
  Frontend
  Backend
  FullStack                              // stored in DB; mapped to "Full-Stack" in API response DTO
}

// ── Certificates ──────────────────────────────────────────────────────────────

model Certificate {
  id            Int       @id @default(autoincrement())
  title         String    @db.VarChar(200)
  issuer        String    @db.VarChar(200)
  issueDate     DateTime  @db.Date
  credentialUrl String    @db.VarChar(500)
  imageUrl      String    @db.VarChar(500)
  order         Int       @default(0)
  createdAt     DateTime  @default(now())
  updatedAt     DateTime  @updatedAt
}

// ── Contact Messages ──────────────────────────────────────────────────────────

model ContactMessage {
  id        Int           @id @default(autoincrement())
  name      String        @db.VarChar(120)
  email     String        @db.VarChar(254)
  subject   String        @db.VarChar(200)
  body      String        @db.Text
  status    MessageStatus @default(UNREAD)
  createdAt DateTime      @default(now())
}

enum MessageStatus {
  UNREAD
  READ
  ARCHIVED
}

// ── Admin User ────────────────────────────────────────────────────────────────

model AdminUser {
  id           Int      @id @default(autoincrement())
  email        String   @unique @db.VarChar(254)
  passwordHash String   @db.VarChar(255)   // bcrypt hash, never returned by API
  createdAt    DateTime @default(now())
  updatedAt    DateTime @updatedAt
}
```

### Design notes

| Decision | Rationale |
|---|---|
| `stack String[]` | Native Postgres array avoids a join table for a simple ordered list of strings. |
| `Category` enum in DB | Enforces valid values at the database level; the DTO maps `FullStack` ↔ `"Full-Stack"` for the frontend contract. |
| `featured` + `order` on Project | Lets the admin pin and reorder projects without touching code. |
| `MessageStatus` enum | Admin dashboard can track which messages need a reply without deleting them. |
| Single `AdminUser`, no roles | Seeded once via `seed.ts`; no role column needed for a single-owner portfolio. |
| No relations between models | All four models are independent resources, keeping the schema flat and queries simple. |

---

## 3. NestJS Architecture

### Module dependency graph

```
AppModule
  ├── PrismaModule        (global — injected everywhere)
  ├── AuthModule          (depends on PrismaModule, JwtModule)
  ├── ProjectsModule      (depends on PrismaModule)
  ├── CertificatesModule  (depends on PrismaModule)
  └── ContactModule       (depends on PrismaModule)
```

---

### 3.1 PrismaModule & PrismaService

`PrismaService` extends `PrismaClient` and implements `OnModuleInit` /
`OnModuleDestroy` to open and close the database connection with the NestJS
lifecycle. Declared with `isGlobal: true` so every other module can inject it
without re-importing.

---

### 3.2 AuthModule

**Responsibility:** Validate admin credentials and issue a signed JWT.

| File | Role |
|---|---|
| `auth.controller.ts` | `POST /auth/login` — accepts `LoginDto`, returns `{ access_token }` |
| `auth.service.ts` | Looks up `AdminUser` by email, verifies password with `bcrypt.compare`, signs JWT via `JwtService` |
| `jwt.strategy.ts` | Passport `jwt` strategy — extracts `Authorization: Bearer <token>`, verifies signature, attaches `{ sub, email }` to `request.user` |
| `jwt-auth.guard.ts` | `AuthGuard('jwt')` wrapper used as a decorator on all protected routes |
| `login.dto.ts` | `email: string` (IsEmail), `password: string` (IsString, MinLength 8) |

JWT payload shape:
```ts
{ sub: number; email: string; iat: number; exp: number }
```

Token lifetime: **15 minutes** (short-lived; no refresh token for v1 — the
admin simply re-logs in).

---

### 3.3 ProjectsModule

**Responsibility:** CRUD for portfolio projects.

| File | Role |
|---|---|
| `projects.controller.ts` | Routes listed in §4; applies `JwtAuthGuard` to mutating methods only |
| `projects.service.ts` | Wraps all `prisma.project.*` calls; maps `Category.FullStack` → `"Full-Stack"` in response |
| `create-project.dto.ts` | All required fields + validation decorators |
| `update-project.dto.ts` | `PartialType(CreateProjectDto)` — every field optional |
| `project-response.dto.ts` | Serialisation shape returned to clients (excludes internal fields if any) |

---

### 3.4 CertificatesModule

**Responsibility:** CRUD for certificates.

Mirrors `ProjectsModule` structure exactly:
`certificates.controller.ts` → `certificates.service.ts` → three DTOs.

---

### 3.5 ContactModule

**Responsibility:** Accept visitor contact form submissions; allow admin to
read and manage them.

| File | Role |
|---|---|
| `contact.controller.ts` | `POST /contact` (public, rate-limited); `GET`, `PATCH`, `DELETE` (protected) |
| `contact.service.ts` | Wraps `prisma.contactMessage.*` calls |
| `create-message.dto.ts` | `name`, `email` (IsEmail), `subject`, `body` with length constraints |
| `message-response.dto.ts` | Full message shape including `status` and `createdAt` |

---

### 3.6 DTO field reference

#### `CreateProjectDto`
```
title        string   IsString, MinLength(2),  MaxLength(120)
description  string   IsString, MinLength(10)
category     Category IsEnum(Category)
stack        string[] IsArray, each IsString, ArrayMinSize(1)
liveUrl      string   IsUrl
githubUrl    string   IsUrl
featured     boolean  IsBoolean, IsOptional     (default: false)
order        number   IsInt, Min(0), IsOptional (default: 0)
```

#### `CreateCertificateDto`
```
title         string  IsString, MinLength(2), MaxLength(200)
issuer        string  IsString, MinLength(2), MaxLength(200)
issueDate     string  IsDateString
credentialUrl string  IsUrl
imageUrl      string  IsUrl
order         number  IsInt, Min(0), IsOptional
```

#### `CreateMessageDto`
```
name     string  IsString,  MinLength(2),  MaxLength(120)
email    string  IsEmail
subject  string  IsString,  MinLength(2),  MaxLength(200)
body     string  IsString,  MinLength(10), MaxLength(5000)
```

#### `LoginDto`
```
email     string  IsEmail
password  string  IsString, MinLength(8)
```

---

## 4. REST API Endpoints

Base URL: `https://api.hassan.dev` (production) · `http://localhost:3001` (local)

### 4.1 Public routes (no authentication required)

| Method | Path | Description | Response |
|---|---|---|---|
| `GET` | `/projects` | List all projects; supports `?category=Frontend\|Backend\|FullStack` and `?featured=true` query params | `Project[]` |
| `GET` | `/projects/:id` | Single project by ID | `Project` |
| `GET` | `/certificates` | List all certificates ordered by `order` asc | `Certificate[]` |
| `GET` | `/certificates/:id` | Single certificate by ID | `Certificate` |
| `POST` | `/contact` | Submit a contact form message (rate-limited: 5 req / 10 min per IP) | `{ id, createdAt }` |
| `POST` | `/auth/login` | Admin login — returns JWT (rate-limited: 10 req / 15 min per IP) | `{ access_token }` |

### 4.2 Protected admin routes (`Authorization: Bearer <token>` required)

#### Projects

| Method | Path | Description | Body |
|---|---|---|---|
| `POST` | `/projects` | Create a project | `CreateProjectDto` |
| `PATCH` | `/projects/:id` | Partial update | `UpdateProjectDto` |
| `DELETE` | `/projects/:id` | Delete a project | — |

#### Certificates

| Method | Path | Description | Body |
|---|---|---|---|
| `POST` | `/certificates` | Create a certificate | `CreateCertificateDto` |
| `PATCH` | `/certificates/:id` | Partial update | `UpdateCertificateDto` |
| `DELETE` | `/certificates/:id` | Delete a certificate | — |

#### Contact messages

| Method | Path | Description | Body |
|---|---|---|---|
| `GET` | `/contact` | List all messages; supports `?status=UNREAD\|READ\|ARCHIVED` | `ContactMessage[]` |
| `GET` | `/contact/:id` | Single message | `ContactMessage` |
| `PATCH` | `/contact/:id/status` | Update message status | `{ status: MessageStatus }` |
| `DELETE` | `/contact/:id` | Delete a message | — |

### 4.3 HTTP status code conventions

| Scenario | Code |
|---|---|
| Successful read | `200 OK` |
| Successful create | `201 Created` |
| Successful update / delete | `200 OK` |
| Validation failure | `400 Bad Request` |
| Wrong credentials | `401 Unauthorized` |
| Valid token but wrong resource ownership | `403 Forbidden` |
| Resource not found | `404 Not Found` |
| Rate limit exceeded | `429 Too Many Requests` |

---

## 5. Security & Authentication

### 5.1 Password hashing

- `bcrypt` with **salt rounds = 12** used in `seed.ts` when creating the admin
  account and in any future password-change endpoint.
- The `passwordHash` field is **never** included in any API response. The
  `AdminUser` model is never exposed through a public controller.

### 5.2 JWT

| Setting | Value |
|---|---|
| Algorithm | `HS256` |
| Secret | `JWT_SECRET` env var (min 64 random bytes in production) |
| Expiry | `15m` |
| Transport | `Authorization: Bearer <token>` header only — no cookies, no query params |

No refresh tokens in v1. The admin dashboard re-authenticates on expiry.

### 5.3 Input validation

A **global `ValidationPipe`** is registered in `main.ts`:

```ts
app.useGlobalPipes(new ValidationPipe({
  whitelist: true,       // strip properties not in the DTO
  forbidNonWhitelisted: true, // throw 400 if unknown properties are sent
  transform: true,       // auto-cast query params and path params to their DTO types
}));
```

All DTOs use `class-validator` decorators. `class-transformer` handles the
`transform: true` casting.

### 5.4 CORS

```ts
app.enableCors({
  origin: process.env.FRONTEND_URL,   // e.g. https://hassan.vercel.app
  methods: ['GET', 'POST', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: false,                  // no cookies in use
});
```

`FRONTEND_URL` is set per environment. Local dev value: `http://localhost:3000`.

### 5.5 Rate limiting

`@nestjs/throttler` registered globally in `AppModule`. Two named throttlers:

| Name | TTL | Limit | Applied to |
|---|---|---|---|
| `default` | 60 s | 60 req | All routes (baseline) |
| `contact` | 600 s | 5 req | `POST /contact` via `@Throttle({ contact: … })` |
| `login` | 900 s | 10 req | `POST /auth/login` via `@Throttle({ login: … })` |

### 5.6 Helmet

`helmet()` applied in `main.ts` to set standard security headers
(`X-Content-Type-Options`, `X-Frame-Options`, `Strict-Transport-Security`,
etc.) before any route handler.

---

## 6. Environment Variables

### `backend/.env` (never committed — listed in `.env.example`)

```env
# Database
DATABASE_URL="postgresql://portfolio:portfolio@localhost:5432/portfolio_db"

# JWT
JWT_SECRET="replace-with-64+-random-bytes-in-production"
JWT_EXPIRES_IN="15m"

# CORS
FRONTEND_URL="http://localhost:3000"

# App
PORT=3001
NODE_ENV="development"
```

### Production values (Render / Railway)

| Variable | Production value |
|---|---|
| `DATABASE_URL` | Provided by Render/Railway Postgres add-on (internal connection string) |
| `JWT_SECRET` | Generated with `openssl rand -base64 64`, stored as a secret env var in the platform dashboard |
| `JWT_EXPIRES_IN` | `15m` |
| `FRONTEND_URL` | `https://<your-vercel-domain>.vercel.app` |
| `PORT` | Set automatically by the platform (use `process.env.PORT`) |
| `NODE_ENV` | `production` |

### `frontend/.env.local` (never committed)

```env
NEXT_PUBLIC_API_URL="http://localhost:3001"   # dev
# NEXT_PUBLIC_API_URL="https://api.hassan.dev" # prod (set in Vercel dashboard)
```

---

## 7. Deployment

### Frontend → Vercel

- Connect the `frontend/` subdirectory to Vercel (set **Root Directory** to
  `frontend` in project settings).
- Set `NEXT_PUBLIC_API_URL` in Vercel environment variables.
- No build changes needed; `next build` works as-is.

### Backend → Render (or Railway)

**Render web service settings:**

| Setting | Value |
|---|---|
| Root directory | `backend` |
| Build command | `npm ci && npx prisma generate && npm run build` |
| Start command | `npx prisma migrate deploy && node dist/main.js` |
| Environment | Node 20 |

`prisma migrate deploy` runs pending migrations against the production database
before the server starts, making deploys atomic.

**Railway** setup is equivalent: set the same build/start commands and attach
a Postgres plugin whose `DATABASE_URL` is injected automatically.

### Local development workflow

```bash
# From monorepo root
docker-compose up -d          # start Postgres

cd backend
cp .env.example .env          # fill in values
npx prisma migrate dev        # apply schema, generate client
npx prisma db seed            # seed admin user
npm run start:dev             # NestJS on :3001

# In a second terminal
cd frontend
npm run dev                   # Next.js on :3000
```

---

## 8. Phase 2 Enhancements

These are intentionally out of scope for v1 but worth noting so they inform
naming and structure decisions made now.

| Enhancement | Notes |
|---|---|
| Email notifications on new contact message | Add `@nestjs/mailer` + SendGrid/Resend transport; trigger from `contact.service.ts` after DB insert |
| JWT refresh tokens | Add `refresh_token` field to `AdminUser`, issue a long-lived token alongside the access token |
| Image uploads for certificates | Add `POST /certificates/:id/image` using `@nestjs/platform-express` Multer + cloud storage (S3 / Cloudinary) |
| Admin dashboard UI | Separate Next.js route group `(admin)` in `frontend/` protected by a client-side JWT check |
| OpenAPI / Swagger docs | Add `@nestjs/swagger` decorators to all controllers; auto-generate interactive docs at `/api/docs` |
