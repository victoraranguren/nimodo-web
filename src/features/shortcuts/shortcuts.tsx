"use client";

import { useState } from "react";

interface ShortcutItem {
  keys: string;
  action: string;
  category: "Navigation" | "Editing" | "LSP" | "Diagnostics" | "Web3" | "Layout";
}

const SHORTCUTS: readonly ShortcutItem[] = [
  { keys: "Ctrl+Space", action: "LSP Autocomplete (auto-triggers on . and ::)", category: "LSP" },
  { keys: "F12 / Ctrl+Click", action: "LSP Go to Definition", category: "LSP" },
  { keys: "F3 / Alt+H", action: "LSP Hover Documentation", category: "LSP" },
  { keys: "Alt+Backspace", action: "Jump Back to Previous Location", category: "LSP" },
  { keys: "Ctrl+P", action: "Quick Open File (fuzzy + live preview)", category: "Navigation" },
  { keys: "Ctrl+Shift+P / F1", action: "Command Palette & VS Code Themes", category: "Navigation" },
  { keys: "Ctrl+Shift+F", action: "Search Across Workspace (Grep)", category: "Navigation" },
  { keys: "Ctrl+G", action: "Go to Line", category: "Navigation" },
  { keys: "Ctrl+Shift+X", action: "Open VSX Extensions & Bun Linters", category: "Layout" },
  { keys: "Ctrl+B", action: "Toggle File Explorer Sidebar", category: "Layout" },
  { keys: "Ctrl+` / Ctrl+J", action: "Toggle Integrated PTY Terminal", category: "Layout" },
  { keys: "Ctrl+Q / Alt+F4", action: "Quit vcode (or click × Quit / ⏻)", category: "Layout" },
  { keys: "Ctrl+Shift+M", action: "Toggle Problems / Linters Panel", category: "Diagnostics" },
  { keys: "F6", action: "Run Linters Manually (Bun / Cargo / Go / Forge)", category: "Diagnostics" },
  { keys: "Alt+B", action: "Toggle Standard / Blockchain Mode", category: "Web3" },
  { keys: "Ctrl+Shift+B", action: "Open Blockchain Security & Rent/Slot Inspector", category: "Web3" },
  { keys: "Ctrl+S / Ctrl+Shift+S", action: "Save Current File / Save All", category: "Editing" },
  { keys: "Ctrl+C / X / V", action: "Copy / Cut / Paste (System + OSC 52)", category: "Editing" },
  { keys: "Ctrl+Z / Ctrl+Y", action: "Undo / Redo", category: "Editing" },
  { keys: "Ctrl+/", action: "Toggle Line or Block Comment", category: "Editing" },
  { keys: "Alt+Up / Alt+Down", action: "Move Line Up or Down", category: "Editing" },
  { keys: "Shift+Alt+Down", action: "Duplicate Line Down", category: "Editing" },
  { keys: "Ctrl+F / Ctrl+H", action: "Find and Replace in Current File", category: "Editing" },
  { keys: "Alt+T / F2", action: "Cycle Color Theme / Open Shortcuts Help", category: "Layout" },
];

const CATEGORIES = ["All", "LSP", "Navigation", "Editing", "Diagnostics", "Web3", "Layout"] as const;

export function Shortcuts() {
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>("All");
  const [query, setQuery] = useState("");

  const visible = SHORTCUTS.filter((item) => {
    const matchesCat = category === "All" || item.category === category;
    const q = query.trim().toLowerCase();
    const matchesQuery =
      q.length === 0 ||
      item.keys.toLowerCase().includes(q) ||
      item.action.toLowerCase().includes(q);
    return matchesCat && matchesQuery;
  });

  return (
    <section id="shortcuts" className="mx-auto max-w-6xl px-6 pb-20 pt-6">
      <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div className="space-y-2">
          <h2 className="text-2xl font-bold tracking-tight text-[var(--fg-primary)] sm:text-3xl">
            Keybindings you already know
          </h2>
          <p className="text-sm text-[var(--fg-secondary)] sm:text-base">
            Every core shortcut matches VS Code muscle memory out of the box.
          </p>
        </div>

        <div className="w-full max-w-xs">
          <label htmlFor="shortcut-filter" className="sr-only">
            Filter keybindings
          </label>
          <input
            id="shortcut-filter"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter shortcuts..."
            className="min-h-10 w-full rounded-md border border-[var(--border-strong)] bg-[var(--surface-elevated)] px-3.5 text-sm text-[var(--fg-primary)] placeholder:text-[var(--fg-muted)]"
          />
        </div>
      </div>

      <div
        className="mb-5 flex flex-wrap gap-2"
        role="group"
        aria-label="Filter keybindings by category"
      >
        {CATEGORIES.map((cat) => {
          const active = cat === category;
          return (
            <button
              key={cat}
              type="button"
              aria-pressed={active}
              onClick={() => setCategory(cat)}
              className={`min-h-9 cursor-pointer rounded-md border px-3 text-xs font-medium transition-colors ${
                active
                  ? "border-[var(--accent-primary)] bg-[var(--surface-card)] text-[var(--fg-primary)]"
                  : "border-[var(--border-subtle)] bg-[var(--surface-elevated)] text-[var(--fg-secondary)] hover:border-[var(--border-strong)]"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      <div className="overflow-x-auto rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)]">
        <table className="w-full border-collapse text-left text-sm">
          <caption className="sr-only">vcode VS Code keyboard shortcuts reference</caption>
          <thead>
            <tr className="border-b border-[var(--border-subtle)] text-xs uppercase tracking-wider text-[var(--fg-muted)]">
              <th scope="col" className="px-5 py-3.5 font-semibold">
                Shortcut
              </th>
              <th scope="col" className="px-5 py-3.5 font-semibold">
                Action
              </th>
              <th scope="col" className="hidden px-5 py-3.5 font-semibold sm:table-cell">
                Area
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--border-subtle)]">
            {visible.map((item) => (
              <tr key={item.keys} className="hover:bg-[var(--surface-hover)]/50">
                <td className="px-5 py-3 font-mono text-xs font-semibold text-[var(--accent-primary)] sm:text-sm">
                  <kbd>{item.keys}</kbd>
                </td>
                <td className="px-5 py-3 text-[var(--fg-primary)]">{item.action}</td>
                <td className="hidden px-5 py-3 font-mono text-xs text-[var(--fg-muted)] sm:table-cell">
                  {item.category}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
