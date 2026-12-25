"use client";
import { navItems } from "@/data";

import dynamic from "next/dynamic";
import Hero from "@/components/Hero";
import Footer from "@/components/Footer";
import Grid from "@/components/Grid";
import FAQ from "@/components/FAQ";

// The grid renders its first image with the page. The globe loads independently.
const Approach = dynamic(() => import("@/components/Approach"), {
  ssr: false,
  loading: () => <div className="py-20 min-h-[400px]" />,
});
const Experience = dynamic(() => import("@/components/Experience"), {
  ssr: false,
  loading: () => <div className="py-20 min-h-[400px]" />,
});
// const RecentProjects = dynamic(() => import("@/components/RecentProjects"), {
//   ssr: false,
//   loading: () => <div className="py-20 min-h-[400px]" />,
// });
const RecentProjectV2 = dynamic(() => import("@/components/RecentProjectV2"), {
  ssr: false,
  loading: () => <div className="py-20 min-h-[400px]" />,
});
const ContactForm = dynamic(() => import("@/components/ContactForm"), {
  ssr: false,
  loading: () => <div className="py-20 min-h-[400px]" />,
});

import { FloatingNav } from "@/components/ui/FloatingNavbar";
import { ScrollSync } from "@/components/ui/ScrollSync";
import { LazyMount } from "@/components/LazyMount";

export default function Home() {
  return (
    <main className="relative bg-black-100 flex justify-center items-center flex-col mx-auto sm:px-10 px-5 pb-24 md:pb-0 overflow-clip">
      <ScrollSync />
      <div className="max-w-7xl w-full">
        <FloatingNav navItems={navItems} />
        <Hero />
        <Grid />
        {/* <RecentProjects /> */}
        <LazyMount id="projects" minHeight={1200}>
          <RecentProjectV2 />
        </LazyMount>
        {/* <Clients /> */}
        <LazyMount id="services" minHeight={500}>
          <Experience />
        </LazyMount>
        <LazyMount id="approach" minHeight={450}>
          <Approach />
        </LazyMount>
        <LazyMount id="faq" minHeight={650}>
          <FAQ />
        </LazyMount>
        <LazyMount id="contact" minHeight={900}>
          <ContactForm />
        </LazyMount>
        <Footer />
      </div>
    </main>
  );
}
