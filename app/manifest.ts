import { MetadataRoute } from "next";
import { siteConfig } from "@/lib/config";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: siteConfig.name,
    short_name: "Les Ptits Plans",
    description: siteConfig.description,
    start_url: "/",
    display: "standalone",
    background_color: "#F5F1E5",
    theme_color: "#F5F1E5",
    orientation: "portrait-primary",
    icons: [
      {
        src: "/logo_simple.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "maskable",
      },
      {
        src: "/logo_simple.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
    categories: ["business", "lifestyle"],
    lang: "fr",
    dir: "ltr",
  };
}
