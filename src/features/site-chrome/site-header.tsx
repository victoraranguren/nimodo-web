import { Github } from "lucide-react";

import { SITE_CONFIG } from "@/core/site-config";
import { NimodoLogo } from "@/shared/components/nimodo-logo";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border-subtle)] bg-[#0b0d14]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <a
          href="#"
          className="inline-flex items-center gap-3 font-mono text-lg font-bold tracking-tight text-[var(--fg-primary)]"
        >
          <NimodoLogo size={32} decorative />
          <span>nimodo</span>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-7 text-sm md:flex">
          <a
            href="#preview"
            className="text-[var(--fg-secondary)] transition-colors hover:text-[var(--fg-primary)]"
          >
            Captures
          </a>
          <a
            href="#architecture"
            className="text-[var(--fg-secondary)] transition-colors hover:text-[var(--fg-primary)]"
          >
            Features
          </a>
          <a
            href="#blockchain"
            className="text-[var(--fg-secondary)] transition-colors hover:text-[var(--fg-primary)]"
          >
            Blockchain Mode
          </a>
          <a
            href="#benchmarks"
            className="text-[var(--fg-secondary)] transition-colors hover:text-[var(--fg-primary)]"
          >
            Benchmarks
          </a>
          <a
            href="#shortcuts"
            className="text-[var(--fg-secondary)] transition-colors hover:text-[var(--fg-primary)]"
          >
            Keybindings
          </a>
          <a
            href="#builder"
            className="text-[var(--fg-secondary)] transition-colors hover:text-[var(--fg-primary)]"
          >
            Builder
          </a>
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={SITE_CONFIG.githubRepoUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-10 items-center gap-2 rounded-md border border-[var(--border-strong)] bg-[var(--surface-elevated)] px-3.5 text-sm font-medium text-[var(--fg-primary)] transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
          >
            <Github className="h-4 w-4" aria-hidden="true" />
            <span>GitHub</span>
          </a>
        </div>
      </div>
    </header>
  );
}
