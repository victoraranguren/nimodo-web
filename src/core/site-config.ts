export const SITE_CONFIG = {
  name: "vcode",
  tagline: "VS Code inside your terminal, built for fullstack and blockchain.",
  description:
    "100% free and open source Rust terminal IDE. Zero Vim modes, full VS Code theme compatibility, Open VSX extensions, Bun linters, and built-in Solana/Anchor and Solidity security tooling.",
  version: "0.4.0",
  githubRepoUrl: "https://github.com/victoraranguren/vcode",
  webRepoUrl: "https://github.com/victoraranguren/vcode-web",
  installCommand:
    "cargo install --git https://github.com/victoraranguren/vcode",
  web3LaunchCommand: "vcode --web3 .",
  auditCommand: "vcode audit . --ci",
} as const;
