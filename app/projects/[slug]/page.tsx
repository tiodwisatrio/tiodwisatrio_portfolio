"use client";
import { use, type CSSProperties } from "react";
import { projects, navItems } from "@/data";
import Image from "next/image";
import Link from "next/link";
import { FaArrowRight, FaArrowLeft } from "react-icons/fa6";
import type { IconType } from "react-icons";
import {
  SiBootstrap,
  SiGit,
  SiLaravel,
  SiLivewire,
  SiMysql,
  SiNextdotjs,
  SiPhp,
  SiPostgresql,
  SiPrisma,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";
import { motion } from "framer-motion";
import { notFound } from "next/navigation";
import { FloatingNav } from "@/components/ui/FloatingNavbar";
import { ProjectMockup } from "@/components/ui/ProjectMockup";
import Footer from "@/components/Footer";

const techIcons: Record<string, { Icon: IconType; color: string; lightColor?: string }> = {
  PHP: { Icon: SiPhp, color: "#8A8FE0", lightColor: "#6C70C4" },
  Laravel: { Icon: SiLaravel, color: "#FF2D20" },
  "Tailwind CSS": { Icon: SiTailwindcss, color: "#38BDF8", lightColor: "#0891B2" },
  MySQL: { Icon: SiMysql, color: "#5B9BD5", lightColor: "#4479A1" },
  Livewire: { Icon: SiLivewire, color: "#FB70A9" },
  "Next.js": { Icon: SiNextdotjs, color: "#FFFFFF", lightColor: "#111827" },
  TypeScript: { Icon: SiTypescript, color: "#4F9BEA", lightColor: "#3178C6" },
  PostgreSQL: { Icon: SiPostgresql, color: "#6B93F5", lightColor: "#4169E1" },
  Prisma: { Icon: SiPrisma, color: "#FFFFFF", lightColor: "#1E293B" },
  Git: { Icon: SiGit, color: "#F05032" },
  Bootstrap: { Icon: SiBootstrap, color: "#9B6FD1", lightColor: "#7952B3" },
};

interface ProjectPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export default function ProjectDetail({ params }: ProjectPageProps) {
  const { slug } = use(params);
  const project = projects.find((p: any) => p.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <div className="project-detail min-h-screen bg-black-100 pt-32 pb-28 md:pt-36 md:pb-20">
      <FloatingNav navItems={navItems} />
      <div className="container mx-auto px-4 max-w-7xl">
        {/* Back button */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-blue-500 hover:text-blue-500/80 transition-colors mb-8"
          >
            <FaArrowLeft />
            <span>Kembali</span>
          </Link>
        </motion.div>

        {/* Project Header */}
        <motion.div
          className="mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <h1 className="mb-6 text-3xl font-bold text-white sm:text-4xl md:text-5xl">
            {project.title}
          </h1>
          <p className="max-w-3xl text-base text-white-100/80 sm:text-lg md:text-xl">
            {project.fullDescription}
          </p>
        </motion.div>

        {/* Project Image */}
        <motion.div
          className="w-full mb-12"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <ProjectMockup
            slug={project.slug}
            title={project.title}
            fallback={project.img}
            variant="detail"
          />
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {/* Main Content */}
          <motion.div
            className="md:col-span-2 space-y-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            {/* Features */}
            <div className="bg-black-200 rounded-2xl p-8 border border-white/[0.1]">
              <h2 className="mb-6 text-xl font-bold text-white sm:text-2xl">
                Fitur Utama
              </h2>
              <ul className="space-y-4">
                {project.features &&
                  project.features.map((feature: string, index: number) => (
                    <motion.li
                      key={index}
                      className="flex items-start gap-3 text-sm text-white-100/80 sm:text-base"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: 0.4 + index * 0.1 }}
                    >
                      <span className="text-blue-500 mt-1">•</span>
                      <span>{feature}</span>
                    </motion.li>
                  ))}
              </ul>
            </div>

            {/* Tantangan & Solusi */}
            {project.challenges && project.solution && (
              <div className="space-y-6">
                <div className="bg-black-200 rounded-2xl p-8 border border-white/[0.1]">
                  <h2 className="mb-4 text-xl font-bold text-white sm:text-2xl">
                    Tantangan
                  </h2>
                  <p className="text-sm text-white-100/80 sm:text-base">{project.challenges}</p>
                </div>

                <div className="bg-black-200 rounded-2xl p-8 border border-white/[0.1]">
                  <h2 className="mb-4 text-xl font-bold text-white sm:text-2xl">
                    Solusi
                  </h2>
                  <p className="text-sm text-white-100/80 sm:text-base">{project.solution}</p>
                </div>
              </div>
            )}
          </motion.div>

          {/* Sidebar */}
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            {/* Technologies */}
            <div className="bg-black-200 rounded-2xl p-6 border border-white/[0.1]">
              <h3 className="mb-6 text-lg font-bold text-white sm:text-xl">
                Teknologi yang Digunakan
              </h3>
              <div className="space-y-4">
                {project.technologies &&
                  project.technologies.map((tech: any, index: number) => {
                    const icon = techIcons[tech.name];

                    return (
                      <motion.div
                        key={index}
                        className="flex items-center gap-3"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.3, delay: 0.5 + index * 0.1 }}
                      >
                        <div
                          className="tech-icon w-10 h-10 rounded-full bg-black flex items-center justify-center border border-white/[0.1]"
                          style={
                            icon
                              ? ({
                                  "--tech-color": icon.color,
                                  ...(icon.lightColor
                                    ? { "--tech-color-light": icon.lightColor }
                                    : {}),
                                } as CSSProperties)
                              : undefined
                          }
                        >
                          {icon ? (
                            <icon.Icon
                              aria-hidden="true"
                              className="tech-icon-glyph h-5 w-5"
                            />
                          ) : (
                            <Image
                              src={tech.icon}
                              alt={tech.name}
                              width={24}
                              height={24}
                            />
                          )}
                        </div>
                        <span className="text-sm text-white-100/80 sm:text-base">{tech.name}</span>
                      </motion.div>
                    );
                  })}
              </div>
            </div>

            {/* Live Site Link */}
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative inline-flex min-h-14 w-full items-center justify-center gap-3 overflow-hidden rounded-full bg-gradient-to-br from-blue-950 via-blue-700 to-blue-900 px-6 text-sm font-semibold text-white transition-[opacity,transform] duration-300 hover:-translate-y-0.5 hover:opacity-80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-400 motion-reduce:transform-none"
            >
              <span className="whitespace-nowrap">Kunjungi Situs</span>
              <FaArrowRight
                aria-hidden="true"
                className="-rotate-45 shrink-0 text-xs transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 motion-reduce:transform-none"
              />
            </a>
          </motion.div>
        </div>

        {/* Project Lainnya */}
        <motion.div
          className="mt-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          <h2 className="mb-8 text-2xl font-bold text-white sm:text-3xl">Project Lainnya</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {projects
              .filter((p: any) => p.slug !== slug)
              .slice(0, 3)
              .map((otherProject: any, index: number) => (
                <motion.div
                  key={otherProject.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0.6 + index * 0.1 }}
                >
                  <Link
                    href={`/projects/${otherProject.slug}`}
                    className="project-card group relative flex h-full flex-col rounded-3xl border border-white/10 bg-[#04071d] p-4 transition-colors duration-300 hover:border-blue-400/40 sm:p-5"
                  >
                    <ProjectMockup
                      slug={otherProject.slug}
                      title={otherProject.title}
                      fallback={otherProject.img}
                    />

                    <div className="mt-5 flex items-center justify-between gap-3 px-1">
                      <div className="flex min-w-0 items-center gap-2.5">
                        <span className="shrink-0 text-xs font-semibold tracking-[0.14em] text-slate-500">
                          {String(index + 1).padStart(2, "0")}.
                        </span>
                        <h3 className="truncate text-sm font-bold tracking-tight sm:text-base">
                          {otherProject.title}
                        </h3>
                      </div>
                      <span className="project-year shrink-0 text-xs font-semibold tracking-[0.14em]">
                        {otherProject.year}
                      </span>
                    </div>
                  </Link>
                </motion.div>
              ))}
          </div>
        </motion.div>

        <Footer />
      </div>
    </div>
  );
}
