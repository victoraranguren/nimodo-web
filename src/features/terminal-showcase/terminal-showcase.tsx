import { WorkbenchPreview } from "./components/workbench-preview";

export function TerminalShowcase() {
  return (
    <section id="preview" className="mx-auto max-w-6xl px-6 py-12">
      <div className="mb-6 max-w-3xl space-y-2">
        <h2 className="text-2xl font-bold tracking-tight text-[var(--fg-primary)] sm:text-3xl">
          Interactive Workbench Preview
        </h2>
        <p className="text-sm leading-relaxed text-[var(--fg-secondary)] sm:text-base">
          Try v0.6.0 right in your browser: switch color and VS Code icon themes, drag the
          Explorer border to resize it, zoom with the controls, toggle Standard vs. Blockchain
          Mode, and create or rename multi-terminal sessions with custom aliases.
        </p>
      </div>
      <WorkbenchPreview />
    </section>
  );
}
