# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

`hookhub` is a Next.js 16.5 App Router app (React 19, TypeScript strict, Tailwind CSS v4), bootstrapped from `create-next-app`. The app currently contains only the starter `app/layout.tsx` and `app/page.tsx`. The git root is this `hookhub/` directory (the parent folder is just a container).

## Commands

All commands run from `hookhub/` with npm (a `package-lock.json` is committed).

```bash
npm run dev     # dev server on http://localhost:3000 (Turbopack)
npm run build   # production build; also type-checks
npm run start   # serve the production build
npm run lint    # eslint (flat config, eslint-config-next core-web-vitals + typescript)
npx tsc --noEmit  # type-check without building
```

There is no test runner configured yet (no jest/vitest/playwright). If one is added, document the single-test command here.

## Read the bundled Next.js docs before writing framework code

`AGENTS.md` (auto-written by `next dev`) warns that this Next.js version has breaking changes relative to older conventions. The authoritative docs for the installed version are in `node_modules/next/dist/docs/` (start at `index.md` or `llms.txt`; App Router docs under `app/`). Check them before using data-fetching, caching, routing, or metadata APIs rather than relying on memory.

Do not strip the generated blocks from `AGENTS.md`: `next dev` re-creates them, so removing them only produces a dirty tree. Commit `AGENTS.md` alongside other changes.

## Configuration that changes how code must be written

- **`cacheComponents: true` and `partialPrefetching: true`** are enabled in `next.config.ts`. With Cache Components on, the static/dynamic rendering model differs from classic Next.js: dynamic data access (`cookies()`, `headers()`, uncached `fetch`, `searchParams`, etc.) must be inside a `<Suspense>` boundary, and `"use cache"` (with `cacheLife`/`cacheTag`) is the mechanism for caching. Before adding server-side data access read `node_modules/next/dist/docs/app/api-reference/config/next-config-js/cacheComponents.md` and `node_modules/next/dist/docs/app/api-reference/directives/use-cache.md`. Keep `partialPrefetching` set explicitly; leaving it unset logs a warning.
- **Tailwind v4 via Turbopack loader.** There is no `tailwind.config.*` and no PostCSS config. Tailwind is wired through the `turbopack.rules["*.css"]` entry in `next.config.ts` using `@tailwindcss/turbopack`, and `app/globals.css` does `@import "tailwindcss"` plus an `@theme inline` block for design tokens. Add theme tokens in CSS, not a JS config.
- **`experimental.agentFeedback: true`** is on; `AGENTS.md` describes the feedback pass it expects.
- **Typed routes/layout props.** `app/layout.tsx` uses the global `LayoutProps<"/">` type generated into `.next/types/` (included by `tsconfig.json`). Run `npm run dev` or `npm run build` once if those types are missing after a fresh clone.
- **Path alias:** `@/*` maps to the repo root (`./*`).
- Fonts are loaded with `next/font/google` (Geist, Geist Mono) in the root layout and exposed as CSS variables consumed by `@theme inline` in `globals.css`.
