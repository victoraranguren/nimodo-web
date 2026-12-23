export type PreviewThemeId =
  | "one-dark"
  | "tokyo-night"
  | "dark-plus"
  | "catppuccin"
  | "dracula"
  | "gruvbox";

export type PreviewIconThemeId = "material" | "default";

export interface PreviewTheme {
  id: PreviewThemeId;
  label: string;
  bg: string;
  sidebar: string;
  activityBar: string;
  tabBar: string;
  cursorLine: string;
  border: string;
  fg: string;
  fgDim: string;
  accent: string;
  accentWeb3: string;
  statusBar: string;
  statusInk: string;
  keyword: string;
  fn: string;
  type: string;
  string: string;
  comment: string;
}

export const PREVIEW_THEMES: readonly PreviewTheme[] = [
  {
    id: "one-dark",
    label: "One Dark Pro",
    bg: "#282c34",
    sidebar: "#21252b",
    activityBar: "#1c1f25",
    tabBar: "#21252b",
    cursorLine: "#2c313c",
    border: "#343a46",
    fg: "#abb2bf",
    fgDim: "#5c6370",
    accent: "#61afef",
    accentWeb3: "#c678dd",
    statusBar: "#21252b",
    statusInk: "#181a1f",
    keyword: "#c678dd",
    fn: "#61afef",
    type: "#e5c07b",
    string: "#98c379",
    comment: "#5c6370",
  },
  {
    id: "tokyo-night",
    label: "Tokyo Night",
    bg: "#1a1b26",
    sidebar: "#16161e",
    activityBar: "#12131a",
    tabBar: "#16161e",
    cursorLine: "#24283b",
    border: "#292e42",
    fg: "#c0caf5",
    fgDim: "#565f89",
    accent: "#7aa2f7",
    accentWeb3: "#bb9af7",
    statusBar: "#16161e",
    statusInk: "#15161e",
    keyword: "#bb9af7",
    fn: "#7aa2f7",
    type: "#2ac3de",
    string: "#9ece6a",
    comment: "#565f89",
  },
  {
    id: "dark-plus",
    label: "VS Code Dark+",
    bg: "#1e1e1e",
    sidebar: "#252526",
    activityBar: "#333333",
    tabBar: "#252526",
    cursorLine: "#282828",
    border: "#3c3c3c",
    fg: "#d4d4d4",
    fgDim: "#858585",
    accent: "#4fc1ff",
    accentWeb3: "#c586c0",
    statusBar: "#007acc",
    statusInk: "#ffffff",
    keyword: "#569cd6",
    fn: "#dcdcaa",
    type: "#4ec9b0",
    string: "#ce9178",
    comment: "#6a9955",
  },
  {
    id: "catppuccin",
    label: "Catppuccin Mocha",
    bg: "#1e1e2e",
    sidebar: "#181825",
    activityBar: "#11111b",
    tabBar: "#181825",
    cursorLine: "#2a2b3c",
    border: "#313244",
    fg: "#cdd6f4",
    fgDim: "#6c7086",
    accent: "#89b4fa",
    accentWeb3: "#cba6f7",
    statusBar: "#181825",
    statusInk: "#11111b",
    keyword: "#cba6f7",
    fn: "#89b4fa",
    type: "#f9e2af",
    string: "#a6e3a1",
    comment: "#6c7086",
  },
  {
    id: "dracula",
    label: "Dracula",
    bg: "#282a36",
    sidebar: "#21222c",
    activityBar: "#191a21",
    tabBar: "#21222c",
    cursorLine: "#343746",
    border: "#44475a",
    fg: "#f8f8f2",
    fgDim: "#6272a4",
    accent: "#bd93f9",
    accentWeb3: "#ff79c6",
    statusBar: "#191a21",
    statusInk: "#191a21",
    keyword: "#ff79c6",
    fn: "#50fa7b",
    type: "#8be9fd",
    string: "#f1fa8c",
    comment: "#6272a4",
  },
  {
    id: "gruvbox",
    label: "Gruvbox Dark",
    bg: "#282828",
    sidebar: "#1d2021",
    activityBar: "#181a1b",
    tabBar: "#1d2021",
    cursorLine: "#3c3836",
    border: "#3c3836",
    fg: "#ebdbb2",
    fgDim: "#928374",
    accent: "#83a598",
    accentWeb3: "#fabd2f",
    statusBar: "#1d2021",
    statusInk: "#1d2021",
    keyword: "#fb4934",
    fn: "#b8bb26",
    type: "#fabd2f",
    string: "#b8bb26",
    comment: "#928374",
  },
];

