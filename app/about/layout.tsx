import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Tentang Tio Dwi Satrio - Web Developer & Jasa Pembuatan Website",
  description:
    "Kenali Tio Dwi Satrio, web developer di Yogyakarta yang menyediakan jasa pembuatan website dan sistem digital untuk membantu bisnis Anda tumbuh secara online.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "Tentang Tio Dwi Satrio - Web Developer & Jasa Pembuatan Website",
    description:
      "Web developer di Yogyakarta yang menyediakan jasa pembuatan website dan sistem digital untuk bisnis Anda.",
    url: "https://tiodev.id/about",
  },
};

export default function AboutLayout({ children }: { children: ReactNode }) {
  return children;
}
