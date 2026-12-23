export const SITE_CONFIG = {
  name: "nimodo",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "https://nimodo.vercel.app",
  tagline: "VS Code inside your terminal. Zero Vim modes.",
  description:
    "nimodo is a 100% free and open source Rust terminal code editor with VS Code shortcuts, color and icon themes, Open VSX extensions, incremental LSP, multi-session terminals, and built-in Solana/Anchor and Solidity security tooling. Built by Victor Aranguren (@arangurendev), CTO of Cubico and founder of TUY TECH.",
  version: "0.6.0",
  binarySize: "6.5 MB",
  githubRepoUrl: "https://github.com/victoraranguren/nimodo",
  webRepoUrl: "https://github.com/victoraranguren/nimodo-web",
  installCommand:
    "curl -fsSL https://raw.githubusercontent.com/victoraranguren/nimodo/main/install.sh | sh",
  cargoInstallCommand:
    "cargo install --git https://github.com/victoraranguren/nimodo",
  web3LaunchCommand: "nimodo --web3 .",
  auditCommand: "nimodo audit . --ci",
  author: {
    name: "Victor Aranguren",
    handle: "@arangurendev",
    githubUrl: "https://github.com/victoraranguren",
    xUrl: "https://x.com/arangurendev",
    cubicoUrl: "https://cubico.fi",
    tuyTechUrl: "https://tuytech.org",
  },
} as const;
