"use client";

import { useRef, useState } from "react";
import {
  AlertTriangle,
  Blocks,
  FileCode2,
  FolderOpen,
  Power,
  Search,
  Shield,
  Terminal as TerminalIcon,
} from "lucide-react";

import {
  PREVIEW_THEMES,
  SAMPLE_FILES,
  type PreviewTheme,
  type PreviewThemeId,
  type TokenKind,
} from "../data/sample-files";

function tokenColor(theme: PreviewTheme, kind: TokenKind): string {
  switch (kind) {
    case "keyword":
      return theme.keyword;
    case "fn":
      return theme.fn;
    case "type":
      return theme.type;
    case "string":
      return theme.string;
    case "comment":
      return theme.comment;
    case "plain":
      return theme.fg;
  }
}

export function WorkbenchPreview() {
  const [activeFileIndex, setActiveFileIndex] = useState(0);
  const [themeId, setThemeId] = useState<PreviewThemeId>("tokyo-night");
  const [web3Mode, setWeb3Mode] = useState(true);
  const [dockTab, setDockTab] = useState<"problems" | "terminal">("problems");
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const activeFile = SAMPLE_FILES[activeFileIndex] ?? SAMPLE_FILES[0]!;
  const activeTheme =
    PREVIEW_THEMES.find((t) => t.id === themeId) ?? PREVIEW_THEMES[0]!;

  const visibleProblems = activeFile.lines
    .filter((line) => line.diagnostic && (web3Mode || !line.diagnostic.web3Only))
    .map((line) => ({
      line: line.number,
      ...line.diagnostic!,
    }));

  const errorCount = visibleProblems.filter((p) => p.severity === "error").length;
  const warningCount = visibleProblems.filter((p) => p.severity === "warning").length;

  function handleTabKeyDown(event: React.KeyboardEvent, idx: number) {
    const count = SAMPLE_FILES.length;
    let next: number | null = null;
    if (event.key === "ArrowRight") next = (idx + 1) % count;
    if (event.key === "ArrowLeft") next = (idx - 1 + count) % count;
    if (event.key === "Home") next = 0;
    if (event.key === "End") next = count - 1;

    if (next !== null) {
      event.preventDefault();
      setActiveFileIndex(next);
      tabRefs.current[next]?.focus();
    }
  }

  return (
    <div className="space-y-4">
      {/* Interactive controls above the simulated terminal */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Color theme">
          {PREVIEW_THEMES.map((theme) => {
            const selected = theme.id === themeId;
            return (
              <button
                key={theme.id}
                type="button"
                aria-pressed={selected}
                onClick={() => setThemeId(theme.id)}
                className={`min-h-9 cursor-pointer rounded-md border px-3 font-mono text-xs transition-colors ${
                  selected
                    ? "border-[var(--accent-primary)] bg-[var(--surface-card)] text-[var(--fg-primary)]"
                    : "border-[var(--border-subtle)] bg-[var(--surface-elevated)] text-[var(--fg-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--fg-primary)]"
                }`}
              >
                {theme.label}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          aria-pressed={web3Mode}
          onClick={() => setWeb3Mode((prev) => !prev)}
          className={`inline-flex min-h-9 cursor-pointer items-center gap-2 rounded-md border px-3.5 font-mono text-xs font-semibold transition-colors ${
            web3Mode
              ? "border-[var(--accent-web3)] bg-[#bb9af7]/15 text-[var(--accent-web3)]"
              : "border-[var(--border-strong)] bg-[var(--surface-elevated)] text-[var(--fg-secondary)]"
          }`}
        >
          <Shield className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Mode: {web3Mode ? "WEB3 (Blockchain)" : "STD (Standard)"}</span>
        </button>
      </div>

      {/* Simulated vcode TUI window */}
      <div
        className="overflow-hidden rounded-xl border font-mono text-xs shadow-2xl sm:text-[13px]"
        style={{
          backgroundColor: activeTheme.bg,
          borderColor: activeTheme.border,
          color: activeTheme.fg,
        }}
      >
        <div className="grid min-h-[430px] grid-cols-[40px_1fr] md:grid-cols-[42px_210px_1fr]">
          {/* Activity Bar */}
          <div
            className="flex flex-col items-center justify-between py-3"
            style={{ backgroundColor: activeTheme.activityBar }}
            aria-hidden="true"
          >
            <div className="flex flex-col items-center gap-4">
              <FolderOpen className="h-4 w-4" style={{ color: activeTheme.accent }} />
              <Search className="h-4 w-4" style={{ color: activeTheme.fgDim }} />
              <Blocks className="h-4 w-4" style={{ color: activeTheme.fgDim }} />
              <AlertTriangle
                className="h-4 w-4"
                style={{
                  color: dockTab === "problems" ? activeTheme.accent : activeTheme.fgDim,
                }}
              />
              <Shield
                className="h-4 w-4"
                style={{ color: web3Mode ? activeTheme.accentWeb3 : activeTheme.fgDim }}
              />
              <TerminalIcon
                className="h-4 w-4"
                style={{
                  color: dockTab === "terminal" ? activeTheme.accent : activeTheme.fgDim,
                }}
              />
            </div>
            <Power className="h-4 w-4 text-[#f7768e]" />
          </div>

          {/* File Explorer */}
          <div
            className="hidden border-r p-3 md:block"
            style={{
              backgroundColor: activeTheme.sidebar,
              borderColor: activeTheme.border,
            }}
          >
            <p
              className="mb-3 text-[11px] font-bold tracking-wider uppercase"
              style={{ color: activeTheme.fgDim }}
            >
              EXPLORER · WORKSPACE
            </p>
            <ul className="space-y-1">
              {SAMPLE_FILES.map((file, idx) => {
                const isSelected = idx === activeFileIndex;
                return (
                  <li key={file.id}>
                    <button
                      type="button"
                      onClick={() => setActiveFileIndex(idx)}
                      className="flex w-full cursor-pointer items-center justify-between rounded px-2 py-1.5 text-left transition-colors"
                      style={{
                        backgroundColor: isSelected
                          ? activeTheme.cursorLine
                          : "transparent",
                        color: isSelected ? activeTheme.fg : activeTheme.fgDim,
                      }}
                    >
                      <span className="flex items-center gap-2 truncate">
                        <FileCode2
                          className="h-3.5 w-3.5 shrink-0"
                          style={{ color: activeTheme.accent }}
                          aria-hidden="true"
                        />
                        <span className="truncate">{file.name}</span>
                      </span>
                      {file.gitStatus && (
                        <span
                          className="text-[11px] font-bold"
                          style={{
                            color: file.gitStatus === "U" ? "#9ece6a" : "#e0af68",
                          }}
                        >
                          {file.gitStatus}
                        </span>
                      )}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Main Editor + Dock Column */}
          <div className="flex min-w-0 flex-col">
            {/* Accessible WAI-ARIA Tab Bar */}
            <div
              className="flex items-center justify-between border-b"
              style={{
                backgroundColor: activeTheme.tabBar,
                borderColor: activeTheme.border,
              }}
            >
              <div
                role="tablist"
                aria-label="Open files in vcode preview"
                className="flex overflow-x-auto"
              >
                {SAMPLE_FILES.map((file, idx) => {
                  const selected = idx === activeFileIndex;
                  return (
                    <button
                      key={file.id}
                      ref={(el) => {
                        tabRefs.current[idx] = el;
                      }}
                      type="button"
                      role="tab"
                      id={`tab-${file.id}`}
                      aria-selected={selected}
                      tabIndex={selected ? 0 : -1}
                      onClick={() => setActiveFileIndex(idx)}
                      onKeyDown={(e) => handleTabKeyDown(e, idx)}
                      className="vcode-tab min-h-9 shrink-0 cursor-pointer px-4 py-2 text-xs transition-colors"
                      style={
                        {
                          backgroundColor: selected ? activeTheme.bg : activeTheme.tabBar,
                          color: selected ? activeTheme.fg : activeTheme.fgDim,
                          "--tab-accent": activeTheme.accent,
                        } as React.CSSProperties
                      }
                    >
                      {file.name}
                    </button>
                  );
                })}
              </div>
              <span
                className="hidden shrink-0 px-3 text-xs font-semibold text-[#f7768e] sm:inline"
                aria-hidden="true"
              >
                × Quit
              </span>
            </div>

            {/* Breadcrumbs */}
            <div
              className="px-4 py-1.5 text-[11px]"
              style={{ color: activeTheme.fgDim }}
            >
              {activeFile.breadcrumb.join(" › ")}
            </div>

            {/* Code Canvas */}
            <div
              role="tabpanel"
              aria-labelledby={`tab-${activeFile.id}`}
              tabIndex={0}
              className="flex-1 overflow-x-auto px-2 pb-3"
            >
              {activeFile.lines.map((line) => {
                const showDiag =
                  line.diagnostic && (web3Mode || !line.diagnostic.web3Only);
                const showLens = web3Mode && line.web3Lens;
                const isHighlightedRow = Boolean(showDiag);

                return (
                  <div
                    key={line.number}
                    className="flex items-baseline whitespace-pre px-2 leading-6"
                    style={{
                      backgroundColor: isHighlightedRow
                        ? activeTheme.cursorLine
                        : "transparent",
                    }}
                  >
                    <span
                      className="mr-3 inline-flex w-9 shrink-0 select-none items-center justify-end gap-1.5"
                      style={{ color: activeTheme.fgDim }}
                    >
                      <span
                        className="inline-block w-2 text-center font-bold"
                        style={{
                          color: showDiag
                            ? line.diagnostic?.severity === "error"
                              ? "#f7768e"
                              : "#e0af68"
                            : line.gitSign === "added"
                              ? "#9ece6a"
                              : line.gitSign === "modified"
                                ? "#e0af68"
                                : "transparent",
                        }}
                        aria-hidden="true"
                      >
                        {showDiag
                          ? line.diagnostic?.severity === "error"
                            ? "✖"
                            : "▲"
                          : line.gitSign
                            ? "▎"
                            : " "}
                      </span>
                      <span>{line.number}</span>
                    </span>

                    <span>
                      {line.spans.length === 0
                        ? " "
                        : line.spans.map((span, sIdx) => (
                            <span
                              key={sIdx}
                              style={{ color: tokenColor(activeTheme, span.kind) }}
                            >
                              {span.text}
                            </span>
                          ))}
                    </span>

                    {showDiag && line.diagnostic && (
                      <span
                        className="ml-4 italic"
                        style={{
                          color:
                            line.diagnostic.severity === "error"
                              ? "#f7768e"
                              : "#e0af68",
                        }}
                      >
                        ● {line.diagnostic.message} [{line.diagnostic.code}]
                      </span>
                    )}

                    {!showDiag && showLens && line.web3Lens && (
                      <span
                        className="ml-4 italic"
                        style={{
                          color:
                            line.web3Lens.tone === "warn"
                              ? "#e0af68"
                              : activeTheme.accentWeb3,
                        }}
                      >
                        {line.web3Lens.text}
                      </span>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Bottom Dock (Problems / Terminal) */}
            <div
              className="border-t px-3 py-2"
              style={{
                backgroundColor: activeTheme.sidebar,
                borderColor: activeTheme.border,
              }}
            >
              <div className="mb-2 flex items-center gap-4 text-[11px] font-semibold">
                <button
                  type="button"
                  onClick={() => setDockTab("problems")}
                  className="cursor-pointer uppercase tracking-wider"
                  style={{
                    color:
                      dockTab === "problems" ? activeTheme.accent : activeTheme.fgDim,
                  }}
                >
                  PROBLEMS ({visibleProblems.length})
                </button>
                <button
                  type="button"
                  onClick={() => setDockTab("terminal")}
                  className="cursor-pointer uppercase tracking-wider"
                  style={{
                    color:
                      dockTab === "terminal" ? activeTheme.accent : activeTheme.fgDim,
                  }}
                >
                  TERMINAL (zsh)
                </button>
              </div>

              {dockTab === "problems" ? (
                visibleProblems.length === 0 ? (
                  <p className="text-xs text-[#9ece6a]">
                    ✓ No problems detected. Toggle Blockchain Mode (WEB3) to inspect Solana and
                    Solidity security checks.
                  </p>
                ) : (
                  <ul className="space-y-1 text-xs">
                    {visibleProblems.map((prob) => (
                      <li key={`${prob.line}-${prob.code}`} className="flex flex-wrap gap-2">
                        <span
                          className="font-bold"
                          style={{
                            color: prob.severity === "error" ? "#f7768e" : "#e0af68",
                          }}
                        >
                          {prob.severity === "error" ? "✖" : "▲"} {activeFile.name}:{prob.line}
                        </span>
                        <span style={{ color: activeTheme.fgDim }}>
                          ({prob.source} [{prob.code}])
                        </span>
                        <span style={{ color: activeTheme.fg }}>{prob.message}</span>
                      </li>
                    ))}
                  </ul>
                )
              ) : (
                <div className="space-y-0.5 text-xs">
                  {activeFile.terminalOutput.map((line, i) => (
                    <p
                      key={i}
                      style={{
                        color: line.startsWith("$")
                          ? activeTheme.accent
                          : line.includes("CRITICAL") || line.includes("HIGH")
                            ? "#f7768e"
                            : "#9ece6a",
                      }}
                    >
                      {line}
                    </p>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Status Bar */}
        <div
          className="flex flex-wrap items-center justify-between gap-3 border-t px-3 py-1 text-[11px]"
          style={{
            backgroundColor: activeTheme.statusBar,
            borderColor: activeTheme.border,
          }}
        >
          <div className="flex items-center gap-3">
            <span
              className="rounded-sm px-2 py-0.5 font-bold"
              style={{
                backgroundColor: web3Mode ? activeTheme.accentWeb3 : activeTheme.accent,
                color: activeTheme.statusInk,
              }}
            >
              VCODE · {web3Mode ? "WEB3" : "STD"} · EDITOR
            </span>
            <span style={{ color: activeTheme.fg }}>main · 2*</span>
            <span
              className="font-semibold"
              style={{ color: errorCount > 0 ? "#f7768e" : "#9ece6a" }}
            >
              ✖ {errorCount} ▲ {warningCount}
            </span>
          </div>
          <div className="flex items-center gap-3" style={{ color: activeTheme.fg }}>
            <span>Spaces: {activeFile.spaces}</span>
            <span>UTF-8</span>
            <span className="font-semibold">{activeFile.language}</span>
            <span
              className="rounded-sm px-2 py-0.5 font-bold"
              style={{
                backgroundColor: activeTheme.accentWeb3,
                color: activeTheme.statusInk,
              }}
            >
              {activeTheme.label}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
