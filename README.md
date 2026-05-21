# Fitness Management System

Next.js application for managing suppliers 

## Quick Start 

```bash
npm install
npm run dev
```

## Project Structure  

```
EBS.UI/
├── app/
│   ├── (auth)/login/
│   ├── (dashboard)/                  # (content)/, (components)/, containers/, suppliers/, commitments/
│   └── api/
├── components/
│   ├── ui/                            # shadcn/ui
│   ├── shared/                        # PageHeader, DataTable, ListPageLayout
│   └── providers/
├── lib/                               # auth, constants, navigation, utils
├── store/                             # Redux, RTK Query
└── types/
```

## Key Patterns

### App Router Architecture

- **`(content)`** — Route group for role-specific page content (e.g. Admin/Seller/Intermediary views). Files are interchangeable per route.
- **`(components)`** — Route group for shared layout components (sidebar, stats, quick-actions). Dashboard root and route-specific.
- **Role-based pages** — Server components use `getSessionRole()` to render Admin/Seller/Intermediary content per route.
- **Colocation** — Route-specific components in `[route]/(components)/` or `[route]/components/`.
- **Loading** — Component-level only (e.g. `if (isLoading) return <Skeleton />`). No duplicate `loading.tsx` + component loading.

### File Naming

- **Kebab-case** for all files: `file-name.tsx`
- **Kebab-case** for folders: `folder-name/`
- Components use **PascalCase** for exports: `export function ComponentName`

### shadcn/ui Patterns

- **Direct imports** - No barrel files (`index.ts`)
- **Component ownership** - Components are copied, not installed
- **CVA variants** - Use `class-variance-authority` for variants
- **Compound components** - Use composition over boolean props

#### Adding New shadcn Components

To add a new shadcn/ui component:

```bash
npx shadcn@latest add [component-name]
```

Example:
```bash
npx shadcn@latest add dialog
npx shadcn@latest add dropdown-menu
```

Components will be added to `components/ui/` directory. The project is configured with:
- **Style**: `base-vega`
- **TypeScript**: Enabled
- **Icons**: `lucide-react`
- **CSS Variables**: Enabled

After adding a component, import it directly:
```tsx
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog"
```

### Composition Patterns

- **Avoid boolean props** - Use composition instead
- **Compound components** - Structure with shared context
- **Children over render props** - Prefer children for composition

### Form Patterns

- **React Hook Form** + **Zod** for validation
- **Controller** pattern for complex inputs
- **Field components** for consistent structure

## Important Conventions

- **No barrel imports** — Import directly from files
- **Client components** — Use `"use client"` when needed
- **Type safety** — Use TypeScript types from `@/types`
- **Path aliases** — Use `@/*` for imports
- **Kebab-case** — All files and folders use kebab-case
- **Route groups** — Use `(content)` and `(components)` for organizational folders that don't affect URLs. Apply per route (e.g. `commitments/(content)/`, `(dashboard)/(components)/`).

## Tech Stack

- **Next.js 16** (App Router)
- **React 19** (React Compiler enabled)
- **TypeScript**
- **Tailwind CSS v4**
- **shadcn/ui** (Base UI)
- **NextAuth.js**
- **React Hook Form** + **Zod**
