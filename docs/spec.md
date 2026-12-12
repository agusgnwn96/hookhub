# HookHub: MVP Specification

> Status: Draft v0.1 · Last updated: 2026-12-12

## 1. Overview

**HookHub** is a place to discover and browse useful open-source **Claude Code hooks**.

Claude Code hooks are user-defined commands that run automatically at specific points in Claude Code's lifecycle. They are configured in `settings.json`. Common events include:

| Event | When it fires | Typical use |
| --- | --- | --- |
| `PreToolUse` | Before a tool call runs (can block it) | Block dangerous shell commands, protect files |
| `PostToolUse` | After a tool call succeeds | Auto-format or lint edited files |
| `UserPromptSubmit` | When the user submits a prompt | Inject context, validate prompts |
| `Notification` | When Claude Code sends a notification | Desktop or Slack alerts |
| `Stop` | When Claude finishes responding | Run tests, summarize, notify |
| `SessionStart` / `SessionEnd` | At the start and end of a session | Load context, log sessions |

Official reference: <https://code.claude.com/docs/en/hooks>

Hooks are shared on GitHub, but they are spread across many repositories and "awesome" lists. HookHub collects them in one browsable grid.

## 2. MVP Goal & Scope

**Goal:** A visitor opens the home page and sees a grid of Claude Code hooks. For each hook they can read its name, category and description, and follow a link to its GitHub repository.

### In scope

- A single page (`/`) that shows all hooks in a responsive grid of cards.
- Each card shows the **name**, **category**, **description** and **repository link**.
- Hook data comes from a static, typed seed file in the repo.

### Out of scope (explicit non-goals for the MVP)

- Search and filtering by category
- Hook detail pages
- User accounts, authentication, favorites or ratings
- Submitting hooks through the UI
- Calls to the GitHub API (stars, last updated, README previews)
- A database or CMS
- Install or copy-config snippets

## 3. Data Model

```ts
// src/types/hook.ts
export interface Hook {
  /** Unique, URL-safe slug, e.g. "block-dangerous-commands" */
  id: string;
  /** Display name of the hook */
  name: string;
  /** One of the keys of HOOK_CATEGORIES */
  category: HookCategory;
  /** Short description (1–3 sentences) of what the hook does */
  description: string;
  /** URL of the GitHub repository (or the folder within it) that holds the hook */
  repoUrl: string;
}
```

Categories are defined as a const map, not an enum, following the project's frontend rules:

```ts
// src/types/hook.ts
export const HOOK_CATEGORIES = {
  security: "Security & Safety",
  formatting: "Formatting & Linting",
  testing: "Testing",
  git: "Git & Version Control",
  notifications: "Notifications",
  context: "Context & Session",
  logging: "Logging & Observability",
} as const;

export type HookCategory = keyof typeof HOOK_CATEGORIES;
```

### Data rules

- `id` is unique across all hooks.
- `repoUrl` must be an `https://github.com/...` URL.
- `description` should fit on about 3 lines of a card (roughly 200 characters or fewer).
- Every `category` must be a key of `HOOK_CATEGORIES`. The type system enforces this.

## 4. Data Source

The MVP uses a static seed file: `src/data/hooks.ts`, which exports `hooks: Hook[]`.

- Seed it with **8–12 real hooks** drawn from public repositories (see §9). Spread them across at least 4 categories.
- Check every `repoUrl` by hand when the seed file is written. Use only hooks whose repositories are public and open source.
- The app makes no network requests at runtime. The data is bundled at build time, so the page can be fully prerendered.

Example entry (illustrative; replace with real, verified data):

```ts
{
  id: "prettier-on-edit",
  name: "Prettier on Edit",
  category: "formatting",
  description: "PostToolUse hook that runs Prettier on any file Claude edits or writes.",
  repoUrl: "https://github.com/<owner>/<repo>",
}
```

## 5. UI / UX

### Page layout (`/`)

1. **Header:** the "HookHub" title and a one-line tagline, e.g. "Discover open-source hooks for Claude Code."
2. **Hook grid:** all hooks, in seed-file order.
3. **Footer (minimal):** a link to the official Claude Code hooks docs.

### Grid

- Mobile-first, using Tailwind breakpoints:
  - 1 column by default
  - 2 columns from `sm`
  - 3 columns from `lg`
