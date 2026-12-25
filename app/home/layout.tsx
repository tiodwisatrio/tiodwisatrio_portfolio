import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: {
    absolute: "Jasa Pembuatan Website & Sistem Digital | Tio Dwi Satrio",
  },
  alternates: {
    canonical: "/",
  },
};

export default function HomeLayout({ children }: { children: ReactNode }) {
  return children;
}
