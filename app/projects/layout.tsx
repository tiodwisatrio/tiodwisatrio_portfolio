import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Portofolio Project Website & Sistem Digital",
  description:
    "Lihat contoh project website dan sistem digital yang telah dibuat: toko online, company profile, sistem pemesanan, dan aplikasi web custom untuk berbagai bisnis.",
  alternates: {
    canonical: "/projects",
  },
  openGraph: {
    title: "Portofolio Project Website & Sistem Digital",
    description:
      "Contoh project jasa pembuatan website: toko online, company profile, sistem pemesanan, dan aplikasi web custom.",
    url: "https://tiodev.id/projects",
  },
};

export default function ProjectsLayout({ children }: { children: ReactNode }) {
  return children;
}