export type TokenKind = "plain" | "keyword" | "fn" | "type" | "string" | "comment";

export interface CodeSpan {
  text: string;
  kind: TokenKind;
}

export interface SampleLine {
  number: number;
  gitSign?: "added" | "modified";
  gitBlame?: string;
  spans: readonly CodeSpan[];
  web3Lens?: {
    text: string;
    tone: "info" | "warn";
  };
  diagnostic?: {
    severity: "error" | "warning";
    web3Only?: boolean;
    code: string;
    source: string;
    message: string;
  };
}

export interface SampleFile {
  id: string;
  name: string;
  folder: string;
  materialIconColor: string;
  materialFolderColor: string;
  materialBadge: string;
  breadcrumb: readonly string[];
  language: string;
  spaces: number;
  gitStatus?: "M" | "U";
  lines: readonly SampleLine[];
  terminalOutput: readonly string[];
}

export interface PreviewTerminalSession {
  id: string;
  alias: string;
  lines: readonly string[];
}

export const INITIAL_TERMINAL_SESSIONS: readonly PreviewTerminalSession[] = [
  {
    id: "term-1",
    alias: "zsh",
    lines: [
      "$ nimodo audit .",
      "Security Grade: C (High risks)",
      "[HIGH] SOL-005 programs/treasury/src/vault.rs:11 -> Use .checked_sub()",
      "VaultState: 49 B (8 disc + 41) · Rent ~0.00123 SOL",
    ],
  },
  {
    id: "term-2",
    alias: "anvil",
    lines: [
      "$ anvil --port 8545 --block-time 2",
      "Listening on 127.0.0.1:8545 (Chain ID 31337)",
      "$ forge test -vv",
      "[PASS] test_DepositUpdatesAssets() (gas: 43,190)",
    ],
  },
];

export const EXTRA_TERMINAL_TEMPLATES: readonly Omit<PreviewTerminalSession, "id">[] = [
  {
    alias: "bun-lint",
    lines: [
      "$ bun x oxlint src/ && tsc --noEmit",
      "Finished in 14ms via Bun · 0 errors, 0 warnings",
    ],
  },
  {
    alias: "anchor-test",
    lines: [
      "$ anchor test --skip-local-validator",
      "  treasury_vault: 12 passing (640ms)",
    ],
  },
  {
    alias: "git-diff",
    lines: [
      "$ git status -sb",
      "## main...origin/main",
      " M programs/treasury/src/vault.rs",
      "?? contracts/src/Treasury.sol",
    ],
  },
];

