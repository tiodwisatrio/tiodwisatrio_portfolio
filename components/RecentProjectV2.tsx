"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { projects } from "@/data";
import { ProjectMockup } from "./ui/ProjectMockup";

const featured = projects.filter((project) => project.type !== 1);

const RecentProjectV2 = () => {
  return (
    <section id="projects" aria-labelledby="projects-title" className="py-10 md:py-20">
      <motion.h2
        id="projects-title"
        className="heading"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        Beberapa{" "}
        <span className="project-accent text-blue-500">Project Pilihan</span>
      </motion.h2>

      <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
        {featured.map((item, i) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, delay: i * 0.12 }}
          >
            <Link
              href={`/projects/${item.slug}`}
              className="project-card group relative flex h-full flex-col rounded-3xl border border-white/10 bg-[#04071d] p-5 transition-colors duration-300 hover:border-blue-400/40 sm:p-6"
            >
              <ProjectMockup slug={item.slug} title={item.title} fallback={item.img} />

              <div className="mt-6 flex items-center justify-between gap-4 px-1">
                <div className="flex min-w-0 items-center gap-3">
                  <span className="shrink-0 text-xs font-semibold tracking-[0.14em] text-slate-500">
                    {String(i + 1).padStart(2, "0")}.
                  </span>
                  <h3 className="truncate text-lg font-bold tracking-tight sm:text-xl">
                    <span className="sm:hidden">{item.title.split(" - ")[0]}</span>
                    <span className="hidden sm:inline">{item.title}</span>
                  </h3>
                </div>
                <span className="project-year shrink-0 text-xs font-semibold tracking-[0.14em]">
                  {item.year}
                </span>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default RecentProjectV2;
