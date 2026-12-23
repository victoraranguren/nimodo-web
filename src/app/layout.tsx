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
  title: "nimodo | VS Code Inside Your Terminal",
  description: SITE_CONFIG.description,
  openGraph: {
    title: "nimodo | VS Code Inside Your Terminal",
    description: SITE_CONFIG.description,
    type: "website",
    images: [
      {
        url: "/hero-banner.png",
        width: 1920,
        height: 1080,
        alt: "nimodo — VS Code inside your terminal. Zero Vim modes.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "nimodo | VS Code Inside Your Terminal",
    description: SITE_CONFIG.description,
    images: ["/hero-banner.png"],
  },
};

export const viewport: Viewport = {
  colorScheme: "dark",
  themeColor: "#0b0d14",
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
        {children}
      </body>
    </html>
  );
}
