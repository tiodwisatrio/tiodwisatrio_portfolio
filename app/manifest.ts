import { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Tio Dwi Satrio - Jasa Pembuatan Website & Sistem Digital",
    short_name: "TioDev",
    description:
      "Jasa pembuatan website company profile, toko online, sistem pemesanan, dan aplikasi web custom untuk bisnis Anda.",
    start_url: "/",
    display: "standalone",
    background_color: "#000319",
    theme_color: "#1e3a8a",
    orientation: "portrait-primary",
    icons: [
      {
        src: "/logo_tio.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "maskable",
      },
      {
        src: "/logo_tio.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
    ],
    categories: ["business", "web development", "technology", "portfolio"],
    lang: "id-ID",
  };
}
