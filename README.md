<div align="center">

<img src="public/logo.png" alt="Flat&Strong logo" width="88" />

# Flat&Strong

**A live fitness platform that generates personalised training plans, adapts them session by session, and coaches members through an AI assistant.**

[![Live](https://img.shields.io/badge/live-flatandstrong.com-f8d225?style=flat-square)](https://flatandstrong.com)
![.NET 8](https://img.shields.io/badge/.NET-8-512bd4?style=flat-square&logo=dotnet&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-EF_Core_8-4169e1?style=flat-square&logo=postgresql&logoColor=white)
![Next.js](https://img.shields.io/badge/Next.js-16-000000?style=flat-square&logo=nextdotjs)
![Docker](https://img.shields.io/badge/Docker-GHCR-2496ed?style=flat-square&logo=docker&logoColor=white)
![CI/CD](https://img.shields.io/badge/CI%2FCD-GitHub_Actions-2088ff?style=flat-square&logo=githubactions&logoColor=white)

</div>

I designed, built and run Flat&Strong end to end: a **.NET 8 API**, a **React Native** mobile app, and this **Next.js** web app. The API and mobile repositories are private, so this README describes the backend architecture and the technical decisions behind it.

---

## Architecture

```mermaid
flowchart LR
    M["Mobile app<br/>iOS · Android"] -- "REST · JWT" --> API
    W["Web app<br/>this repo"] -- "REST · JWT" --> API

    subgraph API[".NET 8 API · AWS EC2"]
        direction TB
        C["Controllers<br/>Mobile · Web · Shared"] --> APP["Application<br/>MediatR commands and queries"]
        APP --> ENG["Domain engines<br/>plan composer · adaptation · AI coach"]
        BG["Background workers<br/>push · reminders · AI memory"]
    end

    API --> DB[("PostgreSQL")]
    API --> EXT["OpenAI · Firebase FCM<br/>S3 / R2 · Resend · Sentry"]
```

The API follows **Clean Architecture**. Dependencies point inwards, so business rules never depend on frameworks:

| Project | Responsibility |
| --- | --- |
| `Domain` | Entities and core rules. No infrastructure dependencies. |
| `Application` | Use cases as MediatR commands and queries, FluentValidation validators, the planning engine, and the AI orchestration. |
| `Persistence` | EF Core 8 on PostgreSQL, with snake_case naming and a separate schema for each bounded area (`auth`, `account`, `exercise`, `workout`, `partner`, `lakshya`). |
| `Infrastructure` | Adapters for the outside world: the OpenAI client, FCM push, S3 and R2 storage, email, hosted background workers, and rate limiting. |
| `Api` | Thin controllers grouped by client (`Mobile/Member`, `Mobile/Partner`, `Web/Coach`, `Shared`). |

---

## Key technical decisions

| Decision | Why |
| --- | --- |
| **Deterministic engine, AI only explains** | Training loads, reps and progressions come from tested C# code. The language model picks tools and phrases the answer, and a reply guard on the server blocks any weight that doesn't appear in the data the model was given. This keeps the coach safe and predictable. |
| **Cheapest correct path first** | Each chat turn tries, in order: an answer straight from the database, then a fixed rule-based reply, then the model. Most messages never reach the LLM, which keeps cost and latency down. |
| **The model proposes, the user confirms** | AI tools can read data, but they can only *propose* changes, such as swapping an exercise or updating an injury. A change is written only after the member confirms it in the app. |
| **Provider-agnostic `ILlmClient`** | The AI features depend on an interface, not on OpenAI, so models can be switched per tier through configuration. |
| **Budgets and telemetry for AI usage** | Every turn logs its tokens, cost and latency. A daily token budget per user and a monthly cost cap protect spending. When the model budget runs out, answers from data and rules keep working. |
| **Reproducible plan generation** | The plan composer uses a seeded random number generator. The same inputs always produce the same plan, so golden tests can lock its behaviour. |
| **Controllers per client** | The mobile and web apps each get endpoints shaped for their needs, while sharing one application layer. |
| **Background work outside requests** | Push notifications, workout reminders and AI memory extraction run as hosted workers, so API responses stay fast. |
| **Defence at the edge** | Rate limiting per user or IP, a stricter limit on password resets, and centralised error-handling middleware. |

---

## Under the hood

**Workout plan composer.** Builds a member's plan in a pipeline of small, separately tested stages:

`Eligibility` → `Selection` → `Structure` → `Prescription` → `Naming`

- **Eligibility** filters out exercises that clash with injuries, contraindications, available equipment or level.
- **Selection** scores the candidates and balances training volume per muscle across the week.
- **Structure** shapes each training day.
- **Prescription** sets the sets, reps and load.
- **Naming** labels the days and sessions.

After every session, an adaptation step applies double progression, holds back progress when the member reports pain, and handles time off training.

**Lakshya, the AI coach.** Streams replies over Server-Sent Events (SSE) and has six tools: three that read data, two that propose changes, and one that saves a fact to memory. It keeps long-term memory in two ways: background summarisation of conversations, and facts extracted from them. Each request sends a compact "client card" and relies on prompt caching instead of resending the full history. Medical emergencies are answered instantly by a rule and never wait on a model.

---

## Quality and delivery

- **Tests.** xUnit suites cover the planning engine (golden plans, exercise scoring, prescriptions, structure and volume) and the AI coach (router, agent, memory, prompt caching, push). They run in CI before every API deploy.
- **API pipeline.** GitHub Actions runs the tests, publishes for Linux, generates `appsettings` from secrets for each environment, and deploys to EC2 under systemd. `main` deploys to stage; production deploys only when triggered manually.
- **Web pipeline.** A multi-stage Docker build pushed to GHCR, deployed over SSH, with a health-checked rollout. The container runs as a non-root user behind Nginx with TLS.
- **Secrets.** Never committed. They come from GitHub environment secrets or from server-only files.
- **Monitoring.** Sentry on the API and the mobile app.

---

## Tech stack

| Layer | Technologies |
| --- | --- |
| **Backend** | C#, ASP.NET Core 8, MediatR (CQRS), EF Core 8, PostgreSQL, FluentValidation, AutoMapper, ASP.NET Identity with JWT, NodaTime |
| **AI** | OpenAI (tool calling, SSE streaming), custom orchestration, memory and evals |
| **Integrations** | Firebase (auth, push), Google and Apple sign-in, AWS S3, Cloudflare R2, Resend, Sentry |
| **Web** (this repo) | Next.js 16, React 19, TypeScript, Auth.js v5, RTK Query, Tailwind CSS v4, shadcn/ui |
| **Mobile** | Expo SDK 54, React Native, Redux Toolkit, offline mutation queue |
| **DevOps** | Docker, GitHub Actions, GHCR, AWS EC2, DigitalOcean, Nginx, Let's Encrypt, Codemagic |

---

## This repository

The web app is the platform's public face and its admin console:

- a marketing site;
- a web onboarding assessment;
- a partner programme for trainers and gyms;
- an exercise-catalogue dashboard with role-based access.

It signs in through the API with Auth.js. Tokens refresh automatically, and when several requests fail at once, only one refresh runs.

```bash
npm install
npm run dev    # http://localhost:3000
```

Deployment runbook: [DEPLOYMENT.md](DEPLOYMENT.md)

---

<div align="center">

Built by **[Dipendra Neupane](https://www.linkedin.com/in/dipneupane/)**, software engineer.

</div>
