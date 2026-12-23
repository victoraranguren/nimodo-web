"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

interface CopyCommandProps {
  command: string;
  label?: string;
}

export function CopyCommand({ command, label }: CopyCommandProps) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(command);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="flex items-center justify-between gap-3 rounded-lg border border-[var(--border-subtle)] bg-[var(--surface-elevated)] px-4 py-3 font-mono text-sm">
      <div className="flex min-w-0 items-center gap-2.5 overflow-x-auto">
        <span className="select-none text-[var(--accent-primary)]" aria-hidden="true">
          $
        </span>
        <code className="whitespace-nowrap text-[var(--fg-primary)]">{command}</code>
      </div>
      <button
        type="button"
        onClick={handleCopy}
        aria-label={label ? `Copy ${label}` : `Copy command: ${command}`}
        className="inline-flex min-h-9 min-w-9 shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-md border border-[var(--border-strong)] bg-[var(--surface-card)] px-2.5 text-xs font-medium text-[var(--fg-primary)] transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
      >
        {copied ? (
          <>
            <Check className="h-3.5 w-3.5 text-[var(--status-ok)]" aria-hidden="true" />
            <span>Copied</span>
          </>
        ) : (
          <>
            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Copy</span>
          </>
        )}
      </button>
      <span className="sr-only" aria-live="polite">
        {copied ? "Command copied to clipboard." : ""}
      </span>
    </div>
  );
}
