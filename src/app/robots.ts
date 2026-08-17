import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/admin", "/api/admin", "/dashboard", "/watch/"],
      },
      {
        userAgent: [
          "GPTBot",
          "ChatGPT-User",
          "PerplexityBot",
          "ClaudeBot",
          "Claude-Web",
          "Applebot-Extended",
          "Google-Extended",
          "CCBot",
        ],
        allow: "/",
        disallow: ["/admin", "/api/admin", "/dashboard", "/watch/"],
      },
    ],
    sitemap: "https://www.primestrike.co.in/sitemap.xml",
    host: "https://www.primestrike.co.in",
  };
}
