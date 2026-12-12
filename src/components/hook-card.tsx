import { HOOK_CATEGORIES, type Hook } from "@/types/hook";

interface HookCardProps {
  hook: Hook;
}

export function HookCard({ hook }: HookCardProps) {
  return (
    <article className="flex h-full flex-col gap-3 rounded-xl border border-black/10 bg-white p-5 shadow-sm transition-colors hover:border-black/20 dark:border-white/15 dark:bg-zinc-900 dark:hover:border-white/30">
      <span className="w-fit rounded-full bg-zinc-100 px-2.5 py-0.5 text-xs font-medium text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
        {HOOK_CATEGORIES[hook.category]}
      </span>
      <h2 className="text-lg font-semibold text-foreground">{hook.name}</h2>
      <p className="line-clamp-3 flex-1 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
        {hook.description}
      </p>
      <a
        href={hook.repoUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`View ${hook.name} on GitHub (opens in a new tab)`}
        className="w-fit rounded text-sm font-medium text-foreground underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
      >
        View on GitHub →
      </a>
    </article>
  );
}
