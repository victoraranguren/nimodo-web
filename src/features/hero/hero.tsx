import Image from "next/image";
import { ArrowDown, Github, ShieldCheck, Terminal } from "lucide-react";

import { SITE_CONFIG } from "@/core/site-config";
import { CopyCommand } from "@/shared/components/copy-command";
import { NimodoLogo } from "@/shared/components/nimodo-logo";

export function Hero() {
  return (
    <section className="mx-auto max-w-6xl px-6 pb-14 pt-16 sm:pt-24">
      <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="min-w-0 space-y-6">
          <div className="flex items-center gap-4">
            <NimodoLogo size={56} />
            <div className="space-y-0.5">
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent-primary)]">
                Rust Terminal IDE · v{SITE_CONFIG.version} · Open Source
              </p>
              <p className="text-sm text-[var(--fg-secondary)]">
                MIT / Apache-2.0 · {SITE_CONFIG.binarySize} static binary · Zero paywalls
              </p>
            </div>
          </div>

          <h1 className="text-balance text-4xl font-bold tracking-tight text-[var(--fg-primary)] sm:text-5xl lg:text-[3.3rem] lg:leading-[1.08]">
            VS Code inside your terminal.{" "}
            <span className="text-[var(--accent-primary)]">Zero Vim modes.</span>
          </h1>

          <p className="max-w-xl text-base leading-relaxed text-[var(--fg-secondary)] sm:text-lg">
            Native Rust speed with the VS Code muscle memory you already have: color and icon
            themes, multi-cursor editing, split panes, GitLens blame and diffs, multi-session
            terminals with aliases, incremental LSP, Bun linters, and live Blockchain Mode for
            Solana/Anchor and Solidity.
          </p>

          <div className="w-full space-y-2.5 pt-1">
            <CopyCommand
              command={SITE_CONFIG.installCommand}
              label="installation command"
            />
            <p className="font-mono text-xs text-[var(--fg-muted)]">
              Requires Rust 1.85+. Launch with{" "}
              <code className="text-[var(--fg-secondary)]">nimodo .</code> or Blockchain Mode via{" "}
              <code className="text-[var(--accent-web3)]">{SITE_CONFIG.web3LaunchCommand}</code>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href={SITE_CONFIG.githubRepoUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-11 items-center gap-2 rounded-md bg-[var(--accent-primary)] px-5 text-sm font-semibold text-[var(--accent-primary-ink)] transition-opacity hover:opacity-90"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              <span>View on GitHub</span>
            </a>
            <a
              href="#preview"
              className="inline-flex min-h-11 items-center gap-2 rounded-md border border-[var(--border-strong)] bg-[var(--surface-elevated)] px-5 text-sm font-medium text-[var(--fg-primary)] transition-colors hover:border-[var(--accent-primary)]"
            >
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
              <span>Try Interactive Demo</span>
            </a>
          </div>
        </div>

        <aside className="min-w-0 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] p-6">
          <h2 className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--fg-muted)]">
            Two Modes. One Binary.
          </h2>
          <div className="mt-5 space-y-4">
            <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--surface-card)] p-4">
              <div className="flex items-center gap-2.5">
                <Terminal
                  className="h-4 w-4 text-[var(--accent-primary)]"
                  aria-hidden="true"
                />
                <h3 className="font-mono text-sm font-semibold text-[var(--fg-primary)]">
                  Standard Mode (STD)
                </h3>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-[var(--fg-secondary)]">
                Modeless editing with multi-cursor, 50/50 split panes, resizable explorer, VS Code
                color and icon themes, Ctrl+Scroll zoom, GitLens blame/diff, multi-session PTY
                terminals with aliases, incremental LSP, and Bun linters.
              </p>
            </div>

            <div className="rounded-lg border border-[var(--border-strong)] bg-[var(--surface-card)] p-4">
              <div className="flex items-center gap-2.5">
                <ShieldCheck
                  className="h-4 w-4 text-[var(--accent-web3)]"
                  aria-hidden="true"
                />
                <h3 className="font-mono text-sm font-semibold text-[var(--fg-primary)]">
                  Blockchain Mode (WEB3)
                </h3>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-[var(--fg-secondary)]">
                Native Solidity 0.8.x highlighting, comment and test-aware Solana/Anchor and EVM
                security rules, inline Account byte and Rent calculators, storage slot packing
                hints, and headless CI checks via{" "}
                <code className="font-mono text-xs text-[var(--accent-web3)]">
                  nimodo audit --ci
                </code>
                .
              </p>
            </div>
          </div>
        </aside>
      </div>

      <figure className="mt-12 overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] shadow-2xl">
        <Image
          src="/hero-banner.png"
          alt="nimodo terminal IDE running in Alacritty showing the Welcome screen and Solidity editor with Material Icon Theme and One Dark Pro"
          width={1920}
          height={1080}
          priority
          className="block h-auto w-full"
        />
      </figure>
    </section>
  );
}