export const SAMPLE_FILES: readonly SampleFile[] = [
  {
    id: "vault-rs",
    name: "vault.rs",
    folder: "programs/src",
    materialIconColor: "#FF7043",
    materialFolderColor: "#4CAF50",
    materialBadge: "RS",
    breadcrumb: ["programs", "treasury", "src", "vault.rs"],
    language: "Rust",
    spaces: 4,
    gitStatus: "M",
    lines: [
      {
        number: 1,
        spans: [
          { text: "use ", kind: "keyword" },
          { text: "anchor_lang::prelude::*;", kind: "plain" },
        ],
      },
      { number: 2, spans: [] },
      {
        number: 3,
        spans: [{ text: "#[account]", kind: "type" }],
      },
      {
        number: 4,
        gitSign: "added",
        spans: [
          { text: "pub struct ", kind: "keyword" },
          { text: "VaultState", kind: "type" },
          { text: " {", kind: "plain" },
        ],
        web3Lens: {
          text: "49 B (8 disc + 41) · Rent ~0.00123 SOL",
          tone: "info",
        },
      },
      {
        number: 5,
        spans: [
          { text: "    pub ", kind: "keyword" },
          { text: "authority: ", kind: "plain" },
          { text: "Pubkey", kind: "type" },
          { text: ",", kind: "plain" },
        ],
      },
      {
        number: 6,
        spans: [
          { text: "    pub ", kind: "keyword" },
          { text: "balance: ", kind: "plain" },
          { text: "u64", kind: "type" },
          { text: ",", kind: "plain" },
        ],
      },
      {
        number: 7,
        spans: [
          { text: "    pub ", kind: "keyword" },
          { text: "bump: ", kind: "plain" },
          { text: "u8", kind: "type" },
          { text: ",", kind: "plain" },
        ],
      },
      { number: 8, spans: [{ text: "}", kind: "plain" }] },
      { number: 9, spans: [] },
      {
        number: 10,
        gitBlame: "Victor, 2h ago · withdraw handler",
        spans: [
          { text: "pub fn ", kind: "keyword" },
          { text: "withdraw", kind: "fn" },
          { text: "(ctx: ", kind: "plain" },
          { text: "Context<Withdraw>", kind: "type" },
          { text: ", amount: ", kind: "plain" },
          { text: "u64", kind: "type" },
          { text: ") -> ", kind: "plain" },
          { text: "Result<()>", kind: "type" },
          { text: " {", kind: "plain" },
        ],
      },
      {
        number: 11,
        gitSign: "modified",
        spans: [
          { text: "    let ", kind: "keyword" },
          { text: "next = ctx.accounts.vault.balance - amount;", kind: "plain" },
        ],
        diagnostic: {
          severity: "error",
          web3Only: true,
          code: "SOL-005",
          source: "nimodo-web3 (Solana/Anchor)",
          message: "[HIGH] Unchecked arithmetic on balance",
        },
      },
      {
        number: 12,
        spans: [
          { text: "    ctx.accounts.vault.balance = next;", kind: "plain" },
        ],
      },
      {
        number: 13,
        spans: [{ text: "    Ok(())", kind: "type" }],
      },
      { number: 14, spans: [{ text: "}", kind: "plain" }] },
    ],
    terminalOutput: [
      "$ nimodo audit .",
      "Security Grade: C (High risks)",
      "[HIGH] SOL-005 programs/treasury/src/vault.rs:11 -> Use .checked_sub()",
      "VaultState: 49 B (8 disc + 41) · Rent ~0.00123 SOL",
    ],
  },
  {
    id: "treasury-sol",
    name: "Treasury.sol",
    folder: "contracts/src",
    materialIconColor: "#0288D1",
    materialFolderColor: "#E0AF68",
    materialBadge: "SOL",
    breadcrumb: ["contracts", "src", "Treasury.sol"],
    language: "Solidity",
    spaces: 4,
    gitStatus: "U",
    lines: [
      {
        number: 1,
        spans: [{ text: "// SPDX-License-Identifier: MIT", kind: "comment" }],
      },
      {
        number: 2,
        spans: [
          { text: "pragma solidity ", kind: "keyword" },
          { text: "^0.8.28;", kind: "string" },
        ],
        diagnostic: {
          severity: "warning",
          web3Only: true,
          code: "EVM-005",
          source: "nimodo-web3 (Solidity/EVM)",
          message: "[LOW] Floating pragma (^), pin exact compiler before deploy",
        },
      },
      { number: 3, spans: [] },
      {
        number: 4,
        gitSign: "added",
        spans: [
          { text: "contract ", kind: "keyword" },
          { text: "Treasury", kind: "type" },
          { text: " {", kind: "plain" },
        ],
        web3Lens: {
          text: "Storage: 3 slot(s) · Reorder vars to save 1 slot (~20k gas)",
          tone: "warn",
        },
      },
      {
        number: 5,
        spans: [
          { text: "    bool ", kind: "type" },
          { text: "public ", kind: "keyword" },
          { text: "paused;", kind: "plain" },
        ],
      },
      {
        number: 6,
        spans: [
          { text: "    uint256 ", kind: "type" },
          { text: "public ", kind: "keyword" },
          { text: "totalAssets;", kind: "plain" },
        ],
      },
      {
        number: 7,
        spans: [
          { text: "    address ", kind: "type" },
          { text: "public ", kind: "keyword" },
          { text: "owner;", kind: "plain" },
        ],
      },
      { number: 8, spans: [] },
      {
        number: 9,
        gitBlame: "Victor, 45m ago · treasury sweep",
        spans: [
          { text: "    function ", kind: "keyword" },
          { text: "sweep", kind: "fn" },
          { text: "(", kind: "plain" },
          { text: "address ", kind: "type" },
          { text: "to) ", kind: "plain" },
          { text: "external ", kind: "keyword" },
          { text: "{", kind: "plain" },
        ],
      },
      {
        number: 10,
        gitSign: "modified",
        spans: [{ text: "        require(tx.origin == owner);", kind: "plain" }],
        diagnostic: {
          severity: "error",
          web3Only: true,
          code: "EVM-001",
          source: "nimodo-web3 (Solidity/EVM)",
          message: "[CRITICAL] tx.origin exposes contract to phishing attacks",
        },
      },
      {
        number: 11,
        spans: [
          {
            text: '        (bool ok, ) = to.call{value: totalAssets}("");',
            kind: "plain",
          },
        ],
      },
      {
        number: 12,
        spans: [{ text: "        require(ok);", kind: "plain" }],
      },
      { number: 13, spans: [{ text: "    }", kind: "plain" }] },
      { number: 14, spans: [{ text: "}", kind: "plain" }] },
    ],
    terminalOutput: [
      "$ forge test -vv",
      "[PASS] test_DepositUpdatesAssets() (gas: 43,190)",
      "$ nimodo audit contracts --ci",
      "[CRITICAL] EVM-001 contracts/src/Treasury.sol:10 -> Replace tx.origin with msg.sender",
    ],
  },
  {
    id: "route-ts",
    name: "route.ts",
    folder: "src/app/api",
    materialIconColor: "#3178C6",
    materialFolderColor: "#4FC3F7",
    materialBadge: "TS",
    breadcrumb: ["src", "app", "api", "rates", "route.ts"],
    language: "TypeScript",
    spaces: 2,
    gitStatus: "M",
    lines: [
      {
        number: 1,
        spans: [
          { text: "import ", kind: "keyword" },
          { text: "{ NextResponse } ", kind: "plain" },
          { text: "from ", kind: "keyword" },
          { text: '"next/server"', kind: "string" },
          { text: ";", kind: "plain" },
        ],
      },
      {
        number: 2,
        spans: [
          { text: "import ", kind: "keyword" },
          { text: "{ z } ", kind: "plain" },
          { text: "from ", kind: "keyword" },
          { text: '"zod"', kind: "string" },
          { text: ";", kind: "plain" },
        ],
      },
      { number: 3, spans: [] },
      {
        number: 4,
        spans: [
          { text: "const ", kind: "keyword" },
          { text: "QuerySchema = z.object({", kind: "plain" },
        ],
      },
      {
        number: 5,
        spans: [
          { text: "  pair: z.enum([", kind: "plain" },
          { text: '"SOL/USDC"', kind: "string" },
          { text: ", ", kind: "plain" },
          { text: '"ETH/USDC"', kind: "string" },
          { text: "]),", kind: "plain" },
        ],
      },
      { number: 6, spans: [{ text: "});", kind: "plain" }] },
      { number: 7, spans: [] },
      {
        number: 8,
        gitSign: "modified",
        gitBlame: "Victor, 1d ago · zod rate guard",
        spans: [
          { text: "export async function ", kind: "keyword" },
          { text: "GET", kind: "fn" },
          { text: "(request: ", kind: "plain" },
          { text: "Request", kind: "type" },
          { text: ") {", kind: "plain" },
        ],
      },
      {
        number: 9,
        spans: [
          { text: "  const ", kind: "keyword" },
          { text: "url = ", kind: "plain" },
          { text: "new ", kind: "keyword" },
          { text: "URL(request.url);", kind: "plain" },
        ],
      },
      {
        number: 10,
        spans: [
          {
            text: "  const ",
            kind: "keyword",
          },
          {
            text: "parsed = QuerySchema.safeParse({ pair: url.searchParams.get(",
            kind: "plain",
          },
          { text: '"pair"', kind: "string" },
          { text: ") });", kind: "plain" },
        ],
      },
      {
        number: 11,
        spans: [
          { text: "  if ", kind: "keyword" },
          { text: "(!parsed.success) ", kind: "plain" },
          { text: "return ", kind: "keyword" },
          { text: "NextResponse.json({ error: ", kind: "plain" },
          { text: '"invalid pair"', kind: "string" },
          { text: " }, { status: 400 });", kind: "plain" },
        ],
      },
      {
        number: 12,
        spans: [
          { text: "  return ", kind: "keyword" },
          {
            text: "NextResponse.json({ ok: true, pair: parsed.data.pair });",
            kind: "plain",
          },
        ],
      },
      { number: 13, spans: [{ text: "}", kind: "plain" }] },
    ],
    terminalOutput: [
      "$ oxlint src/app/api/rates/route.ts && tsc --noEmit",
      "Finished in 14ms via Bun · 0 errors, 0 warnings",
    ],
  },
];
