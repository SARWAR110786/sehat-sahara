import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Sehat Sahara AI", short_name: "Saathi", description: "Private health answers for rural Sindh.",
    start_url: "/", scope: "/", display: "standalone", background_color: "#ffffff", theme_color: "#0b6b43",
    icons: [{ src: "/icon-192.png", sizes: "192x192", type: "image/png" }, { src: "/icon-512.png", sizes: "512x512", type: "image/png" }, { src: "/icon-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" }],
  };
}
