"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowDown, Github } from "lucide-react";

import { SITE_CONFIG } from "@/core/site-config";
import { CopyCommand } from "@/shared/components/copy-command";
import { NimodoLogo } from "@/shared/components/nimodo-logo";

export function Hero() {
  const [frontWindow, setFrontWindow] = useState<"editor" | "welcome">("editor");

  return (
    <section className="mx-auto max-w-6xl px-6 pb-16 pt-14 sm:pt-20">
      <div className="grid items-center gap-12 lg:grid-cols-[0.95fr_1.15fr] lg:gap-10">
        <div className="min-w-0 space-y-6">
          <div className="flex items-center gap-4">
            <NimodoLogo size={54} />
            <div className="space-y-0.5">
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent-primary)]">
                Rust Terminal IDE · v{SITE_CONFIG.version} · Open Source
              </p>
              <p className="text-sm text-[var(--fg-secondary)]">
                MIT / Apache-2.0 · {SITE_CONFIG.binarySize} static binary · Zero paywalls
              </p>
            </div>
          </div>

          <h1 className="text-balance text-4xl font-bold tracking-tight text-[var(--fg-primary)] sm:text-5xl lg:text-[3.35rem] lg:leading-[1.06]">
            VS Code inside your terminal.{" "}
            <span className="text-[var(--accent-primary)]">Zero Vim modes.</span>
          </h1>

          <p className="max-w-lg text-base leading-relaxed text-[var(--fg-secondary)] sm:text-lg">
            Native Rust speed with VS Code muscle memory: color and icon themes, multi-cursor,
            split panes, GitLens diffs, multi-session terminals, incremental LSP, Bun linters, and
            live Blockchain Mode for Solana/Anchor and Solidity.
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

          <div className="flex flex-wrap items-center gap-3 pt-1">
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
              <span>View Full Captures</span>
            </a>
          </div>
        </div>

        {/* Layered Real Captures Stage (matching the 16:9 launch banner composition) */}
        <div className="relative min-w-0 py-2">
          <div
            className="pointer-events-none absolute -inset-6 rounded-3xl opacity-70 blur-2xl"
            style={{
              background:
                "radial-gradient(65% 60% at 72% 28%, rgba(122, 162, 247, 0.16), transparent 70%), radial-gradient(65% 60% at 30% 78%, rgba(187, 154, 247, 0.15), transparent 70%)",
            }}
            aria-hidden="true"
          />

          <div className="relative grid grid-cols-1 gap-4 sm:block sm:min-h-[430px] lg:min-h-[480px]">
            {/* Back-Right Capture: Welcome Screen */}
            <button
              type="button"
              onClick={() => setFrontWindow("welcome")}
              aria-label="Bring Welcome Screen capture to front"
              className={`block w-full cursor-pointer overflow-hidden rounded-xl border bg-[#1c1f25] text-left transition-all duration-200 sm:absolute sm:right-0 sm:top-0 sm:w-[82%] ${
                frontWindow === "welcome"
                  ? "z-20 border-[#4b5f96] shadow-[0_32px_80px_rgba(0,0,0,0.85)]"
                  : "z-10 border-[#2a3350] opacity-95 shadow-[0_24px_60px_rgba(0,0,0,0.68)] hover:border-[#3f4f7d]"
              }`}
            >
              <div className="flex items-center justify-between border-b border-[#272d3c] bg-[#181b22] px-3 py-1.5">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="h-2 w-2 rounded-full bg-[#363e52]" />
                  <span className="h-2 w-2 rounded-full bg-[#363e52]" />
                  <span className="h-2 w-2 rounded-full bg-[#363e52]" />
                </div>
                <span className="font-mono text-[10px] font-semibold text-[#7b85a6]">
                  nimodo · welcome
                </span>
                <span className="w-7" aria-hidden="true" />
              </div>
              <Image
                src="/captures/nimodo-welcome.webp"
                alt="Real nimodo screenshot in Alacritty showing the NIMODO welcome screen and file explorer"
                width={1919}
                height={1051}
                priority
                className="block h-auto w-full"
              />
            </button>

            {/* Front-Left Capture: Solidity Editor */}
            <button
              type="button"
              onClick={() => setFrontWindow("editor")}
              aria-label="Bring Solidity Editor capture to front"
              className={`block w-full cursor-pointer overflow-hidden rounded-xl border bg-[#1c1f25] text-left transition-all duration-200 sm:absolute sm:bottom-0 sm:left-0 sm:w-[85%] ${
                frontWindow === "editor"
                  ? "z-20 border-[#4b5f96] shadow-[0_34px_90px_rgba(0,0,0,0.88)]"
                  : "z-10 border-[#2a3350] opacity-95 shadow-[0_24px_60px_rgba(0,0,0,0.68)] hover:border-[#3f4f7d]"
              }`}
            >
              <div className="flex items-center justify-between border-b border-[#272d3c] bg-[#181b22] px-3 py-1.5">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="h-2 w-2 rounded-full bg-[#363e52]" />
                  <span className="h-2 w-2 rounded-full bg-[#363e52]" />
                  <span className="h-2 w-2 rounded-full bg-[#363e52]" />
                </div>
                <span className="font-mono text-[10px] font-semibold text-[#7b85a6]">
                  nimodo · src/Counter.sol
                </span>
                <span className="w-7" aria-hidden="true" />
              </div>
              <Image
                src="/captures/nimodo-editor.webp"
                alt="Real nimodo screenshot in Alacritty editing Counter.sol with Solidity highlighting and Material Icon Theme"
                width={1919}
                height={1051}
                priority
                className="block h-auto w-full"
              />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
