import {
  Blocks,
  Columns2,
  FolderTree,
  GitBranch,
  Image as ImageIcon,
  Layers,
  Palette,
  PanelLeft,
  ShieldAlert,
  Terminal,
  Zap,
} from "lucide-react";

import { SITE_CONFIG } from "@/core/site-config";
import { CopyCommand } from "@/shared/components/copy-command";

const CORE_CAPABILITIES = [
  {
    icon: Columns2,
    title: "Multi-Cursor, Split Panes & Word Wrap",
    description:
      "Edit multiple occurrences at once (Ctrl+D, Alt+Click) with single-step atomic Undo/Redo, split files side by side (Ctrl+\\), and toggle visual Word Wrap (Alt+Z) with accurate mouse hit-testing.",
  },
  {
    icon: Palette,
    title: "VS Code Color & Icon Themes",
    description:
      "Loads UI colors, full tokenColors with include inheritance, and VS Code contributes.iconThemes (including SVG color extraction for Material Icon Theme) auto-discovered from ~/.vscode/extensions with live preview.",
  },
  {
    icon: Zap,
    title: "Incremental LSP, Solidity & Bun Linters",
    description:
      "Built-in JSON-RPC LSP for rust-analyzer, vtsls, gopls, and solidity-language-server with incremental didChange sync, native Solidity 0.8.x highlighting, and ultra-fast Bun linters.",
  },
  {
    icon: GitBranch,
    title: "GitLens Inline Blame & Diff Viewer",
    description:
      "Inspect commit author and timestamp inline on the active line, review changed files in Source Control (Ctrl+Shift+G), open unified diffs (Alt+D), and track per-line git gutter markers live.",
  },
  {
    icon: Terminal,
    title: "VS Code Multi-Session Terminal",
    description:
      "Spawn multiple PTY shells with [+ New] or Alt+N, rename sessions with F2, browse 500 lines of scrollback, and drag or double-click to select and copy complete wrapped hashes with Ctrl+C or right-click.",
  },
  {
    icon: PanelLeft,
    title: "Resizable Sidebar & Independent Zoom",
    description:
      "Drag the Explorer border (16 to 64 cols) or use Alt+Shift+Arrows, persisted in config.json. Set independent Editor and Terminal zoom levels with Ctrl+Scroll or Ctrl+=/Ctrl+- via live Alacritty and Kitty IPC.",
  },
  {
    icon: FolderTree,
    title: "Async Cancelable Grep & Fuzzy Finder",
    description:
      "Ctrl+P fuzzy finder walks repositories respecting .gitignore with syntax-highlighted previews. Ctrl+Shift+F runs background cancelable workspace search with Alt+R regex mode.",
  },
  {
    icon: Blocks,
    title: "Open VSX Marketplace Built In",
    description:
      "Press Ctrl+Shift+X to search open-vsx.org, download .vsix color themes and icon packs (Material Icon Theme, vscode-icons, Symbols), and install Bun-powered linters live.",
  },
  {
    icon: ImageIcon,
    title: "Built-in Media Viewer (Images, SVG, GIF & Video)",
    description:
      "Preview PNG, JPG, WebP, SVG, animated GIFs, and MP4/WebM videos right inside editor tabs via a TrueColor half-block renderer with zoom, alpha grid, playback timeline, and E / Alt+V toggle to edit SVG XML.",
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
    lens: "Inline #[account] Borsh byte size (+8 discriminator) and estimated Solana Rent in SOL. Brace-scoped #[cfg(test)] modules and comments are skipped cleanly.",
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
    lens: "Inline contract Storage Slot calculator detecting packable state variables that waste ~20k gas per slot while ignoring comments, strings, and nested struct/enum definitions.",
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
                <code className="font-mono text-xs text-[var(--fg-primary)]">nimodo --web3 .</code>.
                Comment and string-aware rules inspect vulnerabilities, Rent costs, and EVM
                storage slots as you type, or run headless pre-audits in CI.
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
