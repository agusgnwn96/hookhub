import { HookGrid } from "@/components/hook-grid";
import { hooks } from "@/data/hooks";

const HOOKS_DOCS_URL = "https://code.claude.com/docs/en/hooks";

export default function Home() {
  return (
    <div className="flex flex-1 flex-col bg-zinc-50 font-sans dark:bg-black">
      <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col px-4 sm:px-6 lg:px-8">
        <header className="py-12 sm:py-16">
          <h1 className="text-4xl font-bold tracking-tight text-foreground">
            HookHub
          </h1>
          <p className="mt-3 text-lg text-zinc-600 dark:text-zinc-400">
            Discover open-source hooks for Claude Code.
          </p>
        </header>
        <main className="flex-1 pb-16">
          <HookGrid hooks={hooks} />
        </main>
        <footer className="border-t border-black/10 py-8 text-sm text-zinc-600 dark:border-white/15 dark:text-zinc-400">
          New to hooks? Read the{" "}
          <a
            href={HOOKS_DOCS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded font-medium text-foreground underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
          >
            official Claude Code hooks docs
          </a>
          .
        </footer>
      </div>
    </div>
  );
}
