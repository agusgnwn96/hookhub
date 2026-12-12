import { HookCard } from "@/components/hook-card";
import type { Hook } from "@/types/hook";

interface HookGridProps {
  hooks: Hook[];
}

export function HookGrid({ hooks }: HookGridProps) {
  if (hooks.length === 0)
    return (
      <p className="rounded-xl border border-dashed border-black/15 p-10 text-center text-zinc-600 dark:border-white/20 dark:text-zinc-400">
        No hooks yet.
      </p>
    );

  return (
    <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {hooks.map((hook) => (
        <li key={hook.id}>
          <HookCard hook={hook} />
        </li>
      ))}
    </ul>
  );
}
