"use client";

import { useRef, useState } from "react";
import {
  AlertTriangle,
  Blocks,
  FileCode2,
  FolderOpen,
  GitBranch,
  Pencil,
  Plus,
  Power,
  Search,
  Shield,
  Terminal as TerminalIcon,
  X,
  ZoomIn,
  ZoomOut,
} from "lucide-react";

import {
  EXTRA_TERMINAL_TEMPLATES,
  INITIAL_TERMINAL_SESSIONS,
  PREVIEW_THEMES,
  SAMPLE_FILES,
  type PreviewIconThemeId,
  type PreviewTerminalSession,
  type PreviewTheme,
  type PreviewThemeId,
  type TokenKind,
} from "../data/sample-files";

const MIN_SIDEBAR_PX = 160;
const MAX_SIDEBAR_PX = 300;
const DEFAULT_SIDEBAR_PX = 216;
const MIN_ZOOM = 80;
const MAX_ZOOM = 130;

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
  const [themeId, setThemeId] = useState<PreviewThemeId>("one-dark");
  const [iconTheme, setIconTheme] = useState<PreviewIconThemeId>("material");
  const [web3Mode, setWeb3Mode] = useState(true);
  const [dockTab, setDockTab] = useState<"problems" | "terminal">("terminal");
  const [sidebarWidth, setSidebarWidth] = useState(DEFAULT_SIDEBAR_PX);
  const [isResizing, setIsResizing] = useState(false);
  const [zoomPercent, setZoomPercent] = useState(100);

  const [terminals, setTerminals] = useState<PreviewTerminalSession[]>(() => [
    ...INITIAL_TERMINAL_SESSIONS,
  ]);
  const [activeTermId, setActiveTermId] = useState<string>(
    INITIAL_TERMINAL_SESSIONS[0]!.id,
  );
  const [renamingTermId, setRenamingTermId] = useState<string | null>(null);
  const [aliasDraft, setAliasDraft] = useState("");
  const nextTermCounter = useRef(3);

  const dragOriginRef = useRef<{ x: number; width: number } | null>(null);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const activeFile = SAMPLE_FILES[activeFileIndex] ?? SAMPLE_FILES[0]!;
  const activeTheme =
    PREVIEW_THEMES.find((t) => t.id === themeId) ?? PREVIEW_THEMES[0]!;
  const activeTerm =
    terminals.find((t) => t.id === activeTermId) ?? terminals[0]!;

  const visibleProblems = activeFile.lines
    .filter((line) => line.diagnostic && (web3Mode || !line.diagnostic.web3Only))
    .map((line) => ({
      line: line.number,
      ...line.diagnostic!,
    }));

  const errorCount = visibleProblems.filter((p) => p.severity === "error").length;
  const warningCount = visibleProblems.filter((p) => p.severity === "warning").length;

  function selectFile(idx: number) {
    setActiveFileIndex(idx);
    tabRefs.current[idx]?.scrollIntoView({ block: "nearest", inline: "nearest" });
  }

  function handleTabKeyDown(event: React.KeyboardEvent, idx: number) {
    const count = SAMPLE_FILES.length;
    let next: number | null = null;
    if (event.key === "ArrowRight") next = (idx + 1) % count;
    if (event.key === "ArrowLeft") next = (idx - 1 + count) % count;
    if (event.key === "Home") next = 0;
    if (event.key === "End") next = count - 1;

    if (next !== null) {
      event.preventDefault();
      selectFile(next);
      tabRefs.current[next]?.focus();
    }
  }

  function handleResizePointerDown(event: React.PointerEvent<HTMLDivElement>) {
    event.currentTarget.setPointerCapture(event.pointerId);
    dragOriginRef.current = { x: event.clientX, width: sidebarWidth };
    setIsResizing(true);
  }

  function handleResizePointerMove(event: React.PointerEvent<HTMLDivElement>) {
    if (!dragOriginRef.current) return;
    const delta = event.clientX - dragOriginRef.current.x;
    const nextWidth = Math.min(
      MAX_SIDEBAR_PX,
      Math.max(MIN_SIDEBAR_PX, dragOriginRef.current.width + delta),
    );
    setSidebarWidth(nextWidth);
  }

  function handleResizePointerUp(event: React.PointerEvent<HTMLDivElement>) {
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    dragOriginRef.current = null;
    setIsResizing(false);
  }

  function handleResizeKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      setSidebarWidth((w) => Math.max(MIN_SIDEBAR_PX, w - 16));
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      setSidebarWidth((w) => Math.min(MAX_SIDEBAR_PX, w + 16));
    } else if (event.key === "Home") {
      event.preventDefault();
      setSidebarWidth(MIN_SIDEBAR_PX);
    } else if (event.key === "End") {
      event.preventDefault();
      setSidebarWidth(MAX_SIDEBAR_PX);
    }
  }

  function spawnTerminalSession() {
    const seq = nextTermCounter.current++;
    const template =
      EXTRA_TERMINAL_TEMPLATES[(seq - 3) % EXTRA_TERMINAL_TEMPLATES.length]!;
    const created: PreviewTerminalSession = {
      id: `term-${seq}`,
      alias: template.alias,
      lines: template.lines,
    };
    setTerminals((prev) => [...prev, created]);
    setActiveTermId(created.id);
    setDockTab("terminal");
    setRenamingTermId(null);
  }

  function killTerminalSession(id: string) {
    if (terminals.length <= 1) return;
    setTerminals((prev) => {
      const next = prev.filter((t) => t.id !== id);
      if (activeTermId === id && next[0]) {
        setActiveTermId(next[0].id);
      }
      return next;
    });
    if (renamingTermId === id) {
      setRenamingTermId(null);
    }
  }

  function startRenameActiveTerminal() {
    setRenamingTermId(activeTerm.id);
    setAliasDraft(activeTerm.alias);
  }

  function commitRename() {
    const cleaned = aliasDraft.trim();
    if (renamingTermId && cleaned.length > 0) {
      setTerminals((prev) =>
        prev.map((t) => (t.id === renamingTermId ? { ...t, alias: cleaned } : t)),
      );
    }
    setRenamingTermId(null);
  }

  function adjustZoom(delta: number) {
    setZoomPercent((prev) => Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, prev + delta)));
  }

  const scaledCodePx = Math.round((13 * zoomPercent) / 100);

  return (
    <div className="space-y-4">
      {/* Interactive controls above the simulated terminal */}
      <div className="flex flex-wrap items-center justify-between gap-3">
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

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            aria-pressed={iconTheme === "material"}
            onClick={() =>
              setIconTheme((prev) => (prev === "material" ? "default" : "material"))
            }
            className={`min-h-9 cursor-pointer rounded-md border px-3 font-mono text-xs transition-colors ${
              iconTheme === "material"
                ? "border-[var(--accent-primary)] bg-[var(--surface-card)] text-[var(--fg-primary)]"
                : "border-[var(--border-subtle)] bg-[var(--surface-elevated)] text-[var(--fg-secondary)]"
            }`}
          >
            Icons: {iconTheme === "material" ? "Material Theme" : "Default"}
          </button>

          <div
            className="inline-flex items-center rounded-md border border-[var(--border-subtle)] bg-[var(--surface-elevated)]"
            role="group"
            aria-label="Preview font zoom"
          >
            <button
              type="button"
              onClick={() => adjustZoom(-10)}
              aria-label="Zoom out"
              disabled={zoomPercent <= MIN_ZOOM}
              className="inline-flex min-h-9 min-w-9 cursor-pointer items-center justify-center text-[var(--fg-secondary)] transition-colors hover:text-[var(--fg-primary)] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ZoomOut className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => setZoomPercent(100)}
              aria-label="Reset zoom to 100 percent"
              className="min-h-9 cursor-pointer border-x border-[var(--border-subtle)] px-2.5 font-mono text-xs text-[var(--fg-primary)]"
            >
              {zoomPercent}%
            </button>
            <button
              type="button"
              onClick={() => adjustZoom(10)}
              aria-label="Zoom in"
              disabled={zoomPercent >= MAX_ZOOM}
              className="inline-flex min-h-9 min-w-9 cursor-pointer items-center justify-center text-[var(--fg-secondary)] transition-colors hover:text-[var(--fg-primary)] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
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
            <span>Mode: {web3Mode ? "WEB3" : "STD"}</span>
          </button>
        </div>
      </div>

      {/* Simulated nimodo TUI window */}
      <div
        className="overflow-hidden rounded-xl border font-mono text-xs shadow-2xl sm:text-[13px]"
        style={{
          backgroundColor: activeTheme.bg,
          borderColor: activeTheme.border,
          color: activeTheme.fg,
        }}
      >
        <div className="flex min-h-[455px]">
          {/* Activity Bar */}
          <div
            className="flex w-[42px] shrink-0 flex-col items-center justify-between py-3"
            style={{ backgroundColor: activeTheme.activityBar }}
            aria-hidden="true"
          >
            <div className="flex flex-col items-center gap-4">
              <FolderOpen className="h-4 w-4" style={{ color: activeTheme.accent }} />
              <Search className="h-4 w-4" style={{ color: activeTheme.fgDim }} />
              <GitBranch className="h-4 w-4" style={{ color: activeTheme.fgDim }} />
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

          {/* Resizable File Explorer */}
          <div
            className="hidden shrink-0 p-3 md:block"
            style={{
              width: `${sidebarWidth}px`,
              backgroundColor: activeTheme.sidebar,
            }}
          >
            <div className="mb-3 flex items-center justify-between">
              <p
                className="truncate text-[11px] font-bold tracking-wider uppercase"
                style={{ color: activeTheme.fgDim }}
              >
                EXPLORER · WORKSPACE
              </p>
              <span className="text-[10px]" style={{ color: activeTheme.fgDim }}>
                {Math.round(sidebarWidth / 8)}c
              </span>
            </div>

            <ul className="space-y-1">
              {SAMPLE_FILES.map((file, idx) => {
                const isSelected = idx === activeFileIndex;
                const fileColor =
                  iconTheme === "material" ? file.materialIconColor : activeTheme.accent;
                const folderColor =
                  iconTheme === "material"
                    ? file.materialFolderColor
                    : activeTheme.fgDim;
                return (
                  <li key={file.id} className="space-y-0.5">
                    <div
                      className="flex items-center gap-1.5 px-1.5 pt-1 text-[11px]"
                      style={{ color: activeTheme.fgDim }}
                    >
                      <FolderOpen
                        className="h-3 w-3 shrink-0"
                        style={{ color: folderColor }}
                        aria-hidden="true"
                      />
                      <span className="truncate">{file.folder}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => selectFile(idx)}
                      className="flex w-full cursor-pointer items-center justify-between rounded px-2 py-1.5 text-left transition-colors"
                      style={{
                        backgroundColor: isSelected
                          ? activeTheme.cursorLine
                          : "transparent",
                        color: isSelected ? activeTheme.fg : activeTheme.fgDim,
                      }}
                    >
                      <span className="flex items-center gap-2 truncate pl-2">
                        {iconTheme === "material" ? (
                          <span
                            className="inline-block w-6 shrink-0 text-[10px] font-bold"
                            style={{ color: fileColor }}
                            aria-hidden="true"
                          >
                            {file.materialBadge}
                          </span>
                        ) : (
                          <FileCode2
                            className="h-3.5 w-3.5 shrink-0"
                            style={{ color: fileColor }}
                            aria-hidden="true"
                          />
                        )}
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

          {/* Interactive Draggable Sidebar Border */}
          <div
            role="separator"
            aria-orientation="vertical"
            aria-label="Resize file explorer sidebar"
            aria-valuemin={MIN_SIDEBAR_PX}
            aria-valuemax={MAX_SIDEBAR_PX}
            aria-valuenow={sidebarWidth}
            tabIndex={0}
            onPointerDown={handleResizePointerDown}
            onPointerMove={handleResizePointerMove}
            onPointerUp={handleResizePointerUp}
            onKeyDown={handleResizeKeyDown}
            className="hidden w-1.5 shrink-0 cursor-col-resize touch-pan-y transition-colors md:block"
            style={{
              backgroundColor: isResizing ? activeTheme.accent : activeTheme.border,
            }}
          />

          {/* Main Editor + Dock Column */}
          <div className="flex min-w-0 flex-1 flex-col">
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
                aria-label="Open files in nimodo preview"
                className="flex overflow-x-auto"
              >
                {SAMPLE_FILES.map((file, idx) => {
                  const selected = idx === activeFileIndex;
                  const tabIconColor =
                    iconTheme === "material"
                      ? file.materialIconColor
                      : activeTheme.accent;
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
                      onClick={() => selectFile(idx)}
                      onKeyDown={(e) => handleTabKeyDown(e, idx)}
                      className="nimodo-tab inline-flex min-h-9 shrink-0 cursor-pointer items-center gap-2 px-4 py-2 text-xs transition-colors"
                      style={
                        {
                          backgroundColor: selected ? activeTheme.bg : activeTheme.tabBar,
                          color: selected ? activeTheme.fg : activeTheme.fgDim,
                          "--tab-accent": activeTheme.accent,
                        } as React.CSSProperties
                      }
                    >
                      <span
                        className="text-[10px] font-bold"
                        style={{ color: tabIconColor }}
                        aria-hidden="true"
                      >
                        {file.materialBadge}
                      </span>
                      <span>{file.name}</span>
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
              className="flex items-center justify-between px-4 py-1.5 text-[11px]"
              style={{ color: activeTheme.fgDim }}
            >
              <span className="truncate">{activeFile.breadcrumb.join(" › ")}</span>
              <span className="hidden shrink-0 sm:inline">
                Drag border to resize · Ctrl+Scroll to zoom
              </span>
            </div>

            {/* Code Canvas */}
            <div
              role="tabpanel"
              aria-labelledby={`tab-${activeFile.id}`}
              tabIndex={0}
              className="flex-1 overflow-x-auto px-2 pb-3"
              style={{ fontSize: `${scaledCodePx}px` }}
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

                    {!showDiag && !showLens && line.gitBlame && (
                      <span
                        className="ml-5 italic opacity-75"
                        style={{ color: activeTheme.fgDim }}
                      >
                        {line.gitBlame}
                      </span>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Bottom Dock (Problems / VS Code Multi-Terminal) */}
            <div
              className="border-t px-3 py-2.5"
              style={{
                backgroundColor: activeTheme.sidebar,
                borderColor: activeTheme.border,
              }}
            >
              <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-[11px] font-semibold">
                <div className="flex items-center gap-4">
                  <button
                    type="button"
                    onClick={() => setDockTab("problems")}
                    className="min-h-7 cursor-pointer uppercase tracking-wider"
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
                    className="min-h-7 cursor-pointer uppercase tracking-wider"
                    style={{
                      color:
                        dockTab === "terminal" ? activeTheme.accent : activeTheme.fgDim,
                    }}
                  >
                    TERMINAL ({terminals.length})
                  </button>
                </div>

                {dockTab === "terminal" && (
                  <div className="flex flex-wrap items-center gap-1.5">
                    {renamingTermId === activeTerm.id ? (
                      <form
                        onSubmit={(e) => {
                          e.preventDefault();
                          commitRename();
                        }}
                        className="flex items-center gap-1.5"
                      >
                        <label htmlFor="terminal-alias-input" className="sr-only">
                          Terminal session alias
                        </label>
                        <input
                          id="terminal-alias-input"
                          type="text"
                          value={aliasDraft}
                          onChange={(e) => setAliasDraft(e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === "Escape") setRenamingTermId(null);
                          }}
                          maxLength={18}
                          autoFocus
                          className="h-7 w-28 rounded border px-2 text-[11px]"
                          style={{
                            backgroundColor: activeTheme.bg,
                            borderColor: activeTheme.accent,
                            color: activeTheme.fg,
                          }}
                        />
                        <button
                          type="submit"
                          className="min-h-7 cursor-pointer rounded px-2 text-[11px] font-bold"
                          style={{
                            backgroundColor: activeTheme.accent,
                            color: activeTheme.statusInk,
                          }}
                        >
                          Save
                        </button>
                      </form>
                    ) : (
                      <>
                        <button
                          type="button"
                          onClick={spawnTerminalSession}
                          className="inline-flex min-h-7 cursor-pointer items-center gap-1 rounded border px-2 py-0.5 text-[11px] transition-opacity hover:opacity-85"
                          style={{
                            borderColor: activeTheme.border,
                            color: activeTheme.accent,
                          }}
                        >
                          <Plus className="h-3 w-3" aria-hidden="true" />
                          <span>New</span>
                        </button>
                        <button
                          type="button"
                          onClick={startRenameActiveTerminal}
                          className="inline-flex min-h-7 cursor-pointer items-center gap-1 rounded border px-2 py-0.5 text-[11px] transition-opacity hover:opacity-85"
                          style={{
                            borderColor: activeTheme.border,
                            color: activeTheme.fg,
                          }}
                        >
                          <Pencil className="h-3 w-3" aria-hidden="true" />
                          <span>Alias</span>
                        </button>
                      </>
                    )}
                  </div>
                )}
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
                <div className="grid gap-3 sm:grid-cols-[1fr_165px]">
                  <div className="min-w-0 space-y-0.5 overflow-x-auto text-xs">
                    {activeTerm.lines.map((line, i) => (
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

                  {/* Right-Side VS Code Terminal Sessions List */}
                  <div
                    className="border-t pt-2 sm:border-l sm:border-t-0 sm:pl-3 sm:pt-0"
                    style={{ borderColor: activeTheme.border }}
                  >
                    <p
                      className="mb-1 text-[10px] font-bold uppercase tracking-wider"
                      style={{ color: activeTheme.fgDim }}
                    >
                      Sessions
                    </p>
                    <ul className="space-y-1">
                      {terminals.map((term, idx) => {
                        const isActive = term.id === activeTerm.id;
                        return (
                          <li key={term.id} className="flex items-center justify-between gap-1">
                            <button
                              type="button"
                              onClick={() => {
                                setActiveTermId(term.id);
                                setRenamingTermId(null);
                              }}
                              className="flex min-w-0 flex-1 cursor-pointer items-center gap-1.5 rounded px-1.5 py-1 text-left text-[11px]"
                              style={{
                                backgroundColor: isActive
                                  ? activeTheme.cursorLine
                                  : "transparent",
                                color: isActive ? activeTheme.fg : activeTheme.fgDim,
                              }}
                            >
                              <span
                                style={{
                                  color: isActive ? activeTheme.accent : "transparent",
                                }}
                                aria-hidden="true"
                              >
                                ▎
                              </span>
                              <span className="truncate">
                                {idx + 1}: {term.alias}
                              </span>
                            </button>
                            {terminals.length > 1 && (
                              <button
                                type="button"
                                onClick={() => killTerminalSession(term.id)}
                                aria-label={`Close terminal ${term.alias}`}
                                className="inline-flex h-6 w-6 shrink-0 cursor-pointer items-center justify-center rounded text-[11px] hover:text-[#f7768e]"
                                style={{ color: activeTheme.fgDim }}
                              >
                                <X className="h-3 w-3" aria-hidden="true" />
                              </button>
                            )}
                          </li>
                        );
                      })}
                    </ul>
                  </div>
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
              NIMODO · {web3Mode ? "WEB3" : "STD"} · EDITOR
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
            {zoomPercent !== 100 && (
              <button
                type="button"
                onClick={() => setZoomPercent(100)}
                aria-label={`Current zoom ${zoomPercent} percent, click to reset`}
                className="cursor-pointer rounded-sm px-1.5 py-0.5 font-bold"
                style={{
                  backgroundColor: activeTheme.cursorLine,
                  color: activeTheme.accent,
                }}
              >
                {zoomPercent}%
              </button>
            )}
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
