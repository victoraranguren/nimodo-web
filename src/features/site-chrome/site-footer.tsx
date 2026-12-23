import { SITE_CONFIG } from "@/core/site-config";
import { VCodeLogo } from "@/shared/components/vcode-logo";

export function SiteFooter() {
  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[var(--surface-elevated)]">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-12 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <VCodeLogo size={28} decorative />
          <div>
            <p className="font-mono text-sm font-semibold text-[var(--fg-primary)]">
              vcode v{SITE_CONFIG.version}
            </p>
            <p className="text-xs text-[var(--fg-muted)]">
              100% Free &amp; Open Source. Dual licensed under MIT and Apache-2.0.
            </p>
          </div>
        </div>

        <nav aria-label="Footer" className="flex flex-wrap items-center gap-6 text-sm text-[var(--fg-secondary)]">
          <a
            href={SITE_CONFIG.githubRepoUrl}
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-[var(--fg-primary)]"
          >
            Editor Repository
          </a>
          <a
            href={SITE_CONFIG.webRepoUrl}
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-[var(--fg-primary)]"
          >
            Website Repository
          </a>
          <a
            href={`${SITE_CONFIG.githubRepoUrl}/blob/main/CONTRIBUTING.md`}
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-[var(--fg-primary)]"
          >
            Contributing
          </a>
          <a
            href="/logo.svg"
            download="vcode-logo.svg"
            className="transition-colors hover:text-[var(--fg-primary)]"
          >
            Download SVG Logo
          </a>
        </nav>
      </div>
    </footer>
  );
}
