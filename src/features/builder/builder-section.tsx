import Image from "next/image";
import { ArrowUpRight, Blocks, Github, Terminal, Users } from "lucide-react";

import { SITE_CONFIG } from "@/core/site-config";

export function BuilderSection() {
  const { author } = SITE_CONFIG;

  return (
    <section id="builder" className="mx-auto max-w-6xl px-6 pb-20 pt-4">
      <div className="rounded-xl border border-[var(--border-strong)] bg-[var(--surface-elevated)] p-6 sm:p-10">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <Image
                src="/victor-avatar.webp"
                alt="Victor Aranguren (@arangurendev)"
                width={80}
                height={80}
                className="h-20 w-20 shrink-0 rounded-xl border border-[var(--border-strong)] object-cover"
              />
              <div className="min-w-0 space-y-1">
                <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent-web3)]">
                  Built in Public · On-Chain Engineering
                </p>
                <h2 className="text-balance text-2xl font-bold tracking-tight text-[var(--fg-primary)] sm:text-3xl">
                  {author.name}{" "}
                  <span className="font-mono text-lg font-semibold text-[var(--accent-primary)] sm:text-xl">
                    ({author.handle})
                  </span>
                </h2>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-[var(--fg-secondary)] sm:text-base">
              Blockchain engineer and self-taught builder since age 14, shipping production smart
              contracts in Rust, Anchor, and Solidity. I built nimodo to live inside the terminal
              at native Rust speed while auditing PDAs, SPL token vaults, rent costs, and EVM
              storage layouts without ever fighting modal Vim keybindings.
            </p>
            <p className="text-sm leading-relaxed text-[var(--fg-secondary)] sm:text-base">
              Every rule in Blockchain Mode comes straight from real protocol engineering and
              security reviews across Solana and EVM ecosystems, open sourced so any Web3 builder
              can ship safer contracts faster.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={author.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-10 items-center gap-2 rounded-md border border-[var(--border-strong)] bg-[var(--surface-card)] px-4 text-sm font-medium text-[var(--fg-primary)] transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                <span>github.com/victoraranguren</span>
              </a>
              <a
                href={author.xUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-10 items-center gap-2 rounded-md border border-[var(--border-subtle)] bg-[var(--surface-card)] px-4 font-mono text-xs font-medium text-[var(--fg-secondary)] transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--fg-primary)]"
              >
                <Terminal className="h-3.5 w-3.5 text-[var(--accent-primary)]" aria-hidden="true" />
                <span>{author.handle}</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="space-y-4">
            <a
              href={author.cubicoUrl}
              target="_blank"
              rel="noreferrer"
              className="group block rounded-lg border border-[var(--border-subtle)] bg-[var(--surface-card)] p-5 transition-colors hover:border-[var(--accent-web3)]"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <Blocks
                    className="h-4 w-4 text-[var(--accent-web3)]"
                    aria-hidden="true"
                  />
                  <h3 className="font-mono text-sm font-semibold text-[var(--fg-primary)]">
                    Cubico · CTO &amp; Co-Founder
                  </h3>
                </div>
                <ArrowUpRight
                  className="h-4 w-4 text-[var(--fg-muted)] transition-colors group-hover:text-[var(--accent-web3)]"
                  aria-hidden="true"
                />
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-[var(--fg-secondary)]">
                Fractional real-world asset (RWA) real estate tokenization on Solana using Anchor
                programs, SPL tokens, and on-chain USDC yield vaults. Incubated in Solana Latam
                Labs.
              </p>
              <p className="mt-3 font-mono text-xs text-[var(--accent-web3)]">cubico.fi</p>
            </a>

            <a
              href={author.tuyTechUrl}
              target="_blank"
              rel="noreferrer"
              className="group block rounded-lg border border-[var(--border-subtle)] bg-[var(--surface-card)] p-5 transition-colors hover:border-[var(--accent-primary)]"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <Users
                    className="h-4 w-4 text-[var(--accent-primary)]"
                    aria-hidden="true"
                  />
                  <h3 className="font-mono text-sm font-semibold text-[var(--fg-primary)]">
                    TUY TECH · Founder
                  </h3>
                </div>
                <ArrowUpRight
                  className="h-4 w-4 text-[var(--fg-muted)] transition-colors group-hover:text-[var(--accent-primary)]"
                  aria-hidden="true"
                />
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-[var(--fg-secondary)]">
                Open-access technology community in Valles del Tuy, Venezuela, running 100% free
                hands-on workshops on software engineering, blockchain, AI, and global remote work
                for emerging builders.
              </p>
              <p className="mt-3 font-mono text-xs text-[var(--accent-primary)]">tuytech.org</p>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
