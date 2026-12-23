import { CaptureGallery } from "./components/capture-gallery";

export function TerminalShowcase() {
  return (
    <section id="preview" className="mx-auto max-w-6xl px-6 py-12">
      <div className="mb-6 max-w-3xl space-y-2">
        <h2 className="text-2xl font-bold tracking-tight text-[var(--fg-primary)] sm:text-3xl">
          Real Terminal Captures
        </h2>
        <p className="text-sm leading-relaxed text-[var(--fg-secondary)] sm:text-base">
          Unedited captures of nimodo running live inside Alacritty with One Dark Pro, VS Code
          Material Icon Theme, and native Solidity 0.8.x syntax highlighting.
        </p>
      </div>
      <CaptureGallery />
    </section>
  );
}
