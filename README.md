# vcode-web

Official website and interactive showcase for **[vcode](https://github.com/victoraranguren/vcode)**, the 100% open source Rust terminal IDE for fullstack and blockchain development.

## Stack & Architecture

- **Next.js 15 (App Router, React 19)** + **TypeScript strict** (`noUncheckedIndexedAccess: true`) + **Tailwind CSS v4**
- Organized with **Screaming Architecture + Scope Rule** (`src/app`, `src/core`, `src/features`, `src/shared`)
- Includes the official `vcode` SVG logo ([public/logo.svg](public/logo.svg)) and interactive workbench preview (5 built-in themes + Standard / Blockchain Mode toggle)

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
