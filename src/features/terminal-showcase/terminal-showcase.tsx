import { WorkbenchPreview } from "./components/workbench-preview";

export function TerminalShowcase() {
  return (
    <section id="preview" className="mx-auto max-w-6xl px-6 py-12">
      <div className="mb-6 max-w-2xl space-y-2">
        <h2 className="text-2xl font-bold tracking-tight text-[var(--fg-primary)] sm:text-3xl">
          Interactive Workbench Preview
        </h2>
        <p className="text-sm leading-relaxed text-[var(--fg-secondary)] sm:text-base">
          Switch files, cycle all 6 built-in themes (including One Dark Pro), and toggle Standard
          vs. Blockchain Mode to see inline Anchor Rent calculation, Solidity storage slot packing,
          and real-time Error Lens.
        </p>
      </div>
      <WorkbenchPreview />
    </section>
  );
}
