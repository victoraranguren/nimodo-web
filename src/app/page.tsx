import { Benchmarks } from "@/features/benchmarks";
import { Capabilities } from "@/features/capabilities";
import { Hero } from "@/features/hero";
import { Shortcuts } from "@/features/shortcuts";
import { SiteFooter, SiteHeader } from "@/features/site-chrome";
import { TerminalShowcase } from "@/features/terminal-showcase";

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content" tabIndex={-1} className="outline-none">
        <Hero />
        <TerminalShowcase />
        <Capabilities />
        <Benchmarks />
        <Shortcuts />
      </main>
      <SiteFooter />
    </>
  );
}
