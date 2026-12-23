# nimodo-web

Official website and interactive showcase for **[nimodo](https://github.com/victoraranguren/nimodo)** (`v0.6.0`), the 100% open source Rust terminal IDE for fullstack and blockchain development. Zero Vim modes.

## Stack & Architecture

- **Next.js 15 (App Router, React 19)** + **TypeScript strict** (`noUncheckedIndexedAccess: true`) + **Tailwind CSS v4**
- Organized with **Screaming Architecture + Scope Rule** (`src/app`, `src/core`, `src/features`, `src/shared`)
- Includes the official `nimodo` SVG logo ([public/logo.svg](public/logo.svg)), verified release benchmarks, and an interactive `v0.6.0` workbench preview (6 built-in themes, VS Code Material Icon Theme toggle, draggable resizable Explorer sidebar, zoom controls, Standard / Blockchain Mode toggle, GitLens blame, and multi-session terminal with custom aliases)

## Scripts

```bash
pnpm install
pnpm dev
pnpm typecheck
pnpm lint
pnpm build
```

## License

Dual-licensed under MIT or Apache-2.0.
