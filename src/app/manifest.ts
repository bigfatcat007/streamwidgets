import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Socia — Alert Platform & Link-in-Bio",
    short_name: "Socia",
    description:
      "A modern alert platform and link-in-bio tool for creators.",
    start_url: "/",
    display: "standalone",
    background_color: "#f7f5ef",
    theme_color: "#f7f5ef",
    icons: [
      {
        src: "/logo-64.png",
        sizes: "64x64",
        type: "image/png",
      },
    ],
  };
}
