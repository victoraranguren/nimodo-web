const HEADLINE_METRICS = [
  {
    value: "105 ms",
    label: "Cold boot",
    detail: "20.14 MB RSS on startup",
  },
  {
    value: "2,267 FPS",
    label: "Scroll render",
    detail: "0.44 ms avg across 200 frames",
  },
  {
    value: "26.5 MB",
    label: "250 open tabs",
    detail: "109k lines loaded in 494 ms",
  },
  {
    value: "16.7 ms",
    label: "Web3 audit",
    detail: "251 Rust & Solidity files scanned",
  },
] as const;

const WORKLOAD_BENCHMARKS = [
  {
    workload: "Open 250 files simultaneously (109,000 lines)",
    time: "494.00 ms",
    memory: "26.46 MB RSS",
    notes: "Rope-backed buffers with lazy viewport highlighting",
  },
  {
    workload: "Batch replace across 50 files (10,118 edits)",
    time: "55.81 ms",
    memory: "31.20 MB RSS",
    notes: "Grouped transaction per buffer with instant dirty state",
  },
  {
    workload: "10,000-line Solidity Replace All (4,000 matches)",
    time: "15.98 ms",
    memory: "33.40 MB RSS",
    notes: "Single-step atomic Undo in 7.00 ms, Redo in 6.64 ms",
  },
  {
    workload: "10,000 sequential rope edits",
    time: "25.67 ms",
    memory: "34.10 MB RSS",
    notes: "389,500 edit ops/sec with zero main-thread stutter",
  },
  {
    workload: "Fuzzy match across 10,000 workspace paths",
    time: "2.70 ms",
    memory: "35.00 MB RSS",
    notes: "Telescope-style live filtering with .gitignore awareness",
  },
  {
    workload: "Full stress suite peak memory (VmHWM)",
    time: "6.5 MB binary",
    memory: "36.15 MB peak",
    notes: "Measured on AMD Ryzen 5 8600G, Linux release build",
  },
] as const;

export function Benchmarks() {
  return (
    <section id="benchmarks" className="mx-auto max-w-6xl px-6 pb-16 pt-4">
      <div className="mb-8 max-w-2xl space-y-2">
        <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent-primary)]">
          Verified Release Benchmarks
        </p>
        <h2 className="text-2xl font-bold tracking-tight text-[var(--fg-primary)] sm:text-3xl">
          Editor ergonomics at native Rust speed
        </h2>
        <p className="text-sm leading-relaxed text-[var(--fg-secondary)] sm:text-base">
          Measured with the built-in release stress suite on an AMD Ryzen 5 8600G (Linux). Even
          with 250 tabs open and 10,000-line smart contracts, nimodo stays under 37 MB of RAM.
        </p>
      </div>

      <div className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {HEADLINE_METRICS.map((metric) => (
          <div
            key={metric.label}
            className="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] p-5"
          >
            <p className="font-mono text-2xl font-bold tracking-tight text-[var(--accent-primary)] sm:text-3xl">
              {metric.value}
            </p>
            <p className="mt-1.5 text-sm font-semibold text-[var(--fg-primary)]">
              {metric.label}
            </p>
            <p className="mt-1 font-mono text-xs text-[var(--fg-muted)]">
              {metric.detail}
            </p>
          </div>
        ))}
      </div>

      <div className="overflow-x-auto rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)]">
        <table className="w-full border-collapse text-left text-sm">
          <caption className="sr-only">
            nimodo release stress benchmark measurements
          </caption>
          <thead>
            <tr className="border-b border-[var(--border-subtle)] text-xs uppercase tracking-wider text-[var(--fg-muted)]">
              <th scope="col" className="px-5 py-3.5 font-semibold">
                Workload
              </th>
              <th scope="col" className="px-5 py-3.5 font-semibold">
                Result
              </th>
              <th scope="col" className="px-5 py-3.5 font-semibold">
                Memory
              </th>
              <th scope="col" className="hidden px-5 py-3.5 font-semibold md:table-cell">
                Notes
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--border-subtle)]">
            {WORKLOAD_BENCHMARKS.map((row) => (
              <tr key={row.workload} className="hover:bg-[var(--surface-hover)]/50">
                <td className="px-5 py-3 font-medium text-[var(--fg-primary)]">
                  {row.workload}
                </td>
                <td className="px-5 py-3 font-mono text-xs font-semibold text-[#9ece6a] sm:text-sm">
                  {row.time}
                </td>
                <td className="px-5 py-3 font-mono text-xs text-[var(--accent-primary)] sm:text-sm">
                  {row.memory}
                </td>
                <td className="hidden px-5 py-3 text-xs text-[var(--fg-secondary)] md:table-cell">
                  {row.notes}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
