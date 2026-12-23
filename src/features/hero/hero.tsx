"use client";

import Image from "next/image";
import { useEffect, useId, useRef, useState } from "react";
import { ArrowDown, ChevronLeft, ChevronRight, Github, Maximize2, X } from "lucide-react";

import { SITE_CONFIG } from "@/core/site-config";
import { CopyCommand } from "@/shared/components/copy-command";
import { NimodoLogo } from "@/shared/components/nimodo-logo";

interface HeroCapture {
  id: "welcome" | "editor";
  windowTitle: string;
  heading: string;
  caption: string;
  src: string;
  width: number;
  height: number;
  alt: string;
}

const HERO_CAPTURES: readonly HeroCapture[] = [
  {
    id: "welcome",
    windowTitle: "nimodo · welcome",
    heading: "Welcome Dashboard",
    caption:
      "Real Alacritty capture: NIMODO Welcome screen, resizable Explorer with VS Code Material Icon Theme, and instant VS Code shortcuts.",
    src: "/captures/nimodo-welcome.webp",
    width: 1919,
    height: 1051,
    alt: "Real nimodo screenshot in Alacritty showing the NIMODO welcome screen and file explorer",
  },
  {
    id: "editor",
    windowTitle: "nimodo · src/Counter.sol",
    heading: "Solidity Editor (Counter.sol)",
    caption:
      "Real Alacritty capture: native Solidity 0.8.x syntax highlighting, One Dark Pro, VS Code Material Icon Theme, and Git status badges.",
    src: "/captures/nimodo-editor.webp",
    width: 1919,
    height: 1051,
    alt: "Real nimodo screenshot in Alacritty editing Counter.sol with Solidity highlighting and Material Icon Theme",
  },
];

