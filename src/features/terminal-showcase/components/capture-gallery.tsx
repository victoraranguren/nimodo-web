"use client";

import Image from "next/image";
import { useRef, useState } from "react";

interface CaptureItem {
  id: string;
  tabLabel: string;
  windowTitle: string;
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
}

const CAPTURES: readonly CaptureItem[] = [
  {
    id: "editor",
    tabLabel: "Solidity Editor (Counter.sol)",
    windowTitle: "nimodo · src/Counter.sol · Alacritty",
    src: "/captures/nimodo-editor.webp",
    width: 1919,
    height: 1051,
    alt: "Real nimodo screenshot in Alacritty editing Counter.sol with native Solidity 0.8.x syntax highlighting, Material Icon Theme, One Dark Pro, and status bar",
    caption:
      "Real Alacritty capture: native Solidity 0.8.x highlighting, VS Code Material Icon Theme, One Dark Pro, Git file badges, and independent Editor zoom.",
  },
  {
    id: "welcome",
    tabLabel: "Welcome Screen (NIMODO)",
    windowTitle: "nimodo · welcome · Alacritty",
    src: "/captures/nimodo-welcome.webp",
    width: 1919,
    height: 1051,
    alt: "Real nimodo screenshot in Alacritty displaying the NIMODO Welcome screen, Explorer sidebar with Material icons, and VS Code shortcut actions",
    caption:
      "Real Alacritty capture: NIMODO Welcome dashboard with fuzzy Quick Open (Ctrl+P), Command Palette (Ctrl+Shift+P), Workspace Search, and Integrated Terminal.",
  },
];

export function CaptureGallery() {
  const [activeIndex, setActiveIndex] = useState(0);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const active = CAPTURES[activeIndex] ?? CAPTURES[0]!;

  function selectIndex(idx: number) {
    setActiveIndex(idx);
    tabRefs.current[idx]?.scrollIntoView({ block: "nearest", inline: "nearest" });
  }

  function handleTabKeyDown(event: React.KeyboardEvent, idx: number) {
    const count = CAPTURES.length;
    let next: number | null = null;
    if (event.key === "ArrowRight") next = (idx + 1) % count;
    if (event.key === "ArrowLeft") next = (idx - 1 + count) % count;
    if (event.key === "Home") next = 0;
    if (event.key === "End") next = count - 1;

    if (next !== null) {
      event.preventDefault();
      selectIndex(next);
      tabRefs.current[next]?.focus();
    }
  }

  return (
    <div className="space-y-5">
      <div
        role="tablist"
        aria-label="Real nimodo terminal captures"
        className="flex flex-wrap gap-2"
      >
        {CAPTURES.map((item, idx) => {
          const selected = idx === activeIndex;
          return (
            <button
              key={item.id}
              ref={(el) => {
                tabRefs.current[idx] = el;
              }}
              type="button"
              role="tab"
              id={`capture-tab-${item.id}`}
              aria-selected={selected}
              tabIndex={selected ? 0 : -1}
              onClick={() => selectIndex(idx)}
              onKeyDown={(e) => handleTabKeyDown(e, idx)}
              className={`nimodo-tab min-h-10 cursor-pointer rounded-md border px-4 font-mono text-xs font-medium transition-colors sm:text-sm ${
                selected
                  ? "border-[var(--accent-primary)] bg-[var(--surface-card)] text-[var(--fg-primary)]"
                  : "border-[var(--border-subtle)] bg-[var(--surface-elevated)] text-[var(--fg-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--fg-primary)]"
              }`}
            >
              {item.tabLabel}
            </button>
          );
        })}
      </div>

      <figure
        role="tabpanel"
        aria-labelledby={`capture-tab-${active.id}`}
        tabIndex={0}
        className="overflow-hidden rounded-xl border border-[var(--border-strong)] bg-[var(--surface-elevated)] shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-[var(--border-subtle)] bg-[#181b22] px-4 py-2">
          <div className="flex items-center gap-2" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-[#363e52]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#363e52]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#363e52]" />
          </div>
          <span className="font-mono text-xs text-[var(--fg-muted)]">
            {active.windowTitle}
          </span>
          <span className="w-10" aria-hidden="true" />
        </div>

        <Image
          src={active.src}
          alt={active.alt}
          width={active.width}
          height={active.height}
          className="block h-auto w-full"
        />

        <figcaption className="border-t border-[var(--border-subtle)] bg-[var(--surface-elevated)] px-5 py-3.5 text-xs leading-relaxed text-[var(--fg-secondary)] sm:text-sm">
          {active.caption}
        </figcaption>
      </figure>

      <div className="grid gap-4 sm:grid-cols-2">
        {CAPTURES.map((item, idx) => {
          const selected = idx === activeIndex;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => selectIndex(idx)}
              aria-pressed={selected}
              className={`group overflow-hidden rounded-lg border text-left transition-colors ${
                selected
                  ? "border-[var(--accent-primary)] bg-[var(--surface-card)]"
                  : "border-[var(--border-subtle)] bg-[var(--surface-elevated)] hover:border-[var(--border-strong)]"
              }`}
            >
              <Image
                src={item.src}
                alt=""
                width={item.width}
                height={item.height}
                loading="eager"
                className="block h-auto w-full opacity-90 transition-opacity group-hover:opacity-100"
              />
              <div className="flex items-center justify-between px-3.5 py-2.5 font-mono text-xs">
                <span className="text-[var(--fg-primary)]">{item.tabLabel}</span>
                <span className="text-[var(--fg-muted)]">1919×1051 WebP</span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
