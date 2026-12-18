import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: "https://socia.ink/sitemap.xml",
    host: "https://socia.ink",
  };
}
