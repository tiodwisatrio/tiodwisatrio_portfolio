import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Konsultasi Jasa Pembuatan Website",
  description:
    "Konsultasikan kebutuhan website atau sistem digital bisnis Anda. Hubungi Tio Dwi Satrio untuk jasa pembuatan website di Yogyakarta dan seluruh Indonesia.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Konsultasi Jasa Pembuatan Website",
    description:
      "Hubungi Tio Dwi Satrio untuk konsultasi jasa pembuatan website dan sistem digital bisnis Anda.",
    url: "https://tiodev.id/contact",
  },
};

export default function ContactLayout({ children }: { children: ReactNode }) {
  return children;
}
