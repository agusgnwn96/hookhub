import type { Hook } from "@/types/hook";

const KARANB192_PLUGINS =
  "https://github.com/karanb192/claude-code-hooks/tree/main/plugins";

export const hooks: Hook[] = [
  {
    id: "block-dangerous-commands",
    name: "Block Dangerous Commands",
    category: "security",
    description:
      "PreToolUse guard that blocks destructive Bash commands like rm -rf ~, fork bombs and curl | sh before they run.",
    repoUrl: `${KARANB192_PLUGINS}/block-dangerous-commands`,
  },
  {
    id: "protect-secrets",
    name: "Protect Secrets",
    category: "security",
    description:
      "Secrets firewall that stops Claude from reading, modifying or exfiltrating sensitive files like .env, SSH keys and cloud credentials.",
    repoUrl: `${KARANB192_PLUGINS}/protect-secrets`,
  },
  {
    id: "prompt-injection-defender",
    name: "Prompt Injection Defender",
    category: "security",
    description:
      "PostToolUse hook that scans files, web pages and command output for prompt injection and warns Claude.",
    repoUrl: "https://github.com/lasso-security/claude-hooks",
  },
  {
    id: "format-code",
    name: "Format Code",
    category: "formatting",
    description:
      "Auto-formats Python with ruff and JS/TS/HTML/JSON/Markdown/YAML with Prettier the moment Claude edits a file.",
    repoUrl: `${KARANB192_PLUGINS}/format-code`,
  },
  {
    id: "protect-tests",
    name: "Protect Tests",
    category: "testing",
    description:
      'Stops "fake green": blocks Claude from passing a suite by deleting or skipping tests instead of fixing code.',
    repoUrl: `${KARANB192_PLUGINS}/protect-tests`,
  },
  {
    id: "git-safety",
    name: "Git Safety",
    category: "git",
    description:
      "Branch-aware git and gh CLI guardrails that deny operations which rewrite shared history.",
    repoUrl: `${KARANB192_PLUGINS}/git-safety`,
  },
  {
    id: "auto-stage",
    name: "Auto Stage",
    category: "git",
    description:
      "PostToolUse hook that runs git add on every file Claude edits or writes, so the staged set is exactly Claude's change set.",
    repoUrl: `${KARANB192_PLUGINS}/auto-stage`,
  },
  {
    id: "notify-permission",
    name: "Notify Permission",
    category: "notifications",
    description:
      "Sends Slack alerts when Claude needs your input, so you can stop watching the terminal.",
    repoUrl: `${KARANB192_PLUGINS}/notify-permission`,
  },
  {
    id: "claude-code-toast",
    name: "Claude Code Toast",
    category: "notifications",
    description:
      "macOS Notification hook that shows a toast message whenever Claude Code is waiting for you to respond.",
    repoUrl: "https://github.com/eyalzh/claude-code-toast",
  },
  {
    id: "dead-end-registry",
    name: "Dead End Registry",
    category: "context",
    description:
      "Remembers approaches you tried and reverted, with the reason and estimated token cost, and warns Claude before it retries them.",
    repoUrl: `${KARANB192_PLUGINS}/dead-end-registry`,
  },
  {
    id: "session-logger",
    name: "Session Logger",
    category: "logging",
    description:
      "Markdown log of every session: git branch, files touched and Bash commands run, with secrets redacted.",
    repoUrl: `${KARANB192_PLUGINS}/session-logger`,
  },
  {
    id: "context-hogs",
    name: "Context Hogs",
    category: "logging",
    description:
      "Per-file context-cost leaderboard that shows which files use up the most tokens in your sessions.",
    repoUrl: `${KARANB192_PLUGINS}/context-hogs`,
  },
];
