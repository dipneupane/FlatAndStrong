<div align="center">

<img src="public/logo.png" alt="Flat&Strong logo" width="96" />

# Flat&Strong — Web

**The web platform for [Flat&Strong](https://flatandstrong.com), a fitness product that builds and adapts training plans for each member and connects them with certified trainers and partner gyms.**

[![Live](https://img.shields.io/badge/live-flatandstrong.com-f8d225?style=flat-square)](https://flatandstrong.com)
![Next.js](https://img.shields.io/badge/Next.js-16-000000?style=flat-square&logo=nextdotjs)
![React](https://img.shields.io/badge/React-19-149eca?style=flat-square&logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6?style=flat-square&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38bdf8?style=flat-square&logo=tailwindcss&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-multi--stage-2496ed?style=flat-square&logo=docker&logoColor=white)
![GitHub Actions](https://img.shields.io/badge/CI%2FCD-GitHub_Actions-2088ff?style=flat-square&logo=githubactions&logoColor=white)

</div>

---

## About the product

Flat&Strong is a live fitness product with three applications, each in its own repository:

| App | What it does | Stack |
| --- | --- | --- |
| **Web** (this repo) | Marketing site, web onboarding assessment, partner programme for trainers and gyms, and the admin dashboard for the exercise catalogue | Next.js 16, React 19, TypeScript |
| **Mobile** | The member app on iOS and Android: plans, workouts, progress, bookings, and the Lakshya AI coach | Expo SDK 54, React Native 0.81 |
| **API** | Planning engine, accounts, bookings, notifications, and AI orchestration | .NET 8, PostgreSQL |

I designed, built and deployed all three end to end: product and UX, front ends, back end, database, AI features, infrastructure and CI/CD.

This repository is the public one, so this README covers the whole platform as well as the web app.

---

## System architecture

```mermaid
flowchart LR
    subgraph Clients
        M["Mobile app<br/>Expo · React Native"]
        W["Web app<br/>Next.js 16 (this repo)"]
    end

    subgraph Edge["DigitalOcean droplet"]
        N["Nginx<br/>TLS · gzip · security headers"]
        C["Docker container<br/>Next.js standalone server"]
    end

    subgraph Backend["AWS EC2"]
        A[".NET 8 Web API<br/>Clean Architecture · CQRS"]
        DB[("PostgreSQL")]
    end

    subgraph Services["Managed services"]
        ST[("S3 · Cloudflare R2<br/>media storage")]
        FB["Firebase<br/>Auth · Cloud Messaging"]
        AI["OpenAI<br/>Lakshya coach"]
        RS["Resend<br/>email"]
        SN["Sentry<br/>monitoring"]
    end

    W --> N --> C
    C -- "REST · JWT" --> A
    M -- "REST · JWT" --> A
    A --> DB
    A --> ST
    A --> AI
    A --> RS
    A -- "push" --> FB
    M --> FB
    W --> FB
    M -.-> SN
    A -.-> SN
```

**Design decisions**

- **One API, two clients.** The API exposes separate controller groups for mobile (`Member`, `Partner`), web (`Coach`) and shared endpoints. Each client gets the shape it needs while sharing one domain model.
- **The engine decides, the model explains.** Workout prescriptions (load, reps, progression, pain gating) come from deterministic, tested C# code. The LLM only chooses tools and phrases answers. It never invents numbers or writes data without the member confirming.
- **Stateless web tier.** The Next.js server holds no data. Sessions are signed JWTs, so the container can be rebuilt and replaced on every deploy without downtime concerns.

---

## What the web app does

| Area | Highlights |
| --- | --- |
| **Marketing site** | Landing page with hero, features, "how it works" and app download sections. `/download` sends iPhone visitors to the App Store and Android visitors to Google Play, so one link or QR code works for both. |
| **Web onboarding** | A multi-step assessment wizard (goals, body metrics with a custom ruler picker, experience) that builds a personalised plan and hands the member over to the mobile app. Sign-in with Google is handled through Firebase. |
| **Partner programme** | Proposal pages for trainers and gyms, with charts and an application form. Trainers can work online, at home or at a partner gym. |
| **Admin dashboard** | Role-based dashboard to manage the exercise catalogue. Each exercise records muscles, movement patterns, planes of motion, equipment, difficulty, contraindications, prerequisites, substitutes, coaching cues and media. |
| **Mobile deep links** | Serves `apple-app-site-association` and `assetlinks.json` under `/.well-known`, so links to flatandstrong.com open straight in the app (Universal Links and App Links). |
| **Account flows** | Email confirmation and password reset pages reached from transactional emails. |

---

## Web architecture

```mermaid
flowchart TB
    R["Request"] --> P["proxy.ts<br/>route gating"]
    P -->|public route| PUB["Marketing · onboarding · partners"]
    P -->|signed out, protected route| L["/login?callbackUrl=…"]
    P -->|signed in| D["(dashboard) routes"]

    D --> SC["Server components<br/>getSessionRole() picks the view per role"]
    SC --> CC["Client components"]
    CC --> RTK["RTK Query services<br/>account · exercise catalogue · master data · onboarding"]
    RTK --> BQ["baseQuery<br/>adds token · one shared refresh on 401"]
    BQ --> API[".NET API"]

    L --> NA["Auth.js v5<br/>Credentials provider"]
    NA -->|"sign in, then refresh"| API
```

**Authentication and sessions**

- **Sign-in.** Auth.js v5 with a Credentials provider calls the API's sign-in endpoint and stores the access and refresh tokens inside an encrypted JWT session.
- **Refresh.** The JWT callback decodes the access token's `exp` claim and refreshes it 30 seconds before expiry.
- **One refresh at a time.** On the client, `baseQuery` shares a single refresh promise, so when several requests get a 401 at once only one refresh runs.
- **Expired sessions.** If the refresh token has expired, `proxy.ts` redirects to `/login?error=SessionExpired`.

**Route protection** — `proxy.ts` (Next.js 16's successor to `middleware.ts`) divides routes into three groups:

- Auth routes, such as the login and password-reset pages.
- Public routes, such as marketing, onboarding and partners.
- Protected routes, which are everything else.

Signed-out visitors to a protected route are redirected to login, and returned to the page they wanted afterwards.

**Role-based access** — a typed `ROLE_PERMISSIONS` map decides which permissions each role gets. Server components read the role with `getSessionRole()` and render the matching view for each route.

**State and data**

- **Server state.** Redux Toolkit with RTK Query handles caching, request deduplication and invalidation.
- **UI state.** A small set of slices.
- **Forms.** React Hook Form with Zod schemas, so the same rules validate on the client and inform the types.

**UI system**

- **Components.** [shadcn/ui](https://ui.shadcn.com) on Base UI, with components copied into `components/ui/` (Base Vega style) and variants built with CVA.
- **Composition.** Compound components are preferred over boolean props.
- **Shared layouts.** Reusable building blocks for list, form and detail pages, plus TanStack Table data tables, a Lexical rich-text editor and skeleton loaders.

**Performance**

- **Compilation.** The React Compiler is enabled, so components are memoised automatically.
- **Static assets.** Hashed assets in `/_next/static` are served through Nginx with a one-year immutable cache.

---

## Tech stack

### Web (this repo)

| Concern | Choice |
| --- | --- |
| Framework | Next.js 16 (App Router, `proxy.ts`, standalone output), React 19 with React Compiler |
| Language | TypeScript (strict), `@/*` path aliases |
| Styling | Tailwind CSS v4, shadcn/ui (Base UI), `tw-animate-css`, `next-themes` |
| Auth | Auth.js v5 (Credentials, JWT sessions, token refresh), Firebase Auth (Google sign-in during onboarding) |
| Data | Redux Toolkit, RTK Query, Axios |
| Forms and validation | React Hook Form, Zod 4 |
| Components | TanStack Table, Lexical rich text, React Day Picker, Sonner toasts, Lucide icons, `qrcode.react` |
| Quality | ESLint 9 (`eslint-config-next`), `tsc --noEmit` type checks |

### Rest of the platform

| Layer | Choice |
| --- | --- |
| API | ASP.NET Core 8 Web API. **Clean Architecture**: Domain, Application, Persistence, Infrastructure, Shared and Api projects |
| Patterns | CQRS with MediatR, FluentValidation, AutoMapper, background workers (`IHostedService`) |
| Data | PostgreSQL via EF Core 8 and Dapper, SQL functions and seed scripts, NodaTime for time zones |
| AI | **Lakshya**, an in-app coach using OpenAI with tool calling, a provider-agnostic `ILlmClient`, long-term memory, prompt caching, a deterministic router, and evals |
| Testing | xUnit suites for the planning engine (golden plans, exercise scoring, prescriptions, volume) and Lakshya (agent, router, memory, prompt caching) |
| Integrations | Firebase Admin (push), Google and Apple sign-in, S3 and Cloudflare R2 storage, Resend email, PDF and Excel export, Sentry |
| Mobile | Expo SDK 54, React Native 0.81, Expo Router, NativeWind, Redux Toolkit, Reanimated, MMKV, i18next (English and Nepali), an offline mutation queue, and Sentry |

---

## From design to deployment

### 1. Design

- Mapped product flows for members, trainers, gyms and admins before building, and used HTML mock-ups for the onboarding wizard (see `public/design/`).
- Kept one visual language across web and mobile: Flat&Strong yellow, a bold display type scale, and light and dark themes.
- Modelled the domain in SQL first (`auth`, `master`, `exercise`, `account`, `workout`, `partner` and `lakshya` schemas), then built the API and UIs on top of it.

### 2. Development

- **Conventions:** kebab-case files, no barrel imports, colocated route components in `(components)` and `(content)` route groups, and loading handled at the component level with skeletons.
- **Environments:** separate `development`, `test` and `production` configurations loaded with `env-cmd`, so the same code builds against each backend.
- **Testing where it matters:** the planning engine and AI coach have deterministic test suites, which run in CI before any API deploy.

### 3. Deployment

```mermaid
flowchart LR
    G["git push main"] --> GA["GitHub Actions"]
    GA --> B["Docker Buildx<br/>multi-stage build<br/>GHA layer cache"]
    B --> R[("GHCR<br/>:latest + :sha")]
    GA -- "SSH" --> S["Droplet<br/>deploy/redeploy.sh"]
    R --> S
    S --> H["docker compose pull and up<br/>wait for healthy<br/>prune old images"]
```

| Concern | How it's handled |
| --- | --- |
| **Image** | A three-stage Dockerfile (deps, builder, runner) on `node:22-alpine`. It uses Next.js standalone output for a small image and runs as a non-root user with a health check. |
| **CI/CD** | On every push to `main`, GitHub Actions builds the image with a layer cache and pushes it to GitHub Container Registry, tagged both `latest` and with the commit SHA. A `concurrency` group serialises deploys, so they never overlap. |
| **Rollout** | The workflow connects to the server over SSH and runs `deploy/redeploy.sh`. The script syncs the compose and Nginx configs from git, pulls the new image, recreates the container and waits for it to report healthy, then prunes old images. |
| **Edge** | Nginx on the host terminates TLS with Let's Encrypt (Certbot) and proxies to `127.0.0.1:3000`. It also adds gzip, security headers and long-lived caching for static assets. |
| **Server hardening** | `deploy/bootstrap.sh` provisions a fresh Ubuntu droplet in one run. It sets up a non-root deploy user, key-only SSH, a UFW firewall, fail2ban, unattended upgrades, Docker and Certbot. |
| **API** | GitHub Actions runs the test suites and publishes for Linux. It then generates per-environment `appsettings` from secrets and deploys to AWS EC2 under systemd. `main` deploys to stage; `production` deploys only when triggered manually. |
| **Mobile** | Codemagic builds and signs the iOS app on Apple Silicon and uploads it to TestFlight. Build numbers are taken from App Store Connect and incremented. EAS Build produces Android app bundles. A pre-build check stops a release that points at the wrong API. |

The full runbook is in [DEPLOYMENT.md](DEPLOYMENT.md).

---

## Project structure

```
app/
├── (auth)/                    # login, reset password
├── (dashboard)/               # protected admin area
│   ├── (components)/          # sidebar, overview, quick actions
│   ├── dashboard/
│   └── exercise-management/   # catalogue list, create, multi-section edit
├── api/                       # Auth.js handlers, /.well-known deep-link files
├── onboarding/                # web assessment wizard
├── partners/                  # trainer and gym programme pages, application form
├── download/                  # redirects to the right app store
└── page.tsx                   # landing page
components/
├── ui/                        # shadcn/ui primitives
├── shared/                    # layouts, data table, skeletons, page header
├── landing/                   # marketing sections
└── onboarding-flow/           # wizard, ruler picker
lib/                           # auth helpers, role permissions, routes, utils
store/                         # Redux store, RTK Query services and slices
deploy/  nginx/  Dockerfile  docker-compose.yml  .github/workflows/
proxy.ts                       # route protection
auth.ts                        # Auth.js configuration
```

---

## Running locally

Requires **Node.js 20.9+**. The production image uses Node 22.

```bash
npm install
npm run dev          # http://localhost:3000, uses .env.development
```

| Script | Purpose |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` / `npm run start` | Production build and server (`.env.production`) |
| `npm run build:test` | Build against the staging API (`.env.test`) |
| `npm run lint` / `npm run lint:fix` | ESLint |
| `npm run type-check` | TypeScript check with no output |
| `docker build -t fns-web .` | Production container image |

---

<div align="center">

Designed and built by **[Dipendra Neupane](https://www.linkedin.com/in/dipneupane/)**, software engineer and certified personal trainer.

</div>
