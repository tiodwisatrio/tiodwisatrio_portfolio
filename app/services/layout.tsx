import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Jasa Pembuatan Website & Optimasi SEO untuk Bisnis",
  description:
    "Layanan jasa pembuatan website company profile, toko online, sistem pemesanan, desain UI/UX, optimasi SEO, dan konsultasi digital untuk bisnis Anda di Yogyakarta dan seluruh Indonesia.",
  alternates: {
    canonical: "/services",
  },
  openGraph: {
    title: "Jasa Pembuatan Website & Optimasi SEO untuk Bisnis",
    description:
      "Jasa pembuatan website company profile, toko online, sistem pemesanan, desain UI/UX, dan optimasi SEO untuk bisnis Anda.",
    url: "https://tiodev.id/services",
  },
};

export default function ServicesLayout({ children }: { children: ReactNode }) {
  return children;
}
