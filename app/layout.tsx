import type { Metadata } from "next";
import localFont from "next/font/local";

import "./globals.css";
import { ThemeProvider } from "./provider";
import PerformanceAnalytics from "@/components/PerformanceAnalytics";
import { faqs } from "@/data/faqs";

const monaSans = localFont({
  src: "./fonts/mona-sans-latin-wght-normal.woff2",
  display: "swap",
  preload: true,
  weight: "200 900",
  fallback: ["system-ui", "arial"],
  variable: "--font-mona",
});

export const metadata: Metadata = {
  title: {
    default: "Jasa Pembuatan Website & Sistem Digital | Tio Dwi Satrio",
    template: "%s | Tio Dwi Satrio",
  },
  description:
    "Jasa pembuatan website profesional untuk bisnis Anda: company profile, toko online, sistem pemesanan, dan aplikasi web custom. Website cepat, responsif, SEO-friendly. Berbasis di Yogyakarta, melayani seluruh Indonesia.",
  keywords: [
    "Jasa Pembuatan Website",
    "Jasa Pembuatan Website Jogja",
    "Jasa Pembuatan Website Yogyakarta",
    "Jasa Buat Website",
    "Jasa Website Profesional",
    "Web Developer Jogja",
    "Web Developer Indonesia",
    "Pembuatan Website Company Profile",
    "Jasa Pembuatan Toko Online",
    "Jasa Pembuatan Landing Page",
    "Jasa Pembuatan Sistem Pemesanan",
    "Jasa Optimasi SEO",
    "Jasa Desain UI UX",
    "Konsultasi Digital",
    "Website Bisnis",
    "Tio Dwi Satrio",
  ],
  authors: [{ name: "Tio Dwi Satrio", url: "https://tiodev.id" }],
  creator: "Tio Dwi Satrio",
  publisher: "Tio Dwi Satrio",
  metadataBase: new URL("https://tiodev.id"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Jasa Pembuatan Website & Sistem Digital | Tio Dwi Satrio",
    description:
      "Jasa pembuatan website profesional untuk bisnis Anda: company profile, toko online, sistem pemesanan, dan aplikasi web custom. Berbasis di Yogyakarta, melayani seluruh Indonesia.",
    url: "https://tiodev.id",
    siteName: "Tio Dwi Satrio - Jasa Pembuatan Website",
    type: "website",
    locale: "id_ID",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Tio Dwi Satrio - Jasa Pembuatan Website untuk Bisnis Anda",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Jasa Pembuatan Website & Sistem Digital | Tio Dwi Satrio",
    description:
      "Jasa pembuatan website company profile, toko online, dan sistem digital untuk bisnis Anda.",
    creator: "@tiodwisatrio",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  category: "business",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    logo: "/fav_logo_tio.png",
    name: "Tio Dwi Satrio",
    url: "https://tiodev.id",
    image: "https://tiodev.id/og-image.png",
    sameAs: [
      "https://github.com/tiodwisatrio",
      "https://www.linkedin.com/in/tio-dwi-satrio-a91153177/",
      "https://dribbble.com/tiodwisatrio",
      "https://www.instagram.com/tiodwisatrio_/",
      "https://www.facebook.com/tiodwisatrio",
    ],
    jobTitle: "Web Developer & Jasa Pembuatan Website",
    worksFor: {
      "@type": "Organization",
      name: "TioDev - Jasa Pembuatan Website",
    },
    description:
      "Web developer yang menyediakan jasa pembuatan website company profile, toko online, sistem pemesanan, dan aplikasi web custom untuk bisnis di Yogyakarta dan seluruh Indonesia.",
    knowsAbout: [
      "Jasa Pembuatan Website",
      "Website Company Profile",
      "Toko Online",
      "Sistem Pemesanan",
      "Aplikasi Web Custom",
      "Optimasi SEO",
      "Desain UI/UX",
      "Next.js",
      "React",
      "TypeScript",
      "Laravel",
      "PHP",
      "PostgreSQL",
      "MySQL",
      "Tailwind CSS",
    ],
    address: {
      "@type": "PostalAddress",
      addressLocality: "Yogyakarta",
      addressRegion: "Daerah Istimewa Yogyakarta",
      addressCountry: "ID",
    },
    email: "tiodwisatrio27@gmail.com",
  };

  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Tio Dwi Satrio - Jasa Pembuatan Website",
    url: "https://tiodev.id",
    description:
      "Jasa pembuatan website dan sistem digital untuk bisnis: company profile, toko online, sistem pemesanan, dan aplikasi web custom.",
    author: {
      "@type": "Person",
      name: "Tio Dwi Satrio",
    },
    inLanguage: "id-ID",
  };

  const professionalServiceJsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": "https://tiodev.id/#business",
    name: "Tio Dwi Satrio - Jasa Pembuatan Website & Sistem Digital",
    description:
      "Jasa pembuatan website profesional untuk bisnis: company profile, toko online, sistem pemesanan, aplikasi web custom, desain UI/UX, dan optimasi SEO. Berbasis di Yogyakarta, melayani seluruh Indonesia.",
    image: "https://tiodev.id/og-image.png",
    logo: "https://tiodev.id/logo_tio.png",
    url: "https://tiodev.id",
    telephone: "+6288972061745",
    email: "tiodwisatrio27@gmail.com",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Yogyakarta",
      addressRegion: "Daerah Istimewa Yogyakarta",
      addressCountry: "ID",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: -7.7956,
      longitude: 110.3695,
    },
    areaServed: {
      "@type": "Country",
      name: "Indonesia",
    },
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "09:00",
      closes: "18:00",
    },
    priceRange: "$$",
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Layanan Jasa Pembuatan Website & Digital",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Jasa Pembuatan Website Company Profile",
            description: "Website profil bisnis yang profesional dan responsif untuk memperkenalkan bisnis Anda.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Jasa Pembuatan Toko Online",
            description: "Website toko online dengan katalog produk, keranjang, dan pemesanan yang mudah digunakan.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Jasa Pembuatan Sistem Pemesanan & Aplikasi Web Custom",
            description: "Sistem dan aplikasi web yang disesuaikan dengan alur kerja dan kebutuhan bisnis Anda.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Jasa Optimasi SEO",
            description: "Optimasi konten, struktur, dan performa website agar lebih mudah ditemukan di mesin pencari.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Jasa Desain UI/UX",
            description: "Desain tampilan dan pengalaman pengguna yang rapi, jelas, dan nyaman digunakan.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Konsultasi Digital",
            description: "Diskusi kebutuhan, pilihan solusi, dan langkah pengembangan yang sesuai dengan tujuan bisnis Anda.",
          },
        },
      ],
    },
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map(({ question, answer }) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: {
        "@type": "Answer",
        text: answer,
      },
    })),
  };

  return (
    <html lang="id" className={monaSans.variable} suppressHydrationWarning>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/logo_tio.png" sizes="any" />
        <link rel="icon" href="/fav_logo_tio.png" type="image/x-icon" />

        <link rel="apple-touch-icon" href="/logo_tio.png" />
        {/* Structured Data for SEO */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(professionalServiceJsonLd),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
      </head>
      <body className="font-sans">
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
        >
          {children}
          <PerformanceAnalytics />
        </ThemeProvider>
      </body>
    </html>
  );
}