- Equal-height cards with consistent spacing (`gap-4` / `gap-6`).
- Content width is capped (e.g. `max-w-6xl`) and centered.

### Hook card

| Element | Details |
| --- | --- |
| Name | Card heading (`h2`/`h3`), semibold |
| Category | Small badge showing the label from `HOOK_CATEGORIES` |
| Description | Body text, clamped to 3 lines (`line-clamp-3`) |
| Repo link | "View on GitHub →", opens in a new tab with `target="_blank" rel="noopener noreferrer"` |

### General

- Supports light and dark mode through the CSS variables already in `app/globals.css`.
- Accessibility: semantic markup (`main`, `ul`/`li` or `section` for the grid), visible focus states on links, sufficient color contrast, and link text that makes sense on its own (e.g. include the hook name in an `aria-label`).
- Empty state: if `hooks` is empty, show a short "No hooks yet" message instead of an empty grid.

## 6. Architecture & File Layout

The app follows `.claude/rules/frontend.md`: an `src/` directory, kebab-case file names, named exports, Server Components only.

```
hookhub/
├── docs/
│   └── spec.md               # this file
└── src/
    ├── app/
    │   ├── layout.tsx        # root layout, fonts, metadata (title/description)
    │   ├── page.tsx          # Home: header + <HookGrid hooks={hooks} />
    │   └── globals.css
    ├── components/
    │   ├── hook-grid.tsx     # responsive grid + empty state
    │   └── hook-card.tsx     # single hook card
    ├── data/
    │   └── hooks.ts          # static seed data
    └── types/
        └── hook.ts           # Hook interface + HOOK_CATEGORIES
```

### Notes

- **Moving to `src/`:** the starter currently keeps `app/` at the repo root, and `@/*` maps to `./*`. As part of the MVP, move `app/` to `src/app/` and change the `tsconfig.json` path alias to `"@/*": ["./src/*"]`.
- **Rendering:** every component is a React Server Component. No `"use client"`, `useState` or `useEffect` is needed. Because the data is static, nothing reads request-time data, so no `<Suspense>` boundary is required under `cacheComponents: true`, and the page prerenders statically.
- **Styling:** Tailwind CSS v4 utilities. Add any new design tokens to the `@theme inline` block in `globals.css`. Shadcn UI (`Card`, `Badge`) may be used, but plain Tailwind is fine for the MVP.
- **Metadata:** set `title: "HookHub"` and a matching `description` in `layout.tsx`. Check the bundled Next.js docs under `node_modules/next/dist/docs/` for the current metadata API.

## 7. Acceptance Criteria

- [ ] Visiting `/` shows a grid with every hook from `src/data/hooks.ts`.
- [ ] Each card shows the hook's name, category label, description and a GitHub link.
- [ ] Repo links open the correct repository in a new tab.
- [ ] The grid shows 1 / 2 / 3 columns at roughly 375px / 768px / 1280px viewports.
- [ ] Long descriptions are clamped and don't break the layout.
- [ ] Light and dark mode both render legibly.
- [ ] The empty state renders when the hooks array is empty.
- [ ] There are no client components (`"use client"`) in the MVP.
- [ ] `npm run lint`, `npx tsc --noEmit` and `npm run build` all pass.

## 8. Future Ideas (Post-MVP)

- Filter by category, with URL state managed by `nuqs`.
- Text search across name and description.
- Hook detail pages (`/hooks/[id]`) showing the hook event (`PreToolUse`, `Stop`, …), the matcher, and a copy-ready `settings.json` snippet.
- GitHub metadata (stars, last commit), cached with `"use cache"` plus `cacheLife` / `cacheTag`.
- Community submissions through a GitHub PR template or form.
- Tags, author info and "featured" hooks.

## 9. References

- Claude Code hooks reference: <https://code.claude.com/docs/en/hooks>
- Claude Code hooks guide: <https://code.claude.com/docs/en/hooks-guide>
- Candidate sources for seed data:
  - <https://github.com/hesreallyhim/awesome-claude-code>
  - <https://github.com/karanb192/claude-code-hooks>
  - <https://github.com/CodyLunders/claude-code-hooks-library>
  - <https://github.com/hasna/open-hooks>
  - <https://github.com/pascalporedda/awesome-claude-code>
  - <https://github.com/ithiria894/awesome-claude-code-hooks>
