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
