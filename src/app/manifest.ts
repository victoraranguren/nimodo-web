import type { MetadataRoute } from "next";

import { SITE_CONFIG } from "@/core/site-config";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "nimodo Terminal Code Editor",
    short_name: "nimodo",
    description: SITE_CONFIG.tagline,
    start_url: "/",
    display: "standalone",
    background_color: "#0b0d14",
    theme_color: "#0b0d14",
    icons: [
      {
        src: "/logo.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
