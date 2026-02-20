# Admin Dashboard UI System

A personal, reusable admin dashboard monorepo with:

1. `@acme/ui`: dashboard-first component library
2. `templates/`: copy-ready screen templates
3. `apps/playground`: runnable Next.js showcase app
4. `apps/docs`: docs site + Storybook

## Stack

- Next.js App Router + TypeScript
- TailwindCSS
- Radix UI primitives (headless)
- React Hook Form + Zod
- Recharts
- Zustand + React Query
- Lucide icons

## Monorepo Structure

- `packages/ui` — component library (foundation + admin blocks)
- `packages/tokens` — design tokens and CSS variables
- `packages/themes` — theme presets (`core-enterprise`, `material-polished`, `midnight-dark`)
- `apps/playground` — complete admin templates and routes
- `apps/docs` — docs site + Storybook stories
- `templates` — copy-ready template files (dashboard, users, orders, settings, auth, CRM, analytics drilldown, ticketing, multi-tenant admin)
- `cli/add-component.mjs` — `admin-ui` component generator CLI

## Install

```bash
corepack pnpm install
```

## Run

Playground:

```bash
corepack pnpm --filter @apps/playground dev
```

Docs site:

```bash
corepack pnpm --filter @apps/docs dev
```

Storybook:

```bash
corepack pnpm --filter @apps/docs storybook
```

Direct Storybook dev server (optional):

```bash
corepack pnpm --filter @apps/docs storybook:dev
```

Full typecheck/build:

```bash
corepack pnpm typecheck
corepack pnpm build
```

## Theme Presets

The three presets are in `packages/themes/src/presets.css`:

1. `core-enterprise`:
   - Blue enterprise accent
   - Tight radius
   - Neutral elevated surfaces
   - Screenshot description: clean SaaS admin, compact controls, crisp table density.
2. `material-polished`:
   - Violet accent
   - Softer corners and deeper ambient shadows
   - Slightly softer visual hierarchy
   - Screenshot description: polished cards with friendlier rounded surfaces and rich depth.
3. `midnight-dark`:
   - Dark background with cyan accent
   - High contrast data-focused visuals
   - Built for NOC/ops dashboards
   - Screenshot description: dark command center with luminous KPIs and contrast-heavy charts.

## Copy Into My Project

Published CLI usage:

```bash
npx admin-ui add button
```

Local monorepo usage:

```bash
corepack pnpm run add:component -- button /path/to/target --no-install
corepack pnpm run add:template -- crm /path/to/target --no-install
```

What it does:

- Copies the selected component and all local source dependencies into the target project.
- Copies templates via `admin-ui add template <name>` into `target/templates`.
- Installs npm dependencies used by the copied graph (or prints the install command with `--no-install`).
- If a copied template references local workspace packages (for example `@acme/ui`), the CLI flags them as unresolved so you can install/alias them based on your target setup.
- Supports foundation/admin/layout/provider entries, for example:

```bash
admin-ui add button
admin-ui add data-table
admin-ui add template crm
admin-ui add theme-toggle --no-install
```

## Added Component Set (Latest)

- Foundation: `calendar`, `date-picker`, `command` (palette primitives)
- Admin: `data-table-toolbar`, `kanban-board`

## Contributing (future you)

1. Add components in `packages/ui/src/components` or `packages/ui/src/admin`.
2. Export from `packages/ui/src/index.ts`.
3. Add Storybook coverage in `apps/docs/stories`.
4. Add usage in `apps/playground/app` and optionally `templates/src`.
5. Run `corepack pnpm typecheck && corepack pnpm build`.