export function Hero() {
  const [activeIndex, setActiveIndex] = useState<number>(1);
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const titleId = useId();

  const activeCapture = HERO_CAPTURES[activeIndex] ?? HERO_CAPTURES[1]!;

  function openLightbox(index: number) {
    setActiveIndex(index);
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) {
      dialog.showModal();
    }
  }

  function closeLightbox() {
    const dialog = dialogRef.current;
    if (dialog?.open) {
      dialog.close();
    }
  }

  function stepCapture(delta: number) {
    setActiveIndex((prev) => (prev + delta + HERO_CAPTURES.length) % HERO_CAPTURES.length);
  }

  // Fallback light-dismiss for browsers without native `closedby="any"` (e.g. Safari).
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || "closedBy" in HTMLDialogElement.prototype) {
      return;
    }
    const isOutside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      );
    };
    let pressedOutside = false;
    const onDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };
    const onUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e) && dialog.open) {
        dialog.close();
      }
      pressedOutside = false;
    };
    dialog.addEventListener("pointerdown", onDown);
    dialog.addEventListener("pointerup", onUp);
    return () => {
      dialog.removeEventListener("pointerdown", onDown);
      dialog.removeEventListener("pointerup", onUp);
    };
  }, []);

  const welcomeCapture = HERO_CAPTURES[0]!;
  const editorCapture = HERO_CAPTURES[1]!;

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

        {/* Layered Real Captures Stage — click either window to zoom into lightbox modal */}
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
              onClick={() => openLightbox(0)}
              aria-label="Zoom Welcome Screen capture in modal"
              className="hero-capture-card group z-10 block w-full cursor-zoom-in overflow-hidden rounded-xl border border-[#2a3350] bg-[#1c1f25] text-left shadow-[0_24px_60px_rgba(0,0,0,0.68)] hover:border-[#4b5f96] sm:absolute sm:right-0 sm:top-0 sm:w-[82%]"
            >
              <div className="flex items-center justify-between border-b border-[#272d3c] bg-[#181b22] px-3 py-1.5">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="h-2 w-2 rounded-full bg-[#363e52]" />
                  <span className="h-2 w-2 rounded-full bg-[#363e52]" />
                  <span className="h-2 w-2 rounded-full bg-[#363e52]" />
                </div>
                <span className="font-mono text-[10px] font-semibold text-[#7b85a6]">
                  {welcomeCapture.windowTitle}
                </span>
                <Maximize2
                  className="h-3 w-3 text-[#7b85a6] opacity-60 transition-opacity group-hover:opacity-100"
                  aria-hidden="true"
                />
              </div>
              <Image
                src={welcomeCapture.src}
                alt={welcomeCapture.alt}
                width={welcomeCapture.width}
                height={welcomeCapture.height}
                priority
                className="block h-auto w-full"
              />
            </button>

            {/* Front-Left Capture: Solidity Editor */}
            <button
              type="button"
              onClick={() => openLightbox(1)}
              aria-label="Zoom Solidity Editor capture in modal"
              className="hero-capture-card group z-20 block w-full cursor-zoom-in overflow-hidden rounded-xl border border-[#4b5f96] bg-[#1c1f25] text-left shadow-[0_34px_90px_rgba(0,0,0,0.88)] hover:border-[var(--accent-primary)] sm:absolute sm:bottom-0 sm:left-0 sm:w-[85%]"
            >
              <div className="flex items-center justify-between border-b border-[#272d3c] bg-[#181b22] px-3 py-1.5">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="h-2 w-2 rounded-full bg-[#363e52]" />
                  <span className="h-2 w-2 rounded-full bg-[#363e52]" />
                  <span className="h-2 w-2 rounded-full bg-[#363e52]" />
                </div>
                <span className="font-mono text-[10px] font-semibold text-[#7b85a6]">
                  {editorCapture.windowTitle}
                </span>
                <Maximize2
                  className="h-3 w-3 text-[#7b85a6] opacity-60 transition-opacity group-hover:opacity-100"
                  aria-hidden="true"
                />
              </div>
              <Image
                src={editorCapture.src}
                alt={editorCapture.alt}
                width={editorCapture.width}
                height={editorCapture.height}
                priority
                className="block h-auto w-full"
              />
            </button>
          </div>
        </div>
      </div>

      {/* Native top-layer <dialog> lightbox with GPU zoom transition */}
      <dialog
        ref={dialogRef}
        aria-labelledby={titleId}
        {...({ closedby: "any" } as Record<string, string>)}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") {
            e.preventDefault();
            stepCapture(-1);
          } else if (e.key === "ArrowRight") {
            e.preventDefault();
            stepCapture(1);
          }
        }}
        className="capture-lightbox"
      >
        <div className="overflow-hidden rounded-2xl border border-[#3e4f7c] bg-[#141722] shadow-[0_40px_120px_rgba(0,0,0,0.92)]">
          <div className="flex items-center justify-between gap-4 border-b border-[var(--border-subtle)] bg-[#181b24] px-4 py-3 sm:px-5">
            <div className="flex min-w-0 items-center gap-3">
              <div className="hidden items-center gap-1.5 sm:flex" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-[#363e52]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#363e52]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#363e52]" />
              </div>
              <h1
                id={titleId}
                className="truncate font-mono text-xs font-semibold text-[var(--fg-primary)] sm:text-sm"
              >
                {activeCapture.heading}{" "}
                <span className="font-normal text-[var(--fg-muted)]">
                  · {activeCapture.windowTitle}
                </span>
              </h1>
            </div>

            <div className="flex shrink-0 items-center gap-1.5">
              <button
                type="button"
                onClick={() => stepCapture(-1)}
                aria-label="Previous capture"
                className="inline-flex min-h-9 min-w-9 cursor-pointer items-center justify-center rounded-md border border-[var(--border-subtle)] bg-[var(--surface-elevated)] text-[var(--fg-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--fg-primary)]"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => stepCapture(1)}
                aria-label="Next capture"
                className="inline-flex min-h-9 min-w-9 cursor-pointer items-center justify-center rounded-md border border-[var(--border-subtle)] bg-[var(--surface-elevated)] text-[var(--fg-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--fg-primary)]"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close zoom preview"
                autoFocus
                className="inline-flex min-h-9 min-w-9 cursor-pointer items-center justify-center rounded-md border border-[var(--border-strong)] bg-[var(--surface-card)] text-[var(--fg-primary)] transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="bg-[#21252b]">
            <Image
              src={activeCapture.src}
              alt={activeCapture.alt}
              width={activeCapture.width}
              height={activeCapture.height}
              className="block max-h-[74dvh] w-full object-contain"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-subtle)] bg-[#141722] px-4 py-3 text-xs text-[var(--fg-secondary)] sm:px-5">
            <p>{activeCapture.caption}</p>
            <p className="font-mono text-[11px] text-[var(--fg-muted)]">
              {activeIndex + 1} / {HERO_CAPTURES.length} · ←/→ switch · Esc close
            </p>
          </div>
        </div>
      </dialog>
    </section>
  );
}
