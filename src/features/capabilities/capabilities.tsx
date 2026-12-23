import {
  Blocks,
  Cpu,
  FolderTree,
  Layers,
  Palette,
  ShieldAlert,
  Terminal,
  Zap,
} from "lucide-react";

import { SITE_CONFIG } from "@/core/site-config";
import { CopyCommand } from "@/shared/components/copy-command";

const CORE_CAPABILITIES = [
  {
    icon: Terminal,
    title: "100% Modeless VS Code Flow",
    description:
      "Open any file and type right away. Standard Ctrl+S, Ctrl+C/X/V, Ctrl+Z/Y, Shift+Arrows, bracket wrapping, and full mouse scrolling with vertical scrollbar.",
  },
  {
    icon: Palette,
    title: "Full VS Code Theme Compatibility",
    description:
      "Loads both UI colors and syntax tokenColors (with include inheritance) from Open VSX extensions and auto-discovers themes installed in ~/.vscode/extensions.",
  },
  {
    icon: Zap,
    title: "Native LSP + Bun-Accelerated Linters",
    description:
      "Built-in JSON-RPC LSP client for rust-analyzer, vtsls/typescript-language-server, gopls, and solidity-language-server (autocomplete, hover, F12/Ctrl+Click definition) paired with Bun linters.",
  },
  {
    icon: Blocks,
    title: "Open VSX Marketplace Built In",
    description:
      "Press Ctrl+Shift+X to search open-vsx.org, download .vsix themes live, and install ultra-fast Bun linters directly into your workflow.",
  },
  {
    icon: FolderTree,
    title: "Telescope Fuzzy Finder & Grep",
    description:
      "Ctrl+P and Ctrl+Shift+F walk your repo respecting .gitignore with a live syntax-highlighted preview pane right beside the match list.",
  },
  {
    icon: Cpu,
    title: "Integrated PTY Shell & GitSigns",
    description:
      "Run cargo test, forge test, or pnpm dev inside the docked PTY terminal (Ctrl+J) while tracking per-line git gutter markers in real time.",
  },
] as const;

const BLOCKCHAIN_RULES = [
  {
    chain: "Solana / Anchor",
    rules: [
      "SOL-001: AccountInfo / UncheckedAccount missing /// CHECK: safety doc",
      "SOL-002: Privileged authority, admin, or owner field not typed as Signer",
      "SOL-003: .unwrap() or .expect() panic risk inside on-chain instructions",
      "SOL-004: init_if_needed re-initialization exposure",
      "SOL-005: Unchecked arithmetic on balances, fees, supply, or amounts",
      "SOL-006 & SOL-007: Raw CPI program ID checks and canonical PDA bump validation",
    ],
    lens: "Inline #[account] Borsh byte size (+8 discriminator) and estimated Solana Rent in SOL.",
  },
  {
    chain: "Solidity / EVM",
    rules: [
      "EVM-001: tx.origin authorization phishing vector",
      "EVM-002: delegatecall target and storage context risk",
      "EVM-003: Deprecated selfdestruct usage (EIP-6780)",
      "EVM-004: Low-level .call return check, CEI pattern, and nonReentrant guard",
      "EVM-005: Floating Solidity pragma pinning reminder",
      "EVM-006 & EVM-007: Fixed 2300 gas stipend (.transfer/.send) and unchecked blocks",
    ],
    lens: "Inline contract Storage Slot calculator detecting packable variables that waste ~20k gas per slot.",
  },
] as const;

export function Capabilities() {
  return (
    <div className="space-y-20 py-14">
      <section id="architecture" className="mx-auto max-w-6xl px-6">
        <div className="mb-10 max-w-2xl space-y-2">
          <h2 className="text-2xl font-bold tracking-tight text-[var(--fg-primary)] sm:text-3xl">
            Built for daily fullstack shipping
          </h2>
          <p className="text-sm leading-relaxed text-[var(--fg-secondary)] sm:text-base">
            Single compiled Rust binary powered by ratatui, ropey, syntect, and portable-pty.
            Zero Electron overhead, zero Vim learning curve.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {CORE_CAPABILITIES.map((item) => {
            const Icon = item.icon;
            return (
              <article
                key={item.title}
                className="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] p-6"
              >
                <Icon
                  className="h-5 w-5 text-[var(--accent-primary)]"
                  aria-hidden="true"
                />
                <h3 className="mt-4 text-base font-semibold text-[var(--fg-primary)]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--fg-secondary)]">
                  {item.description}
                </p>
              </article>
            );
          })}
        </div>
      </section>

      <section id="blockchain" className="mx-auto max-w-6xl px-6">
        <div className="rounded-xl border border-[var(--border-strong)] bg-[var(--surface-elevated)] p-6 sm:p-10">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl space-y-2">
              <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent-web3)]">
                <ShieldAlert className="h-4 w-4" aria-hidden="true" />
                <span>Blockchain Mode · Free &amp; Open Source</span>
              </div>
              <h2 className="text-2xl font-bold tracking-tight text-[var(--fg-primary)] sm:text-3xl">
                Smart contract security right inside the editor
              </h2>
              <p className="text-sm leading-relaxed text-[var(--fg-secondary)] sm:text-base">
                Toggle Blockchain Mode anytime with Alt+B or launch with{" "}
                <code className="font-mono text-xs text-[var(--fg-primary)]">vcode --web3 .</code>.
                Inspect vulnerabilities, Rent costs, and EVM storage slots while writing code, or
                run headless pre-audits in CI.
              </p>
            </div>
            <div className="w-full max-w-sm">
              <CopyCommand command={SITE_CONFIG.auditCommand} label="CI audit command" />
            </div>
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            {BLOCKCHAIN_RULES.map((group) => (
              <div
                key={group.chain}
                className="rounded-lg border border-[var(--border-subtle)] bg-[var(--surface-card)] p-6"
              >
                <div className="flex items-center gap-2.5">
                  <Layers
                    className="h-4 w-4 text-[var(--accent-web3)]"
                    aria-hidden="true"
                  />
                  <h3 className="font-mono text-base font-semibold text-[var(--fg-primary)]">
                    {group.chain}
                  </h3>
                </div>
                <ul className="mt-4 space-y-2 text-sm text-[var(--fg-secondary)]">
                  {group.rules.map((rule) => (
                    <li key={rule} className="leading-relaxed">
                      {rule}
                    </li>
                  ))}
                </ul>
                <p className="mt-5 border-t border-[var(--border-subtle)] pt-4 font-mono text-xs leading-relaxed text-[var(--accent-web3)]">
                  {group.lens}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
