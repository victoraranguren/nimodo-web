import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";

import { SITE_CONFIG } from "@/core/site-config";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.siteUrl),
  title: {
    default: "nimodo | VS Code Inside Your Terminal. Zero Vim Modes.",
    template: "%s | nimodo",
  },
  description: SITE_CONFIG.description,
  applicationName: SITE_CONFIG.name,
  category: "Developer Tools",
  keywords: [
    "nimodo",
    "terminal code editor",
    "Rust code editor",
    "VS Code in terminal",
    "Neovim alternative without Vim modes",
    "modeless terminal editor",
    "VS Code themes in terminal",
    "Open VSX terminal",
    "Solana Anchor code editor",
    "Solidity terminal code editor",
    "Web3 smart contract security",
    "EVM storage slot packing",
    "Victor Aranguren",
    "arangurendev",
    "Cubico",
    "TUY TECH",
  ],
  authors: [
    {
      name: SITE_CONFIG.author.name,
      url: SITE_CONFIG.author.githubUrl,
    },
  ],
  creator: SITE_CONFIG.author.name,
  publisher: SITE_CONFIG.author.name,
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    title: "nimodo | VS Code Inside Your Terminal. Zero Vim Modes.",
    description: SITE_CONFIG.description,
    url: "/",
    siteName: SITE_CONFIG.name,
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/og-banner.jpg",
        width: 1280,
        height: 720,
        alt: "nimodo: VS Code inside your terminal. Zero Vim modes.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "nimodo | VS Code Inside Your Terminal. Zero Vim Modes.",
    description: SITE_CONFIG.description,
    creator: SITE_CONFIG.author.handle,
    images: ["/og-banner.jpg"],
  },
};

export const viewport: Viewport = {
  colorScheme: "dark",
  themeColor: "#0b0d14",
};

const JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "SoftwareApplication",
      name: SITE_CONFIG.name,
      alternateName: "nimodo Terminal Code Editor",
      applicationCategory: "DeveloperApplication",
      operatingSystem: "Linux, macOS",
      softwareVersion: SITE_CONFIG.version,
      license: "https://opensource.org/licenses/MIT",
      isAccessibleForFree: true,
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
      },
      description: SITE_CONFIG.description,
      url: SITE_CONFIG.siteUrl,
      codeRepository: SITE_CONFIG.githubRepoUrl,
      programmingLanguage: "Rust",
      image: `${SITE_CONFIG.siteUrl}/og-banner.jpg`,
      author: {
        "@id": `${SITE_CONFIG.siteUrl}/#author`,
      },
    },
    {
      "@type": "Person",
      "@id": `${SITE_CONFIG.siteUrl}/#author`,
      name: SITE_CONFIG.author.name,
      alternateName: SITE_CONFIG.author.handle,
      image: `${SITE_CONFIG.siteUrl}/victor-avatar.webp`,
      jobTitle: "Blockchain Engineer, CTO & Co-Founder",
      url: SITE_CONFIG.author.githubUrl,
      sameAs: [
        SITE_CONFIG.author.githubUrl,
        SITE_CONFIG.author.xUrl,
        SITE_CONFIG.author.cubicoUrl,
        SITE_CONFIG.author.tuyTechUrl,
      ],
      worksFor: {
        "@type": "Organization",
        name: "Cubico",
        url: SITE_CONFIG.author.cubicoUrl,
      },
      affiliation: {
        "@type": "Organization",
        name: "TUY TECH",
        url: SITE_CONFIG.author.tuyTechUrl,
      },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen overflow-x-clip font-[family-name:var(--font-inter)] antialiased selection:bg-[#2e3c64] selection:text-[#e6ecff]">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
        />
        {children}
      </body>
    </html>
  );
}
