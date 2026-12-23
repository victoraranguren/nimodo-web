export const SITE_CONFIG = {
  name: "nimodo",
  tagline: "VS Code inside your terminal, built for fullstack and blockchain.",
  description:
    "100% free and open source Rust terminal IDE (v0.6.0). Zero Vim modes, VS Code color and icon themes, multi-cursor, split panes, GitLens diff, multi-session terminal with aliases and hash selection, independent zoom, native incremental LSP, Bun linters, and Solana/Anchor plus Solidity security tooling.",
  version: "0.6.0",
  binarySize: "6.5 MB",
  githubRepoUrl: "https://github.com/victoraranguren/nimodo",
  webRepoUrl: "https://github.com/victoraranguren/nimodo-web",
  installCommand:
    "cargo install --git https://github.com/victoraranguren/nimodo",
  web3LaunchCommand: "nimodo --web3 .",
  auditCommand: "nimodo audit . --ci",
} as const;
