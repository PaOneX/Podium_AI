# AGENTS.md

## Cursor Cloud specific instructions

### Project overview

Podium AI is a Next.js 16 (App Router) landing page for an AI speaking coach product. It uses React 19, Tailwind CSS v4, shadcn/ui components, and is managed with pnpm.

### Running the dev server

```bash
pnpm dev        # starts Next.js dev server on port 3000
```

### Building

```bash
pnpm build      # production build (TypeScript errors are ignored via next.config.mjs)
```

### Linting

The `pnpm lint` script references `eslint .` but ESLint is **not installed** as a dependency and there is no ESLint config file. Running `pnpm lint` will fail with `eslint: not found`. This is a known gap in the v0-generated project scaffolding.

### Key notes

- No backend, database, environment variables, or external services are required.
- The only route is `/` (landing page). The hero CTA links to `/dashboard` which is not yet implemented (returns 404).
- `sharp` build scripts are ignored by pnpm (warning on install is expected and harmless).
- `pnpm build` skips TypeScript type-checking (`ignoreBuildErrors: true` in `next.config.mjs`).
